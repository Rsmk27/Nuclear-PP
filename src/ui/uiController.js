// Control Room UI Controller
// Coordinates ControlRoomLayout, ScadaView, HmiConsole, AnalyticsView, AppStore, SimulationEngine, ViewerEngine, and LabelManager.
// Strict R3 compliance: Clicking equipment or labels NEVER opens any popup modal/drawer.

import { AppStore } from '../sim/store.js';
import { SimulationEngine, formatMetric } from '../sim/simulationEngine.js';
import { COMPONENT_CATALOG, SYSTEM_COLORS, SCENES, PLANT_VIEWPOINTS } from '../sim/data.js';
import { ViewerEngine } from '../render/viewer.js';
import { LabelManager } from '../render/labels.js';
import { ControlRoomLayout, svgIcon } from './controlRoomLayout.js';
import { ScadaView } from './scadaView.js';
import { HmiConsole } from './hmiConsole.js';
import { AnalyticsView } from './analyticsView.js';

export const UIController = {
  lastTelemetryAt: 0,
  initialized: false,

  init() {
    if (this.initialized) return;
    this.initialized = true;

    const slots = ControlRoomLayout.mount();
    if (slots) {
      ScadaView.mount(slots.scadaEl, (cid) => {
        this.selectComponent(cid);
        this.showToast(`Selected ${COMPONENT_CATALOG[cid]?.shortLabel || cid.toUpperCase()}`);
      });

      HmiConsole.mount(slots.hmiEl, {
        onSyncLoad: (pct) => this._syncQuickSlider(pct),
        onToast: (msg, type) => this.showToast(msg, type)
      });

      AnalyticsView.mount(slots.analyticsEl, () => {
        SimulationEngine.events = [];
        SimulationEngine.logEvent('OPER', 'SOE', 'Sequence of Events log cleared by operator.');
        AnalyticsView.lastSoeSeq = -1;
        AnalyticsView._renderSoe(SimulationEngine.events, SimulationEngine.eventSeq);
      });
    }

    this._bindControls();
    this._bindKeyboard();

    AppStore.subscribe((state) => this._syncUI(state));
    this._syncUI(AppStore.state);
    this.tickTelemetry(SimulationEngine.data, true);
  },

  _bindControls() {
    // Workspace Switcher
    document.querySelectorAll('[data-ws-mode]').forEach((btn) => {
      btn.addEventListener('click', () => this.setWorkspace(btn.dataset.wsMode));
    });

    // Clear selected equipment button
    document.getElementById('btn-clear-selected')?.addEventListener('click', () => {
      this.selectComponent(null);
    });

    // Acknowledge Alarms
    document.getElementById('btn-ack-alarms')?.addEventListener('click', () => {
      const count = SimulationEngine.acknowledgeAlarms();
      this.tickTelemetry(SimulationEngine.data, true);
      this.showToast(count > 0 ? `Acknowledged ${count} alarm(s)` : 'No unacknowledged alarms');
    });

    // 3D Toolbar Controls
    document.getElementById('btn-cutaway')?.addEventListener('click', () => this.toggleCutaway());
    document.getElementById('btn-explode')?.addEventListener('click', () => this.toggleExplode());
    document.getElementById('btn-flow')?.addEventListener('click', () => this.toggleFlow());

    document.getElementById('btn-toggle-labels')?.addEventListener('click', () => {
      this.toggleLabels();
    });

    document.getElementById('label-filter')?.addEventListener('change', (e) => {
      const filter = e.target.value;
      AppStore.set({ labelFilter: filter });
      if (typeof LabelManager.setFilter === 'function') {
        LabelManager.setFilter(filter);
      }
      this.showToast(`Label Filter: ${filter.toUpperCase()}`);
    });

    document.getElementById('btn-reset-camera')?.addEventListener('click', () => {
      this.resetCamera();
    });

    // Left Inspection Rail
    document.getElementById('btn-toggle-rail')?.addEventListener('click', () => {
      const rail = document.getElementById('mcr-left-rail');
      const btn = document.getElementById('btn-toggle-rail');
      if (!rail) return;
      const collapsed = rail.classList.toggle('collapsed');
      if (btn) btn.innerHTML = svgIcon(collapsed ? 'chevron-right' : 'chevron-left', 12);
    });

    document.querySelectorAll('#mcr-scene-list [data-scene-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.switchScene(btn.dataset.sceneId);
      });
    });

    document.querySelectorAll('#mcr-preset-grid [data-preset-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.setCameraPreset(btn.dataset.presetId);
      });
    });

    // Bottom Quick Controls
    const quickSlider = document.getElementById('quick-power-slider');
    quickSlider?.addEventListener('input', (e) => {
      const pct = parseInt(e.target.value, 10);
      SimulationEngine.setLoadTarget(pct);
      this._syncQuickSlider(pct);
    });

    document.getElementById('btn-play-pause')?.addEventListener('click', () => {
      this.togglePlayPause();
    });

    document.getElementById('btn-quick-100')?.addEventListener('click', () => {
      AppStore.set({ isPlaying: true });
      SimulationEngine.runDrill('normal');
      this._syncQuickSlider(100);
      this.tickTelemetry(SimulationEngine.data, true);
      this.showToast('100% Full Power Base-Load Restored');
    });

    document.getElementById('btn-quick-scram')?.addEventListener('click', () => {
      AppStore.set({ isPlaying: true });
      SimulationEngine.scram('Operator Manual SCRAM from Control Bar');
      this._syncQuickSlider(0);
      this.tickTelemetry(SimulationEngine.data, true);
      this.showToast('REACTOR SCRAM INITIATED', 'crit');
    });

    document.getElementById('btn-legend')?.addEventListener('click', () => {
      AppStore.set({ showLegend: !AppStore.state.showLegend });
    });

    window.addEventListener('resize', () => {
      if (AppStore.state.mcrWorkspace === 'analytics') {
        AnalyticsView.drawCharts(SimulationEngine.history);
      }
    });
  },

  _bindKeyboard() {
    window.addEventListener('keydown', (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      if (e.key === '1') {
        this.setWorkspace('3d');
      } else if (e.key === '2') {
        this.setWorkspace('scada');
      } else if (e.key === '3') {
        this.setWorkspace('hmi');
      } else if (e.key === '4') {
        this.setWorkspace('analytics');
      } else if (e.key === 'c' || e.key === 'C') {
        this.toggleCutaway();
      } else if (e.key === 'e' || e.key === 'E') {
        this.toggleExplode();
      } else if (e.key === 'l' || e.key === 'L') {
        this.toggleLabels();
      } else if (e.key === 'a' || e.key === 'A') {
        const count = SimulationEngine.acknowledgeAlarms();
        this.tickTelemetry(SimulationEngine.data, true);
        this.showToast(count > 0 ? `Acknowledged ${count} alarm(s)` : 'Alarms Acknowledged');
      } else if (e.code === 'Space') {
        e.preventDefault();
        this.togglePlayPause();
      } else if (e.code === 'Home') {
        e.preventDefault();
        this.resetCamera();
      } else if (e.key === 'Escape') {
        if (AppStore.state.mcrWorkspace !== '3d') {
          this.setWorkspace('3d');
        } else {
          this.selectComponent(null);
        }
      }
    });
  },

  _syncQuickSlider(pct) {
    const qSlider = document.getElementById('quick-power-slider');
    const qVal = document.getElementById('quick-power-val');
    if (qSlider) qSlider.value = String(pct);
    if (qVal) qVal.textContent = `${pct}%`;
    const hSlider = document.getElementById('hmi-load-slider');
    const hVal = document.getElementById('hmi-load-val');
    if (hSlider) hSlider.value = String(pct);
    if (hVal) hVal.textContent = `${pct}%`;
  },

  setWorkspace(mode) {
    if (!['3d', 'scada', 'hmi', 'analytics'].includes(mode)) return;
    AppStore.set({ mcrWorkspace: mode });

    const wsWrap = document.getElementById('mcr-workspaces');
    const scadaEl = document.getElementById('workspace-scada');
    const hmiEl = document.getElementById('workspace-hmi');
    const anaEl = document.getElementById('workspace-analytics');

    const is3d = mode === '3d';
    wsWrap?.classList.toggle('hidden', is3d);
    scadaEl?.classList.toggle('hidden', mode !== 'scada');
    hmiEl?.classList.toggle('hidden', mode !== 'hmi');
    anaEl?.classList.toggle('hidden', mode !== 'analytics');

    document.getElementById('mcr-left-rail')?.classList.toggle('hidden', !is3d);
    document.getElementById('mcr-bottom-bar')?.classList.toggle('hidden', !is3d);
    document.getElementById('labels-layer')?.classList.toggle('hidden', !is3d);
    if (!is3d) {
      document.getElementById('circuit-legend')?.classList.add('hidden');
    } else {
      document.getElementById('circuit-legend')?.classList.toggle('hidden', !AppStore.state.showLegend);
    }

    document.querySelectorAll('[data-ws-mode]').forEach((b) => {
      b.classList.toggle('active', b.dataset.wsMode === mode);
    });

    this.tickTelemetry(SimulationEngine.data, true);
    if (mode === 'analytics') {
      requestAnimationFrame(() => AnalyticsView.drawCharts(SimulationEngine.history));
    }
  },

  async switchScene(sceneId) {
    if (!SCENES.some((s) => s.id === sceneId)) return;
    AppStore.set({ currentSceneId: sceneId });
    if (typeof ViewerEngine.loadScene === 'function') {
      await ViewerEngine.loadScene(sceneId);
    }
    const meta = SCENES.find((s) => s.id === sceneId);
    if (meta) this.showToast(`Scene: ${meta.shortName}`);
  },

  setCameraPreset(presetId) {
    const preset = PLANT_VIEWPOINTS.find((v) => v.id === presetId);
    if (!preset) return;
    AppStore.set({ activeCameraPreset: presetId });
    if (typeof ViewerEngine.setCameraPreset === 'function') {
      ViewerEngine.setCameraPreset(presetId);
    } else if (typeof ViewerEngine.flyTo === 'function') {
      ViewerEngine.flyTo(preset.pos, preset.target);
    }
  },

  resetCamera() {
    AppStore.set({ activeCameraPreset: 'iso' });
    if (typeof ViewerEngine.resetCamera === 'function') {
      ViewerEngine.resetCamera();
    } else if (typeof ViewerEngine.setCameraPreset === 'function') {
      ViewerEngine.setCameraPreset('iso');
    }
    this.showToast('Camera Reset');
  },

  toggleCutaway() {
    const prev = AppStore.state.cutaway;
    if (typeof ViewerEngine.toggleCutaway === 'function') {
      ViewerEngine.toggleCutaway();
    }
    if (AppStore.state.cutaway === prev) {
      AppStore.set({ cutaway: !prev });
    }
    this.showToast(AppStore.state.cutaway ? 'Cutaway Section Open' : 'Exterior Shell Closed');
  },

  toggleExplode() {
    const prev = AppStore.state.exploded;
    if (typeof ViewerEngine.toggleExplode === 'function') {
      ViewerEngine.toggleExplode();
    }
    if (AppStore.state.exploded === prev) {
      AppStore.set({ exploded: !prev });
    }
    this.showToast(AppStore.state.exploded ? 'Exploded Assembly View' : 'Assembled View');
  },

  toggleFlow() {
    const prev = AppStore.state.flowVisible;
    if (typeof ViewerEngine.toggleFlow === 'function') {
      ViewerEngine.toggleFlow();
    }
    if (AppStore.state.flowVisible === prev) {
      AppStore.set({ flowVisible: !prev });
    }
    this.showToast(AppStore.state.flowVisible ? 'Flow Streams Visible' : 'Flow Streams Hidden');
  },

  toggleLabels() {
    const prev = AppStore.state.labelsVisible;
    const next = !prev;
    if (typeof LabelManager.setVisible === 'function') {
      LabelManager.setVisible(next);
    }
    if (AppStore.state.labelsVisible === prev) {
      AppStore.set({ labelsVisible: next });
    }
    this.showToast(`Equipment Labels: ${AppStore.state.labelsVisible ? 'ON' : 'OFF'}`);
  },

  togglePlayPause() {
    const next = !AppStore.state.isPlaying;
    AppStore.set({ isPlaying: next });
    this.showToast(next ? 'Simulation Running' : 'Simulation Paused');
  },

  // Strict R3: Highlight in 3D + update compact inline readout ONLY (never open any popup)
  selectComponent(componentId) {
    const id = componentId && COMPONENT_CATALOG[componentId] ? componentId : null;
    AppStore.set({ selectedComponentId: id });

    if (typeof ViewerEngine.highlightComponent === 'function') {
      ViewerEngine.highlightComponent(id);
    }

    this._updateSelectedReadout(id, SimulationEngine.data);
  },

  _updateSelectedReadout(id, sim) {
    const box = document.getElementById('selected-equipment-readout');
    const dot = document.getElementById('selected-eq-dot');
    const textEl = document.getElementById('selected-eq-text');
    const clearBtn = document.getElementById('btn-clear-selected');
    if (!box || !textEl) return;

    const item = id ? COMPONENT_CATALOG[id] : null;
    if (!item) {
      box.classList.remove('has-selection');
      if (dot) dot.style.background = 'var(--mcr-dim)';
      textEl.textContent = 'SELECTED: None';
      clearBtn?.classList.add('hidden');
      return;
    }

    const sys = SYSTEM_COLORS[item.system] || SYSTEM_COLORS.structural;
    const statusText = typeof item.getStatusText === 'function' ? item.getStatusText(sim) : item.code;
    box.classList.add('has-selection');
    if (dot) dot.style.background = sys.hex;
    textEl.textContent = `SELECTED: ${item.shortLabel || item.title} • ${statusText}`;
    clearBtn?.classList.remove('hidden');
  },

  _syncUI(state) {
    // 3D toolbar buttons
    const btnCut = document.getElementById('btn-cutaway');
    if (btnCut) {
      btnCut.classList.toggle('active', state.cutaway);
      btnCut.setAttribute('aria-pressed', String(!!state.cutaway));
    }

    const btnExp = document.getElementById('btn-explode');
    if (btnExp) {
      btnExp.classList.toggle('active', state.exploded);
      btnExp.setAttribute('aria-pressed', String(!!state.exploded));
    }

    const btnFlow = document.getElementById('btn-flow');
    if (btnFlow) {
      btnFlow.classList.toggle('active', state.flowVisible);
      btnFlow.setAttribute('aria-pressed', String(!!state.flowVisible));
    }

    const btnLbl = document.getElementById('btn-toggle-labels');
    const lblText = document.getElementById('label-toggle-text');
    if (btnLbl) {
      btnLbl.classList.toggle('active', state.labelsVisible);
      btnLbl.setAttribute('aria-pressed', String(!!state.labelsVisible));
    }
    if (lblText) {
      lblText.textContent = state.labelsVisible ? 'Labels: ON' : 'Labels: OFF';
    }

    const lblFilter = document.getElementById('label-filter');
    if (lblFilter && lblFilter.value !== state.labelFilter) {
      lblFilter.value = state.labelFilter;
    }

    // Scene list active state
    document.querySelectorAll('#mcr-scene-list [data-scene-id]').forEach((el) => {
      el.classList.toggle('active', el.dataset.sceneId === state.currentSceneId);
    });

    // Camera preset active state
    document.querySelectorAll('#mcr-preset-grid [data-preset-id]').forEach((el) => {
      el.classList.toggle('active', el.dataset.presetId === state.activeCameraPreset);
    });

    // Play/Pause
    const btnPlay = document.getElementById('btn-play-pause');
    const iconPlay = document.getElementById('icon-play-pause');
    const lblPlay = document.getElementById('label-play-pause');
    if (btnPlay) btnPlay.classList.toggle('active', state.isPlaying);
    if (iconPlay) iconPlay.innerHTML = svgIcon(state.isPlaying ? 'pause' : 'play', 11);
    if (lblPlay) lblPlay.textContent = state.isPlaying ? 'Pause' : 'Play';

    // Legend popover
    const btnLeg = document.getElementById('btn-legend');
    const popLeg = document.getElementById('circuit-legend');
    if (btnLeg) btnLeg.classList.toggle('active', state.showLegend);
    if (popLeg) popLeg.classList.toggle('hidden', !state.showLegend || state.mcrWorkspace !== '3d');
  },

  tickTelemetry(sim, force = false) {
    if (!sim) return;
    const now = performance.now();
    if (!force && now - this.lastTelemetryAt < 180) return;
    this.lastTelemetryAt = now;

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el && el.textContent !== text) el.textContent = text;
    };

    // Sim clock & plant mode pill
    const s = Math.max(0, Number.isFinite(sim.simTime) ? sim.simTime : 0);
    const mins = Math.floor(s / 60);
    const rem = (s % 60).toFixed(1).padStart(4, '0');
    setText('mcr-sim-clock', `T+${String(mins).padStart(2, '0')}:${rem}`);
    setText('mcr-mode-text', sim.plantMode);

    // Annunciator strip
    let critAlms = 0;
    let activeAlms = 0;
    for (const al of Object.values(SimulationEngine.alarms)) {
      if (al.active) {
        activeAlms++;
        if (al.sev === 'crit') critAlms++;
      }
      const tile = document.getElementById(al.id);
      if (tile) {
        tile.className = 'alm-tile';
        if (al.active) {
          tile.classList.add(al.ack ? `ack-${al.sev}` : `unack-${al.sev}`);
        }
      }
    }

    const modePill = document.getElementById('mcr-mode-pill');
    if (modePill) {
      modePill.className = `mcr-mode-pill${critAlms > 0 ? ' crit' : activeAlms > 0 ? ' warn' : ''}`;
    }

    // Inline Selected Equipment live readout
    if (AppStore.state.selectedComponentId) {
      this._updateSelectedReadout(AppStore.state.selectedComponentId, sim);
    }

    // Bottom bar live telemetry
    setText('stat-thermal', `${sim.thermalPowerMW} MWth`);
    setText('stat-mwe', `${formatMetric(sim.netElectricalMW, 1)} MWe`);
    setText('stat-primary', formatMetric(sim.primaryPressureMPa, 2, 'MPa'));
    setText('stat-temps', `${formatMetric(sim.primaryHotTempC, 1)} / ${formatMetric(sim.primaryColdTempC, 1)}°C`);
    setText('stat-subcool', formatMetric(sim.subcoolingMarginC, 1, '°C'));
    setText('stat-rpm', `${sim.turbineRpm} RPM`);
    setText('stat-cond', formatMetric(sim.condenserPressureKPa, 1, 'kPa'));
    setText('stat-outfall', formatMetric(sim.coolingOutletTempC, 1, '°C'));
    setText('stat-cnmt', formatMetric(sim.containmentPressureKPa, 1, 'kPa'));

    // Active workspace updates
    const ws = AppStore.state.mcrWorkspace;
    if (ws === 'scada') {
      ScadaView.update(sim);
    } else if (ws === 'hmi') {
      HmiConsole.update(sim);
    } else if (ws === 'analytics') {
      AnalyticsView.update(sim, SimulationEngine.history, SimulationEngine.events, SimulationEngine.eventSeq);
    }
  },

  showToast(message, type = 'info') {
    const stack = document.getElementById('toast-container');
    if (!stack) return;

    const el = document.createElement('div');
    el.className = `mcr-toast${type === 'warn' ? ' warn' : type === 'crit' ? ' crit' : ''}`;
    el.textContent = String(message ?? '');
    stack.appendChild(el);

    while (stack.children.length > 4) {
      stack.firstElementChild?.remove();
    }

    setTimeout(() => {
      el.remove();
    }, 2600);
  }
};
