import './styles/main.css';
import './styles/control-room.css';

import { AppStore } from './sim/store.js';
import { SimulationEngine } from './sim/simulationEngine.js';
import { SCENES, PLANT_VIEWPOINTS } from './sim/data.js';
import { LabelManager } from './render/labels.js';
import { ViewerEngine } from './render/viewer.js';
import { UIController } from './ui/uiController.js';

function exposeDebugBridge() {
  window.__PLANT_DEBUG__ = {
    getState() {
      return AppStore.getState();
    },

    getSimulation() {
      const sim = SimulationEngine;
      return {
        data: { ...sim.data },
        alarms: Object.fromEntries(
          Object.entries(sim.alarms).map(([k, v]) => [k, { ...v }])
        ),
        historyLength: sim.history.length,
        history: sim.history.slice(-10),
        eventsCount: sim.events.length
      };
    },

    getSceneInfo() {
      if (typeof ViewerEngine.getSceneInfo === 'function') {
        return ViewerEngine.getSceneInfo();
      }
      return {
        sceneId: AppStore.state.currentSceneId,
        meshCount: 0,
        triangleCount: 0,
        drawCalls: 0,
        textures: 0,
        programs: 0
      };
    },

    getRenderingAudit() {
      if (typeof ViewerEngine.getRenderingAudit === 'function') {
        return ViewerEngine.getRenderingAudit();
      }
      return null;
    },

    getLabelMetrics() {
      if (typeof LabelManager.getMetrics === 'function') {
        return LabelManager.getMetrics();
      }
      return {
        labelsVisible: AppStore.state.labelsVisible,
        labelFilter: AppStore.state.labelFilter,
        totalLabels: 0,
        visibleLabels: 0,
        overlapCount: 0,
        items: []
      };
    },

    getPopupState() {
      const popupNodes = document.querySelectorAll('#info-panel, .equipment-popup-modal');
      const openPopups = document.querySelectorAll(
        '#info-panel:not(.hidden), .equipment-popup-modal:not(.hidden), [data-equipment-popup="open"]'
      );
      return {
        hasInfoPanelDom: popupNodes.length > 0,
        openPopupsCount: openPopups.length
      };
    },

    setWorkspace(mode) {
      if (typeof UIController.setWorkspace === 'function') {
        UIController.setWorkspace(mode);
      } else {
        AppStore.set({ mcrWorkspace: mode });
      }
      return AppStore.state.mcrWorkspace;
    },

    async loadScene(sceneId) {
      const valid = SCENES.some((s) => s.id === sceneId);
      if (!valid) return false;
      await ViewerEngine.loadScene(sceneId);
      return AppStore.state.currentSceneId;
    },

    setCameraPreset(presetId) {
      const preset = PLANT_VIEWPOINTS.find((v) => v.id === presetId);
      if (!preset) return false;
      AppStore.set({ activeCameraPreset: presetId });
      if (typeof ViewerEngine.setCameraPreset === 'function') {
        ViewerEngine.setCameraPreset(presetId);
      } else if (typeof ViewerEngine.flyTo === 'function') {
        ViewerEngine.flyTo(preset.pos, preset.target);
      }
      return true;
    },

    flyTo(pos, target) {
      if (typeof ViewerEngine.flyTo === 'function') {
        ViewerEngine.flyTo(pos, target);
        return true;
      }
      return false;
    }
  };
}

async function bootstrap() {
  SimulationEngine.init();

  const container = document.getElementById('viewer-container');
  const labelsEl = document.getElementById('labels-layer');
  const fallbackEl = document.getElementById('webgl-fallback');

  if (labelsEl && typeof LabelManager.init === 'function') {
    LabelManager.init(labelsEl, (def) => {
      if (def?.componentId) {
        UIController.selectComponent(def.componentId);
      }
    });
  }

  ViewerEngine.setCallbacks({
    onSelectComponent: (id) => UIController.selectComponent(id),
    onToast: (msg, type) => UIController.showToast(msg, type),
    onTickTelemetry: (sim) => UIController.tickTelemetry(sim)
  });

  UIController.init();
  exposeDebugBridge();

  const webglOk = container && ViewerEngine.init(container);
  if (webglOk) {
    if (fallbackEl) fallbackEl.classList.add('hidden');
    await ViewerEngine.loadScene('plant');
    ViewerEngine.animate();
  } else {
    if (fallbackEl) fallbackEl.classList.remove('hidden');
    AppStore.set({ error: 'WebGL2 context could not be initialized.' });
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
