import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { expect, test } from '@playwright/test';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const AUDIT_SCREENSHOT_DIR = path.join(ROOT_DIR, 'audit-screenshots');

const ALL_SCENE_IDS = [
  'plant',
  'reactor-building',
  'reactor',
  'fuel-assembly',
  'steam-generator',
  'pressurizer',
  'rcp',
  'turbine-hall',
  'steam-turbine',
  'generator',
  'msr',
  'cooling-tower'
];

const ALL_CAMERA_PRESETS = [
  'iso',
  'overview',
  'primary',
  'containment',
  'turbine',
  'cooling',
  'aux',
  'top'
];

const ALL_WORKSPACES = ['3d', 'scada', 'hmi', 'analytics'];

const SUBSYSTEM_FIELDS = {
  reactorCore: [
    'thermalPowerMW',
    'neutronFluxPct',
    'rodBankSteps',
    'boronPpm',
    'fuelCenterlineTempC',
    'dnbrEstimate',
    'subcoolingMarginC'
  ],
  primaryRCS: [
    'primaryPressureMPa',
    'primaryHotTempC',
    'primaryColdTempC',
    'primaryFlowKgS',
    'pzrLevelPct',
    'rcp1Rpm',
    'rcp2Rpm'
  ],
  secondaryTurbine: [
    'steamPressureMPa',
    'steamTempC',
    'steamFlowKgS',
    'turbineRpm',
    'condenserPressureKPa',
    'feedwaterFlowKgS',
    'electricalPowerMW'
  ],
  coolingOutfall: [
    'coolingInletTempC',
    'coolingOutletTempC',
    'coolingFlowM3S',
    'heatRejectedMW',
    'basinLevelPct'
  ],
  containmentSafety: [
    'containmentPressureKPa',
    'containmentTempC',
    'containmentHumidityPct',
    'containmentRadMSvH',
    'eccsAccumMPa',
    'rwstLevelPct'
  ],
  auxiliaryGrid: [
    'chargingFlowKgS',
    'letdownFlowKgS',
    'sfpTempC',
    'sfpLevelPct',
    'gridVoltageKV',
    'netElectricalMW',
    'netEfficiencyPct',
    'heatRateKJ'
  ]
};

const REQUIRED_RENDER_TECHNIQUES = [
  { name: 'displacementMapping', pattern: /displace/i },
  { name: 'fractalTrees', pattern: /fractal/i },
  { name: 'alphaMasking', pattern: /alpha/i },
  { name: 'proceduralTextures', pattern: /procedural/i },
  { name: 'pcssSoftShadows', pattern: /pcss|softshadow/i },
  { name: 'ambientOcclusion', pattern: /ambient|ssao|\bao\b/i },
  { name: 'planarReflection', pattern: /planar/i },
  { name: 'flowMap', pattern: /flow/i },
  { name: 'particleSystem', pattern: /particle|mist|spray/i },
  { name: 'volumetricLighting', pattern: /volumetric/i },
  { name: 'bloom', pattern: /bloom/i }
];

function attachRuntimeMonitors(page) {
  const consoleErrors = [];
  const pageErrors = [];
  const failedRequests = [];
  const externalRequests = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', (err) => {
    pageErrors.push(String(err?.message || err));
  });

  page.on('requestfailed', (req) => {
    failedRequests.push(`${req.method()} ${req.url()} (${req.failure()?.errorText || 'failed'})`);
  });

  page.on('request', (req) => {
    const url = req.url();
    if (
      !url.startsWith('http://localhost:4173') &&
      !url.startsWith('http://127.0.0.1:4173') &&
      !url.startsWith('data:') &&
      !url.startsWith('blob:')
    ) {
      externalRequests.push(url);
    }
  });

  page.on('response', (res) => {
    if (res.status() >= 400) {
      failedRequests.push(`HTTP ${res.status()} ${res.url()}`);
    }
  });

  return {
    assertClean() {
      expect(consoleErrors, `Unexpected console.error: ${consoleErrors.join('; ')}`).toEqual([]);
      expect(pageErrors, `Unexpected pageerror: ${pageErrors.join('; ')}`).toEqual([]);
      expect(failedRequests, `Failed HTTP/network requests: ${failedRequests.join('; ')}`).toEqual([]);
      expect(externalRequests, `Unexpected external CDN requests: ${externalRequests.join('; ')}`).toEqual([]);
    }
  };
}

