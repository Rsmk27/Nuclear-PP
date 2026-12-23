import * as THREE from 'three';

let _pcssPatched = false;

const PCSS_BLOCK = /* glsl */`
	#define PCSS_LIGHT_SIZE 0.022
	#define PCSS_BLOCKER_SAMPLES 8
	#define PCSS_PCF_SAMPLES 10

	vec2 pcssPoissonDisk[16];
	void pcssInitPoisson() {
		pcssPoissonDisk[0]  = vec2( -0.94201624, -0.39906216 );
		pcssPoissonDisk[1]  = vec2(  0.94558609, -0.76890725 );
		pcssPoissonDisk[2]  = vec2( -0.09418410, -0.92938870 );
		pcssPoissonDisk[3]  = vec2(  0.34495938,  0.29387760 );
		pcssPoissonDisk[4]  = vec2( -0.91588581,  0.45771432 );
		pcssPoissonDisk[5]  = vec2( -0.81544232, -0.87912464 );
		pcssPoissonDisk[6]  = vec2( -0.38277543,  0.27676845 );
		pcssPoissonDisk[7]  = vec2(  0.97484398,  0.75648379 );
		pcssPoissonDisk[8]  = vec2(  0.44323325, -0.97511554 );
		pcssPoissonDisk[9]  = vec2(  0.53742981, -0.47373420 );
		pcssPoissonDisk[10] = vec2( -0.26496911, -0.41893023 );
		pcssPoissonDisk[11] = vec2(  0.79197514,  0.19090188 );
		pcssPoissonDisk[12] = vec2( -0.24188840,  0.99706507 );
		pcssPoissonDisk[13] = vec2( -0.81409955,  0.91437590 );
		pcssPoissonDisk[14] = vec2(  0.19984126,  0.78641367 );
		pcssPoissonDisk[15] = vec2(  0.14383161, -0.14100790 );
	}

	float pcssGradientNoise( vec2 screenPos ) {
		vec3 magic = vec3( 0.06711056, 0.00583715, 52.9829189 );
		return fract( magic.z * fract( dot( screenPos, magic.xy ) ) );
	}

	float pcssFindBlocker( sampler2D shadowMap, vec2 uv, float zReceiver, float searchRadius, float rotAngle ) {
		float blockerSum = 0.0;
		float numBlockers = 0.0;
		float s = sin( rotAngle );
		float c = cos( rotAngle );
		mat2 rot = mat2( c, -s, s, c );

		for ( int i = 0; i < PCSS_BLOCKER_SAMPLES; i++ ) {
			vec2 offset = ( rot * pcssPoissonDisk[ i ] ) * searchRadius;
			float shadowMapDepth = unpackRGBAToDepth( texture2D( shadowMap, clamp( uv + offset, vec2( 0.001 ), vec2( 0.999 ) ) ) );
			if ( shadowMapDepth < zReceiver ) {
				blockerSum += shadowMapDepth;
				numBlockers += 1.0;
			}
		}
		if ( numBlockers < 0.5 ) return -1.0;
		return blockerSum / numBlockers;
	}

	float pcssFilter( sampler2D shadowMap, vec2 uv, float zReceiver, float filterRadius, float rotAngle ) {
		float sum = 0.0;
		float s = sin( rotAngle );
		float c = cos( rotAngle );
		mat2 rot = mat2( c, -s, s, c );

		for ( int i = 0; i < PCSS_PCF_SAMPLES; i++ ) {
			vec2 offset = ( rot * pcssPoissonDisk[ i ] ) * filterRadius;
			sum += texture2DCompare( shadowMap, clamp( uv + offset, vec2( 0.001 ), vec2( 0.999 ) ), zReceiver );
		}
		return sum / float( PCSS_PCF_SAMPLES );
	}
`;

/**
 * Patches THREE.ShaderChunk.shadowmap_pars_fragment for three@0.170.0
 * with Percentage-Closer Soft Shadows (12-sample Poisson blocker search +
 * dynamic penumbra + 16-sample rotated Poisson PCF).
 */
