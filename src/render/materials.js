import * as THREE from 'three';
import {
  configureTex,
  heightToNormalTex,
  createWoodGrainMaps,
  createBarkMaps,
  createMossMaps,
  createRockCrackMaps,
  createCreviceAOMap,
  createFoliageCardTexture,
  createWaterFlowMap,
  createMistDropletTexture
} from './proceduralTextures.js';
import { createCherenkovMaterial } from './shaders.js';

export const Materials = {
  cache: {},
  textures: [],
  animatedNormals: [],
  vaporSpriteTex: null,
  mistDropletTex: null,
  waterFlowMap: null,
  waterNormalTex: null,
  proceduralRegistry: {},
  maxAnisotropy: 4,

  init(renderer) {
    if (Object.keys(this.cache).length > 0) return;

    if (renderer && renderer.capabilities) {
      this.maxAnisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy() || 4);
    }

    // 1. Concrete with formwork seams, tie holes, aggregate grain & crevice AO
    const concData = this._makeConcreteMaps('#cfd5dc', '#b6bec7', '#9aa3ae', 256, 3, 3);
    const towerData = this._makeConcreteMaps('#dfe4ea', '#c7ced6', '#adb6c2', 256, 6, 4);
    const concCutTex = this._makeHatchTexture('#e2e7ed', '#9aa4b2', 256, 4, 4);
    const metalCutTex = this._makeMachinedCutTexture('#b9c3cf', '#8c97a6', 256, 3, 3);
    const creviceAO = createCreviceAOMap(128, 1, 1, this.maxAnisotropy, this.textures);

    // 2. Brushed forged & stainless steel maps
    const forgedData = this._makeBrushedMetalMaps('#8f9ca9', '#778391', 256, 0.8, 2, 2);
    const stainlessData = this._makeBrushedMetalMaps('#cad4de', '#aebac7', 256, 0.5, 3, 3);
    const darkCastData = this._makeCastMetalMaps('#44505e', '#323c47', 128, 1.4, 2, 2);

    // 3. Industrial painted enamel with micro-peel & panel seams
    const turbinePaint = this._makeEnamelMaps('#355f87', '#2a4d6f', 128, 2, 2);
    const generatorPaint = this._makeEnamelMaps('#294d6f', '#1e3c58', 128, 2, 2);
    const cranePaint = this._makeEnamelMaps('#de9f26', '#c58818', 128, 2, 2);

    // 4. Copper windings, laminated stator core, corrugated fill & water maps
    const copperData = this._makeCoilMaps('#cf733d', '#9e4d22', 128, 3, 3);
    const statorData = this._makeLaminationMaps('#3a4552', '#232a33', 128, 4, 4);
    const fillData = this._makeCorrugatedMaps('#44586c', '#243240', 128, 8, 3);
    const claddingData = this._makeSidingMaps('#d8dfe6', '#b7c1cc', 128, 6, 2);
    const pipeData = this._makePipeCladMaps(128, 4, 1);

    this.waterNormalTex = this._makeWaterNormalMap(128);
    this.animatedNormals.push(this.waterNormalTex);
    this.waterFlowMap = createWaterFlowMap(256, this.textures);
    this.vaporSpriteTex = this._makeVaporSpriteTexture(128);
    this.mistDropletTex = createMistDropletTexture(128, this.textures);

    // 5. UO2 Ceramic, Asphalt & Pad
    const uo2Data = this._makeCastMetalMaps('#2d3136', '#1e2125', 128, 2.0, 2, 2);
    const asphaltData = this._makeCastMetalMaps('#7f8b97', '#66727e', 128, 2.4, 8, 8);
    const padData = this._makeConcreteMaps('#dde3ea', '#cbd3dc', '#b4bec9', 128, 8, 6);

    // 6. R2 Procedural Textures: Wood Grain, Bark, Moss, Rock Cracks & Alpha-Masked Foliage Cards
    const woodData = createWoodGrainMaps(256, 3, 2, this.maxAnisotropy, this.textures);
    const barkData = createBarkMaps(256, 2, 3, this.maxAnisotropy, this.textures);
    const mossData = createMossMaps(256, 3, 3, this.maxAnisotropy, this.textures);
    const rockData = createRockCrackMaps(256, 4, 1, this.maxAnisotropy, this.textures);

    const leafCardTex = createFoliageCardTexture('leaf', 256, this.textures);
    const fernCardTex = createFoliageCardTexture('fern', 256, this.textures);
    const vineCardTex = createFoliageCardTexture('vine', 256, this.textures);

    this.proceduralRegistry = {
      woodGrain: { width: woodData.size, height: woodData.size, map: woodData.map, normalMap: woodData.normalMap, roughnessMap: woodData.roughnessMap },
      bark: { width: barkData.size, height: barkData.size, map: barkData.map, normalMap: barkData.normalMap, roughnessMap: barkData.roughnessMap },
      moss: { width: mossData.size, height: mossData.size, map: mossData.map, normalMap: mossData.normalMap, roughnessMap: mossData.roughnessMap },
      rockCrack: { width: rockData.size, height: rockData.size, map: rockData.map, displacementMap: rockData.displacementMap, normalMap: rockData.normalMap, aoMap: rockData.aoMap }
    };

    this.cache = {
      concrete: new THREE.MeshStandardMaterial({
        map: concData.map, normalMap: concData.normalMap, normalScale: new THREE.Vector2(0.55, 0.55),
        roughnessMap: concData.roughnessMap, roughness: 0.92, metalness: 0.04,
        aoMap: creviceAO, aoMapIntensity: 0.45, side: THREE.DoubleSide
      }),
      concreteDark: new THREE.MeshStandardMaterial({
        map: concData.map, color: 0xa2acb7, normalMap: concData.normalMap, normalScale: new THREE.Vector2(0.5, 0.5),
        roughness: 0.90, metalness: 0.05,
        aoMap: creviceAO, aoMapIntensity: 0.55, side: THREE.DoubleSide
      }),
      concreteCut: new THREE.MeshStandardMaterial({
        map: concCutTex, normalMap: concData.normalMap, normalScale: new THREE.Vector2(0.3, 0.3),
        roughness: 0.84, metalness: 0.05, side: THREE.DoubleSide
      }),
      metalCut: new THREE.MeshStandardMaterial({
        map: metalCutTex, roughness: 0.32, metalness: 0.78, side: THREE.DoubleSide
      }),
      towerConcrete: new THREE.MeshStandardMaterial({
        map: towerData.map, normalMap: towerData.normalMap, normalScale: new THREE.Vector2(0.5, 0.5),
        roughnessMap: towerData.roughnessMap, roughness: 0.88, metalness: 0.03,
        aoMap: creviceAO, aoMapIntensity: 0.40, side: THREE.DoubleSide
      }),
      steelLiner: new THREE.MeshStandardMaterial({
        map: forgedData.map, color: 0x768595, normalMap: claddingData.normalMap, normalScale: new THREE.Vector2(0.28, 0.28),
        roughness: 0.44, metalness: 0.70, side: THREE.DoubleSide
      }),
      steelForged: new THREE.MeshStandardMaterial({
        map: forgedData.map, normalMap: forgedData.normalMap, normalScale: new THREE.Vector2(0.35, 0.35),
        roughnessMap: forgedData.roughnessMap, roughness: 0.38, metalness: 0.82, side: THREE.DoubleSide
      }),
      steelLight: new THREE.MeshStandardMaterial({
        map: stainlessData.map, normalMap: stainlessData.normalMap, normalScale: new THREE.Vector2(0.22, 0.22),
        roughnessMap: stainlessData.roughnessMap, roughness: 0.28, metalness: 0.86, side: THREE.DoubleSide
      }),
      steelDark: new THREE.MeshStandardMaterial({
        map: darkCastData.map, normalMap: darkCastData.normalMap, normalScale: new THREE.Vector2(0.45, 0.45),
        roughness: 0.46, metalness: 0.74, side: THREE.DoubleSide
      }),
      chrome: new THREE.MeshPhysicalMaterial({
        color: 0xe6edf5, normalMap: stainlessData.normalMap, normalScale: new THREE.Vector2(0.08, 0.08),
        roughness: 0.14, metalness: 0.95, clearcoat: 0.25, clearcoatRoughness: 0.12
      }),
      statorCore: new THREE.MeshStandardMaterial({
        map: statorData.map, normalMap: statorData.normalMap, normalScale: new THREE.Vector2(0.7, 0.7),
        roughness: 0.34, metalness: 0.82, side: THREE.DoubleSide
      }),
      turbineBlue: new THREE.MeshPhysicalMaterial({
        map: turbinePaint.map, normalMap: turbinePaint.normalMap, normalScale: new THREE.Vector2(0.22, 0.22),
        roughness: 0.34, metalness: 0.36, clearcoat: 0.48, clearcoatRoughness: 0.24, side: THREE.DoubleSide
      }),
      generatorBlue: new THREE.MeshPhysicalMaterial({
        map: generatorPaint.map, normalMap: generatorPaint.normalMap, normalScale: new THREE.Vector2(0.22, 0.22),
        roughness: 0.32, metalness: 0.38, clearcoat: 0.52, clearcoatRoughness: 0.22, side: THREE.DoubleSide
      }),
      craneYellow: new THREE.MeshPhysicalMaterial({
        map: cranePaint.map, normalMap: cranePaint.normalMap, normalScale: new THREE.Vector2(0.18, 0.18),
        roughness: 0.38, metalness: 0.25, clearcoat: 0.35, clearcoatRoughness: 0.28
      }),
      copper: new THREE.MeshStandardMaterial({
        map: copperData.map, normalMap: copperData.normalMap, normalScale: new THREE.Vector2(0.45, 0.45),
        roughness: 0.24, metalness: 0.90
      }),
      brass: new THREE.MeshStandardMaterial({
        color: 0xd0ad52, normalMap: stainlessData.normalMap, normalScale: new THREE.Vector2(0.18, 0.18),
        roughness: 0.26, metalness: 0.86
      }),
      zircaloy: new THREE.MeshStandardMaterial({
        map: stainlessData.map, color: 0xc2ccd6, normalMap: stainlessData.normalMap, normalScale: new THREE.Vector2(0.12, 0.12),
        roughness: 0.24, metalness: 0.88, side: THREE.DoubleSide
      }),
      uo2Pellet: new THREE.MeshStandardMaterial({
        map: uo2Data.map, normalMap: uo2Data.normalMap, normalScale: new THREE.Vector2(0.55, 0.55),
        roughness: 0.58, metalness: 0.28
      }),
      controlRod: new THREE.MeshStandardMaterial({
        color: 0x2a3542, normalMap: stainlessData.normalMap, normalScale: new THREE.Vector2(0.14, 0.14),
        roughness: 0.28, metalness: 0.82
      }),
      coreGlow: new THREE.MeshStandardMaterial({
        color: 0x3b9eff, emissive: 0x1d70e6, emissiveIntensity: 0.65,
        roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.55, depthWrite: false
      }),
      heaterGlow: new THREE.MeshStandardMaterial({
        color: 0xff7038, emissive: 0xe63f10, emissiveIntensity: 0.9, roughness: 0.28, metalness: 0.35
      }),
      hazardRed: new THREE.MeshPhysicalMaterial({
        color: 0xd93829, roughness: 0.35, metalness: 0.2, clearcoat: 0.4
      }),
      porcelain: new THREE.MeshPhysicalMaterial({
        color: 0xd6e1ec, roughness: 0.16, metalness: 0.05, clearcoat: 0.85, clearcoatRoughness: 0.08
      }),

      // Distinct Color-Coded Insulated / Cladded Process Piping
      pipeHot: new THREE.MeshPhysicalMaterial({
        color: 0xd64527, normalMap: pipeData.normalMap, normalScale: new THREE.Vector2(0.28, 0.28),
        roughness: 0.32, metalness: 0.42, clearcoat: 0.32, clearcoatRoughness: 0.26
      }),
      pipeCold: new THREE.MeshPhysicalMaterial({
        color: 0x3563c2, normalMap: pipeData.normalMap, normalScale: new THREE.Vector2(0.28, 0.28),
        roughness: 0.32, metalness: 0.42, clearcoat: 0.32, clearcoatRoughness: 0.26
      }),
      pipeSteam: new THREE.MeshPhysicalMaterial({
        color: 0xd9941e, normalMap: pipeData.normalMap, normalScale: new THREE.Vector2(0.28, 0.28),
        roughness: 0.30, metalness: 0.46, clearcoat: 0.35, clearcoatRoughness: 0.24
      }),
      pipeFeed: new THREE.MeshPhysicalMaterial({
        color: 0x1b8aa3, normalMap: pipeData.normalMap, normalScale: new THREE.Vector2(0.28, 0.28),
        roughness: 0.32, metalness: 0.42, clearcoat: 0.32, clearcoatRoughness: 0.26
      }),
      pipeCoolingCold: new THREE.MeshPhysicalMaterial({
        color: 0x2e78b8, normalMap: pipeData.normalMap, normalScale: new THREE.Vector2(0.25, 0.25),
        roughness: 0.34, metalness: 0.38, clearcoat: 0.28, clearcoatRoughness: 0.28
      }),
      pipeCoolingWarm: new THREE.MeshPhysicalMaterial({
        color: 0x5c9ad0, normalMap: pipeData.normalMap, normalScale: new THREE.Vector2(0.25, 0.25),
        roughness: 0.34, metalness: 0.38, clearcoat: 0.28, clearcoatRoughness: 0.28
      }),

      // Semi-transparent fluids & architectural glass
      waterPrimary: new THREE.MeshPhysicalMaterial({
        color: 0x3b82f6, normalMap: this.waterNormalTex, normalScale: new THREE.Vector2(0.35, 0.35),
        roughness: 0.08, metalness: 0.05, clearcoat: 0.9, clearcoatRoughness: 0.1,
        transparent: true, opacity: 0.28, depthWrite: false
      }),
      waterCool: new THREE.MeshPhysicalMaterial({
        color: 0x2277b5, normalMap: this.waterNormalTex, normalScale: new THREE.Vector2(0.55, 0.55),
        roughness: 0.06, metalness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.06,
        transparent: true, opacity: 0.68
      }),
      steamSpace: new THREE.MeshStandardMaterial({
        color: 0xf8fafc, roughness: 0.55, metalness: 0.0, transparent: true, opacity: 0.24, depthWrite: false
      }),
      glassCut: new THREE.MeshPhysicalMaterial({
        color: 0xdbeafe, roughness: 0.08, metalness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.05,
        transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false
      }),
      fillPack: new THREE.MeshStandardMaterial({
        map: fillData.map, normalMap: fillData.normalMap, normalScale: new THREE.Vector2(0.85, 0.85),
        roughness: 0.72, metalness: 0.15, side: THREE.DoubleSide
      }),
      groundPad: new THREE.MeshStandardMaterial({
        map: padData.map, normalMap: padData.normalMap, normalScale: new THREE.Vector2(0.3, 0.3),
        aoMap: creviceAO, aoMapIntensity: 0.35, roughness: 0.92, metalness: 0.02
      }),
      asphalt: new THREE.MeshStandardMaterial({
        map: asphaltData.map, normalMap: asphaltData.normalMap, normalScale: new THREE.Vector2(0.45, 0.45),
        roughness: 0.90, metalness: 0.02
      }),
      roadLine: new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.75, metalness: 0.0 }),
      grass: new THREE.MeshStandardMaterial({
        color: 0x86a37f, map: mossData.map, normalMap: mossData.normalMap, normalScale: new THREE.Vector2(0.35, 0.35),
        roughness: 0.95, metalness: 0.0
      }),
      buildingWall: new THREE.MeshStandardMaterial({
        map: claddingData.map, normalMap: claddingData.normalMap, normalScale: new THREE.Vector2(0.45, 0.45),
        aoMap: creviceAO, aoMapIntensity: 0.4, roughness: 0.64, metalness: 0.18, side: THREE.DoubleSide
      }),
      roofSteel: new THREE.MeshStandardMaterial({
        map: claddingData.map, color: 0x798796, normalMap: claddingData.normalMap, normalScale: new THREE.Vector2(0.4, 0.4),
        roughness: 0.48, metalness: 0.52, side: THREE.DoubleSide
      }),
      switchyard: new THREE.MeshStandardMaterial({
        map: darkCastData.map, color: 0x5c6976, normalMap: darkCastData.normalMap, normalScale: new THREE.Vector2(0.35, 0.35),
        roughness: 0.45, metalness: 0.58
      }),

      // R2 Site Upgrade Materials (Displacement Rock, Wood Grain, Bark, Moss, Alpha Foliage, HDR Bloom Lanterns)
      rockEmbankment: new THREE.MeshStandardMaterial({
        map: rockData.map,
        displacementMap: rockData.displacementMap,
        displacementScale: 0.95,
        displacementBias: -0.45,
        normalMap: rockData.normalMap,
        normalScale: new THREE.Vector2(1.25, 1.25),
        roughnessMap: rockData.roughnessMap,
        roughness: 0.92,
        metalness: 0.04,
        aoMap: rockData.aoMap,
        aoMapIntensity: 0.72,
        side: THREE.DoubleSide
      }),
      woodDeck: new THREE.MeshStandardMaterial({
        map: woodData.map,
        normalMap: woodData.normalMap,
        normalScale: new THREE.Vector2(0.85, 0.85),
        roughnessMap: woodData.roughnessMap,
        roughness: 0.82,
        metalness: 0.04
      }),
      treeBark: new THREE.MeshStandardMaterial({
        map: barkData.map,
        normalMap: barkData.normalMap,
        normalScale: new THREE.Vector2(1.1, 1.1),
        roughnessMap: barkData.roughnessMap,
        roughness: 0.92,
        metalness: 0.02
      }),
      mossPatch: new THREE.MeshStandardMaterial({
        map: mossData.map,
        normalMap: mossData.normalMap,
        normalScale: new THREE.Vector2(0.95, 0.95),
        roughnessMap: mossData.roughnessMap,
        roughness: 0.95,
        metalness: 0.0
      }),
      foliageLeaf: new THREE.MeshStandardMaterial({
        map: leafCardTex,
        alphaTest: 0.5,
        transparent: false,
        side: THREE.DoubleSide,
        roughness: 0.78,
        metalness: 0.02
      }),
      foliageFern: new THREE.MeshStandardMaterial({
        map: fernCardTex,
        alphaTest: 0.5,
        transparent: false,
        side: THREE.DoubleSide,
        roughness: 0.76,
        metalness: 0.02
      }),
      foliageVine: new THREE.MeshStandardMaterial({
        map: vineCardTex,
        alphaTest: 0.5,
        transparent: false,
        side: THREE.DoubleSide,
        roughness: 0.78,
        metalness: 0.02
      }),
      lanternEmissiveWarm: new THREE.MeshStandardMaterial({
        color: 0xfff5dc,
        emissive: 0xffc168,
        emissiveIntensity: 3.2,
        roughness: 0.15,
        metalness: 0.1
      }),
      lanternEmissiveCool: new THREE.MeshStandardMaterial({
        color: 0xe6f7ff,
        emissive: 0x7dd3fc,
        emissiveIntensity: 2.8,
        roughness: 0.15,
        metalness: 0.1
      }),
      beaconEmissiveRed: new THREE.MeshStandardMaterial({
        color: 0xff6b5a,
        emissive: 0xff2b1f,
        emissiveIntensity: 3.8,
        roughness: 0.18,
        metalness: 0.1
      })
    };
  },

  createCherenkovMaterial,

  _configureTex(canvas, repX = 1, repY = 1, isColor = true) {
    return configureTex(canvas, repX, repY, isColor, this.maxAnisotropy, this.textures);
  },

  _heightToNormalTex(heightCanvas, strength = 1.6, repX = 1, repY = 1) {
    return heightToNormalTex(heightCanvas, strength, repX, repY, this.maxAnisotropy, this.textures);
  },

  _makeConcreteMaps(baseHex, midHex, darkHex, size, repX, repY) {
    const c = document.createElement('canvas');
    const h = document.createElement('canvas');
    const r = document.createElement('canvas');
    c.width = c.height = h.width = h.height = r.width = r.height = size;
    const cCtx = c.getContext('2d'), hCtx = h.getContext('2d'), rCtx = r.getContext('2d');

    cCtx.fillStyle = baseHex; cCtx.fillRect(0, 0, size, size);
    hCtx.fillStyle = '#909090'; hCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#dcdcdc'; rCtx.fillRect(0, 0, size, size);

    for (let i = 0; i < 4800; i++) {
      const x = Math.random() * size, y = Math.random() * size;
      const sz = 1 + Math.random() * 3.5;
      const dark = Math.random() > 0.45;
      cCtx.globalAlpha = 0.08 + Math.random() * 0.22;
      cCtx.fillStyle = dark ? midHex : '#ffffff';
      cCtx.fillRect(x, y, sz, sz);

      hCtx.globalAlpha = 0.14;
      hCtx.fillStyle = dark ? '#646464' : '#b8b8b8';
      hCtx.fillRect(x, y, sz, sz);

      rCtx.globalAlpha = 0.15;
      rCtx.fillStyle = dark ? '#f0f0f0' : '#c0c0c0';
      rCtx.fillRect(x, y, sz, sz);
    }

    cCtx.globalAlpha = 0.24;
    hCtx.globalAlpha = 0.65;
    cCtx.strokeStyle = darkHex;
    hCtx.strokeStyle = '#383838';
    cCtx.lineWidth = 1.5;
    hCtx.lineWidth = 2.0;
    const step = size / 4;
    for (let i = 0; i < size; i += step) {
      cCtx.beginPath(); cCtx.moveTo(0, i); cCtx.lineTo(size, i); cCtx.stroke();
      cCtx.beginPath(); cCtx.moveTo(i, 0); cCtx.lineTo(i, size); cCtx.stroke();
      hCtx.beginPath(); hCtx.moveTo(0, i); hCtx.lineTo(size, i); hCtx.stroke();
      hCtx.beginPath(); hCtx.moveTo(i, 0); hCtx.lineTo(i, size); hCtx.stroke();
      for (let j = 0; j < size; j += step) {
        cCtx.fillStyle = darkHex;
        hCtx.fillStyle = '#2a2a2a';
        cCtx.beginPath(); cCtx.arc(i + step * 0.2, j + step * 0.5, 2.2, 0, Math.PI * 2); cCtx.fill();
        cCtx.beginPath(); cCtx.arc(i + step * 0.8, j + step * 0.5, 2.2, 0, Math.PI * 2); cCtx.fill();
        hCtx.beginPath(); hCtx.arc(i + step * 0.2, j + step * 0.5, 2.5, 0, Math.PI * 2); hCtx.fill();
        hCtx.beginPath(); hCtx.arc(i + step * 0.8, j + step * 0.5, 2.5, 0, Math.PI * 2); hCtx.fill();
      }
    }
    cCtx.globalAlpha = 1; hCtx.globalAlpha = 1; rCtx.globalAlpha = 1;

    return {
      map: this._configureTex(c, repX, repY, true),
      normalMap: this._heightToNormalTex(h, 1.35, repX, repY),
      roughnessMap: this._configureTex(r, repX, repY, false)
    };
  },

  _makeBrushedMetalMaps(baseHex, streakHex, size, bumpStrength, repX, repY) {
    const c = document.createElement('canvas');
    const h = document.createElement('canvas');
    const r = document.createElement('canvas');
    c.width = c.height = h.width = h.height = r.width = r.height = size;
    const cCtx = c.getContext('2d'), hCtx = h.getContext('2d'), rCtx = r.getContext('2d');

    cCtx.fillStyle = baseHex; cCtx.fillRect(0, 0, size, size);
    hCtx.fillStyle = '#808080'; hCtx.fillRect(0, 0, size, size);
    rCtx.fillStyle = '#989898'; rCtx.fillRect(0, 0, size, size);

    for (let i = 0; i < 1400; i++) {
      const y = Math.random() * size;
      const x = Math.random() * size;
      const len = 30 + Math.random() * (size * 0.65);
      const bright = Math.random() > 0.5;
      cCtx.globalAlpha = 0.08 + Math.random() * 0.14;
      cCtx.fillStyle = bright ? '#e2e8f0' : streakHex;
      cCtx.fillRect(x, y, len, 1);

      hCtx.globalAlpha = 0.14;
      hCtx.fillStyle = bright ? '#a8a8a8' : '#5e5e5e';
      hCtx.fillRect(x, y, len, 1);

      rCtx.globalAlpha = 0.18;
      rCtx.fillStyle = bright ? '#707070' : '#bcbcbc';
      rCtx.fillRect(x, y, len, 1);
    }

    cCtx.globalAlpha = 0.16;
    hCtx.globalAlpha = 0.45;
    for (let sy = size * 0.25; sy < size; sy += size * 0.5) {
      cCtx.fillStyle = streakHex;
      cCtx.fillRect(0, sy - 1.5, size, 3);
      hCtx.fillStyle = '#b4b4b4';
      hCtx.fillRect(0, sy - 1.5, size, 3);
    }
    cCtx.globalAlpha = 1; hCtx.globalAlpha = 1; rCtx.globalAlpha = 1;

    return {
      map: this._configureTex(c, repX, repY, true),
      normalMap: this._heightToNormalTex(h, bumpStrength, repX, repY),
      roughnessMap: this._configureTex(r, repX, repY, false)
    };
  },

  _makeCastMetalMaps(baseHex, speckHex, size, strength, repX, repY) {
    const c = document.createElement('canvas');
    const h = document.createElement('canvas');
    c.width = c.height = h.width = h.height = size;
    const cCtx = c.getContext('2d'), hCtx = h.getContext('2d');
    cCtx.fillStyle = baseHex; cCtx.fillRect(0, 0, size, size);
    hCtx.fillStyle = '#808080'; hCtx.fillRect(0, 0, size, size);
    for (let i = 0; i < 3200; i++) {
      const x = Math.random() * size, y = Math.random() * size, sz = 1 + Math.random() * 2.2;
      const up = Math.random() > 0.5;
      cCtx.globalAlpha = 0.14; cCtx.fillStyle = up ? '#ffffff' : speckHex; cCtx.fillRect(x, y, sz, sz);
      hCtx.globalAlpha = 0.22; hCtx.fillStyle = up ? '#b0b0b0' : '#505050'; hCtx.fillRect(x, y, sz, sz);
    }
    return {
      map: this._configureTex(c, repX, repY, true),
      normalMap: this._heightToNormalTex(h, strength, repX, repY)
    };
  },

  _makeEnamelMaps(baseHex, seamHex, size, repX, repY) {
    const c = document.createElement('canvas');
    const h = document.createElement('canvas');
    c.width = c.height = h.width = h.height = size;
    const cCtx = c.getContext('2d'), hCtx = h.getContext('2d');
    cCtx.fillStyle = baseHex; cCtx.fillRect(0, 0, size, size);
    hCtx.fillStyle = '#808080'; hCtx.fillRect(0, 0, size, size);
    for (let i = 0; i < 1600; i++) {
      const x = Math.random() * size, y = Math.random() * size;
      hCtx.globalAlpha = 0.08;
      hCtx.fillStyle = Math.random() > 0.5 ? '#969696' : '#6a6a6a';
      hCtx.fillRect(x, y, 2, 2);
    }
    cCtx.globalAlpha = 0.28; cCtx.strokeStyle = seamHex; cCtx.lineWidth = 1.5;
    hCtx.globalAlpha = 0.55; hCtx.strokeStyle = '#3c3c3c'; hCtx.lineWidth = 2;
    for (let p = 0; p < size; p += size / 2) {
      cCtx.strokeRect(p + 1, 1, size / 2 - 2, size - 2);
      hCtx.strokeRect(p + 1, 1, size / 2 - 2, size - 2);
    }
    return {
      map: this._configureTex(c, repX, repY, true),
      normalMap: this._heightToNormalTex(h, 0.9, repX, repY)
    };
  },

  _makeCoilMaps(baseHex, darkHex, size, repX, repY) {
    const c = document.createElement('canvas');
    const h = document.createElement('canvas');
    c.width = c.height = h.width = h.height = size;
    const cCtx = c.getContext('2d'), hCtx = h.getContext('2d');
    cCtx.fillStyle = baseHex; cCtx.fillRect(0, 0, size, size);
    hCtx.fillStyle = '#808080'; hCtx.fillRect(0, 0, size, size);
    const step = 8;
    for (let y = 0; y < size; y += step) {
      const grad = cCtx.createLinearGradient(0, y, 0, y + step);
      grad.addColorStop(0, darkHex);
      grad.addColorStop(0.5, baseHex);
      grad.addColorStop(1, darkHex);
      cCtx.fillStyle = grad;
      cCtx.fillRect(0, y, size, step);

      const hGrad = hCtx.createLinearGradient(0, y, 0, y + step);
      hGrad.addColorStop(0, '#383838');
      hGrad.addColorStop(0.5, '#e0e0e0');
      hGrad.addColorStop(1, '#383838');
      hCtx.fillStyle = hGrad;
      hCtx.fillRect(0, y, size, step);
    }
    return {
      map: this._configureTex(c, repX, repY, true),
      normalMap: this._heightToNormalTex(h, 1.4, repX, repY)
    };
  },

  _makeLaminationMaps(baseHex, darkHex, size, repX, repY) {
    const c = document.createElement('canvas');
    const h = document.createElement('canvas');
    c.width = c.height = h.width = h.height = size;
    const cCtx = c.getContext('2d'), hCtx = h.getContext('2d');
    cCtx.fillStyle = baseHex; cCtx.fillRect(0, 0, size, size);
    hCtx.fillStyle = '#909090'; hCtx.fillRect(0, 0, size, size);
    for (let y = 0; y < size; y += 4) {
      cCtx.fillStyle = (y % 8 === 0) ? darkHex : baseHex;
      cCtx.fillRect(0, y, size, 2);
      hCtx.fillStyle = (y % 8 === 0) ? '#303030' : '#c8c8c8';
      hCtx.fillRect(0, y, size, 2);
    }
    return {
      map: this._configureTex(c, repX, repY, true),
      normalMap: this._heightToNormalTex(h, 1.5, repX, repY)
    };
  },

  _makeCorrugatedMaps(baseHex, lineHex, size, repX, repY) {
    const c = document.createElement('canvas');
    const h = document.createElement('canvas');
    c.width = c.height = h.width = h.height = size;
    const cCtx = c.getContext('2d'), hCtx = h.getContext('2d');
    cCtx.fillStyle = baseHex; cCtx.fillRect(0, 0, size, size);
    hCtx.fillStyle = '#606060'; hCtx.fillRect(0, 0, size, size);
    cCtx.strokeStyle = lineHex; cCtx.lineWidth = 3;
    hCtx.strokeStyle = '#e8e8e8'; hCtx.lineWidth = 3.5;
    for (let i = -size; i < size * 2; i += 16) {
      cCtx.beginPath(); cCtx.moveTo(i, 0); cCtx.lineTo(i + size, size); cCtx.stroke();
      cCtx.beginPath(); cCtx.moveTo(i + size, 0); cCtx.lineTo(i, size); cCtx.stroke();
      hCtx.beginPath(); hCtx.moveTo(i, 0); hCtx.lineTo(i + size, size); hCtx.stroke();
      hCtx.beginPath(); hCtx.moveTo(i + size, 0); hCtx.lineTo(i, size); hCtx.stroke();
    }
    return {
      map: this._configureTex(c, repX, repY, true),
      normalMap: this._heightToNormalTex(h, 2.1, repX, repY)
    };
  },

  _makeSidingMaps(baseHex, shadowHex, size, repX, repY) {
    const c = document.createElement('canvas');
    const h = document.createElement('canvas');
    c.width = c.height = h.width = h.height = size;
    const cCtx = c.getContext('2d'), hCtx = h.getContext('2d');
    for (let x = 0; x < size; x += 16) {
      const g = cCtx.createLinearGradient(x, 0, x + 16, 0);
      g.addColorStop(0, shadowHex);
      g.addColorStop(0.35, baseHex);
      g.addColorStop(0.75, baseHex);
      g.addColorStop(1, shadowHex);
      cCtx.fillStyle = g;
      cCtx.fillRect(x, 0, 16, size);

      const hg = hCtx.createLinearGradient(x, 0, x + 16, 0);
      hg.addColorStop(0, '#454545');
      hg.addColorStop(0.4, '#d8d8d8');
      hg.addColorStop(0.7, '#d8d8d8');
      hg.addColorStop(1, '#454545');
      hCtx.fillStyle = hg;
      hCtx.fillRect(x, 0, 16, size);
    }
    return {
      map: this._configureTex(c, repX, repY, true),
      normalMap: this._heightToNormalTex(h, 1.4, repX, repY)
    };
  },

  _makePipeCladMaps(size, repX, repY) {
    const h = document.createElement('canvas');
    h.width = h.height = size;
    const hCtx = h.getContext('2d');
    hCtx.fillStyle = '#808080'; hCtx.fillRect(0, 0, size, size);
    hCtx.fillStyle = '#383838';
    for (let x = 0; x < size; x += 64) {
      hCtx.fillRect(x, 0, 3, size);
    }
    hCtx.fillStyle = '#b5b5b5';
    for (let x = 3; x < size; x += 64) {
      hCtx.fillRect(x, 0, 2, size);
    }
    return {
      normalMap: this._heightToNormalTex(h, 1.2, repX, repY)
    };
  },

  _makeWaterNormalMap(size) {
    const h = document.createElement('canvas');
    h.width = h.height = size;
    const ctx = h.getContext('2d');
    const img = ctx.createImageData(size, size);
    const d = img.data;
    const tau = Math.PI * 2;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = (x / size) * tau;
        const v = (y / size) * tau;
        const w1 = Math.sin(u * 3 + v * 2) * 0.35;
        const w2 = Math.cos(u * 5 - v * 4) * 0.25;
        const w3 = Math.sin(u * 8 + v * 7) * 0.15;
        const val = Math.round((0.5 + (w1 + w2 + w3) * 0.45) * 255);
        const idx = (y * size + x) * 4;
        d[idx] = d[idx + 1] = d[idx + 2] = val;
        d[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return this._heightToNormalTex(h, 1.5, 4, 4);
  },

  _makeVaporSpriteTexture(size) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, size, size);
    const blobs = [
      [0.50, 0.56, 0.46, '118,140,166', 0.78],
      [0.36, 0.52, 0.34, '165,182,202', 0.52],
      [0.64, 0.54, 0.33, '156,174,195', 0.52],
      [0.48, 0.44, 0.36, '232,238,246', 0.72],
      [0.44, 0.36, 0.28, '255,255,255', 0.85],
      [0.58, 0.40, 0.26, '255,255,255', 0.78]
    ];
    for (const [bx, by, br, rgb, alpha] of blobs) {
      const cx = bx * size, cy = by * size, rad = br * size;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, `rgba(${rgb},${alpha})`);
      g.addColorStop(0.50, `rgba(${rgb},${alpha * 0.62})`);
      g.addColorStop(0.84, `rgba(${rgb},${alpha * 0.16})`);
      g.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.textures.push(tex);
    return tex;
  },

  _makeHatchTexture(bg, line, size, repX = 2, repY = 2) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = line;
    ctx.lineWidth = 3;
    for (let i = -size; i < size * 2; i += 18) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + size, size); ctx.stroke();
    }
    return this._configureTex(c, repX, repY, true);
  },

  _makeMachinedCutTexture(bg, line, size, repX = 2, repY = 2) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = line;
    ctx.lineWidth = 2;
    for (let i = -size; i < size * 2; i += 14) {
      ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + size, size); ctx.stroke();
    }
    return this._configureTex(c, repX, repY, true);
  }
};
