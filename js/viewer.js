import { AppStore, SimulationEngine } from './store.js';
import { SYSTEM_COLORS, PLANT_VIEWPOINTS } from './data.js';
import { Materials } from './materials.js';
import { getSceneBuilder, prefetchSecondaryScenes } from './scenes/index.js';

export class CameraController {
  constructor(camera, domElement) {
    this.camera = camera;
    this.dom = domElement;

    this.target = new THREE.Vector3(2, 6, 0);
    this.targetGoal = this.target.clone();
    this.spherical = new THREE.Spherical(68, Math.PI * 0.36, Math.PI * 0.24);
    this.sphericalGoal = this.spherical.clone();
    this.minDistance = 4;
    this.maxDistance = 140;
    this.dampingFactor = 11.5;

    // Smooth camera interpolation state
    this.transition = null;

    // Pointer interaction state
    this.mode = null; // 'orbit' | 'pan' | 'pinch'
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
      this.dom.setPointerCapture(e.pointerId);
      this.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (this.transition) {
        // Seamlessly hand off current position to damped goals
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
    this.transition = { fromPos, fromTarget, toPos, toTarget, elapsed: 0, duration };
  }

  update(dt) {
    if (this.transition) {
      this.transition.elapsed += dt;
      const t = Math.min(1, this.transition.elapsed / this.transition.duration);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      this.camera.position.lerpVectors(this.transition.fromPos, this.transition.toPos, ease);
      this.target.lerpVectors(this.transition.fromTarget, this.transition.toTarget, ease);
      this.camera.lookAt(this.target);

      this._offset.subVectors(this.camera.position, this.target);
      this.spherical.setFromVector3(this._offset);
      this.sphericalGoal.copy(this.spherical);
      this.targetGoal.copy(this.target);

      if (t >= 1) this.transition = null;
      return;
    }

    // Smooth exponential damping for silky-smooth orbit, pan, and wheel zoom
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
  }
}

export const LabelManager = {
  container: null,
  elements: [],
  onLabelClick: null,
  _projVec: new THREE.Vector3(),

  init(containerEl, onClickCb) {
    this.container = containerEl;
    this.onLabelClick = onClickCb;
  },

  setLabels(labelDefs) {
    this.container.innerHTML = '';
    this.elements = [];

    for (const def of labelDefs) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'scene-label';
      const sysColor = (SYSTEM_COLORS[def.system] || SYSTEM_COLORS.structural).hex;
      btn.innerHTML = `<span class="label-dot" style="background:${sysColor}"></span><span>${def.title}</span>`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (this.onLabelClick) this.onLabelClick(def);
      });
      this.container.appendChild(btn);
      this.elements.push({ def, el: btn, x: 0, y: 0, visible: false });
    }
  },

  update(camera, width, height, state) {
    const mode = state.labelMode;
    const selectedId = state.selectedComponentId;
    const placed = [];

    for (const item of this.elements) {
      const { def, el } = item;

      let show = true;
      if (mode === 'none') show = false;
      else if (mode === 'selected') show = (def.componentId === selectedId);
      else if (mode === 'primary' || mode === 'secondary' || mode === 'cooling') {
        show = (def.system === mode);
      }

      if (!show) {
        el.style.display = 'none';
        continue;
      }

      this._projVec.copy(def.pos);
      if (def.followObj && def.followBase) {
        this._projVec.add(def.followObj.position).sub(def.followBase);
      }
      const proj = this._projVec.project(camera);
      if (proj.z > 1 || proj.x < -1.05 || proj.x > 1.05 || proj.y < -1.05 || proj.y > 1.05) {
        el.style.display = 'none';
        continue;
      }

      let sx = (proj.x * 0.5 + 0.5) * width;
      let sy = (-proj.y * 0.5 + 0.5) * height;

      const approxW = 128;
      const approxH = 26;
      for (let attempt = 0; attempt < 3; attempt++) {
        let collided = false;
        for (const p of placed) {
          if (Math.abs(sx - p.x) < approxW && Math.abs(sy - p.y) < approxH) {
            sy -= approxH + 4;
            collided = true;
          }
        }
        if (!collided) break;
      }

      const drawerEl = document.getElementById('mcr-drawer');
      const drawerVisible = drawerEl && !drawerEl.classList.contains('hidden');
      const maxSy = drawerVisible ? (drawerEl.getBoundingClientRect().top - 16) : (height - 96);

      sx = Math.max(70, Math.min(width - 70, sx));
      if (drawerVisible && sy > maxSy + 18) {
        el.style.display = 'none';
        continue;
      }
      sy = Math.max(66, Math.min(maxSy, sy));

      placed.push({ x: sx, y: sy });

      el.style.display = 'inline-flex';
      el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
      el.classList.toggle('selected', def.componentId === selectedId);
    }
  }
};