async function openAppAndAwaitReady(page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(
    () =>
      Boolean(window.__PLANT_DEBUG__) &&
      Boolean(document.querySelector('#viewer-container canvas')) &&
      window.__PLANT_DEBUG__.getSceneInfo().meshCount > 0,
    null,
    { polling: 200, timeout: 25_000 }
  );
  // Wait for two animation frames so initial render, labels, and postprocessing settle
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve))
      )
  );
}

async function assertNoPlaceholdersInVisibleWorkspace(page, scopeSelector = 'body') {
  const result = await page.evaluate((sel) => {
    const root = document.querySelector(sel) || document.body;
    const fullText = root.innerText || '';
    const badTokens = [];
    const tokenMatches = fullText.match(/\b(N\/A|TBD|NaN|Infinity)\b/gi);
    if (tokenMatches) {
      badTokens.push(...tokenMatches);
    }

    const leafSelectors = 'td, th, [data-kpi-value], [data-tag-value], .kpi-value, .tag-value, .metric-value, .scada-val, .hmi-val';
    const placeholderCells = [];
    for (const el of root.querySelectorAll(leafSelectors)) {
      const style = window.getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const txt = (el.textContent || '').trim();
      if (/^(?:—|--|–|\.\.\.|N\/A|TBD|NaN|Infinity)$/i.test(txt)) {
        placeholderCells.push(`${el.tagName}:${txt}`);
      }
    }

    // Also scan visible leaf elements for standalone placeholder dashes
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent) continue;
      const style = window.getComputedStyle(parent);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const trimmed = node.nodeValue.trim();
      if (/^(?:—|--|–)$/.test(trimmed) && parent.children.length === 0) {
        placeholderCells.push(`${parent.tagName}:${trimmed}`);
      }
    }

    return { badTokens, placeholderCells };
  }, scopeSelector);

  expect(result.badTokens, `Found placeholder/invalid tokens: ${result.badTokens.join(', ')}`).toEqual([]);
  expect(result.placeholderCells, `Found placeholder dash/empty cells: ${result.placeholderCells.join(', ')}`).toEqual([]);
}

