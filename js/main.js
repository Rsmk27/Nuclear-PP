import { ViewerEngine, LabelManager } from './viewer.js';
import { UIController } from './mcr.js';

async function bootstrap() {
  const container = document.getElementById('viewer-container');
  const labelsEl = document.getElementById('labels-layer');

  LabelManager.init(labelsEl, (def) => {
    UIController.selectComponent(def.componentId);
  });

  ViewerEngine.setCallbacks({
    onSelectComponent: (id) => UIController.selectComponent(id),
    onToast: (msg) => UIController.showToast(msg),
    onTickTelemetry: (sim) => UIController.tickTelemetry(sim)
  });

  UIController.init();

  if (ViewerEngine.init(container)) {
    await ViewerEngine.loadScene('plant');
    ViewerEngine.animate();
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
