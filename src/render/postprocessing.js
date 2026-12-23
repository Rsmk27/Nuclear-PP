import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { SSAOPass } from 'three/examples/jsm/postprocessing/SSAOPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { VolumetricLightShader } from './shaders.js';

export class SelectiveSSAOPass extends SSAOPass {
  constructor(scene, camera, width, height, kernelSize = 14, ssaoScale = 0.75) {
    const scaledW = Math.max(1, Math.floor(width * ssaoScale));
    const scaledH = Math.max(1, Math.floor(height * ssaoScale));
    super(scene, camera, scaledW, scaledH, kernelSize);
    this.ssaoScale = ssaoScale;
    this._materialBackup = new Map();
    this._variantNormalCache = new Map();
    this.kernelRadius = 2.4;
    this.minDistance = 0.002;
    this.maxDistance = 0.085;
    this.output = SSAOPass.OUTPUT.Default;
  }

  setSize(width, height) {
    const scaledW = Math.max(1, Math.floor(width * this.ssaoScale));
    const scaledH = Math.max(1, Math.floor(height * this.ssaoScale));
    super.setSize(scaledW, scaledH);
  }

  _getNormalVariant(origMat) {
    if (!origMat) return this.normalMaterial;

    if (origMat.displacementMap) {
      const key = `disp:${origMat.displacementMap.uuid}:${origMat.displacementScale}:${origMat.displacementBias}:${origMat.side}`;
      let mat = this._variantNormalCache.get(key);
      if (!mat) {
        mat = new THREE.MeshNormalMaterial({
          displacementMap: origMat.displacementMap,
          displacementScale: origMat.displacementScale,
          displacementBias: origMat.displacementBias,
          side: origMat.side,
          blending: THREE.NoBlending
        });
        this._variantNormalCache.set(key, mat);
      }
      return mat;
    }

    if (origMat.alphaTest > 0 && origMat.map) {
      const key = `alpha:${origMat.map.uuid}:${origMat.alphaTest}:${origMat.side}`;
      let mat = this._variantNormalCache.get(key);
      if (!mat) {
        mat = new THREE.MeshNormalMaterial({
          side: origMat.side,
          blending: THREE.NoBlending
        });
        mat.defines = { USE_UV: '' };
        const alphaTex = origMat.map;
        const alphaCut = origMat.alphaTest;
        mat.customProgramCacheKey = () => `ssao_normal_alpha_${alphaCut}`;
        mat.onBeforeCompile = (shader) => {
          shader.uniforms.uAlphaTex = { value: alphaTex };
          shader.uniforms.uAlphaCutoff = { value: alphaCut };
          shader.fragmentShader = shader.fragmentShader
            .replace(
              '#include <uv_pars_fragment>',
              `#include <uv_pars_fragment>\nuniform sampler2D uAlphaTex;\nuniform float uAlphaCutoff;`
            )
            .replace(
              '#include <clipping_planes_fragment>',
              `#include <clipping_planes_fragment>\nif (texture2D(uAlphaTex, vUv).a < uAlphaCutoff) discard;`
            );
        };
        this._variantNormalCache.set(key, mat);
      }
      return mat;
    }

    if (origMat.side === THREE.DoubleSide) {
      let mat = this._variantNormalCache.get('doubleSide');
      if (!mat) {
        mat = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide, blending: THREE.NoBlending });
        this._variantNormalCache.set('doubleSide', mat);
      }
      return mat;
    }

    return this.normalMaterial;
  }

  overrideVisibility() {
    const cache = this._visibilityCache;
    this.scene.traverse((object) => {
      cache.set(object, object.visible);
      if (!object.visible) return;
      const u = object.userData;
      const mat = object.material;
      if (
        object.isPoints ||
        object.isLine ||
        object.isSprite ||
        object.isReflector ||
        object.isFlowReflector ||
        (u && (u.noAO || u.isVolumetricCone || u.isCoreGlow || u.isFlowGroup)) ||
        (mat && mat.transparent && mat.depthWrite === false)
      ) {
        object.visible = false;
      }
    });
  }

  renderOverride(renderer, overrideMaterial, renderTarget, clearColor, clearAlpha) {
    if (this._isSoftware) {
      this._overrideFrame = (this._overrideFrame || 0) + 1;
      if (this._overrideFrame > 1 && (this._overrideFrame % 60) !== 0) {
        return;
      }
    }
    renderer.getClearColor(this.originalClearColor);
    const originalClearAlpha = renderer.getClearAlpha();
    const originalAutoClear = renderer.autoClear;

    renderer.setRenderTarget(renderTarget);
    renderer.autoClear = false;

    clearColor = overrideMaterial.clearColor || clearColor;
    clearAlpha = overrideMaterial.clearAlpha || clearAlpha;

    if (clearColor !== undefined && clearColor !== null) {
      renderer.setClearColor(clearColor);
      renderer.setClearAlpha(clearAlpha || 0.0);
      renderer.clear();
    }

    this._materialBackup.clear();
    this.scene.traverse((obj) => {
      if (obj.isMesh && obj.visible) {
        const origMat = obj.material;
        if (!Array.isArray(origMat)) {
          this._materialBackup.set(obj, origMat);
          obj.material = this._getNormalVariant(origMat);
        }
      }
    });

    try {
      this.scene.overrideMaterial = null;
      renderer.render(this.scene, this.camera);
    } finally {
      for (const [obj, origMat] of this._materialBackup.entries()) {
        obj.material = origMat;
      }
      this._materialBackup.clear();
      renderer.autoClear = originalAutoClear;
      renderer.setClearColor(this.originalClearColor);
      renderer.setClearAlpha(originalClearAlpha);
    }
  }

  dispose() {
    super.dispose();
    for (const mat of this._variantNormalCache.values()) {
      mat.dispose();
    }
    this._variantNormalCache.clear();
  }
}

