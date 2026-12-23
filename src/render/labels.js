import * as THREE from 'three';
import { AppStore } from '../sim/store.js';
import { SYSTEM_COLORS, COMPONENT_CATALOG } from '../sim/data.js';

const CANDIDATE_OFFSETS = [
  [0, 0],
  [0, -28],
  [0, 28],
  [-68, -24],
  [68, -24],
  [-68, 24],
  [68, 24],
  [0, -56],
  [0, 56]
];

const LABEL_MARGIN = 6;
const VIEWPORT_PAD = 10;

function rectsOverlap(a, b, pad = 0) {
  return !(
    a.right + pad <= b.left ||
    a.left >= b.right + pad ||
    a.bottom + pad <= b.top ||
    a.top >= b.bottom + pad
  );
}

export const LabelManager = {
  container: null,
  elements: [],
  onLabelClick: null,
  _projVec: new THREE.Vector3(),
  _candidates: [],
  _obstacles: [],
  _placed: [],
  _lastLabelsVisible: true,
  _lastLabelFilter: 'all',

  init(containerEl, onClickCb) {
    this.container = containerEl;
    this.onLabelClick = onClickCb;
  },

  setLabels(labelDefs) {
    if (!this.container) return;
    this.container.innerHTML = '';
    this.elements = [];

    for (const def of labelDefs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scene-label';
      btn.dataset.labelId = def.id;
      btn.dataset.componentId = def.componentId || '';
      btn.dataset.system = def.system || 'structural';

      const sysColor = (SYSTEM_COLORS[def.system] || SYSTEM_COLORS.structural).hex;
      const dot = document.createElement('span');
      dot.className = 'label-dot';
      dot.style.background = sysColor;

      const cat = COMPONENT_CATALOG[def.componentId];
      const nameText = def.shortTitle || def.title || (cat ? cat.shortLabel : def.id);
      const nameSpan = document.createElement('span');
      nameSpan.className = 'label-text';
      nameSpan.textContent = nameText;

      const statSpan = document.createElement('span');
      statSpan.className = 'label-metric';
      statSpan.textContent = '';

      btn.append(dot, nameSpan, statSpan);
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.onLabelClick) this.onLabelClick(def);
      });

      // Keep temporarily inline-flex to pre-measure exact layout box before hiding
      btn.style.display = 'inline-flex';
      btn.style.visibility = 'hidden';
      this.container.appendChild(btn);

      const width = Math.max(64, Math.min(168, btn.offsetWidth || 110));
      const height = Math.max(20, Math.min(28, btn.offsetHeight || 22));
      btn.style.display = 'none';
      btn.style.visibility = 'visible';

      this.elements.push({
        def,
        el: btn,
        nameSpan,
        statSpan,
        lastStatText: '',
        width,
        height,
        x: 0,
        y: 0,
        visible: false
      });
    }
  },

  _getCompactStat(componentId, sim) {
    if (!sim) return '';
    switch (componentId) {
      case 'reactor-building': return `${sim.containmentPressureKPa.toFixed(0)}kPa`;
      case 'reactor': return `${sim.primaryHotTempC.toFixed(0)}°C`;
      case 'fuel-assembly': return `${sim.neutronFluxPct.toFixed(0)}%`;
      case 'steam-generator': return `${sim.steamPressureMPa.toFixed(1)}MPa`;
      case 'pressurizer': return `${sim.primaryPressureMPa.toFixed(1)}MPa`;
      case 'rcp': return `${sim.rcp1Rpm}rpm`;
      case 'turbine-hall': return `${sim.condenserPressureKPa.toFixed(1)}kPa`;
      case 'steam-turbine': return `${sim.turbineRpm}rpm`;
      case 'generator': return `${sim.electricalPowerMW}MW`;
      case 'msr': return `${sim.msrReheatTempC.toFixed(0)}°C`;
      case 'cooling-tower': return `${sim.coolingOutletTempC.toFixed(0)}°C`;
      case 'auxiliary': return `${sim.boronPpm}ppm`;
      case 'switchyard': return `${sim.gridVoltageKV.toFixed(0)}kV`;
      default: return '';
    }
  },

  update(camera, width, height, state, sim = null) {
    if (!this.container) return;
    this._lastArgs = { camera, width, height, sim };

    const labelsVisible = state.labelsVisible !== false;
    const workspaceOk = !state.mcrWorkspace || state.mcrWorkspace === '3d';
    const labelFilter = state.labelFilter || 'all';
    const selectedId = state.selectedComponentId || null;

    this._lastLabelsVisible = labelsVisible;
    this._lastLabelFilter = labelFilter;

    if (!labelsVisible || !workspaceOk || width < 40 || height < 40) {
      for (const item of this.elements) {
        if (item.visible || item.el.style.display !== 'none') {
          item.el.style.display = 'none';
          item.visible = false;
        }
      }
      return;
    }

    // Query all HUD obstacle elements (marked with [data-hud-obstacle])
    this._obstacles.length = 0;
    const containerRect = this.container.getBoundingClientRect();
    const obsNodes = document.querySelectorAll('[data-hud-obstacle]');
    for (let i = 0; i < obsNodes.length; i++) {
      const node = obsNodes[i];
      if (node.classList.contains('hidden')) continue;
      const r = node.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) continue;
      this._obstacles.push({
        left: r.left - containerRect.left,
        top: r.top - containerRect.top,
        right: r.right - containerRect.left,
        bottom: r.bottom - containerRect.top
      });
    }

    // Project and filter candidates
    this._candidates.length = 0;
    for (const item of this.elements) {
      const { def, el } = item;

      let show = true;
      if (labelFilter === 'selected') {
        show = def.componentId === selectedId;
      } else if (labelFilter !== 'all') {
        if (labelFilter === 'safety') {
          show = def.system === 'safety' || def.componentId === 'reactor-building';
        } else {
          show = def.system === labelFilter;
        }
      }

      if (!show) {
        if (item.visible || el.style.display !== 'none') {
          el.style.display = 'none';
          item.visible = false;
        }
        continue;
      }

      // Dirty-check compact telemetry update & re-measure only when changed
      const statText = this._getCompactStat(def.componentId, sim);
      if (statText !== item.lastStatText) {
        item.lastStatText = statText;
        item.statSpan.textContent = statText ? `· ${statText}` : '';
        // Measure if already visible; otherwise estimate or measure cleanly
        if (item.visible) {
          item.width = Math.max(64, Math.min(168, el.offsetWidth || item.width));
          item.height = Math.max(20, Math.min(28, el.offsetHeight || item.height));
        } else {
          // Deterministic width adjustment without forcing hidden->flex reflow flicker
          const baseChars = (item.nameSpan.textContent.length + item.statSpan.textContent.length);
          item.width = Math.max(68, Math.min(168, Math.round(baseChars * 6.4 + 26)));
        }
      }

      this._projVec.copy(def.pos);
      if (def.followObj && def.followBase) {
        this._projVec.add(def.followObj.position).sub(def.followBase);
      }
      const proj = this._projVec.project(camera);
      if (proj.z > 1 || proj.z < -1 || proj.x < -1.02 || proj.x > 1.02 || proj.y < -1.02 || proj.y > 1.02) {
        if (item.visible || el.style.display !== 'none') {
          el.style.display = 'none';
          item.visible = false;
        }
        continue;
      }

      const sx = (proj.x * 0.5 + 0.5) * width;
      const sy = (-proj.y * 0.5 + 0.5) * height;
      const isSelected = def.componentId === selectedId;

      this._candidates.push({
        item,
        sx,
        sy,
        depth: proj.z,
        isSelected
      });
    }

    // Priority sort: selected label first, then closest to camera
    this._candidates.sort((a, b) => {
      if (a.isSelected !== b.isSelected) return a.isSelected ? -1 : 1;
      return a.depth - b.depth;
    });

    this._placed.length = 0;

    for (const cand of this._candidates) {
      const { item, sx, sy, isSelected } = cand;
      const halfW = item.width * 0.5;
      const halfH = item.height * 0.5;
      let chosenSlot = null;

      for (let oi = 0; oi < CANDIDATE_OFFSETS.length; oi++) {
        const cx = sx + CANDIDATE_OFFSETS[oi][0];
        const cy = sy + CANDIDATE_OFFSETS[oi][1];

        const box = {
          left: cx - halfW,
          right: cx + halfW,
          top: cy - halfH,
          bottom: cy + halfH
        };

        // Keep strictly within safe viewport bounds
        if (
          box.left < VIEWPORT_PAD ||
          box.right > width - VIEWPORT_PAD ||
          box.top < VIEWPORT_PAD ||
          box.bottom > height - VIEWPORT_PAD
        ) {
          continue;
        }

        let blocked = false;
        for (let hi = 0; hi < this._obstacles.length; hi++) {
          if (rectsOverlap(box, this._obstacles[hi], LABEL_MARGIN)) {
            blocked = true;
            break;
          }
        }
        if (blocked) continue;

        for (let pi = 0; pi < this._placed.length; pi++) {
          if (rectsOverlap(box, this._placed[pi], LABEL_MARGIN)) {
            blocked = true;
            break;
          }
        }
        if (!blocked) {
          chosenSlot = { cx, cy, box };
          break;
        }
      }

      if (!chosenSlot) {
        if (item.visible || item.el.style.display !== 'none') {
          item.el.style.display = 'none';
          item.visible = false;
        }
        continue;
      }

      this._placed.push(chosenSlot.box);
      item.x = chosenSlot.cx;
      item.y = chosenSlot.cy;
      item.visible = true;

      item.el.style.display = 'inline-flex';
      item.el.style.transform = `translate3d(${chosenSlot.cx.toFixed(1)}px, ${chosenSlot.cy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      item.el.classList.toggle('selected', isSelected);

      // Update measured dimensions once visible (avoid per-frame layout thrashing)
      if (!item._measured) {
        const mw = item.el.offsetWidth;
        const mh = item.el.offsetHeight;
        if (mw > 0 && mh > 0) {
          item.width = mw;
          item.height = mh;
          item._measured = true;
        }
      }
    }
  },

  setVisible(visible) {
    const next = !!visible;
    this._lastLabelsVisible = next;
    if (!next) {
      for (const item of this.elements) {
        if (item.visible || item.el.style.display !== 'none') {
          item.el.style.display = 'none';
          item.visible = false;
        }
      }
    } else if (this._lastArgs) {
      this.update(
        this._lastArgs.camera,
        this._lastArgs.width,
        this._lastArgs.height,
        { ...(AppStore.state || {}), labelsVisible: true },
        this._lastArgs.sim
      );
    }
  },

  setFilter(filter) {
    this._lastLabelFilter = filter || 'all';
    if (this._lastArgs) {
      this.update(
        this._lastArgs.camera,
        this._lastArgs.width,
        this._lastArgs.height,
        { ...(AppStore.state || {}), labelFilter: this._lastLabelFilter },
        this._lastArgs.sim
      );
    }
  },

  getMetrics() {
    const labelsVisible = AppStore.state ? AppStore.state.labelsVisible !== false : this._lastLabelsVisible;
    const labelFilter = AppStore.state ? (AppStore.state.labelFilter || 'all') : this._lastLabelFilter;
    const visibleItems = [];
    if (labelsVisible) {
      for (const item of this.elements) {
        if (item.visible && item.el.style.display !== 'none') {
          visibleItems.push({
            id: item.def.id,
            componentId: item.def.componentId,
            text: `${item.nameSpan.textContent}${item.statSpan.textContent ? ' ' + item.statSpan.textContent : ''}`,
            x: Math.round(item.x - item.width * 0.5),
            y: Math.round(item.y - item.height * 0.5),
            width: Math.round(item.width),
            height: Math.round(item.height)
          });
        }
      }
    }

    let overlapCount = 0;
    for (let i = 0; i < visibleItems.length; i++) {
      const a = visibleItems[i];
      const boxA = { left: a.x, top: a.y, right: a.x + a.width, bottom: a.y + a.height };
      for (let j = i + 1; j < visibleItems.length; j++) {
        const b = visibleItems[j];
        const boxB = { left: b.x, top: b.y, right: b.x + b.width, bottom: b.y + b.height };
        if (rectsOverlap(boxA, boxB, 0)) overlapCount++;
      }
    }

    return {
      labelsVisible,
      labelFilter,
      totalLabels: this.elements.length,
      visibleLabels: visibleItems.length,
      overlapCount,
      items: visibleItems
    };
  }
};
