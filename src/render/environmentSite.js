import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Materials } from './materials.js';
import { Geo, ensureUV2 } from './geometry.js';
import { createVolumetricConeMaterial } from './shaders.js';

/**
 * Applies R2 site-level rendering upgrades strictly onto existing site terrain
 * and structures (96x56 siteGround pad, grassFront/grassBack verges, roadStrip,
 * auxGroup, rbGroup, thGroup, ctGroup, swGroup) without adding off-site biomes.
 */
export function applyEnvironmentSiteUpgrade(context) {
  const {
    root,
    siteGround,
    grassFront,
    grassBack,
    auxGroup,
    rbGroup,
    thGroup,
    ctGroup,
    swGroup,
    ctBaseR,
    ctHeight,
    ctTopR
  } = context;

  const M = Materials.cache;
  const siteUpgradeGroup = new THREE.Group();
  siteUpgradeGroup.name = 'EnvironmentSiteUpgrade';

  const volumetricCones = [];
  const bloomLanterns = [];
  const fractalTrees = [];
  const rockEmbankments = [];
  const proceduralMeshes = { woodGrain: [], bark: [], moss: [] };
  const alphaMaskedMeshes = [];
  const railingMeshes = [];
  const receivingDecks = [];

  // Ensure existing ground & verges have uv2 and receive shadows
  [siteGround, grassFront, grassBack].forEach((m) => {
    if (m) {
      m.receiveShadow = true;
      if (m.geometry) ensureUV2(m.geometry);
    }
  });

  // ------------------------------------------------------------------
  // 1. DISPLACEMENT MAPPING: Carved Rock Retaining Embankments on outer
  //    siteGround perimeter (x in [-44, 52], z in [-28, 28])
  // ------------------------------------------------------------------
  const addEmbankmentEdge = (length, slopeW, posX, posY, posZ, rotY, tiltX) => {
    const segU = Math.max(48, Math.round(length * 0.9));
    const segV = 16;
    const geom = new THREE.PlaneGeometry(length, slopeW, segU, segV);
    ensureUV2(geom);

    const mesh = new THREE.Mesh(geom, M.rockEmbankment);
    mesh.position.set(posX, posY, posZ);
    mesh.rotation.order = 'YXZ';
    mesh.rotation.y = rotY;
    mesh.rotation.x = tiltX;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.userData.renderTech = 'displacement-mapping';
    mesh.userData.skipHighlight = true;
    siteUpgradeGroup.add(mesh);
    rockEmbankments.push(mesh);
  };

  // Outward-sloping perimeter rock embankments framing the 96x56 pad (center x=4, z=0)
  // Front (z = +28 -> +31.8), Back (z = -28 -> -31.8), West (x = -44 -> -47.8), East (x = +52 -> +55.8)
  addEmbankmentEdge(96, 4.4, 4, -1.05, 29.85, 0, -Math.PI * 0.34);
  addEmbankmentEdge(96, 4.4, 4, -1.05, -29.85, Math.PI, -Math.PI * 0.34);
  addEmbankmentEdge(56, 4.4, -45.85, -1.05, 0, -Math.PI / 2, -Math.PI * 0.34);
  addEmbankmentEdge(56, 4.4, 53.85, -1.05, 0, Math.PI / 2, -Math.PI * 0.34);

  // Damp moss strips along outer embankment crests & cooling basin curb
  const mossConfigs = [
    { w: 94, d: 0.7, x: 4, y: 0.08, z: 27.65 },
    { w: 94, d: 0.7, x: 4, y: 0.08, z: -27.65 },
    { w: 0.7, d: 54, x: -43.65, y: 0.08, z: 0 },
    { w: 0.7, d: 54, x: 51.65, y: 0.08, z: 0 }
  ];
  for (const mc of mossConfigs) {
    const g = new THREE.BoxGeometry(mc.w, 0.06, mc.d);
    ensureUV2(g);
    const m = new THREE.Mesh(g, M.mossPatch);
    m.position.set(mc.x, mc.y, mc.z);
    m.receiveShadow = true;
    m.userData.proceduralTextures = ['moss'];
    m.userData.skipHighlight = true;
    siteUpgradeGroup.add(m);
    proceduralMeshes.moss.push(m);
  }

  // Moss collar at base of ctGroup basinRim
  if (ctGroup) {
    const basinMossGeo = new THREE.RingGeometry(ctBaseR + 0.68, ctBaseR + 1.25, 48);
    basinMossGeo.rotateX(-Math.PI / 2);
    ensureUV2(basinMossGeo);
    const basinMoss = new THREE.Mesh(basinMossGeo, M.mossPatch);
    basinMoss.position.y = 0.03;
    basinMoss.receiveShadow = true;
    basinMoss.userData.proceduralTextures = ['moss'];
    basinMoss.userData.skipHighlight = true;
    ctGroup.add(basinMoss);
    proceduralMeshes.moss.push(basinMoss);
  }

  // Alpha-masked hanging vines along the outer retaining embankment edge
  const vineCardGeo = new THREE.PlaneGeometry(2.4, 1.8);
  const vineCoords = [];
  for (let vx = -38; vx <= 46; vx += 14) {
    vineCoords.push({ x: vx, y: -0.55, z: 28.45, ry: 0 });
    vineCoords.push({ x: vx + 5, y: -0.55, z: -28.45, ry: Math.PI });
  }
  const vineInst = new THREE.InstancedMesh(vineCardGeo, M.foliageVine, vineCoords.length);
  vineInst.castShadow = true;
  vineInst.receiveShadow = true;
  vineInst.userData.renderTech = 'alpha-masking';
  vineInst.userData.skipHighlight = true;
  const dummy = new THREE.Object3D();
  vineCoords.forEach((vc, idx) => {
    dummy.position.set(vc.x, vc.y, vc.z);
    dummy.rotation.set(vc.ry === 0 ? -0.32 : 0.32, vc.ry, 0);
    dummy.scale.setScalar(1);
    dummy.updateMatrix();
    vineInst.setMatrixAt(idx, dummy.matrix);
  });
  siteUpgradeGroup.add(vineInst);
  alphaMaskedMeshes.push(vineInst);

  // ------------------------------------------------------------------
  // 2. FRACTAL TREES & ALPHA-MASKED FERN BORDERS on grassFront/grassBack
  // ------------------------------------------------------------------
  const treePlacements = [
    // Front verge (z = 24.5, clear of roadStrip & swGroup)
    { x: -34, z: 24.5, seed: 101, scale: 1.08 },
    { x: -14, z: 24.8, seed: 202, scale: 0.96 },
    { x: 6, z: 24.3, seed: 303, scale: 1.12 },
    { x: 38, z: 24.6, seed: 404, scale: 1.04 },
    // Back verge (z = -24.5, clear of auxGroup & ctGroup)
    { x: -36, z: -24.6, seed: 505, scale: 1.05 },
    { x: -6, z: -24.4, seed: 606, scale: 1.10 },
    { x: 20, z: -24.7, seed: 707, scale: 0.98 },
    { x: 42, z: -24.3, seed: 808, scale: 1.06 }
  ];

  for (const tp of treePlacements) {
    const tree = Geo.buildFractalTree(tp.seed, 4, M.treeBark, M.foliageLeaf);
    tree.position.set(tp.x, 0.08, tp.z);
    tree.scale.setScalar(tp.scale);
    tree.traverse((c) => {
      c.userData.skipHighlight = true;
      if (c.userData.proceduralTextures?.includes('bark')) {
        proceduralMeshes.bark.push(c);
      }
      if (c.userData.renderTech === 'alpha-masking') {
        alphaMaskedMeshes.push(c);
      }
    });
    siteUpgradeGroup.add(tree);
    fractalTrees.push(tree);
  }

  // Alpha-masked fern tufts along grassFront & grassBack verges (crossed flat cards)
  const fernA = new THREE.PlaneGeometry(1.15, 0.85);
  fernA.translate(0, 0.42, 0);
  const fernB = fernA.clone().rotateY(Math.PI * 0.5);
  const fernPairGeo = mergeGeometries([fernA, fernB], false);
  fernA.dispose();
  fernB.dispose();

  const fernSpots = [];
  for (let fx = -39; fx <= 47; fx += 4.5) {
    fernSpots.push({ x: fx, z: 22.1 + ((fx * 7) % 3) * 0.4, s: 0.85 + Math.abs(Math.sin(fx)) * 0.35 });
    fernSpots.push({ x: fx + 1.5, z: -22.2 - ((fx * 5) % 3) * 0.4, s: 0.85 + Math.abs(Math.cos(fx)) * 0.35 });
  }
  const fernInst = new THREE.InstancedMesh(fernPairGeo, M.foliageFern, fernSpots.length);
  fernInst.castShadow = true;
  fernInst.receiveShadow = true;
  fernInst.userData.renderTech = 'alpha-masking';
  fernInst.userData.skipHighlight = true;
  fernSpots.forEach((fs, idx) => {
    dummy.position.set(fs.x, 0.06, fs.z);
    dummy.rotation.set(0, idx * 0.9, 0);
    dummy.scale.setScalar(fs.s);
    dummy.updateMatrix();
    fernInst.setMatrixAt(idx, dummy.matrix);
  });
  siteUpgradeGroup.add(fernInst);
  alphaMaskedMeshes.push(fernInst);

  // ------------------------------------------------------------------
  // 3. PROCEDURAL WOOD GRAIN DECKS & PCSS SOFT-SHADOW SAFETY RAILINGS
  // ------------------------------------------------------------------
  // (A) Reactor Building operating deck safety railings (rbGroup opDeck at y=7.4)
  if (rbGroup) {
    rbGroup.traverse((child) => {
      if (child.isMesh) {
        child.receiveShadow = true;
        if (child.geometry) ensureUV2(child.geometry);
      }
    });
    // Outer & inner railings on opDeck (opDeck arc is Math.PI*0.35 .. Math.PI*2.0)
    const rbOuterRail = Geo.buildCircularSafetyRailing(8.85, Math.PI * 0.38, Math.PI * 1.58, 7.4, 1.05, M.craneYellow, 20);
    const rbInnerRail = Geo.buildCircularSafetyRailing(2.85, Math.PI * 0.38, Math.PI * 1.58, 7.4, 1.05, M.craneYellow, 14);
    rbOuterRail.userData.componentId = 'reactor-building';
    rbInnerRail.userData.componentId = 'reactor-building';
    rbGroup.add(rbOuterRail, rbInnerRail);
    railingMeshes.push(rbOuterRail, rbInnerRail);
  }

  // (B) Turbine Hall pedestal railings & timber maintenance apron deck (thGroup at (7.5, 0, 0))
  if (thGroup) {
    thGroup.traverse((child) => {
      if (child.isMesh) {
        child.receiveShadow = true;
        if (child.geometry) ensureUV2(child.geometry);
      }
    });

    // Pedestal top is at local (0.5, 5.2, 0), size (22.5, 0.9, 6.2) -> top y = 5.65, x in [-10.75, 11.75], z in [-3.1, 3.1]
    const pedRailF = Geo.buildSafetyRailing(
      [[-10.4, 5.65, 2.95], [11.4, 5.65, 2.95]],
      1.05, M.steelDark, M.craneYellow, 2.2
    );
    const pedRailB = Geo.buildSafetyRailing(
      [[-10.4, 5.65, -2.95], [11.4, 5.65, -2.95]],
      1.05, M.steelDark, M.craneYellow, 2.2
    );
    pedRailF.userData.componentId = 'turbine-hall';
    pedRailB.userData.componentId = 'turbine-hall';
    thGroup.add(pedRailF, pedRailB);
    railingMeshes.push(pedRailF, pedRailB);

    // Timber maintenance apron along Turbine Hall south entry (world x in [-5.0, +11.5], z = 9.7) -> clear of swGroup!
    const thWoodDeckGeo = new THREE.BoxGeometry(16.5, 0.14, 2.2);
    ensureUV2(thWoodDeckGeo);
    const thWoodDeck = new THREE.Mesh(thWoodDeckGeo, M.woodDeck);
    thWoodDeck.position.set(-4.2, 0.07, 9.7);
    thWoodDeck.receiveShadow = true;
    thWoodDeck.castShadow = true;
    thWoodDeck.userData.proceduralTextures = ['woodGrain'];
    thWoodDeck.userData.componentId = 'turbine-hall';
    thGroup.add(thWoodDeck);
    proceduralMeshes.woodGrain.push(thWoodDeck);
    receivingDecks.push(thWoodDeck);

    const thApronRail = Geo.buildSafetyRailing(
      [[-12.2, 0.14, 10.7], [3.8, 0.14, 10.7]],
      1.0, M.steelDark, M.craneYellow, 2.2
    );
    thApronRail.userData.componentId = 'turbine-hall';
    thGroup.add(thApronRail);
    railingMeshes.push(thApronRail);
  }

  // (C) Auxiliary Building timber dock & roof safety railing on WEST (-X) face (clear >16m of rbGroup)
  if (auxGroup) {
    const auxDockGeo = new THREE.BoxGeometry(2.2, 0.16, 10.0);
    ensureUV2(auxDockGeo);
    const auxDock = new THREE.Mesh(auxDockGeo, M.woodDeck);
    auxDock.position.set(-6.6, 0.08, 0);
    auxDock.receiveShadow = true;
    auxDock.castShadow = true;
    auxDock.userData.proceduralTextures = ['woodGrain'];
    auxDock.userData.componentId = 'auxiliary';
    auxGroup.add(auxDock);
    proceduralMeshes.woodGrain.push(auxDock);
    receivingDecks.push(auxDock);

    const auxDockRail = Geo.buildSafetyRailing(
      [[-7.6, 0.16, -4.9], [-7.6, 0.16, 4.9]],
      1.0, M.steelDark, M.craneYellow, 2.2
    );
    const auxRoofRail = Geo.buildSafetyRailing(
      [[-5.5, 11.0, 7.0], [5.5, 11.0, 7.0], [5.5, 11.0, -7.0], [-5.5, 11.0, -7.0], [-5.5, 11.0, 7.0]],
      1.0, M.steelDark, M.craneYellow, 2.6
    );
    auxDockRail.userData.componentId = 'auxiliary';
    auxRoofRail.userData.componentId = 'auxiliary';
    auxGroup.add(auxDockRail, auxRoofRail);
    railingMeshes.push(auxDockRail, auxRoofRail);
  }

  // (D) Cooling Tower basinRim timber boardwalk segment & basin safety railing (ctGroup at (32, 0, -1))
  if (ctGroup) {
    // Timber inspection boardwalk on southeast rim (clear of west-entering pipes)
    const rimArcPts = [];
    const bwSegs = 16;
    const bwInner = ctBaseR + 0.56;
    const bwOuter = ctBaseR + 1.45;
    const bwStart = -Math.PI * 0.25;
    const bwLen = Math.PI * 0.72;
    const bwGeo = new THREE.RingGeometry(bwInner, bwOuter, bwSegs, 1, bwStart, bwLen);
    bwGeo.rotateX(-Math.PI / 2);
    ensureUV2(bwGeo);
    const bwMesh = new THREE.Mesh(bwGeo, M.woodDeck);
    bwMesh.position.y = 0.96;
    bwMesh.receiveShadow = true;
    bwMesh.castShadow = true;
    bwMesh.userData.proceduralTextures = ['woodGrain'];
    bwMesh.userData.componentId = 'cooling-tower';
    ctGroup.add(bwMesh);
    proceduralMeshes.woodGrain.push(bwMesh);
    receivingDecks.push(bwMesh);

    // Circular safety railing along basinRim inspection walkway
    const ctRail = Geo.buildCircularSafetyRailing(ctBaseR + 1.38, -bwStart - bwLen, bwLen, 0.96, 1.0, M.craneYellow, 18);
    ctRail.userData.componentId = 'cooling-tower';
    ctGroup.add(ctRail);
    railingMeshes.push(ctRail);
    void rimArcPts;
  }

  // ------------------------------------------------------------------
  // 4. HDR BLOOM LANTERNS, BEACONS & VOLUMETRIC LIGHT HAZE CONES
  // ------------------------------------------------------------------
  const addPoleLantern = (x, z, rotY = 0, height = 5.4, matBulb = M.lanternEmissiveWarm, coneColor = 0xffebc2) => {
    const poleGroup = new THREE.Group();
    poleGroup.position.set(x, 0, z);
    poleGroup.rotation.y = rotY;

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, height, 10), M.steelDark);
    pole.position.y = height * 0.5;
    pole.castShadow = true;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, 0.95), M.steelDark);
    arm.position.set(0, height - 0.1, 0.42);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.55), M.steelLight);
    head.position.set(0, height - 0.05, 0.85);

    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), matBulb);
    bulb.position.set(0, height - 0.18, 0.88);
    bulb.userData.renderTech = 'bloom-lantern';
    bulb.userData.noShadow = true;
    bulb.userData.skipHighlight = true;

    const coneHeight = height - 0.25;
    const coneGeo = new THREE.ConeGeometry(1.95, coneHeight, 20, 1, true);
    const coneMat = createVolumetricConeMaterial(coneColor, 0.22);
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.position.set(0, coneHeight * 0.5, 0.88);
    cone.userData.renderTech = 'volumetric-lighting';
    cone.userData.isVolumetricCone = true;
    cone.userData.noShadow = true;
    cone.userData.noAO = true;
    cone.userData.skipHighlight = true;

    poleGroup.add(pole, arm, head, bulb, cone);
    siteUpgradeGroup.add(poleGroup);
    bloomLanterns.push(bulb);
    volumetricCones.push(cone);
  };

  // 8 Roadway Pole Lanterns framing roadStrip (z = 15.2 and z = 20.4)
  for (const lx of [-30, -10, 10, 30]) {
    addPoleLantern(lx, 15.3, 0, 5.4, M.lanternEmissiveWarm, 0xffebc2);
    addPoleLantern(lx + 4, 20.3, Math.PI, 5.4, M.lanternEmissiveWarm, 0xffebc2);
  }

  // 4 Cooling Basin Rim Bollard Lanterns aligned strictly within bwMesh XZ arc [-1.477, +0.785]
  if (ctGroup) {
    for (const ang of [-1.25, -0.60, 0.05, 0.62]) {
      const bx = Math.cos(ang) * (ctBaseR + 0.55);
      const bz = Math.sin(ang) * (ctBaseR + 0.55);
      const bollard = new THREE.Group();
      bollard.position.set(bx, 0.78, bz);

      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.35, 10), M.steelDark);
      post.position.y = 0.68;
      post.castShadow = true;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), M.lanternEmissiveCool);
      bulb.position.y = 1.42;
      bulb.userData.renderTech = 'bloom-lantern';
      bulb.userData.noShadow = true;
      bulb.userData.skipHighlight = true;

      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(1.35, 2.1, 18, 1, true),
        createVolumetricConeMaterial(0xbbe6ff, 0.18)
      );
      cone.position.y = 0.4;
      cone.userData.renderTech = 'volumetric-lighting';
      cone.userData.isVolumetricCone = true;
      cone.userData.noShadow = true;
      cone.userData.noAO = true;
      cone.userData.skipHighlight = true;

      bollard.add(post, bulb, cone);
      ctGroup.add(bollard);
      bloomLanterns.push(bulb);
      volumetricCones.push(cone);
    }

    // 4 Red Aviation Warning Beacons on Cooling Tower top cornice
    for (let b = 0; b < 4; b++) {
      const a = (b / 4) * Math.PI * 2 + 0.4;
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), M.beaconEmissiveRed);
      beacon.position.set(Math.cos(a) * ctTopR, ctHeight + 0.38, Math.sin(a) * ctTopR);
      beacon.userData.renderTech = 'bloom-lantern';
      beacon.userData.noShadow = true;
      beacon.userData.skipHighlight = true;
      ctGroup.add(beacon);
      bloomLanterns.push(beacon);
    }
  }

  // Building Bulkhead Lanterns + 1 Stack Aviation Beacon
  const addWallBulkhead = (parent, x, y, z, colorMat = M.lanternEmissiveWarm, rotY = 0) => {
    const bhGroup = new THREE.Group();
    bhGroup.position.set(x, y, z);
    bhGroup.rotation.y = rotY;

    const housing = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.26), M.steelDark);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), colorMat);
    lens.position.set(0, -0.1, 0.08);
    lens.userData.renderTech = 'bloom-lantern';
    lens.userData.noShadow = true;
    lens.userData.skipHighlight = true;

    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(1.4, 3.2, 16, 1, true),
      createVolumetricConeMaterial(0xffe6b3, 0.20)
    );
    cone.position.set(0, -1.7, 0.1);
    cone.userData.renderTech = 'volumetric-lighting';
    cone.userData.isVolumetricCone = true;
    cone.userData.noShadow = true;
    cone.userData.noAO = true;
    cone.userData.skipHighlight = true;

    bhGroup.add(housing, lens, cone);
    parent.add(bhGroup);
    bloomLanterns.push(lens);
    volumetricCones.push(cone);
  };

  if (auxGroup) {
    // Mount on WEST (-X) wall face of auxGroup (distance > 16m from rbGroup)
    addWallBulkhead(auxGroup, -5.62, 6.2, -3.2, M.lanternEmissiveWarm, -Math.PI / 2);
    addWallBulkhead(auxGroup, -5.62, 6.2, 3.2, M.lanternEmissiveWarm, -Math.PI / 2);
    // Stack top aviation beacon
    const stackBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), M.beaconEmissiveRed);
    stackBeacon.position.set(3.5, 22.35, -5.2);
    stackBeacon.userData.renderTech = 'bloom-lantern';
    stackBeacon.userData.noShadow = true;
    stackBeacon.userData.skipHighlight = true;
    auxGroup.add(stackBeacon);
    bloomLanterns.push(stackBeacon);
  }
  if (thGroup) {
    addWallBulkhead(thGroup, -6.5, 6.8, 8.6);
    addWallBulkhead(thGroup, 6.5, 6.8, 8.6);
  }
  if (swGroup) {
    addWallBulkhead(swGroup, 0, 4.4, 1.4, M.lanternEmissiveCool);
  }

  root.add(siteUpgradeGroup);

  return {
    group: siteUpgradeGroup,
    volumetricCones,
    bloomLanterns,
    fractalTrees,
    rockEmbankments,
    proceduralMeshes,
    alphaMaskedMeshes,
    railingMeshes,
    receivingDecks
  };
}