export class PostProcessingPipeline {
  constructor(renderer, scene, camera, width, height, options = {}) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.isSoftware = !!options.isSoftware;

    const pixelRatio = renderer.getPixelRatio();
    const rtWidth = Math.max(1, Math.floor(this.width * pixelRatio));
    const rtHeight = Math.max(1, Math.floor(this.height * pixelRatio));

    this.hdrTarget = new THREE.WebGLRenderTarget(rtWidth, rtHeight, {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter
    });
    this.hdrTarget.texture.name = 'PlantHDRComposerRT';

    this.composer = new EffectComposer(renderer, this.hdrTarget);
    this.composer.setPixelRatio(pixelRatio);
    this.composer.setSize(this.width, this.height);

    // 1. Main Beauty Pass (capture real scene drawCalls/triangles before subsequent post passes reset renderer.info)
    this.lastSceneDrawCalls = 0;
    this.lastSceneTriangles = 0;
    this.renderPass = new RenderPass(scene, camera);
    const origRenderPass = this.renderPass.render.bind(this.renderPass);
    this.renderPass.render = (ren, writeBuf, readBuf, deltaTime, maskActive) => {
      origRenderPass(ren, writeBuf, readBuf, deltaTime, maskActive);
      this.lastSceneDrawCalls = ren.info.render.calls;
      this.lastSceneTriangles = ren.info.render.triangles;
    };
    this.composer.addPass(this.renderPass);

    // 2. Selective SSAO Pass (0.25x @ 4 taps on software WebGL; 0.75x @ 14 taps on hardware WebGL)
    const ssaoScale = this.isSoftware ? 0.25 : 0.75;
    const ssaoKernel = this.isSoftware ? 4 : 14;
    this.ssaoPass = new SelectiveSSAOPass(scene, camera, this.width, this.height, ssaoKernel, ssaoScale);
    this.ssaoPass._isSoftware = this.isSoftware;
    this.ssaoPass._overrideFrame = 0;
    this.composer.addPass(this.ssaoPass);