test.describe('PWR Nuclear Plant Digital Twin — Black-Box Acceptance Suite (M4)', () => {
  test('R1: Control Room setup, 4 workspaces, 12 scenes, 8 camera presets & smoothness telemetry', async ({ page }) => {
    const monitors = attachRuntimeMonitors(page);
    await openAppAndAwaitReady(page);

    // WebGL fallback must stay hidden and canvas must be active
    await expect(page.locator('#webgl-fallback')).toBeHidden();
    const canvasBox = await page.locator('#viewer-container canvas').boundingBox();
    expect(canvasBox).not.toBeNull();
    expect(canvasBox.width).toBeGreaterThan(300);
    expect(canvasBox.height).toBeGreaterThan(200);

    const initialInfo = await page.evaluate(() => window.__PLANT_DEBUG__.getSceneInfo());
    expect(initialInfo.sceneId).toBe('plant');
    expect(initialInfo.meshCount).toBeGreaterThan(10);
    expect(initialInfo.triangleCount).toBeGreaterThan(500);
    expect(initialInfo.drawCalls).toBeGreaterThan(0);

    // Switch cleanly across all 4 Control Room workspaces
    for (const mode of ALL_WORKSPACES) {
      const activeMode = await page.evaluate((m) => window.__PLANT_DEBUG__.setWorkspace(m), mode);
      expect(activeMode).toBe(mode);
      const state = await page.evaluate(() => window.__PLANT_DEBUG__.getState());
      expect(state.mcrWorkspace).toBe(mode);
      await page.waitForTimeout(150);
    }
    await page.evaluate(() => window.__PLANT_DEBUG__.setWorkspace('3d'));

    // Load all 12 3D scenes without errors
    for (const sceneId of ALL_SCENE_IDS) {
      const loaded = await page.evaluate((id) => window.__PLANT_DEBUG__.loadScene(id), sceneId);
      expect(loaded).toBe(sceneId);
      const info = await page.evaluate(() => window.__PLANT_DEBUG__.getSceneInfo());
      expect(info.sceneId).toBe(sceneId);
      expect(info.meshCount).toBeGreaterThan(0);
      expect(info.triangleCount).toBeGreaterThan(0);
    }

    // Return to complete plant and cycle all 8 camera presets
    await page.evaluate(() => window.__PLANT_DEBUG__.loadScene('plant'));
    for (const presetId of ALL_CAMERA_PRESETS) {
      const ok = await page.evaluate((id) => window.__PLANT_DEBUG__.setCameraPreset(id), presetId);
      expect(ok).toBe(true);
      const state = await page.evaluate(() => window.__PLANT_DEBUG__.getState());
      expect(state.activeCameraPreset).toBe(presetId);
      await page.waitForTimeout(120);
    }

    // Smoothness telemetry: measure rAF frame deltas over ~2 seconds during camera orbit
    await page.evaluate(() => window.__PLANT_DEBUG__.setCameraPreset('iso'));
    const cx = canvasBox.x + canvasBox.width * 0.5;
    const cy = canvasBox.y + canvasBox.height * 0.5;

    const rafTelemetryPromise = page.evaluate(
      () =>
        new Promise((resolve) => {
          const deltas = [];
          let last = performance.now();
          const start = last;
          function tick(now) {
            deltas.push(now - last);
            last = now;
            if (now - start >= 2000) {
              const sorted = [...deltas].sort((a, b) => a - b);
              const medianDeltaMs = sorted[Math.floor(sorted.length / 2)] || 0;
              const maxDeltaMs = sorted[sorted.length - 1] || 0;
              resolve({ frameCount: deltas.length, medianDeltaMs, maxDeltaMs });
            } else {
              requestAnimationFrame(tick);
            }
          }
          requestAnimationFrame(tick);
        })
    );

    await page.mouse.move(cx, cy);
    await page.mouse.down();
    await page.mouse.move(cx + 140, cy - 35, { steps: 14 });
    await page.mouse.move(cx - 80, cy + 25, { steps: 14 });
    await page.mouse.up();

    const rafTelemetry = await rafTelemetryPromise;
    // Software SwiftShader CPU rasterizer renders 211k tris + 5 post passes at ~330ms/frame;
    // hardware WebGL runs at 60fps. Verify no frame stalls (>600ms) and steady rAF progression.
    expect(rafTelemetry.frameCount).toBeGreaterThanOrEqual(5);
    expect(rafTelemetry.maxDeltaMs).toBeLessThan(600);
    expect(rafTelemetry.medianDeltaMs).toBeLessThan(450);

    monitors.assertClean();
  });

  test('R2: All 11 rendering techniques active, flow animation advances, and visual audit screenshots captured', async ({ page }) => {
    const monitors = attachRuntimeMonitors(page);
    fs.mkdirSync(AUDIT_SCREENSHOT_DIR, { recursive: true });

    await openAppAndAwaitReady(page);
    await page.waitForTimeout(300);

    const audit1 = await page.evaluate(() => window.__PLANT_DEBUG__.getRenderingAudit());
    expect(audit1).not.toBeNull();
    expect(typeof audit1).toBe('object');

    // Explicit PCSS contract from SPEC.md
    expect(audit1.pcssSoftShadows?.active).toBe(true);
    if (typeof audit1.pcssSoftShadows?.shadowChunkPatched === 'boolean') {
      expect(audit1.pcssSoftShadows.shadowChunkPatched).toBe(true);
    }

    // Verify all 11 rendering techniques are present and active with non-zero counts/uniforms
    const entries = Object.entries(audit1).filter(
      ([, val]) => val && typeof val === 'object' && typeof val.active === 'boolean'
    );
    expect(entries.length).toBeGreaterThanOrEqual(11);

    for (const tech of REQUIRED_RENDER_TECHNIQUES) {
      const matched = entries.find(([key]) => tech.pattern.test(key));
      expect(matched, `Missing rendering audit entry for ${tech.name}`).toBeDefined();
      const [matchedKey, matchedVal] = matched;
      expect(matchedVal.active, `Rendering technique ${matchedKey} is not active`).toBe(true);

      // Verify numeric count/uniform indicators on each active technique are > 0 when present
      const numericKeys = Object.entries(matchedVal).filter(
        ([k, v]) => typeof v === 'number' && !/time|bias/i.test(k)
      );
      if (numericKeys.length > 0) {
        const hasPositive = numericKeys.some(([, v]) => v > 0);
        expect(hasPositive, `Technique ${matchedKey} had no positive counts/uniforms`).toBe(true);
      }
    }

    // Verify flow map time advances over time
    const extractFlowTime = (audit) => {
      const flowEntry = Object.entries(audit).find(([k]) => /flow/i.test(k));
      const flowObj = flowEntry?.[1];
      if (!flowObj || typeof flowObj !== 'object') return null;
      const val = flowObj.time ?? flowObj.uTime ?? flowObj.currentTime;
      return typeof val === 'number' ? val : null;
    };

    const flowTime1 = extractFlowTime(audit1);
    expect(flowTime1).not.toBeNull();
    await page.waitForTimeout(650);
    const audit2 = await page.evaluate(() => window.__PLANT_DEBUG__.getRenderingAudit());
    const flowTime2 = extractFlowTime(audit2);
    expect(flowTime2).not.toBeNull();
    expect(flowTime2).toBeGreaterThan(flowTime1);

    // Helper to fly camera and capture high-resolution PNG into audit-screenshots/
    const capture3DShot = async (filename, actionFn) => {
      await actionFn();
      await page.waitForTimeout(900);
      await page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve))
          )
      );
      const outPath = path.join(AUDIT_SCREENSHOT_DIR, filename);
      await page.screenshot({ path: outPath, type: 'png' });
      const stat = fs.statSync(outPath);
      expect(stat.size).toBeGreaterThan(5000);
    };

    // 1. Overview 3D Control Room
    await capture3DShot('01-overview-3d-control-room.png', () =>
      page.evaluate(() => {
        window.__PLANT_DEBUG__.setWorkspace('3d');
        window.__PLANT_DEBUG__.setCameraPreset('overview');
      })
    );

    // 2. Rock displacement cracks + fractal verge trees + alpha-masked foliage + procedural wood/bark/moss
    await capture3DShot('02-rock-trees-foliage-procedural.png', () =>
      page.evaluate(() => {
        window.__PLANT_DEBUG__.flyTo([-8, 7.5, 34], [-6, 2.5, 24]);
      })
    );

    // 3. Railings PCSS soft shadows onto decks + ambient occlusion
    await capture3DShot('03-railings-pcss-ao.png', () =>
      page.evaluate(() => {
        window.__PLANT_DEBUG__.flyTo([-7, 14.5, 14], [-18, 7.5, 0]);
      })
    );

    // 4. Cooling basin planar reflection + flow map ripples/foam + mist/spray particles
    await capture3DShot('04-cooling-basin-reflection-flow-particles.png', () =>
      page.evaluate(() => {
        window.__PLANT_DEBUG__.flyTo([45, 7.5, 14], [32, 2.2, -1]);
      })
    );

    // 5. Site lanterns bloom glow + volumetric haze
    await capture3DShot('05-lanterns-bloom-volumetric.png', () =>
      page.evaluate(() => {
        window.__PLANT_DEBUG__.flyTo([-4, 11, 29], [4, 4.5, 12]);
      })
    );

    // 6. SCADA P&ID view
    await capture3DShot('06-scada-pid-view.png', () =>
      page.evaluate(() => window.__PLANT_DEBUG__.setWorkspace('scada'))
    );

    // 7. HMI Console view
    await capture3DShot('07-hmi-console-view.png', () =>
      page.evaluate(() => window.__PLANT_DEBUG__.setWorkspace('hmi'))
    );

    // 8. Analytics & KPI view
    await capture3DShot('08-analytics-kpi-view.png', () =>
      page.evaluate(() => window.__PLANT_DEBUG__.setWorkspace('analytics'))
    );

    monitors.assertClean();
  });

  test('R3: Equipment interaction never opens popups, labels are compact/non-overlapping, and toggle works', async ({ page }) => {
    const monitors = attachRuntimeMonitors(page);
    await openAppAndAwaitReady(page);
    await page.evaluate(() => {
      window.__PLANT_DEBUG__.setWorkspace('3d');
      window.__PLANT_DEBUG__.setCameraPreset('iso');
    });
    await page.waitForTimeout(800);

    // Verify popup DOM elements do not exist
    const initialPopupState = await page.evaluate(() => window.__PLANT_DEBUG__.getPopupState());
    expect(initialPopupState.hasInfoPanelDom).toBe(false);
    expect(initialPopupState.openPopupsCount).toBe(0);
    await expect(page.locator('#info-panel, .equipment-popup-modal, [role="dialog"]')).toHaveCount(0);

    // Verify label metrics: visible, non-overlapping, compact callout sizing
    const labelMetrics = await page.evaluate(() => window.__PLANT_DEBUG__.getLabelMetrics());
    expect(labelMetrics.labelsVisible).toBe(true);
    expect(labelMetrics.visibleLabels).toBeGreaterThan(0);
    expect(labelMetrics.overlapCount).toBe(0);

    for (const item of labelMetrics.items) {
      expect(item.height, `Label "${item.text}" height too tall`).toBeLessThanOrEqual(28);
      expect(item.width, `Label "${item.text}" width too wide`).toBeLessThanOrEqual(170);
      expect(item.width).toBeGreaterThan(20);
      expect(item.height).toBeGreaterThan(10);
    }

    // Verify zero overlap between visible labels and [data-hud-obstacle] elements
    const hudOverlapCount = await page.evaluate(() => {
      const obstacles = [...document.querySelectorAll('[data-hud-obstacle]')]
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width > 0 && r.height > 0);
      const labels = [...document.querySelectorAll('#labels-layer > *')]
        .filter((el) => window.getComputedStyle(el).display !== 'none')
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width > 0 && r.height > 0);

      let overlaps = 0;
      for (const lbl of labels) {
        for (const obs of obstacles) {
          const separated =
            lbl.right <= obs.left ||
            lbl.left >= obs.right ||
            lbl.bottom <= obs.top ||
            lbl.top >= obs.bottom;
          if (!separated) overlaps++;
        }
      }
      return overlaps;
    });
    expect(hudOverlapCount).toBe(0);

    // Click multiple visible equipment labels / canvas points and verify zero popups open
    const clickTargets = labelMetrics.items.slice(0, 3);
    for (const target of clickTargets) {
      const tx = target.x + target.width / 2;
      const ty = target.y + target.height / 2;
      await page.mouse.click(tx, ty);
      await page.waitForTimeout(150);

      const popupAfter = await page.evaluate(() => window.__PLANT_DEBUG__.getPopupState());
      expect(popupAfter.hasInfoPanelDom).toBe(false);
      expect(popupAfter.openPopupsCount).toBe(0);
      await expect(page.locator('#info-panel, .equipment-popup-modal, [role="dialog"]')).toHaveCount(0);

      const stateAfter = await page.evaluate(() => window.__PLANT_DEBUG__.getState());
      expect(stateAfter.selectedComponentId).not.toBeNull();
    }

    // Also click directly on 3D canvas regions (avoiding HUD obstacles) and verify no popup opens
    const canvasRect = await page.locator('#viewer-container canvas').boundingBox();
    const safeCanvasPoints = [
      [canvasRect.x + canvasRect.width * 0.42, canvasRect.y + canvasRect.height * 0.52],
      [canvasRect.x + canvasRect.width * 0.58, canvasRect.y + canvasRect.height * 0.48]
    ];
    for (const [px, py] of safeCanvasPoints) {
      await page.mouse.click(px, py);
      await page.waitForTimeout(120);
      const popupState = await page.evaluate(() => window.__PLANT_DEBUG__.getPopupState());
      expect(popupState.openPopupsCount).toBe(0);
      expect(popupState.hasInfoPanelDom).toBe(false);
    }

    // Click an unobstructed empty sky point on the canvas to verify deselection without popup
    const emptySkyPoint = await page.evaluate(() => {
      const canvas = document.querySelector('#viewer-container canvas');
      const rect = canvas.getBoundingClientRect();
      const obstacles = [...document.querySelectorAll('[data-hud-obstacle], #labels-layer > *')]
        .filter((el) => window.getComputedStyle(el).display !== 'none')
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width > 0 && r.height > 0);

      for (let py = rect.top + 70; py < rect.top + rect.height * 0.3; py += 16) {
        for (let px = rect.left + 80; px < rect.right - 80; px += 40) {
          const hitObstacle = obstacles.some(
            (r) => px >= r.left - 8 && px <= r.right + 8 && py >= r.top - 8 && py <= r.bottom + 8
          );
          if (!hitObstacle) return { x: px, y: py };
        }
      }
      return { x: rect.left + rect.width * 0.5, y: rect.top + 80 };
    });
    await page.mouse.click(emptySkyPoint.x, emptySkyPoint.y);
    await page.waitForTimeout(150);
    const deselectedState = await page.evaluate(() => window.__PLANT_DEBUG__.getState());
    const deselectedPopup = await page.evaluate(() => window.__PLANT_DEBUG__.getPopupState());
    expect(deselectedState.selectedComponentId).toBeNull();
    expect(deselectedPopup.openPopupsCount).toBe(0);

    // Toggle labels OFF and ON via #btn-toggle-labels preserving active filter
    const filterSelect = page.locator('#label-filter');
    if (await filterSelect.count()) {
      await filterSelect.selectOption('primary');
      await page.waitForTimeout(150);
    }
    const beforeFilter = (await page.evaluate(() => window.__PLANT_DEBUG__.getLabelMetrics())).labelFilter;
    const toggleBtn = page.locator('#btn-toggle-labels');
    await expect(toggleBtn).toBeVisible();

    await toggleBtn.click();
    await page.waitForTimeout(150);
    const offMetrics = await page.evaluate(() => window.__PLANT_DEBUG__.getLabelMetrics());
    expect(offMetrics.labelsVisible).toBe(false);
    expect(offMetrics.visibleLabels).toBe(0);

    await toggleBtn.click();
    await page.waitForTimeout(200);
    const onMetrics = await page.evaluate(() => window.__PLANT_DEBUG__.getLabelMetrics());
    expect(onMetrics.labelsVisible).toBe(true);
    expect(onMetrics.visibleLabels).toBeGreaterThan(0);
    expect(onMetrics.labelFilter).toBe(beforeFilter);

    if (await filterSelect.count()) {
      await filterSelect.selectOption('all');
      await page.waitForTimeout(150);
    }

    // Toggle labels OFF and ON via 'L' keyboard shortcut
    await page.locator('#viewer-container canvas').click({ position: { x: 20, y: 20 }, force: true });
    await page.keyboard.press('l');
    await page.waitForTimeout(150);
    const keyOffMetrics = await page.evaluate(() => window.__PLANT_DEBUG__.getLabelMetrics());
    expect(keyOffMetrics.labelsVisible).toBe(false);
    expect(keyOffMetrics.visibleLabels).toBe(0);

    await page.keyboard.press('l');
    await page.waitForTimeout(200);
    const keyOnMetrics = await page.evaluate(() => window.__PLANT_DEBUG__.getLabelMetrics());
    expect(keyOnMetrics.labelsVisible).toBe(true);
    expect(keyOnMetrics.visibleLabels).toBeGreaterThan(0);

    // Regression check: Sub-scene unique label texts for 'cooling-tower' and 'reactor-building'
    for (const subSceneId of ['cooling-tower', 'reactor-building']) {
      await page.evaluate((id) => window.__PLANT_DEBUG__.loadScene(id), subSceneId);
      await page.waitForTimeout(250);
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      );
      const visibleTexts = await page.evaluate(() =>
        [...document.querySelectorAll('#labels-layer .scene-label')]
          .filter((el) => window.getComputedStyle(el).display !== 'none')
          .map((el) => (el.innerText || el.textContent || '').replace(/\s+/g, ' ').trim())
      );
      expect(visibleTexts.length, `Expected visible labels in ${subSceneId}`).toBeGreaterThan(0);
      expect(
        new Set(visibleTexts).size,
        `Duplicate label texts in ${subSceneId}: ${visibleTexts.join(' | ')}`
      ).toBe(visibleTexts.length);

      if (subSceneId === 'cooling-tower') {
        const coolingCount = visibleTexts.filter((t) => /Cooling Tower/i.test(t)).length;
        expect(coolingCount, `Duplicate Cooling Tower labels: ${visibleTexts.join(' | ')}`).toBeLessThanOrEqual(1);
        expect(
          visibleTexts.some((t) => /Turbine Hall/i.test(t)),
          `Unexpected Turbine Hall label in cooling-tower: ${visibleTexts.join(' | ')}`
        ).toBe(false);
      }
    }

    monitors.assertClean();
  });

  test('R4: Full-plant simulation telemetry, HMI drills, SCADA P&ID & Analytics/KPI page', async ({ page }) => {
    const monitors = attachRuntimeMonitors(page);
    await openAppAndAwaitReady(page);

    // Verify all 6 subsystems have finite, populated values and advance over time
    const sim1 = await page.evaluate(() => window.__PLANT_DEBUG__.getSimulation());
    for (const [subsystem, fields] of Object.entries(SUBSYSTEM_FIELDS)) {
      for (const field of fields) {
        const val = sim1.data[field];
        expect(
          typeof val === 'number' && Number.isFinite(val),
          `${subsystem}.${field} must be finite number, got ${val}`
        ).toBe(true);
      }
    }

    await page.waitForTimeout(1200);
    const sim2 = await page.evaluate(() => window.__PLANT_DEBUG__.getSimulation());
    expect(sim2.data.simTime).toBeGreaterThan(sim1.data.simTime);
    expect(sim2.data.cumulativeMWh).toBeGreaterThan(sim1.data.cumulativeMWh);

    // Verify SCADA workspace covers all 6 subsystems with zero placeholders
    await page.evaluate(() => window.__PLANT_DEBUG__.setWorkspace('scada'));
    await page.waitForTimeout(300);
    const scadaText = await page.evaluate(() => document.body.innerText);
    expect(scadaText).toMatch(/primary|reactor/i);
    expect(scadaText).toMatch(/turbine|secondary/i);
    expect(scadaText).toMatch(/cooling/i);
    expect(scadaText).toMatch(/containment/i);
    expect(scadaText).toMatch(/aux|cvcs|switchyard|400\s*kV/i);
    await assertNoPlaceholdersInVisibleWorkspace(page);

    // Switch to HMI workspace and trigger 65% Load-Follow + Reactor SCRAM + Reset
    await page.evaluate(() => window.__PLANT_DEBUG__.setWorkspace('hmi'));
    await page.waitForTimeout(250);
    await assertNoPlaceholdersInVisibleWorkspace(page);

    const loadFollowBtn = page.getByRole('button', { name: /65%\s*Load[-\s]?Follow/i });
    await expect(loadFollowBtn).toBeVisible();
    await loadFollowBtn.click();
    await page.waitForTimeout(1400);

    const simLoadFollow = await page.evaluate(() => window.__PLANT_DEBUG__.getSimulation());
    expect(simLoadFollow.data.scenarioId).toBe('load-follow');
    expect(simLoadFollow.data.thermalPowerMW).toBeLessThan(3050);

    // Trigger SCRAM and verify zero placeholder strings even at 0% / SCRAM state
    const scramBtn = page.getByRole('button', { name: /Reactor\s*SCRAM|SCRAM/i }).first();
    await expect(scramBtn).toBeVisible();
    await scramBtn.click();
    await page.waitForTimeout(1100);

    const simScram = await page.evaluate(() => window.__PLANT_DEBUG__.getSimulation());
    expect(simScram.data.scramActive).toBe(true);
    expect(simScram.data.gridBreakerClosed).toBe(false);
    await assertNoPlaceholdersInVisibleWorkspace(page);

    // Verify SCADA updates under SCRAM cleanly with zero placeholders
    await page.evaluate(() => window.__PLANT_DEBUG__.setWorkspace('scada'));
    await page.waitForTimeout(250);
    await assertNoPlaceholdersInVisibleWorkspace(page);

    // Restore 100% Base-Load via HMI before inspecting Analytics & KPI page
    await page.evaluate(() => window.__PLANT_DEBUG__.setWorkspace('hmi'));
    await page.waitForTimeout(200);
    const baseLoadBtn = page.getByRole('button', { name: /100%\s*Base[-\s]?Load/i });
    await expect(baseLoadBtn).toBeVisible();
    await baseLoadBtn.click();
    await page.waitForTimeout(900);

    const simRestored = await page.evaluate(() => window.__PLANT_DEBUG__.getSimulation());
    expect(simRestored.data.scramActive).toBe(false);
    expect(simRestored.data.thermalPowerMW).toBeGreaterThan(2900);
    expect(simRestored.data.edgAStatus).toBe('STANDBY');
    expect(simRestored.data.edgBStatus).toBe('STANDBY');

    // Navigate to Analytics & KPI page
    await page.evaluate(() => window.__PLANT_DEBUG__.setWorkspace('analytics'));
    await page.waitForTimeout(450);
    await assertNoPlaceholdersInVisibleWorkspace(page);

    const analyticsAudit = await page.evaluate(() => {
      const kpiCards = document.querySelectorAll('[data-kpi-card], .kpi-card');
      const canvases = [...document.querySelectorAll('canvas')].filter((c) => {
        const rect = c.getBoundingClientRect();
        const style = window.getComputedStyle(c);
        return (
          style.display !== 'none' &&
          style.visibility !== 'hidden' &&
          rect.width >= 100 &&
          rect.height >= 80 &&
          c.closest('#viewer-container') === null
        );
      });

      const canvasStatus = canvases.map((c) => {
        const ctx = c.getContext('2d');
        if (!ctx) return { width: c.width, height: c.height, nonBlank: false };
        const img = ctx.getImageData(0, 0, c.width, c.height).data;
        let firstR = img[0];
        let firstG = img[1];
        let firstB = img[2];
        let firstA = img[3];
        let hasVariance = false;
        let hasDrawnPixels = false;
        for (let i = 0; i < img.length; i += 16) {
          if (img[i + 3] > 0) hasDrawnPixels = true;
          if (
            img[i] !== firstR ||
            img[i + 1] !== firstG ||
            img[i + 2] !== firstB ||
            img[i + 3] !== firstA
          ) {
            hasVariance = true;
            break;
          }
        }
        return { width: c.width, height: c.height, nonBlank: hasDrawnPixels && hasVariance };
      });

      const tableRows = document.querySelectorAll('table tbody tr');
      const bodyText = document.body.innerText;

      return {
        kpiCount: kpiCards.length,
        chartCount: canvasStatus.length,
        nonBlankCharts: canvasStatus.filter((c) => c.nonBlank).length,
        tableRowCount: tableRows.length,
        hasEnergyBalance: /energy balance|rankine|heat rejected/i.test(bodyText),
        hasSoeLog: /sequence of events|soe/i.test(bodyText)
      };
    });

    expect(analyticsAudit.kpiCount).toBeGreaterThanOrEqual(8);
    expect(analyticsAudit.chartCount).toBeGreaterThanOrEqual(3);
    expect(analyticsAudit.nonBlankCharts).toBeGreaterThanOrEqual(3);
    expect(analyticsAudit.tableRowCount).toBeGreaterThanOrEqual(6);
    expect(analyticsAudit.hasEnergyBalance).toBe(true);
    expect(analyticsAudit.hasSoeLog).toBe(true);

    monitors.assertClean();
  });
});
