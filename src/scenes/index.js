import { buildPlantScene } from './plant.js';

const loaderMap = {
  'plant': async () => buildPlantScene,
  'reactor-building': async () => (await import('./containment.js')).buildReactorBuildingScene,
  'reactor': async () => (await import('./primary.js')).primaryBuilders['reactor'],
  'fuel-assembly': async () => (await import('./primary.js')).primaryBuilders['fuel-assembly'],
  'steam-generator': async () => (await import('./primary.js')).primaryBuilders['steam-generator'],
  'pressurizer': async () => (await import('./primary.js')).primaryBuilders['pressurizer'],
  'rcp': async () => (await import('./primary.js')).primaryBuilders['rcp'],
  'turbine-hall': async () => (await import('./secondary.js')).secondaryBuilders['turbine-hall'],
  'steam-turbine': async () => (await import('./secondary.js')).secondaryBuilders['steam-turbine'],
  'generator': async () => (await import('./secondary.js')).secondaryBuilders['generator'],
  'msr': async () => (await import('./secondary.js')).secondaryBuilders['msr'],
  'cooling-tower': async () => (await import('./secondary.js')).secondaryBuilders['cooling-tower']
};

export async function getSceneBuilder(sceneId) {
  const loader = loaderMap[sceneId] || loaderMap['plant'];
  return await loader();
}

export function prefetchSecondaryScenes() {
  // Deferred gently only after >6s idle so initial startup frame budget stays completely clear
  const queue = [
    () => import('./containment.js').catch(() => {}),
    () => import('./primary.js').catch(() => {}),
    () => import('./secondary.js').catch(() => {})
  ];
  const scheduleNext = (idx) => {
    if (idx >= queue.length) return;
    const runOne = () => {
      queue[idx]();
      setTimeout(() => scheduleNext(idx + 1), 1500);
    };
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      window.requestIdleCallback(runOne, { timeout: 6000 });
    } else {
      setTimeout(runOne, 6000);
    }
  };
  setTimeout(() => scheduleNext(0), 6000);
}