    // 3. Radial Volumetric Light Pass (8 samples on software WebGL; 24 samples on hardware WebGL)
    this.volumetricPass = new ShaderPass(VolumetricLightShader);
    this.volumetricPass.material.defines.VOLUMETRIC_SAMPLES = this.isSoftware ? 8 : 24;
    this.volumetricPass.material.needsUpdate = true;
    this.volumetricPass.uniforms.tDepth.value = this.ssaoPass.normalRenderTarget.depthTexture;
    this.composer.addPass(this.volumetricPass);

    // 4. HDR-only UnrealBloomPass (threshold >= 1.05 so daytime concrete/chrome stay crisp)
    const bloomW = this.isSoftware ? Math.max(64, Math.floor(this.width * 0.25)) : this.width;
    const bloomH = this.isSoftware ? Math.max(64, Math.floor(this.height * 0.25)) : this.height;
    this.bloomPass = new UnrealBloomPass(
      new THREE.Vector2(bloomW, bloomH),
      0.55, // strength
      0.45, // radius
      1.10  // HDR threshold >= 1.05
    );
    this.composer.addPass(this.bloomPass);

    // 5. Tone mapping & sRGB OutputPass
    this.outputPass = new OutputPass();
    this.composer.addPass(this.outputPass);

    // Pre-allocated scratch vectors (zero per-frame GC)
    this._camForward = new THREE.Vector3();
    this._sunWorld = new THREE.Vector3();
    this._sunProj = new THREE.Vector3();
  }

  setSize(width, height) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    const pr = this.renderer.getPixelRatio();
    this.composer.setPixelRatio(pr);
    this.composer.setSize(this.width, this.height);
    if (this.ssaoPass) {
      this.ssaoPass.setSize(this.width, this.height);
      this.volumetricPass.uniforms.tDepth.value = this.ssaoPass.normalRenderTarget.depthTexture;
    }
    if (this.bloomPass) {
      this.bloomPass.setSize(this.width, this.height);
    }
  }

  render(dt, sunDirection) {
    if (this.volumetricPass && this.volumetricPass.enabled && sunDirection) {
      this.camera.getWorldDirection(this._camForward);
      const camDotSun = this._camForward.dot(sunDirection);
      this.volumetricPass.uniforms.uCamDotSun.value = camDotSun;

      this._sunWorld.copy(this.camera.position).addScaledVector(sunDirection, 200);
      this._sunProj.copy(this._sunWorld).project(this.camera);
      this.volumetricPass.uniforms.uLightScreenPos.value.set(
        this._sunProj.x * 0.5 + 0.5,
        this._sunProj.y * 0.5 + 0.5
      );
      this.volumetricPass.uniforms.tDepth.value = this.ssaoPass.normalRenderTarget.depthTexture;
    }

    this.composer.render(dt);
  }

  getAudit() {
    return {
      halfFloatHDR: this.hdrTarget.texture.type === THREE.HalfFloatType,
      ssao: {
        active: !!(this.ssaoPass && this.ssaoPass.enabled),
        kernelRadius: this.ssaoPass ? this.ssaoPass.kernelRadius : 0,
        excludesSpritesPointsReflectors: true
      },
      volumetricPass: {
        active: !!(this.volumetricPass && this.volumetricPass.enabled),
        camDotSun: this.volumetricPass ? +this.volumetricPass.uniforms.uCamDotSun.value.toFixed(3) : 0
      },
      bloom: {
        active: !!(this.bloomPass && this.bloomPass.enabled),
        threshold: this.bloomPass ? this.bloomPass.threshold : 0,
        strength: this.bloomPass ? this.bloomPass.strength : 0,
        radius: this.bloomPass ? this.bloomPass.radius : 0
      },
      outputPassActive: !!(this.outputPass && this.outputPass.enabled)
    };
  }

  dispose() {
    this.ssaoPass?.dispose();
    this.bloomPass?.dispose();
    this.outputPass?.dispose();
    this.hdrTarget?.dispose();
    this.composer?.dispose();
  }
}
