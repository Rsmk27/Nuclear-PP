import * as THREE from 'three';
import { AppStore } from '../sim/store.js';
import { SimulationEngine } from '../sim/simulationEngine.js';
import { SYSTEM_COLORS, PLANT_VIEWPOINTS } from '../sim/data.js';
import { Materials } from './materials.js';
import { LabelManager } from './labels.js';
import { installPCSSShadows, configureKeyShadowLight, getPCSSAuditState } from './pcssShadows.js';
import { FlowReflector } from './planarReflection.js';
import { PostProcessingPipeline } from './postprocessing.js';
import { getSceneBuilder } from '../scenes/index.js';

function detectSoftwareRenderer(renderer) {
  try {
    const gl = renderer.getContext();
    if (!gl) return false;
    let rendererStr = '';
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) {
      rendererStr = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
    }
    if (!rendererStr) {
      rendererStr = String(gl.getParameter(gl.RENDERER) || '');
    }
    return /SwiftShader|llvmpipe|Software|Mesa OffScreen/i.test(rendererStr);
  } catch (_) {
    return false;
  }
}

export class CameraController {
  constructor(camera, domElement) {
    this.camera = camera;
    this.dom = domElement;

    this.target = new THREE.Vector3(6, 10, 0);
    this.targetGoal = this.target.clone();
    this.spherical = new THREE.Spherical(72, Math.PI * 0.36, Math.PI * 0.24);
    this.sphericalGoal = this.spherical.clone();
    this.minDistance = 4;
    this.maxDistance = 145;
    this.dampingFactor = 11.5;

    this.transition = null;

    this.mode = null;
    this.prevX = 0;
    this.prevY = 0;
    this.downX = 0;
    this.downY = 0;
    this.hasMoved = false;
    this.pinchDist = 0;
    this.touches = new Map();

    // Pre-allocated scratch vectors (zero per-frame GC)
    this._offset = new THREE.Vector3();
    this._right = new THREE.Vector3();
    this._up = new THREE.Vector3();

    this._bindEvents();
    this.applySpherical();
  }

  _bindEvents() {
    this.dom.addEventListener('contextmenu', (e) => e.preventDefault());

    this.dom.addEventListener('pointerdown', (e) => {
      try {
        this.dom.setPointerCapture(e.pointerId);
      } catch (_) {}
      this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.transition) {
        this.targetGoal.copy(this.target);
        this._offset.subVectors(this.camera.position, this.target);
        this.spherical.setFromVector3(this._offset);
        this.sphericalGoal.copy(this.spherical);
        this.transition = null;
      }

      if (this.touches.size === 1) {
        this.downX = this.prevX = e.clientX;
        this.downY = this.prevY = e.clientY;
        this.hasMoved = false;
        this.mode = (e.button === 2 || e.shiftKey) ? 'pan' : 'orbit';
      } else if (this.touches.size === 2) {
        const pts = Array.from(this.touches.values());
        this.pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        this.prevX = (pts[0].x + pts[1].x) / 2;
        this.prevY = (pts[0].y + pts[1].y) / 2;
        this.hasMoved = true;
        this.mode = 'pinch';
      }
    });

    this.dom.addEventListener('pointermove', (e) => {
      if (!this.touches.has(e.pointerId)) return;
      this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (this.mode === 'pinch' && this.touches.size >= 2) {
        const pts = Array.from(this.touches.values());
        const newDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;
        if (this.pinchDist > 0) {
          this.zoomBy((this.pinchDist - newDist) * 0.08);
        }
        this.panBy(midX - this.prevX, midY - this.prevY);
        this.pinchDist = newDist;
        this.prevX = midX;
        this.prevY = midY;
        return;
      }

      const dx = e.clientX - this.prevX;
      const dy = e.clientY - this.prevY;
      if (Math.hypot(e.clientX - this.downX, e.clientY - this.downY) > 6) {
        this.hasMoved = true;
      }

      if (this.mode === 'orbit') {
        this.sphericalGoal.theta -= dx * 0.0062;
        this.sphericalGoal.phi = Math.max(0.10, Math.min(Math.PI * 0.495, this.sphericalGoal.phi - dy * 0.0062));
      } else if (this.mode === 'pan') {
        this.panBy(dx, dy);
      }

      this.prevX = e.clientX;
      this.prevY = e.clientY;
    });

    const endPointer = (e) => {
      this.touches.delete(e.pointerId);
      if (this.touches.size === 0) {
        this.mode = null;
      } else if (this.touches.size === 1) {
        const pt = Array.from(this.touches.values())[0];
        this.prevX = pt.x;
        this.prevY = pt.y;
        this.mode = 'orbit';
      }
    };

    this.dom.addEventListener('pointerup', endPointer);
    this.dom.addEventListener('pointercancel', endPointer);

