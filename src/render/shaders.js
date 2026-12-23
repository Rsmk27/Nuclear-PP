import * as THREE from 'three';

/**
 * Cherenkov radiation glow shader inside the Reactor Pressure Vessel core
 */
export function createCherenkovMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPower: { value: 1.0 },
      uColorCore: { value: new THREE.Color(0x60b8ff) },
      uColorEdge: { value: new THREE.Color(0x1e40ff) }
    },
    vertexShader: /* glsl */`
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPosition.xyz;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */`
      uniform float uTime;
      uniform float uPower;
      uniform vec3 uColorCore;
      uniform vec3 uColorEdge;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 v = normalize(vViewPos);
        float fresnel = pow(1.0 - abs(dot(n, v)), 1.75);
        float axial = sin(vUv.y * 3.14159265);
        float pulse = 0.88 + 0.12 * sin(uTime * 2.6 + vUv.y * 6.0);
        float intensity = (0.28 + 0.72 * fresnel) * (0.45 + 0.55 * axial) * pulse * (0.15 + 0.85 * uPower);
        vec3 col = mix(uColorEdge, uColorCore, 0.4 + 0.6 * axial);
        gl_FragColor = vec4(col * (1.2 + 0.6 * uPower), clamp(intensity * 0.62, 0.0, 0.75));
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

/**
 * GPU-driven THREE.Points mist & spray droplet particle shader
 * aKind: 0.0 = falling cooling spray droplet under sprayRing/fillDeck & outfall, 1.0 = rising turbulent mist puff
 */
export function createMistSprayMaterial(spriteTex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uFlowStrength: { value: 1.0 },
      uPixelRatio: { value: 1.0 },
      uSprite: { value: spriteTex }
    },
    vertexShader: /* glsl */`
      attribute vec3 aVelocity;
      attribute float aSeed;
      attribute float aKind;
      attribute float aSize;

      uniform float uTime;
      uniform float uFlowStrength;
      uniform float uPixelRatio;

      varying float vLife;
      varying float vKind;

      void main() {
        float speed = (aKind > 0.5 ? 0.42 : 0.78) * (0.45 + 0.65 * uFlowStrength);
        float t = fract(aSeed + uTime * speed);
        vLife = t;
        vKind = aKind;

        vec3 pos = position;
        if (aKind < 0.5) {
          // Ballistic falling spray droplets + radial splash outward at basin surface
          float fallT = t * 1.15;
          pos += aVelocity * fallT;
          pos.y -= 4.8 * fallT * fallT;
          pos.y = max(0.76, pos.y);
          if (pos.y <= 0.80) {
            float splash = (t - 0.65) * 2.5;
            pos.xz += normalize(aVelocity.xz + vec2(0.001)) * max(0.0, splash) * 0.85;
          }
        } else {
          // Expanding buoyant mist billow rising from basin/outfall impact zone
          pos += aVelocity * (t * 2.1);
          pos.x += sin(uTime * 1.4 + aSeed * 18.0) * 0.45 * t;
          pos.z += cos(uTime * 1.2 + aSeed * 14.0) * 0.45 * t;
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        float growth = aKind > 0.5 ? (0.7 + t * 2.1) : (0.85 + 0.3 * sin(t * 3.14159));
        float ptSize = aSize * growth * (0.45 + 0.55 * uFlowStrength);
        gl_PointSize = clamp(ptSize * uPixelRatio * (180.0 / max(1.0, -mvPosition.z)), 2.0, 92.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */`
      uniform sampler2D uSprite;
      uniform float uFlowStrength;
      varying float vLife;
      varying float vKind;

      void main() {
        vec4 tex = texture2D(uSprite, gl_PointCoord);
        if (tex.a < 0.02) discard;

        float fade = sin(clamp(vLife, 0.0, 1.0) * 3.14159265);
        float baseAlpha = vKind > 0.5 ? 0.34 : 0.62;
        vec3 col = vKind > 0.5 ? vec3(0.88, 0.95, 1.0) : vec3(0.78, 0.93, 1.0);
        float alpha = tex.a * fade * baseAlpha * clamp(uFlowStrength, 0.15, 1.25);
        gl_FragColor = vec4(col, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending
  });
}

