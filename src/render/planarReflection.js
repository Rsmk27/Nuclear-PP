import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

export const FlowReflectorShader = {
  name: 'FlowReflectorShader',

  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    tFlowMap: { value: null },
    tNormalMap: { value: null },
    uTime: { value: 0 },
    uFlowSpeed: { value: 0.42 },
    uFoamIntensity: { value: 0.55 },
    uWaterTint: { value: new THREE.Color(0x134e6f) },
    uFoamColor: { value: new THREE.Color(0xe0f2fe) },
    uDistortion: { value: 0.042 },
    uFresnelPower: { value: 3.2 }
  },

  vertexShader: /* glsl */`
    uniform mat4 textureMatrix;
    varying vec4 vReflUv;
    varying vec2 vLocalUv;
    varying vec3 vWorldPos;

    #include <common>
    #include <logdepthbuf_pars_vertex>

    void main() {
      vLocalUv = uv;
      vReflUv = textureMatrix * vec4(position, 1.0);
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      vWorldPos = worldPosition.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPosition;

      #include <logdepthbuf_vertex>
    }
  `,

  fragmentShader: /* glsl */`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform sampler2D tFlowMap;
    uniform sampler2D tNormalMap;
    uniform float uTime;
    uniform float uFlowSpeed;
    uniform float uFoamIntensity;
    uniform vec3 uWaterTint;
    uniform vec3 uFoamColor;
    uniform float uDistortion;
    uniform float uFresnelPower;

    varying vec4 vReflUv;
    varying vec2 vLocalUv;
    varying vec3 vWorldPos;

    #include <logdepthbuf_pars_fragment>

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float valueNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    void main() {
      #include <logdepthbuf_fragment>

      vec4 flowSample = texture2D(tFlowMap, vLocalUv);
      vec2 flowVec = (flowSample.rg * 2.0 - 1.0);
      float turbulence = flowSample.b;

      // Dual-phase triangle-wave UV advection for seamless continuous current ripples
      float cycle = uTime * uFlowSpeed;
      float phase0 = fract(cycle);
      float phase1 = fract(cycle + 0.5);
      float blend = abs(0.5 - phase0) * 2.0;

      vec2 baseUv = vLocalUv * 5.5;
      vec2 uv0 = baseUv - flowVec * phase0 * 1.45;
      vec2 uv1 = baseUv - flowVec * phase1 * 1.45;

      vec3 n0 = texture2D(tNormalMap, uv0).xyz * 2.0 - 1.0;
      vec3 n1 = texture2D(tNormalMap, uv1).xyz * 2.0 - 1.0;
      vec3 waveN = normalize(mix(n0, n1, blend));

      // Projective planar reflection lookup perturbed by advected ripples
      vec4 projUv = vReflUv;
      projUv.xy += waveN.xy * uDistortion * projUv.w;
      vec3 reflColor = texture2DProj(tDiffuse, projUv).rgb * color;

      // View-dependent Schlick Fresnel between deep cooling water and planar reflection
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      vec3 surfaceN = normalize(vec3(waveN.x * 0.25, 1.0, waveN.y * 0.25));
      float ndotv = clamp(dot(surfaceN, viewDir), 0.0, 1.0);
      float fresnel = clamp(0.14 + 0.86 * pow(1.0 - ndotv, uFresnelPower), 0.14, 0.96);

      // Advected cellular foam streaks following the flow current
      float foamN0 = valueNoise(vLocalUv * 18.0 - flowVec * phase0 * 3.8);
      float foamN1 = valueNoise(vLocalUv * 18.0 - flowVec * phase1 * 3.8);
      float foamStream = mix(foamN0, foamN1, blend);

      float radialDist = length(vLocalUv - vec2(0.5)) * 2.0;
      float sprayRingMask = smoothstep(0.62, 0.38, radialDist) * smoothstep(0.14, 0.42, radialDist);
      float foamCrest = smoothstep(0.62, 0.86, foamStream + turbulence * 0.28 + sprayRingMask * 0.24);
      float foamMask = clamp(foamCrest * uFoamIntensity, 0.0, 0.85);

      // Subtle sun specular glint on ripple crests
      vec3 sunDir = normalize(vec3(0.52, 0.72, 0.46));
      vec3 halfVec = normalize(sunDir + viewDir);
      float spec = pow(max(dot(surfaceN, halfVec), 0.0), 48.0) * 0.32;

      vec3 waterBase = mix(uWaterTint, reflColor, fresnel) + vec3(spec);
      vec3 finalColor = mix(waterBase, uFoamColor, foamMask);

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
};

export class FlowReflector extends Reflector {
  static isSoftwareMode = false;

  constructor(geometry, options = {}) {
    const sw = options.isSoftware !== undefined ? options.isSoftware : FlowReflector.isSoftwareMode;
    const textureWidth = options.textureWidth || (sw ? 128 : 512);
    const textureHeight = options.textureHeight || (sw ? 128 : 512);
    const multisample = options.multisample !== undefined ? options.multisample : (sw ? 0 : 2);

    super(geometry, {
      color: options.color !== undefined ? options.color : 0xd6ecfa,
      textureWidth,
      textureHeight,
      clipBias: options.clipBias !== undefined ? options.clipBias : 0.003,
      multisample,
      shader: FlowReflectorShader
    });

    this.isFlowReflector = true;
    this._updateInterval = options.updateInterval !== undefined ? options.updateInterval : (sw ? 60 : 1);
    this._frameCounter = 0;

    const baseOnBeforeRender = this.onBeforeRender;
    this.onBeforeRender = (renderer, scene, camera, ...rest) => {
      if (this._updateInterval > 1) {
        this._frameCounter++;
        // Render first frame immediately so reflection target is never blank
        if (this._frameCounter > 1 && (this._frameCounter % this._updateInterval) !== 0) {
          return;
        }
      }
      baseOnBeforeRender.call(this, renderer, scene, camera, ...rest);
    };

    this.userData.renderTech = ['planar-reflection', 'flow-map'];
    this.userData.skipHighlight = true;
    this.userData.noShadow = true;
    this.userData.noAO = true;

    this.material.uniforms.tFlowMap.value = options.flowMap || null;
    this.material.uniforms.tNormalMap.value = options.normalMap || null;
    this.material.uniforms.uFlowSpeed.value = options.flowSpeed !== undefined ? options.flowSpeed : 0.42;
    this.material.uniforms.uFoamIntensity.value = options.foamIntensity !== undefined ? options.foamIntensity : 0.55;
    if (options.waterTint) this.material.uniforms.uWaterTint.value.set(options.waterTint);
  }

  update(dt, flowSpeed = null, foamIntensity = null) {
    if (!this.material || !this.material.uniforms) return;
    this.material.uniforms.uTime.value += dt;
    if (flowSpeed !== null) {
      this.material.uniforms.uFlowSpeed.value = flowSpeed;
    }
    if (foamIntensity !== null) {
      this.material.uniforms.uFoamIntensity.value = foamIntensity;
    }
  }
}