    this.dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      if (this.transition) {
        this.targetGoal.copy(this.target);
        this._offset.subVectors(this.camera.position, this.target);
        this.spherical.setFromVector3(this._offset);
        this.sphericalGoal.copy(this.spherical);
        this.transition = null;
      }
      this.zoomBy(e.deltaY * 0.0014 * this.sphericalGoal.radius);
    }, { passive: false });
  }

  zoomBy(delta) {
    this.sphericalGoal.radius = Math.max(this.minDistance, Math.min(this.maxDistance, this.sphericalGoal.radius + delta));
  }

  panBy(dx, dy) {
    const scale = this.sphericalGoal.radius * 0.0013;
    this._right.setFromMatrixColumn(this.camera.matrix, 0);
    this._up.setFromMatrixColumn(this.camera.matrix, 1);
    this.targetGoal.addScaledVector(this._right, -dx * scale);
    this.targetGoal.addScaledVector(this._up, dy * scale);
    this.targetGoal.y = Math.max(-4, Math.min(34, this.targetGoal.y));
  }

  applySpherical() {
    this._offset.setFromSpherical(this.spherical);
    this.camera.position.copy(this.target).add(this._offset);
    this.camera.lookAt(this.target);
  }

  flyTo(posArr, targetArr, duration = 0.85) {
    const fromPos = this.camera.position.clone();
    const fromTarget = this.target.clone();
    const toPos = new THREE.Vector3(posArr[0], posArr[1], posArr[2]);
    const toTarget = new THREE.Vector3(targetArr[0], targetArr[1], targetArr[2]);
    this.transition = {
      fromPos,
      fromTarget,
      toPos,
      toTarget,
      startTime: performance.now(),
      durationMs: Math.max(80, duration * 1000)
    };
  }

  update(dt) {
    if (this.transition) {
      const t = Math.min(1, (performance.now() - this.transition.startTime) / this.transition.durationMs);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      this.camera.position.lerpVectors(this.transition.fromPos, this.transition.toPos, ease);
      this.target.lerpVectors(this.transition.fromTarget, this.transition.toTarget, ease);
      this.camera.lookAt(this.target);

      this._offset.subVectors(this.camera.position, this.target);
      this.spherical.setFromVector3(this._offset);
      this.sphericalGoal.copy(this.spherical);
      this.targetGoal.copy(this.target);

      if (t >= 1) {
        this.transition = null;
        return true;
      }
      return false;
    }

    const alpha = 1 - Math.exp(-this.dampingFactor * dt);
    const dr = Math.abs(this.sphericalGoal.radius - this.spherical.radius);
    const dp = Math.abs(this.sphericalGoal.phi - this.spherical.phi);
    const dth = Math.abs(this.sphericalGoal.theta - this.spherical.theta);
    const dtgt = this.target.distanceToSquared(this.targetGoal);

    if (dr > 1e-4 || dp > 1e-5 || dth > 1e-5 || dtgt > 1e-6) {
      this.spherical.radius += (this.sphericalGoal.radius - this.spherical.radius) * alpha;
      this.spherical.phi += (this.sphericalGoal.phi - this.spherical.phi) * alpha;
      this.spherical.theta += (this.sphericalGoal.theta - this.spherical.theta) * alpha;
      this.target.lerp(this.targetGoal, alpha);
      this.applySpherical();
    }
    return false;
  }
}