export const ViewerEngine = {
  renderer: null,
  scene: null,
  camera: null,
  controls: null,
  dirKey: null,
  grid: null,
  envRT: null,
  cachedMatSet: null,
  raycaster: new THREE.Raycaster(),
  pointer: new THREE.Vector2(),
  clock: new THREE.Clock(),
  activeSceneData: null,
  sceneCache: new Map(),
  highlightedMeshes: [],
  lastHoverCheck: 0,
  lastShadowAt: 0,
  _loadSeq: 0,
  isReady: false,
  callbacks: {},
  _tmpPos: new THREE.Vector3(),
  _tmpTan: new THREE.Vector3(),
  _tmpLook: new THREE.Vector3(),
  _sceneBox: new THREE.Box3(),
  _sceneCenter: new THREE.Vector3(),
  _sceneSize: new THREE.Vector3(),

  setCallbacks(cbs) {
    this.callbacks = cbs || {};
  },

  init(containerEl) {
    try {
      this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.setSize(containerEl.clientWidth, containerEl.clientHeight);
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.shadowMap.autoUpdate = false;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.04;
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      containerEl.appendChild(this.renderer.domElement);
    } catch (err) {
      document.getElementById('webgl-fallback').classList.remove('hidden');
      console.error('WebGL initialization failed:', err);
      return false;
    }

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0xe4ebf2, 120, 290);
    this.camera = new THREE.PerspectiveCamera(42, containerEl.clientWidth / containerEl.clientHeight, 0.25, 360);

    // Fast compact Studio Environment Map (PMREM IBL)
    this.envRT = this._createStudioEnvironment();
    if (this.envRT) {
      this.scene.environment = this.envRT.texture;
    }

    // Studio Engineering 3-Point + Rim Lighting Rig
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x8b97a6, 0.52);
    this.scene.add(hemi);

    const dirKey = new THREE.DirectionalLight(0xfffaf2, 1.15);
    dirKey.position.set(42, 64, 46);
    dirKey.castShadow = true;
    dirKey.shadow.mapSize.width = 1024;
    dirKey.shadow.mapSize.height = 1024;
    dirKey.shadow.camera.near = 4;
    dirKey.shadow.camera.far = 190;
    const d = 54;
    dirKey.shadow.camera.left = -d;
    dirKey.shadow.camera.right = d;
    dirKey.shadow.camera.top = d;
    dirKey.shadow.camera.bottom = -d;
    dirKey.shadow.bias = -0.0005;
    dirKey.shadow.normalBias = 0.04;
    this.scene.add(dirKey);
    this.scene.add(dirKey.target);
    this.dirKey = dirKey;

    const dirFill = new THREE.DirectionalLight(0xdbeafe, 0.42);
    dirFill.position.set(-45, 28, -32);
    this.scene.add(dirFill);

    const dirRim = new THREE.DirectionalLight(0xf0f7ff, 0.50);
    dirRim.position.set(-18, 36, -55);
    this.scene.add(dirRim);

    const grid = new THREE.GridHelper(120, 48, 0xbcc7d4, 0xd4dde7);
    grid.position.y = -0.05;
    grid.material.transparent = true;
    grid.material.opacity = 0.40;
    this.scene.add(grid);
    this.grid = grid;

    Materials.init(this.renderer);
    this.cachedMatSet = new Set(Object.values(Materials.cache));
    this.controls = new CameraController(this.camera, this.renderer.domElement);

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

    window.addEventListener('resize', () => this._onResize(containerEl));
    this.isReady = true;
    return true;
  },

  _createStudioEnvironment() {
    try {
      const w = 256, h = 128;
      const c = document.createElement('canvas');
      c.width = w; c.height = h;
      const ctx = c.getContext('2d');

      const skyGrad = ctx.createLinearGradient(0, 0, 0, h);
      skyGrad.addColorStop(0.0, '#ffffff');
      skyGrad.addColorStop(0.28, '#e2edf8');
      skyGrad.addColorStop(0.49, '#d1dce8');
      skyGrad.addColorStop(0.51, '#7a8796');
      skyGrad.addColorStop(1.0, '#465261');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      const softboxes = [
        [45, 19, 55, 17, 'rgba(255, 253, 245, 0.95)'],
        [140, 15, 65, 16, 'rgba(255, 255, 255, 0.95)'],
        [212, 22, 35, 14, 'rgba(235, 245, 255, 0.90)'],
        [88, 44, 40, 11, 'rgba(255, 246, 230, 0.72)'],
        [190, 46, 45, 11, 'rgba(219, 234, 254, 0.78)']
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
      envTex.encoding = THREE.sRGBEncoding;

      const pmrem = new THREE.PMREMGenerator(this.renderer);
      pmrem.compileEquirectangularShader();
      const rt = pmrem.fromEquirectangular(envTex);
      envTex.dispose();
      pmrem.dispose();
      return rt;
    } catch (e) {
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
    if (!this.renderer || !this.camera) return;
    const w = containerEl.clientWidth;
    const h = containerEl.clientHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  },

  async loadScene(sceneId) {
    const seq = ++this._loadSeq;
    this.clearHighlight();

    let data = this.sceneCache.get(sceneId);
    if (!data) {
      const builder = await getSceneBuilder(sceneId);
      if (seq !== this._loadSeq) return;
      data = builder();
      data._dyn = this._indexDynamicNodes(data.group);
      this._sceneBox.setFromObject(data.group);
      data._center = this._sceneBox.getCenter(new THREE.Vector3());
      this._sceneBox.getSize(this._sceneSize);
      data._span = Math.max(12, Math.max(this._sceneSize.x, this._sceneSize.y, this._sceneSize.z) * 0.65);
      data._minY = this._sceneBox.min.y;
      this.sceneCache.set(sceneId, data);
      if (sceneId === 'plant') prefetchSecondaryScenes();
    }

    if (this.activeSceneData && this.activeSceneData.group && this.activeSceneData !== data) {
      this.scene.remove(this.activeSceneData.group);
    }

    this.activeSceneData = data;
    if (!data.group.parent) {
      this.scene.add(data.group);
    }

    this.applyCutaway(AppStore.state.cutawayMode);
    this.applyFlowVisibility(AppStore.state.showFlow);
    AppStore.state.explodeProgress = AppStore.state.explodedMode ? 1 : 0;
    this._applyExplodeOffsets(AppStore.state.explodeProgress);

    if (this.dirKey) {
      const span = data._span;
      this.dirKey.position.set(
        data._center.x + span * 0.88,
        data._center.y + span * 1.35,
        data._center.z + span * 0.92
      );
      this.dirKey.target.position.copy(data._center);
      this.dirKey.target.updateMatrixWorld();
      this.dirKey.shadow.camera.left = -span;
      this.dirKey.shadow.camera.right = span;
      this.dirKey.shadow.camera.top = span;
      this.dirKey.shadow.camera.bottom = -span;
      this.dirKey.shadow.camera.near = Math.max(1, span * 0.1);
      this.dirKey.shadow.camera.far = span * 4.5;
      this.dirKey.shadow.camera.updateProjectionMatrix();
      this.renderer.shadowMap.needsUpdate = true;
    }

    if (this.grid) {
      this.grid.position.y = sceneId === 'plant' ? -0.05 : Math.min(-0.05, data._minY - 0.15);
      this.grid.scale.setScalar(sceneId === 'plant' ? 1.0 : 0.45);
    }

    this.controls.minDistance = sceneId === 'plant' ? 7 : 3.5;
    this.controls.maxDistance = sceneId === 'plant' ? 140 : 75;

    LabelManager.setLabels(data.labels);

    const vp = data.viewpoints[0];
    this.controls.flyTo(vp.pos, vp.target, 0.85);
    AppStore.set({ currentViewIndex: 0 });
  },

  goToViewpointIndex(idx) {
    if (!this.activeSceneData) return;
    const vps = this.activeSceneData.viewpoints;
    const wrapped = ((idx % vps.length) + vps.length) % vps.length;
    const vp = vps[wrapped];
    this.controls.flyTo(vp.pos, vp.target, 0.8);
    AppStore.set({ currentViewIndex: wrapped });
    if (this.callbacks.onToast) this.callbacks.onToast(`View: ${vp.name}`);
  },

  async goToPresetId(presetId) {
    if (!this.activeSceneData) return;
    const vps = this.activeSceneData.viewpoints;
    const idx = vps.findIndex(v => v.id === presetId);
    if (idx >= 0) {
      this.goToViewpointIndex(idx);
    } else {
      AppStore.set({ currentSceneId: 'plant' });
      await this.loadScene('plant');
      const pIdx = PLANT_VIEWPOINTS.findIndex(v => v.id === presetId);
      if (pIdx >= 0) this.goToViewpointIndex(pIdx);
    }
  },

  applyCutaway(isCutaway) {
    if (!this.activeSceneData || !this.activeSceneData._dyn) return;
    for (const obj of this.activeSceneData._dyn.cutawayCovers) {
      obj.visible = !isCutaway;
    }
    this.renderer.shadowMap.needsUpdate = true;
  },

  applyFlowVisibility(show) {
    if (!this.activeSceneData) return;
    for (const stream of this.activeSceneData.flows) {
      stream.group.visible = show;
    }
  },

  _applyExplodeOffsets(progress) {
    if (!this.activeSceneData || !this.activeSceneData._dyn) return;
    const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
    for (const obj of this.activeSceneData._dyn.explodables) {
      obj.position.copy(obj.userData.basePos).addScaledVector(obj.userData.explodeOffset, eased);
    }
    this.renderer.shadowMap.needsUpdate = true;
  },

  _raycastComponent(clientX, clientY) {
    if (!this.activeSceneData) return null;
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.activeSceneData.group.children, true);

    for (const hit of hits) {
      const obj = hit.object;
      if (!obj.visible || obj.isSprite) continue;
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
    if (componentId && this.callbacks.onSelectComponent) {
      this.callbacks.onSelectComponent(componentId);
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
      if (obj.isMesh && obj.visible && obj.userData.componentId === componentId && !obj.userData.isCutawayCover && !obj.userData.skipHighlight) {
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

  animate() {
    requestAnimationFrame(() => this.animate());
    if (!this.isReady) return;

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const state = AppStore.state;

    // 1. Step independent PWR Simulation Engine
    SimulationEngine.step(dt, state.isPlaying);
    const sim = SimulationEngine.data;

    // 2. Smoothly animate Exploded View progress
    const targetExplode = state.explodedMode ? 1 : 0;
    if (Math.abs(state.explodeProgress - targetExplode) > 0.001) {
      state.explodeProgress += (targetExplode - state.explodeProgress) * Math.min(1, dt * 5.5);
      this._applyExplodeOffsets(state.explodeProgress);
    }

    // 3. Synchronize Scene Mechanical, Shader, Water & Flow Animations (Zero-Traverse, Zero-GC)
    if (this.activeSceneData) {
      const p = sim.powerFraction;
      const activePlay = state.isPlaying;
      const dyn = this.activeSceneData._dyn;

      if (activePlay) {
        for (const nTex of Materials.animatedNormals) {
          nTex.offset.x = (nTex.offset.x + dt * 0.028) % 1;
          nTex.offset.y = (nTex.offset.y + dt * 0.019) % 1;
        }
        const nowMs = performance.now();
        if (nowMs - this.lastShadowAt > 120) {
          this.lastShadowAt = nowMs;
          this.renderer.shadowMap.needsUpdate = true;
        }
      }

      if (state.showFlow) {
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

    // 4. Camera damping / transition & Render
    this.controls.update(dt);
    this.renderer.render(this.scene, this.camera);

    // 5. Update 3D -> 2D Component Labels
    LabelManager.update(
      this.camera,
      this.renderer.domElement.clientWidth,
      this.renderer.domElement.clientHeight,
      state
    );

    // 6. Throttled Live Operating Parameters UI Refresh (~5 Hz)
    if (this.callbacks.onTickTelemetry) {
      this.callbacks.onTickTelemetry(sim);
    }
  }
};