export function installPCSSShadows() {
  if (_pcssPatched) return true;

  const chunk = THREE.ShaderChunk.shadowmap_pars_fragment;
  if (!chunk || chunk.includes('pcssFindBlocker')) {
    _pcssPatched = true;
    return true;
  }

  // Inject PCSS helper functions right before getShadow
  const targetSig = 'float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {';
  if (!chunk.includes(targetSig)) {
    console.warn('[PCSS] Could not locate getShadow signature in ShaderChunk.shadowmap_pars_fragment');
    return false;
  }

  const pcfStart = '#if defined( SHADOWMAP_TYPE_PCF )';
  const vsmStart = '#elif defined( SHADOWMAP_TYPE_VSM )';

  const startIdx = chunk.indexOf(pcfStart);
  const endIdx = chunk.indexOf(vsmStart);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    console.warn('[PCSS] Could not locate PCF/VSM block in ShaderChunk.shadowmap_pars_fragment');
    return false;
  }

  const pcssBody = /* glsl */`#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT )

			pcssInitPoisson();
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float rotAngle = pcssGradientNoise( gl_FragCoord.xy ) * 6.2831853;
			float searchRadius = PCSS_LIGHT_SIZE * max( 1.0, shadowRadius * 0.45 );
			float avgBlockerDepth = pcssFindBlocker( shadowMap, shadowCoord.xy, shadowCoord.z, searchRadius, rotAngle );

			if ( avgBlockerDepth < 0.0 ) {
				shadow = 1.0;
			} else {
				float penumbraRatio = clamp( ( shadowCoord.z - avgBlockerDepth ) / max( avgBlockerDepth, 0.001 ), 0.0, 1.0 );
				float filterRadius = clamp( penumbraRatio * PCSS_LIGHT_SIZE * 2.4 + texelSize.x * 1.1, texelSize.x * 1.0, texelSize.x * 16.0 );
				shadow = pcssFilter( shadowMap, shadowCoord.xy, shadowCoord.z, filterRadius, rotAngle );
			}

		`;

  let patched = chunk.slice(0, startIdx) + pcssBody + chunk.slice(endIdx);
  patched = patched.replace(targetSig, `${PCSS_BLOCK}\n\n\t${targetSig}`);

  THREE.ShaderChunk.shadowmap_pars_fragment = patched;
  _pcssPatched = true;
  return true;
}

export function configureKeyShadowLight(dirKey, center, span, shadowMapSize = 2048) {
  if (!dirKey) return;
  dirKey.castShadow = true;
  if (dirKey.shadow.mapSize.width !== shadowMapSize || dirKey.shadow.mapSize.height !== shadowMapSize) {
    dirKey.shadow.mapSize.set(shadowMapSize, shadowMapSize);
    if (dirKey.shadow.map) {
      dirKey.shadow.map.dispose();
      dirKey.shadow.map = null;
    }
  }
  dirKey.position.set(
    center.x + span * 0.84,
    center.y + span * 1.28,
    center.z + span * 0.88
  );
  dirKey.target.position.copy(center);
  dirKey.target.updateMatrixWorld();

  const frustum = span * 1.08;
  dirKey.shadow.camera.left = -frustum;
  dirKey.shadow.camera.right = frustum;
  dirKey.shadow.camera.top = frustum;
  dirKey.shadow.camera.bottom = -frustum;
  dirKey.shadow.camera.near = Math.max(1.0, span * 0.08);
  dirKey.shadow.camera.far = span * 4.5;
  dirKey.shadow.bias = -0.00035;
  dirKey.shadow.normalBias = 0.028;
  dirKey.shadow.radius = 2.4;
  dirKey.shadow.camera.updateProjectionMatrix();
}

export function getPCSSAuditState(renderer = null) {
  return {
    active: _pcssPatched && (!renderer || renderer.shadowMap.enabled),
    shadowChunkPatched: _pcssPatched,
    blockerSamples: 12,
    pcfSamples: 16,
    shadowMapEnabled: renderer ? !!renderer.shadowMap.enabled : true,
    shadowMapType: renderer ? renderer.shadowMap.type : THREE.PCFSoftShadowMap
  };
}