export const ViewerEngine = {
  renderer: null,
  scene: null,
  camera: null,
  controls: null,
  postprocessing: null,
  dirKey: null,
  skyDome: null,
  grid: null,
  envRT: null,
  containerEl: null,
  raycaster: new THREE.Raycaster(),
  pointer: new THREE.Vector2(),
  clock: new THREE.Clock(),
  activeSceneData: null,
  sceneCache: new Map(),
  highlightedMeshes: [],
  lastHoverCheck: 0,
  lastTelemetryAt: 0,
  _loadSeq: 0,
  _animFrameId: null,
  _frameCounter: 0,
  _onResizeBound: null,
  isSoftwareRenderer: false,
  isReady: false,
  callbacks: {},

  // Pre-allocated scratch vectors (zero per-frame GC)
  _tmpPos: new THREE.Vector3(),
  _tmpTan: new THREE.Vector3(),
  _tmpLook: new THREE.Vector3(),
  _sunDir: new THREE.Vector3(0.55, 0.72, 0.42).normalize(),
  _sceneBox: new THREE.Box3(),
  _sceneCenter: new THREE.Vector3(),
  _sceneSize: new THREE.Vector3(),

  setCallbacks(cbs) {
    this.callbacks = cbs || {};
  },

  init(containerEl) {
    if (!containerEl) return false;
    this.containerEl = containerEl;

    // Install R2 PCSS Soft Shadow ShaderChunk patch for three@0.170.0 before materials compile
    installPCSSShadows();

    const width = Math.max(1, containerEl.clientWidth || window.innerWidth);
    const height = Math.max(1, containerEl.clientHeight || window.innerHeight);

    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance'
      });
      this.isSoftwareRenderer = detectSoftwareRenderer(this.renderer);
      FlowReflector.isSoftwareMode = this.isSoftwareRenderer;
      const maxDpr = this.isSoftwareRenderer ? 0.25 : 1.5;
      this.renderer.setPixelRatio(this.isSoftwareRenderer ? 0.25 : Math.min(window.devicePixelRatio || 1, maxDpr));
      this.renderer.setSize(width, height);
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.shadowMap.autoUpdate = false;
      this.renderer.shadowMap.needsUpdate = true;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.0;
      this.renderer.outputColorSpace = THREE.SRGBColorSpace;
      containerEl.innerHTML = '';
      containerEl.appendChild(this.renderer.domElement);
    } catch (err) {
      console.error('WebGL initialization failed:', err);
      return false;
    }

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xcde0f0);
    this.scene.fog = new THREE.Fog(0xd8e6f2, 130, 320);

    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.25, 420);

    // Procedural Sky Gradient Dome for clean sky backdrop, planar reflection & crepuscular rays
    this.skyDome = this._createSkyDome();
    this.scene.add(this.skyDome);

    // Studio/Outdoor IBL Environment Map (PMREM)
    this.envRT = this._createStudioEnvironment();
    if (this.envRT) {
      this.scene.environment = this.envRT.texture;
    }

    // Lighting Rig
    const hemi = new THREE.HemisphereLight(0xf4f8fc, 0x6f7f8f, 0.56);
    this.scene.add(hemi);

    const dirKey = new THREE.DirectionalLight(0xfff5e4, 1.32);
    configureKeyShadowLight(dirKey, new THREE.Vector3(4, 8, 0), 62, this.isSoftwareRenderer ? 1024 : 2048);
    this.scene.add(dirKey);
    this.scene.add(dirKey.target);
    this.dirKey = dirKey;

    const dirFill = new THREE.DirectionalLight(0xd4e6fa, 0.40);
    dirFill.position.set(-48, 26, -34);
    this.scene.add(dirFill);

    const dirRim = new THREE.DirectionalLight(0xeef6ff, 0.44);
    dirRim.position.set(-18, 36, -58);
    this.scene.add(dirRim);

    const grid = new THREE.GridHelper(130, 52, 0x9fb0c2, 0xc3d0dd);
    grid.position.y = -0.06;
    grid.material.transparent = true;
    grid.material.opacity = 0.28;
    grid.userData.noAO = true;
    this.scene.add(grid);
    this.grid = grid;

    Materials.init(this.renderer);
    this.controls = new CameraController(this.camera, this.renderer.domElement);

    // Post-processing Composer (HalfFloatType HDR + SelectiveSSAO + VolumetricLight + UnrealBloom + OutputPass)
    this.postprocessing = new PostProcessingPipeline(this.renderer, this.scene, this.camera, width, height, {
      isSoftware: this.isSoftwareRenderer
    });

    this.renderer.domElement.addEventListener('pointerup', (e) => {
      if (e.button !== 0 || this.controls.hasMoved) return;
      this._handlePick(e.clientX, e.clientY);
    });

    this.renderer.domElement.addEventListener('pointermove', (e) => {
      if (this.controls.mode !== null) {
        this.renderer.domElement.style.cursor = 'grabbing';
        return;
      }
      const now = performance.now();
      if (now - this.lastHoverCheck < 70) return;
      this.lastHoverCheck = now;
      const hit = this._raycastComponent(e.clientX, e.clientY);
      this.renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
    });

    this._onResizeBound = () => this._onResize(containerEl);
    window.addEventListener('resize', this._onResizeBound);
    if (typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver(this._onResizeBound);
      this._resizeObserver.observe(containerEl);
    }

    this._frameCounter = 0;
    this.isReady = true;
    return true;
  },

  _createSkyDome() {
    const geom = new THREE.SphereGeometry(240, 24, 16);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTopColor: { value: new THREE.Color(0x7fb0dc) },
        uHorizonColor: { value: new THREE.Color(0xdbe8f4) },
        uGroundColor: { value: new THREE.Color(0x8896a4) },
        uSunDir: { value: this._sunDir },
        uSunColor: { value: new THREE.Color(0xfff4d8) }
      },
      vertexShader: /* glsl */`
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */`
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uGroundColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        varying vec3 vWorldDir;
        void main() {
          vec3 d = normalize(vWorldDir);
          float h = d.y;
          vec3 sky = h >= 0.0
            ? mix(uHorizonColor, uTopColor, pow(clamp(h, 0.0, 1.0), 0.55))
            : mix(uHorizonColor, uGroundColor, pow(clamp(-h, 0.0, 1.0), 0.5));
          float sunAmt = max(dot(d, normalize(uSunDir)), 0.0);
          sky += uSunColor * (pow(sunAmt, 36.0) * 0.55 + pow(sunAmt, 420.0) * 0.9);
          gl_FragColor = vec4(sky, 1.0);
        }
      `,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.userData.noShadow = true;
    mesh.userData.noAO = true;
    mesh.userData.skipHighlight = true;
    return mesh;
  },

  _createStudioEnvironment() {
    try {
      const w = 256;
      const h = 128;
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');

      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0.0, '#d8e8f8');
      skyGrad.addColorStop(0.32, '#e6f0f8');
      skyGrad.addColorStop(0.49, '#d6e1ec');
      skyGrad.addColorStop(0.51, '#6f7c8a');
      skyGrad.addColorStop(1.0, '#3e4957');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      const softboxes = [
        [45, 19, 55, 17, 'rgba(255, 253, 245, 0.90)'],
        [140, 15, 65, 16, 'rgba(255, 255, 255, 0.90)'],
        [212, 22, 35, 14, 'rgba(235, 245, 255, 0.85)']
      ];
      for (const [x, y, bw, bh, col] of softboxes) {
        ctx.save();
        ctx.filter = 'blur(4px)';
        ctx.fillStyle = col;
        ctx.fillRect(x - bw / 2, y - bh / 2, bw, bh);
        ctx.restore();
      }

      const envTex = new THREE.CanvasTexture(c);
      envTex.mapping = THREE.EquirectangularReflectionMapping;
      envTex.colorSpace = THREE.SRGBColorSpace;

      const pmrem = new THREE.PMREMGenerator(this.renderer);
      pmrem.compileEquirectangularShader();
      const rt = pmrem.fromEquirectangular(envTex);
      envTex.dispose();
      pmrem.dispose();
      return rt;
    } catch (_) {
      return null;
    }
  },

  _indexDynamicNodes(group) {
    const dyn = {
      turbines: [],
      pumps: [],
      rods: [],
      pzrWaters: [],
      coreGlows: [],
      coreLights: [],
      heaters: [],
      cutawayCovers: [],
      explodables: []
    };
    group.traverse((obj) => {
      const u = obj.userData;
      if (u.isCutawayCover) dyn.cutawayCovers.push(obj);
      if (u.basePos && u.explodeOffset) dyn.explodables.push(obj);
      if (u.spinType === 'turbine') dyn.turbines.push(obj);
      else if (u.spinType === 'pump') dyn.pumps.push(obj);
      if (u.isControlRodGroup) dyn.rods.push(obj);
      if (u.isPressurizerWater) dyn.pzrWaters.push(obj);
      if (u.isCoreGlow && obj.material) dyn.coreGlows.push(obj);
      if (u.isCoreLight) dyn.coreLights.push(obj);
      if (u.isHeaterGlow && obj.material) dyn.heaters.push(obj);
    });
    return dyn;
  },

  _onResize(containerEl) {
    if (!this.renderer || !this.camera || !containerEl) return;
    const w = Math.max(1, containerEl.clientWidth);
    const h = Math.max(1, containerEl.clientHeight);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    if (this.postprocessing) {
      this.postprocessing.setSize(w, h);
    }
  },

  async loadScene(sceneId) {
    const seq = ++this._loadSeq;
    this.clearHighlight();

    let data = this.sceneCache.get(sceneId);
    if (!data) {
      const builder = await getSceneBuilder(sceneId);
      if (seq !== this._loadSeq) return;
      data = builder();
      data.sceneId = sceneId;
      data._dyn = this._indexDynamicNodes(data.group);
      this._sceneBox.setFromObject(data.group);
      data._center = this._sceneBox.getCenter(new THREE.Vector3());
      this._sceneBox.getSize(this._sceneSize);
      data._span = Math.max(14, Math.max(this._sceneSize.x, this._sceneSize.y, this._sceneSize.z) * 0.65);
      data._minY = this._sceneBox.min.y;
      this.sceneCache.set(sceneId, data);
    }

    if (this.activeSceneData && this.activeSceneData.group && this.activeSceneData !== data) {
      this.scene.remove(this.activeSceneData.group);
    }

    this.activeSceneData = data;
    if (!data.group.parent) {
      this.scene.add(data.group);
    }

    AppStore.set({ currentSceneId: sceneId });

    this.applyCutaway(AppStore.state.cutaway);
    this.applyFlowVisibility(AppStore.state.flowVisible);
    AppStore.state.explodeProgress = AppStore.state.exploded ? 1 : 0;
    this._applyExplodeOffsets(AppStore.state.explodeProgress);

    if (this.dirKey) {
      configureKeyShadowLight(this.dirKey, data._center, data._span, this.isSoftwareRenderer ? 1024 : 2048);
      this._sunDir.copy(this.dirKey.position).sub(this.dirKey.target.position).normalize();
      if (this.renderer) this.renderer.shadowMap.needsUpdate = true;
    }

    if (this.grid) {
      this.grid.position.y = sceneId === 'plant' ? -0.06 : Math.min(-0.06, data._minY - 0.15);
      this.grid.scale.setScalar(sceneId === 'plant' ? 1.0 : 0.45);
    }

    this.controls.minDistance = sceneId === 'plant' ? 7 : 3.5;
    this.controls.maxDistance = sceneId === 'plant' ? 145 : 75;

    LabelManager.setLabels(data.labels);

    const vp = data.viewpoints[0];
    this.controls.flyTo(vp.pos, vp.target, 0.85);
    AppStore.set({ activeCameraPreset: vp.id || 'iso' });
  },

  setCameraPreset(presetId) {
    if (!this.activeSceneData) return false;
    const vps = this.activeSceneData.viewpoints || PLANT_VIEWPOINTS;
    const vp = vps.find((v) => v.id === presetId) || PLANT_VIEWPOINTS.find((v) => v.id === presetId);
    if (!vp) return false;
    AppStore.set({ activeCameraPreset: vp.id });
    this.controls.flyTo(vp.pos, vp.target, 0.8);
    if (this.callbacks.onToast) this.callbacks.onToast(`View: ${vp.name}`);
    return true;
  },

  flyTo(pos, target, duration = 0.85) {
    if (!this.controls) return false;
    this.controls.flyTo(pos, target, duration);
    return true;
  },

  resetCamera() {
    if (!this.activeSceneData) return;
    const vp = this.activeSceneData.viewpoints[0] || PLANT_VIEWPOINTS[0];
    AppStore.set({ activeCameraPreset: vp.id || 'iso' });
    this.controls.flyTo(vp.pos, vp.target, 0.8);
  },

  goToViewpointIndex(idx) {
    if (!this.activeSceneData) return;
    const vps = this.activeSceneData.viewpoints;
    const wrapped = ((idx % vps.length) + vps.length) % vps.length;
    const vp = vps[wrapped];
    AppStore.set({ activeCameraPreset: vp.id || 'iso' });
    this.controls.flyTo(vp.pos, vp.target, 0.8);
    if (this.callbacks.onToast) this.callbacks.onToast(`View: ${vp.name}`);
  },

  async goToPresetId(presetId) {
    if (!this.activeSceneData) return;
    const vps = this.activeSceneData.viewpoints;
    const idx = vps.findIndex(v => v.id === presetId);
    if (idx >= 0) {
      this.goToViewpointIndex(idx);
    } else {
      await this.loadScene('plant');
      this.setCameraPreset(presetId);
    }
  },

  toggleCutaway(force) {
    const next = typeof force === 'boolean' ? force : !AppStore.state.cutaway;
    AppStore.set({ cutaway: next });
    this.applyCutaway(next);
    return next;
  },

  applyCutaway(isCutaway) {
    if (!this.activeSceneData || !this.activeSceneData._dyn) return;
    for (const obj of this.activeSceneData._dyn.cutawayCovers) {
      obj.visible = !isCutaway;
    }
    if (this.renderer) this.renderer.shadowMap.needsUpdate = true;
  },

  toggleExplode(force) {
    const next = typeof force === 'boolean' ? force : !AppStore.state.exploded;
    AppStore.set({ exploded: next });
    return next;
  },

  toggleFlow(force) {
    const next = typeof force === 'boolean' ? force : !AppStore.state.flowVisible;
    AppStore.set({ flowVisible: next });
    this.applyFlowVisibility(next);
    return next;
  },

  applyFlowVisibility(show) {
    if (!this.activeSceneData) return;
    for (const stream of this.activeSceneData.flows) {
      stream.group.visible = show;
    }
  },

  setLabelFilter(filter) {
    const next = filter || 'all';
    AppStore.set({ labelFilter: next });
    LabelManager.setFilter(next);
  },

  setLabelsVisible(visible) {
    const next = !!visible;
    AppStore.set({ labelsVisible: next });
    LabelManager.setVisible(next);
  },

  _applyExplodeOffsets(progress) {
    if (!this.activeSceneData || !this.activeSceneData._dyn) return;
    const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
    for (const obj of this.activeSceneData._dyn.explodables) {
      obj.position.copy(obj.userData.basePos).addScaledVector(obj.userData.explodeOffset, eased);
    }
    if (this.renderer) this.renderer.shadowMap.needsUpdate = true;
  },

  _raycastComponent(clientX, clientY) {
    if (!this.activeSceneData || !this.renderer) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.activeSceneData.group.children, true);

    for (const hit of hits) {
      const obj = hit.object;
      if (!obj.visible || obj.isSprite || obj.isPoints) continue;
      if (obj.userData && (obj.userData.skipHighlight || obj.userData.isVolumetricCone)) continue;

      let isFlow = false;
      let cur = obj;
      while (cur) {
        if (cur.userData && cur.userData.isFlowGroup) { isFlow = true; break; }
        cur = cur.parent;
      }
      if (isFlow) continue;

      cur = obj;
      while (cur && !cur.userData.componentId) {
        cur = cur.parent;
      }
      if (cur && cur.userData.componentId) {
        return cur.userData.componentId;
      }
    }
    return null;
  },

  _handlePick(clientX, clientY) {
    const componentId = this._raycastComponent(clientX, clientY);
    this.highlightComponent(componentId);
    if (this.callbacks.onSelectComponent) {
      this.callbacks.onSelectComponent(componentId || null);
    }
  },

  clearHighlight() {
    for (const entry of this.highlightedMeshes) {
      if (entry.mesh && entry.origMat) {
        if (entry.hiMat && entry.hiMat.dispose) entry.hiMat.dispose();
        entry.mesh.material = entry.origMat;
      }
    }
    this.highlightedMeshes = [];
  },

  highlightComponent(componentId) {
    this.clearHighlight();
    if (!this.activeSceneData || !componentId) return;
    if (componentId === 'plant') return;

    this.activeSceneData.group.traverse((obj) => {
      if (
        obj.isMesh &&
        obj.visible &&
        obj.userData.componentId === componentId &&
        !obj.userData.isCutawayCover &&
        !obj.userData.skipHighlight
      ) {
        if (obj.material && (obj.material.transparent || obj.material.isShaderMaterial)) return;
        const origMat = obj.material;
        if (origMat && origMat.clone) {
          const hiMat = origMat.clone();
          if (hiMat.emissive) {
            hiMat.emissive = new THREE.Color(0xd97706);
            hiMat.emissiveIntensity = 0.28;
          }
          obj.material = hiMat;
          this.highlightedMeshes.push({ mesh: obj, origMat, hiMat });
        }
      }
    });
  },

  getSceneInfo() {
    let meshCount = 0;
    let triangleCount = 0;
    if (this.activeSceneData && this.activeSceneData.group) {
      this.activeSceneData.group.traverse((obj) => {
        if (obj.isMesh && obj.visible) {
          meshCount++;
          const g = obj.geometry;
          if (g) {
            const count = obj.isInstancedMesh ? obj.count : 1;
            const tris = g.index ? g.index.count / 3 : (g.attributes.position ? g.attributes.position.count / 3 : 0);
            triangleCount += Math.round(tris * count);
          }
        }
      });
    }
    const info = this.renderer ? this.renderer.info : null;
    const realDrawCalls = this.postprocessing && this.postprocessing.lastSceneDrawCalls > 0
      ? this.postprocessing.lastSceneDrawCalls
      : (info ? info.render.calls : 0);
    return {
      sceneId: AppStore.state.currentSceneId,
      meshCount,
      triangleCount,
      drawCalls: realDrawCalls,
      textures: info ? info.memory.textures : 0,
      programs: info && info.programs ? info.programs.length : 0
    };
  },

  getRenderingAudit() {
    const group = this.activeSceneData ? this.activeSceneData.group : null;

    let dispMeshes = 0;
    let maxDispScale = 0;
    let dispHasNormal = false;

    let treeCount = 0;
    let minBranchDepth = 99;
    let minBranchCount = 999;
    let totalBranches = 0;

    let alphaMeshes = 0;
    let minAlphaTest = 1.0;
    let alphaNonTransparent = true;

    let taggedWood = 0;
    let taggedBark = 0;
    let taggedMoss = 0;

    let railingCount = 0;
    let deckCount = 0;
    let aoMapMatCount = 0;
    const seenMats = new Set();

    let reflectorCount = 0;
    let validReflectors = 0;
    let flowUniformsOk = false;
    let flowTime = 0;
    let flowSpeed = 0;

    let particleSysCount = 0;
    let totalParticles = 0;
    let particleSpriteOk = false;

    let coneCount = 0;
    let lanternCount = 0;
    let minLanternEmissive = 99;

    if (group) {
      group.traverse((obj) => {
        const u = obj.userData || {};

        if (u.renderTech === 'fractal-tree') {
          treeCount++;
          if (typeof u.branchDepth === 'number') minBranchDepth = Math.min(minBranchDepth, u.branchDepth);
          if (typeof u.branchCount === 'number') {
            minBranchCount = Math.min(minBranchCount, u.branchCount);
            totalBranches += u.branchCount;
          }
        }

        if (u.renderTech === 'pcss-railing' && obj.castShadow) {
          railingCount++;
        }

        if (u.isVolumetricCone || u.renderTech === 'volumetric-lighting') {
          coneCount++;
        }

        if (u.renderTech === 'bloom-lantern' && obj.material) {
          lanternCount++;
          if (typeof obj.material.emissiveIntensity === 'number') {
            minLanternEmissive = Math.min(minLanternEmissive, obj.material.emissiveIntensity);
          }
        }

        if (Array.isArray(u.proceduralTextures)) {
          if (u.proceduralTextures.includes('woodGrain')) taggedWood++;
          if (u.proceduralTextures.includes('bark')) taggedBark++;
          if (u.proceduralTextures.includes('moss')) taggedMoss++;
        }

        if (obj.isFlowReflector) {
          reflectorCount++;
          const rt = obj.getRenderTarget && obj.getRenderTarget();
          if (rt && rt.texture) validReflectors++;
          const un = obj.material && obj.material.uniforms;
          if (un && un.tDiffuse && un.textureMatrix && un.tFlowMap && un.tNormalMap && un.uTime && un.uFlowSpeed) {
            flowUniformsOk = true;
            flowTime = un.uTime.value;
            flowSpeed = un.uFlowSpeed.value;
          }
        }

        if (obj.isPoints && u.renderTech === 'particle-mist-spray') {
          particleSysCount++;
          const posAttr = obj.geometry && obj.geometry.getAttribute('position');
          if (posAttr) totalParticles += posAttr.count;
          if (obj.material && obj.material.uniforms && obj.material.uniforms.uSprite?.value) {
            particleSpriteOk = true;
          }
        }

        if (obj.isMesh && obj.material && !Array.isArray(obj.material)) {
          const mat = obj.material;
          if (!seenMats.has(mat)) {
            seenMats.add(mat);
            if (mat.aoMap) aoMapMatCount++;
          }

          if (mat.displacementMap && u.renderTech === 'displacement-mapping') {
            dispMeshes++;
            maxDispScale = Math.max(maxDispScale, mat.displacementScale || 0);
            if (mat.normalMap) dispHasNormal = true;
          }

          if (mat.alphaTest >= 0.45 && (u.renderTech === 'alpha-masking' || obj.isInstancedMesh)) {
            alphaMeshes++;
            minAlphaTest = Math.min(minAlphaTest, mat.alphaTest);
            if (mat.transparent) alphaNonTransparent = false;
          }

          if (obj.receiveShadow && (u.proceduralTextures?.includes('woodGrain') || mat === Materials.cache.concrete || mat === Materials.cache.concreteDark)) {
            deckCount++;
          }
        }
      });
    }

    const pcss = getPCSSAuditState(this.renderer);
    const pp = this.postprocessing ? this.postprocessing.getAudit() : null;
    const reg = Materials.proceduralRegistry || {};

    return {
      sceneId: AppStore.state.currentSceneId,
      displacementMapping: {
        active: dispMeshes > 0 && maxDispScale > 0.5 && dispHasNormal,
        meshCount: dispMeshes,
        maxDisplacementScale: maxDispScale,
        hasNormalMap: dispHasNormal
      },
      fractalTrees: {
        active: treeCount >= 6 && minBranchDepth >= 3 && minBranchCount >= 20,
        treeCount,
        minBranchDepth: treeCount > 0 ? minBranchDepth : 0,
        minBranchCount: treeCount > 0 ? minBranchCount : 0,
        totalBranches
      },
      alphaMasking: {
        active: alphaMeshes > 0 && minAlphaTest >= 0.45 && alphaNonTransparent,
        meshCount: alphaMeshes,
        minAlphaTest: alphaMeshes > 0 ? minAlphaTest : 0,
        allNonTransparent: alphaNonTransparent
      },
      proceduralTextures: {
        active: !!(reg.woodGrain && reg.bark && reg.moss && taggedWood > 0 && taggedBark > 0 && taggedMoss > 0),
        registryKeys: Object.keys(reg),
        woodGrainDims: reg.woodGrain ? `${reg.woodGrain.width}x${reg.woodGrain.height}` : '0x0',
        barkDims: reg.bark ? `${reg.bark.width}x${reg.bark.height}` : '0x0',
        mossDims: reg.moss ? `${reg.moss.width}x${reg.moss.height}` : '0x0',
        taggedCounts: { woodGrain: taggedWood, bark: taggedBark, moss: taggedMoss }
      },
      pcssSoftShadows: {
        active: pcss.active && railingCount > 0 && deckCount > 0,
        shadowChunkPatched: pcss.shadowChunkPatched,
        blockerSamples: pcss.blockerSamples,
        pcfSamples: pcss.pcfSamples,
        railingCount,
        deckCount
      },
      ambientOcclusion: {
        active: !!(pp && pp.ssao.active && aoMapMatCount > 0),
        ssaoEnabled: pp ? pp.ssao.active : false,
        aoMapMaterialCount: aoMapMatCount,
        excludesSpritesPointsReflectors: pp ? pp.ssao.excludesSpritesPointsReflectors : false
      },
      planarReflection: {
        active: reflectorCount > 0 && validReflectors === reflectorCount,
        reflectorCount,
        validRenderTargets: validReflectors
      },
      flowMap: {
        active: flowUniformsOk,
        flowUniformsPresent: flowUniformsOk,
        time: +flowTime.toFixed(3),
        currentTime: +flowTime.toFixed(3),
        flowSpeed: +flowSpeed.toFixed(3)
      },
      particleSystem: {
        active: particleSysCount > 0 && totalParticles >= 400 && particleSpriteOk,
        systemCount: particleSysCount,
        totalParticles,
        spriteReady: particleSpriteOk
      },
      volumetricLighting: {
        active: !!(pp && pp.volumetricPass.active && coneCount > 0),
        volumetricPassEnabled: pp ? pp.volumetricPass.active : false,
        coneCount,
        camDotSun: pp ? pp.volumetricPass.camDotSun : 0
      },
      bloom: {
        active: !!(pp && pp.bloom.active && pp.bloom.threshold >= 1.05 && pp.halfFloatHDR && lanternCount >= 10),
        threshold: pp ? pp.bloom.threshold : 0,
        strength: pp ? pp.bloom.strength : 0,
        radius: pp ? pp.bloom.radius : 0,
        halfFloatHDR: pp ? pp.halfFloatHDR : false,
        hdrLanternCount: lanternCount,
        minEmissiveIntensity: lanternCount > 0 ? minLanternEmissive : 0
      }
    };
  },

  animate() {
    this._animFrameId = requestAnimationFrame(() => this.animate());
    if (!this.isReady) return;

    this._frameCounter++;
    const rawDt = this.clock.getDelta();
    const dt = Math.min(rawDt, 0.05);
    const camDt = Math.min(rawDt, 0.5);
    const state = AppStore.state;

    // 1. Step PWR Simulation Engine
    SimulationEngine.step(dt, state.isPlaying);
    const sim = SimulationEngine.data;

    // Periodic shadow map refresh (skip periodic re-renders on SwiftShader; still updates on scene/preset/frame 1)
    if (this._frameCounter === 1 || (!this.isSoftwareRenderer && state.isPlaying && (this._frameCounter % 4) === 0)) {
      this.renderer.shadowMap.needsUpdate = true;
    }

    // 2. Smoothly animate Exploded View progress
    const targetExplode = state.exploded ? 1 : 0;
    if (Math.abs(state.explodeProgress - targetExplode) > 0.001) {
      state.explodeProgress += (targetExplode - state.explodeProgress) * Math.min(1, dt * 5.5);
      this._applyExplodeOffsets(state.explodeProgress);
    }

    // 3. Synchronize Scene Mechanical, Shader, Water, Particle & Flow Animations (Zero-GC)
    if (this.activeSceneData) {
      const p = sim.powerFraction;
      const activePlay = state.isPlaying;
      const dyn = this.activeSceneData._dyn;

      if (activePlay) {
        for (const nTex of Materials.animatedNormals) {
          nTex.offset.x = (nTex.offset.x + dt * 0.028) % 1;
          nTex.offset.y = (nTex.offset.y + dt * 0.019) % 1;
        }
      }

      // Update Planar Reflection + Flow Map water surfaces
      if (this.activeSceneData.reflectors) {
        const flowSpeed = 0.18 + 0.52 * (sim.coolingFlowM3S / 48.0);
        const foamInt = 0.25 + 0.45 * (sim.coolingFlowM3S / 48.0);
        for (const refl of this.activeSceneData.reflectors) {
          refl.update(activePlay ? dt : 0, flowSpeed, foamInt);
        }
      }

      // Update GPU Outfall Mist/Spray Particle Systems
      if (this.activeSceneData.particleSystems) {
        const flowStrength = Math.max(0.15, sim.coolingFlowM3S / 48.0);
        const pixelRatio = this.renderer ? this.renderer.getPixelRatio() : 1;
        for (const ps of this.activeSceneData.particleSystems) {
          if (ps.material && ps.material.uniforms) {
            if (activePlay) ps.material.uniforms.uTime.value += dt;
            ps.material.uniforms.uFlowStrength.value = flowStrength;
            ps.material.uniforms.uPixelRatio.value = pixelRatio;
          }
        }
      }

      // Update volumetric haze cones subtle pulse
      if (this.activeSceneData.siteUpgrade && this.activeSceneData.siteUpgrade.volumetricCones && activePlay) {
        for (const cone of this.activeSceneData.siteUpgrade.volumetricCones) {
          if (cone.material && cone.material.uniforms && cone.material.uniforms.uTime) {
            cone.material.uniforms.uTime.value += dt;
          }
        }
      }

      if (state.flowVisible) {
        for (const stream of this.activeSceneData.flows) {
          const loopFactor = stream.loopId === 1 ? (sim.loop1FlowPct / 100) : (stream.loopId === 2 ? (sim.loop2FlowPct / 100) : (sim.primaryFlowKgS / 17500));
          if (activePlay) {
            let speedMult = 1.0;
            if (stream.circuit === 'primary') speedMult = Math.max(0.08, loopFactor);
            else if (stream.circuit === 'secondary') speedMult = (sim.scramActive ? 0.05 : p * (sim.gridBreakerClosed ? 1 : 0.25));
            else if (stream.circuit === 'cooling') speedMult = Math.max(0.25, sim.heatRejectedMW / 2050);
            stream.phase = (stream.phase + dt * stream.speed * speedMult) % 1;
          }

          for (const pt of stream.particles) {
            const u = (pt.offset + stream.phase) % 1;
            stream.curve.getPointAt(u, this._tmpPos);
            stream.curve.getTangentAt(u, this._tmpTan);
            pt.mesh.position.copy(this._tmpPos);
            this._tmpLook.copy(this._tmpPos).add(this._tmpTan);
            pt.mesh.lookAt(this._tmpLook);
            const deadLoop = (stream.circuit === 'primary' && loopFactor < 0.05) || (stream.circuit === 'secondary' && sim.steamFlowKgS < 40);
            pt.mesh.scale.setScalar(deadLoop ? 0.001 : 1.0);
          }
        }
      }

      if (activePlay) {
        const turbineRadPerSec = (sim.turbineRpm / 1500) * 6.5;
        for (const obj of dyn.turbines) {
          obj.rotation[obj.userData.spinAxis] += dt * turbineRadPerSec;
        }
        for (const obj of dyn.pumps) {
          const pumpRpm = obj.userData.pumpId === 2 ? sim.rcp2Rpm : sim.rcp1Rpm;
          obj.rotation[obj.userData.spinAxis] += dt * (pumpRpm / 1485) * 6.0;
        }
      }

      const rodWithdrawFrac = Math.max(0, Math.min(1, 1 - sim.controlRodInsertionPct / 100));
      const rodSpeed = sim.scramActive ? 14.0 : 4.2;
      for (const obj of dyn.rods) {
        const targetY = obj.userData.rodMinY + (obj.userData.rodMaxY - obj.userData.rodMinY) * rodWithdrawFrac;
        obj.position.y += (targetY - obj.position.y) * Math.min(1, dt * rodSpeed);
      }

      const lvlScale = Math.max(0.28, Math.min(1.25, sim.pzrLevelPct / 58));
      for (const obj of dyn.pzrWaters) {
        obj.scale.y += (lvlScale - obj.scale.y) * Math.min(1, dt * 3);
      }

      const fluxFrac = Math.max(0.02, sim.neutronFluxPct / 100);
      for (const obj of dyn.coreGlows) {
        if (obj.material.uniforms) {
          obj.material.uniforms.uTime.value = sim.simTime;
          obj.material.uniforms.uPower.value = fluxFrac;
        } else {
          obj.material.emissiveIntensity = 0.10 + 0.88 * fluxFrac;
          obj.material.opacity = 0.22 + 0.58 * fluxFrac;
        }
      }
      for (const obj of dyn.coreLights) {
        obj.intensity = 0.12 + 1.18 * fluxFrac;
      }

      const heaterFrac = sim.pzrHeaterKw / 1800;
      for (const obj of dyn.heaters) {
        obj.material.emissiveIntensity = 0.12 + 1.35 * heaterFrac;
      }

      for (const anim of this.activeSceneData.animatables) {
        if (anim.type === 'polarCrane' && activePlay) {
          anim.obj.rotation.y += dt * anim.speed;
        } else if (anim.type === 'bridgeCrane' && activePlay) {
          anim.obj.position.x = anim.baseX + Math.sin(sim.simTime * anim.speed) * anim.span;
        } else if (anim.type === 'plume') {
          const plumePower = 0.20 + 0.80 * Math.min(1.15, sim.heatRejectedMW / 2050);
          for (const puff of anim.puffs) {
            if (activePlay) {
              puff.phase = (puff.phase + dt * anim.speed * plumePower) % 1;
              puff.mat.rotation += dt * puff.rotSpeed;
            }
            const ph = puff.phase;
            const spread = 1 + ph * 2.15;
            puff.mesh.position.set(
              Math.cos(puff.angle) * puff.radial * spread + ph * 5.8 * puff.driftX,
              anim.originY + ph * anim.height * plumePower,
              Math.sin(puff.angle) * puff.radial * spread + ph * 2.8 * puff.driftZ
            );
            const sc = puff.baseScale * (0.58 + ph * 2.0) * plumePower;
            puff.mesh.scale.set(sc * 1.18, sc * 0.84, sc);
            puff.mat.opacity = Math.sin(ph * Math.PI) * 0.82 * plumePower;
          }
        }
      }
    }

    // 4. Camera damping / wall-clock flyTo transition & HDR Post-Processed Render
    const transitionSettled = this.controls.update(camDt);
    if (transitionSettled && this.renderer) {
      this.renderer.shadowMap.needsUpdate = true;
    }
    if (this.skyDome) {
      this.skyDome.position.copy(this.camera.position);
    }

    if (this.postprocessing) {
      this.postprocessing.render(dt, this._sunDir);
    } else {
      this.renderer.render(this.scene, this.camera);
    }

    // 5. Update 3D -> 2D Component Labels (only in 3D workspace or when container visible)
    const w = this.renderer.domElement.clientWidth;
    const h = this.renderer.domElement.clientHeight;
    LabelManager.update(this.camera, w, h, state, sim);

    // 6. Throttled Live Operating Parameters UI Refresh (~5 Hz)
    const nowMs = performance.now();
    if (this.callbacks.onTickTelemetry && nowMs - this.lastTelemetryAt >= 180) {
      this.lastTelemetryAt = nowMs;
      this.callbacks.onTickTelemetry(sim);
    }
  },

  dispose() {
    this.isReady = false;
    if (this._animFrameId !== null) {
      cancelAnimationFrame(this._animFrameId);
      this._animFrameId = null;
    }
    if (this._onResizeBound) {
      window.removeEventListener('resize', this._onResizeBound);
      this._onResizeBound = null;
    }
    if (this._resizeObserver) {
      this._resizeObserver.disconnect();
      this._resizeObserver = null;
    }
    this.clearHighlight();

    for (const data of this.sceneCache.values()) {
      if (data.reflectors) {
        for (const r of data.reflectors) r.dispose?.();
      }
      data.group?.traverse((obj) => {
        obj.geometry?.dispose?.();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose?.());
          else obj.material.dispose?.();
        }
      });
    }
    this.sceneCache.clear();
    this.activeSceneData = null;

    for (const tex of Materials.textures) {
      tex.dispose?.();
    }
    Materials.textures = [];
    Materials.cache = {};

    this.postprocessing?.dispose();
    this.postprocessing = null;
    this.envRT?.dispose();
    this.envRT = null;
    if (this.skyDome) {
      this.skyDome.geometry?.dispose();
      this.skyDome.material?.dispose();
      this.skyDome = null;
    }
    if (this.renderer) {
      this.renderer.dispose();
      if (this.renderer.domElement && this.renderer.domElement.parentElement) {
        this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
      }
      this.renderer = null;
    }
  }
};

export function getRenderingAudit() {
  return ViewerEngine.getRenderingAudit();
}