/**
 * Volumetric light haze cone ShaderMaterial (Fresnel edge fade + vertical distance attenuation)
 */
export function createVolumetricConeMaterial(colorHex = 0xffebc2, intensity = 0.24) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
      uTime: { value: 0 }
    },
    vertexShader: /* glsl */`
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPosition.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: /* glsl */`
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uTime;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      varying vec2 vUv;

      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewPos);
        // Strongest along cone center axis, smoothly fading toward grazing edges
        float facing = pow(abs(dot(n, v)), 1.65);
        // Cone UV y = 1 at apex (lantern bulb), 0 at base
        float verticalFade = smoothstep(0.0, 0.85, vUv.y) * (1.0 - smoothstep(0.92, 1.0, vUv.y) * 0.25);
        float hazeWave = 0.92 + 0.08 * sin(uTime * 1.1 + vUv.y * 6.0);
        float alpha = facing * verticalFade * uIntensity * hazeWave;
        gl_FragColor = vec4(uColor * (1.15 + facing * 0.35), clamp(alpha, 0.0, 0.42));
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
}

/**
 * Post-processing Radial Crepuscular Volumetric Light Scattering Shader
 * Uses scene depth texture as occlusion mask & fades smoothly when camera looks away from sun.
 */
export const VolumetricLightShader = {
  name: 'VolumetricLightShader',
  defines: {
    VOLUMETRIC_SAMPLES: 24
  },
  uniforms: {
    tDiffuse: { value: null },
    tDepth: { value: null },
    uLightScreenPos: { value: new THREE.Vector2(0.75, 0.78) },
    uCamDotSun: { value: 0.5 },
    uDensity: { value: 0.92 },
    uDecay: { value: 0.94 },
    uWeight: { value: 0.32 },
    uExposure: { value: 0.26 },
    uSunColor: { value: new THREE.Color(0xfff1d6) }
  },
  vertexShader: /* glsl */`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform vec2 uLightScreenPos;
    uniform float uCamDotSun;
    uniform float uDensity;
    uniform float uDecay;
    uniform float uWeight;
    uniform float uExposure;
    uniform vec3 uSunColor;

    varying vec2 vUv;

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      float forwardVis = smoothstep(0.0, 0.35, uCamDotSun);
      if (forwardVis <= 0.001) {
        gl_FragColor = base;
        return;
      }

      const int SAMPLES = VOLUMETRIC_SAMPLES;
      vec2 deltaTexCoord = (vUv - uLightScreenPos) * (uDensity / float(SAMPLES));
      vec2 coord = vUv;
      float illuminationDecay = 1.0;
      vec3 accum = vec3(0.0);

      for (int i = 0; i < SAMPLES; i++) {
        coord -= deltaTexCoord;
        vec2 clampedCoord = clamp(coord, vec2(0.001), vec2(0.999));
        float depth = texture2D(tDepth, clampedCoord).r;
        // Sky / open air has depth near 1.0; solid structures occlude shafts
        float skyMask = smoothstep(0.965, 0.998, depth);
        vec3 sampleCol = texture2D(tDiffuse, clampedCoord).rgb * skyMask;
        sampleCol *= illuminationDecay * uWeight;
        accum += sampleCol;
        illuminationDecay *= uDecay;
      }

      // Distance falloff from light screen position
      float sunDist = length(vUv - uLightScreenPos);
      float radialFade = 1.0 - smoothstep(0.18, 1.25, sunDist);
      vec3 shaft = accum * uExposure * forwardVis * radialFade * uSunColor;

      gl_FragColor = vec4(base.rgb + shaft, base.a);
    }
  `
};
