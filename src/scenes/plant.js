import * as THREE from 'three';
import { Materials } from '../render/materials.js';
import { Geo, ensureUV2 } from '../render/geometry.js';
import { FlowReflector } from '../render/planarReflection.js';
import { applyEnvironmentSiteUpgrade } from '../render/environmentSite.js';
import { PLANT_VIEWPOINTS } from '../sim/data.js';

export function buildPlantScene() {
  const root = new THREE.Group();
  const M = Materials.cache;
  const labels = [];
  const flows = [];
  const animatables = [];
  const reflectors = [];
  const particleSystems = [];

  // Ground Apron, Landscaped Verges, Service Roadway & Lane Markings
  const siteGroundGeo = ensureUV2(new THREE.BoxGeometry(96, 0.8, 56));
  const siteGround = new THREE.Mesh(siteGroundGeo, M.groundPad);
  siteGround.position.set(4, -0.4, 0);
  siteGround.receiveShadow = true;
  root.add(siteGround);

  const grassFront = new THREE.Mesh(ensureUV2(new THREE.BoxGeometry(96, 0.12, 6.5)), M.grass);
  grassFront.position.set(4, 0.02, 24.5);
  grassFront.receiveShadow = true;
  const grassBack = grassFront.clone();
  grassBack.position.set(4, 0.02, -24.5);
  root.add(grassFront, grassBack);

  const roadStrip = new THREE.Mesh(ensureUV2(new THREE.BoxGeometry(88, 0.07, 4.4)), M.asphalt);
  roadStrip.position.set(4, 0.035, 17.8);
  roadStrip.receiveShadow = true;
  root.add(roadStrip);
  for (let rx = -36; rx <= 44; rx += 5.5) {
    const dash = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.02, 0.16), M.roadLine);
    dash.position.set(rx, 0.075, 17.8);
    root.add(dash);
  }

  // Auxiliary & Fuel Handling Building + Ventilation Exhaust Stack with Aviation Striping
  const auxGroup = new THREE.Group();
  auxGroup.position.set(-28.5, 0, -9);
  const auxMain = new THREE.Mesh(new THREE.BoxGeometry(11, 10.5, 14), M.buildingWall);
  auxMain.position.y = 5.25;
  const auxRoof = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.6, 14.4), M.roofSteel);
  auxRoof.position.y = 10.7;
  const hvacUnit = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.4, 2.8), M.steelLight);
  hvacUnit.position.set(-2.2, 11.7, 2.5);
  const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 1.02, 22, 24), M.concreteDark);
  stack.position.set(3.5, 11, -5.2);
  const stackBand = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.72, 2.4, 24), M.hazardRed);
  stackBand.position.set(3.5, 20.4, -5.2);
  const stackRim = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.08, 8, 24), M.steelDark);
  stackRim.rotation.x = Math.PI / 2;
  stackRim.position.set(3.5, 22.0, -5.2);
  auxGroup.add(auxMain, auxRoof, hvacUnit, stack, stackBand, stackRim);
  Geo.tagComponent(auxGroup, 'auxiliary', [-6, 0, -4]);
  root.add(auxGroup);

  // ============================================================
  // A. REACTOR CONTAINMENT BUILDING (x = -18, z = 0)
  // ============================================================
  const rbGroup = new THREE.Group();
  rbGroup.position.set(-18, 0, 0);

  const basemat = new THREE.Mesh(new THREE.CylinderGeometry(10.6, 10.9, 1.1, 48), M.concreteDark);
  basemat.position.y = 0.55;
  rbGroup.add(basemat);

  // Thick-Walled Prestressed Concrete Cylinder + Steel Liner
  const rbWall = Geo.createThickCutawayLathe(
    [[9.85, 1.1], [9.85, 16.1]], [[9.18, 1.1], [9.18, 16.1]],
    48, Math.PI * 0.42, Math.PI * 1.48,
    M.concrete, M.steelLiner, M.concreteCut, true, true
  );
  rbGroup.add(rbWall);

  // Exterior Prestressing Buttresses
  [Math.PI * 0.7, Math.PI * 1.2, Math.PI * 1.68].forEach((ang) => {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.75, 15.0, 0.7), M.concreteDark);
    pil.position.set(Math.sin(ang) * 9.95, 8.6, Math.cos(ang) * 9.95);
    pil.rotation.y = ang;
    rbGroup.add(pil);
  });

  // Thick-Walled Hemispherical Containment Dome (Explodable)
  const domeOuter = Geo.makeDomePts(9.85, 16.1, 9.4, 14, true);
  const domeInner = Geo.offsetProfileInward(domeOuter, 0.65);
  const rbDome = Geo.createThickCutawayLathe(
    domeOuter, domeInner, 48, Math.PI * 0.42, Math.PI * 1.48,
    M.concrete, M.steelLiner, M.concreteCut, true, true
  );
  Geo.markExplodable(rbDome, 0, 6.5, 0);
  rbGroup.add(rbDome);

  // Equipment Hatch on Exterior
  const hatch = Geo.createManway(1.85, 1.1, M.steelForged, M.steelDark);
  hatch.rotation.z = Math.PI / 2;
  hatch.position.set(-9.6, 4.6, 1.4);
  rbGroup.add(hatch);

  // Operating Deck Platform inside Containment
  const opDeck = new THREE.Mesh(new THREE.RingGeometry(2.6, 9.1, 36, 1, Math.PI * 0.35, Math.PI * 1.65), M.concreteDark);
  opDeck.rotation.x = -Math.PI / 2;
  opDeck.position.y = 7.4;
  rbGroup.add(opDeck);

  // Rotating 360° Polar Overhead Crane
  const polarCrane = new THREE.Group();
  polarCrane.position.y = 14.8;
  const beam1 = new THREE.Mesh(new THREE.BoxGeometry(17.6, 0.7, 0.55), M.craneYellow);
  beam1.position.z = 0.65;
  const beam2 = new THREE.Mesh(new THREE.BoxGeometry(17.6, 0.7, 0.55), M.craneYellow);
  beam2.position.z = -0.65;
  const trolley = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.85, 1.9), M.steelDark);
  trolley.position.set(2.4, 0.2, 0);
  const cable1 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.2, 8), M.steelDark);
  cable1.position.set(2.2, -1.6, 0);
  const cable2 = cable1.clone();
  cable2.position.set(2.6, -1.6, 0);
  const hook = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.5, 0.45), M.craneYellow);
  hook.position.set(2.4, -3.2, 0);
  polarCrane.add(beam1, beam2, trolley, cable1, cable2, hook);
  Geo.markExplodable(polarCrane, 0, 3.5, 0);
  rbGroup.add(polarCrane);
  animatables.push({ type: 'polarCrane', obj: polarCrane, speed: 0.14 });

  Geo.tagComponent(rbGroup, 'reactor-building', [-5, 0, 0]);
  root.add(rbGroup);

  // Internal NSSS Machinery inside Reactor Building
  const rpv = Geo.buildCompactRPV(1.12);
  rpv.position.set(-18.2, 1.2, 0);
  Geo.tagComponent(rpv, 'reactor', [0, 2.5, 0]);
  root.add(rpv);

  const sg1 = Geo.buildCompactSG(0.95);
  sg1.position.set(-13.3, 1.3, 3.5);
  Geo.tagComponent(sg1, 'steam-generator', [2.2, 2.0, 2.5]);
  root.add(sg1);

  const sg2 = Geo.buildCompactSG(0.95);
  sg2.position.set(-13.3, 1.3, -3.5);
  Geo.tagComponent(sg2, 'steam-generator', [2.2, 2.0, -2.5]);
  root.add(sg2);

  const pzr = Geo.buildCompactPressurizer(1.0);
  pzr.position.set(-21.6, 3.6, -3.6);
  Geo.tagComponent(pzr, 'pressurizer', [-2.5, 2.8, -2.5]);
  root.add(pzr);

  const rcp1 = Geo.buildCompactRCP(0.82);
  rcp1.position.set(-16.2, 1.3, 4.9);
  rcp1.traverse(c => { if (c.userData.spinType === 'pump') c.userData.pumpId = 1; });
  Geo.tagComponent(rcp1, 'rcp', [0.5, 1.2, 3.8]);
  root.add(rcp1);

  const rcp2 = Geo.buildCompactRCP(0.82);
  rcp2.position.set(-16.2, 1.3, -4.9);
  rcp2.traverse(c => { if (c.userData.spinType === 'pump') c.userData.pumpId = 2; });
  Geo.tagComponent(rcp2, 'rcp', [0.5, 1.2, -3.8]);
  root.add(rcp2);

  // Primary Circuit Piping with Flanges + Flows
  const hotLeg1 = Geo.createPipe([[-16.8, 5.2, 0.9], [-14.8, 5.2, 2.2], [-13.7, 2.5, 3.2]], 0.32, M.pipeHot, 40, { addFlanges: [0.1, 0.9] });
  const coldLeg1 = Geo.createPipe([[-13.3, 2.1, 4.2], [-15.9, 1.9, 4.9], [-16.9, 4.7, 1.4]], 0.30, M.pipeCold, 40, { addFlanges: [0.1, 0.9] });
  const hotLeg2 = Geo.createPipe([[-16.8, 5.2, -0.9], [-14.8, 5.2, -2.2], [-13.7, 2.5, -3.2]], 0.32, M.pipeHot, 40, { addFlanges: [0.1, 0.9] });
  const coldLeg2 = Geo.createPipe([[-13.3, 2.1, -4.2], [-15.9, 1.9, -4.9], [-16.9, 4.7, -1.4]], 0.30, M.pipeCold, 40, { addFlanges: [0.1, 0.9] });
  const surgePipe = Geo.createPipe([[-16.8, 5.2, -1.1], [-19.4, 4.6, -2.5], [-21.6, 4.1, -3.6]], 0.2, M.pipeHot, 32);
  [hotLeg1, coldLeg1, hotLeg2, coldLeg2, surgePipe].forEach(p => {
    Geo.tagComponent(p.mesh, 'reactor');
    root.add(p.mesh);
  });

  const fHot1 = Geo.createFlowStream(hotLeg1.curve, { count: 7, color: 0xff4b26, radius: 0.24, speed: 0.34, circuit: 'primary' });
  const fCold1 = Geo.createFlowStream(coldLeg1.curve, { count: 7, color: 0x3b82f6, radius: 0.23, speed: 0.34, circuit: 'primary' });
  const fHot2 = Geo.createFlowStream(hotLeg2.curve, { count: 6, color: 0xff4b26, radius: 0.22, speed: 0.34, circuit: 'primary' });
  const fCold2 = Geo.createFlowStream(coldLeg2.curve, { count: 6, color: 0x3b82f6, radius: 0.22, speed: 0.34, circuit: 'primary' });
  fHot1.loopId = 1; fCold1.loopId = 1;
  fHot2.loopId = 2; fCold2.loopId = 2;
  [fHot1, fCold1, fHot2, fCold2].forEach(f => { root.add(f.group); flows.push(f); });

  // ============================================================
  // B. TURBINE HALL (x = 7.5, z = 0)
  // ============================================================
  const thGroup = new THREE.Group();
  thGroup.position.set(7.5, 0, 0);

  const thFloor = new THREE.Mesh(new THREE.BoxGeometry(27, 0.8, 17), M.concreteDark);
  thFloor.position.y = 0.4;
  thGroup.add(thFloor);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(27, 13.5, 0.55), M.buildingWall);
  backWall.position.set(0, 7.1, -8.25);
  const clerestoryBack = new THREE.Mesh(new THREE.BoxGeometry(24, 1.8, 0.65), M.glassCut);
  clerestoryBack.position.set(0, 11.4, -8.25);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.55, 13.5, 17), M.buildingWall);
  leftWall.position.set(-13.25, 7.1, 0);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.55, 13.5, 17), M.buildingWall);
  rightWall.position.set(13.25, 7.1, 0);
  thGroup.add(backWall, clerestoryBack, leftWall, rightWall);

  // Structural Steel Portal Columns & Roof Trusses
  for (let ix = -11; ix <= 11; ix += 5.5) {
    const truss = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.75, 17), M.steelDark);
    truss.position.set(ix, 13.7, 0);
    const colB = new THREE.Mesh(new THREE.BoxGeometry(0.42, 13.5, 0.48), M.steelDark);
    colB.position.set(ix, 7.1, -7.9);
    thGroup.add(truss, colB);
  }

  // Cutaway Cover (Front Wall + Roof Panel)
  const thCover = new THREE.Group();
  const frontWall = new THREE.Mesh(new THREE.BoxGeometry(27, 13.5, 0.45), M.buildingWall);
  frontWall.position.set(0, 7.1, 8.3);
  const roofPanel = new THREE.Mesh(new THREE.BoxGeometry(27.4, 0.5, 17.4), M.roofSteel);
  roofPanel.position.set(0, 14.1, 0);
  thCover.add(frontWall, roofPanel);
  Geo.markCutawayCover(thCover);
  thGroup.add(thCover);

  // Overhead Bridge Crane
  const bridgeCrane = new THREE.Group();
  bridgeCrane.position.set(-3, 12.1, 0);
  const bGirder1 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.72, 15.8), M.craneYellow);
  bGirder1.position.x = -0.5;
  const bGirder2 = bGirder1.clone();
  bGirder2.position.x = 0.5;
  const bHoist = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 1.8), M.steelDark);
  bHoist.position.set(0, -0.35, 0.5);
  const bRope = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 8), M.steelDark);
  bRope.position.set(0, -1.6, 0.5);
  bridgeCrane.add(bGirder1, bGirder2, bHoist, bRope);
  thGroup.add(bridgeCrane);
  animatables.push({ type: 'bridgeCrane', obj: bridgeCrane, baseX: -2, span: 6.5, speed: 0.25 });

  // Reinforced Concrete Turbine Table / Pedestal
  const pedestalTop = new THREE.Mesh(new THREE.BoxGeometry(22.5, 0.9, 6.2), M.concrete);
  pedestalTop.position.set(0.5, 5.2, 0);
  thGroup.add(pedestalTop);
  for (let px = -9.5; px <= 10.5; px += 5) {
    for (const pz of [-2.4, 2.4]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(1.1, 4.6, 1.1), M.concrete);
      col.position.set(px, 2.6, pz);
      thGroup.add(col);
    }
  }

  // Under-slung Surface Condenser with visible Tube Sheet Face
  const condenser = new THREE.Mesh(new THREE.BoxGeometry(9.6, 3.6, 4.6), M.steelForged);
  condenser.position.set(-0.2, 2.7, 0);
  thGroup.add(condenser);
  for (let ty = 1.8; ty <= 3.6; ty += 0.45) {
    const ct = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 8.8, 10), M.pipeCoolingCold);
    ct.rotation.z = Math.PI / 2;
    ct.position.set(-0.2, ty, 2.25);
    thGroup.add(ct);
  }

  Geo.tagComponent(thGroup, 'turbine-hall', [0, 0, 0]);
  root.add(thGroup);

  // Machinery inside Turbine Hall (world coordinates)
  const turbGroup = new THREE.Group();
  turbGroup.position.set(4.5, 7.1, 0);

  const shaftGroup = new THREE.Group();
  shaftGroup.userData.spinAxis = 'x';
  shaftGroup.userData.spinType = 'turbine';
  const mainShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 19.5, 20), M.chrome);
  mainShaft.rotation.z = Math.PI / 2;
  mainShaft.position.x = 3.2;
  shaftGroup.add(mainShaft);

  for (let i = 0; i < 4; i++) {
    const d = Geo.createBladedDisk(0.45, 0.52 + i * 0.04, 20, 0.26, M.steelLight, M.chrome);
    d.position.x = -4.2 + i * 0.55;
    shaftGroup.add(d);
  }
  [-0.3, 3.8].forEach((cx) => {
    [-1, 1].forEach((dir) => {
      for (let s = 0; s < 3; s++) {
        const d = Geo.createBladedDisk(0.5, 0.72 + s * 0.26, 24, 0.28, M.steelLight, M.chrome);
        d.position.x = cx + dir * (0.35 + s * 0.45);
        shaftGroup.add(d);
      }
    });
  });
  turbGroup.add(shaftGroup);

  const hpShell = Geo.createThickCutawayLathe(
    [[1.32, -1.5], [1.32, 1.5]], [[1.15, -1.5], [1.15, 1.5]],
    32, Math.PI * 0.52, Math.PI * 1.38, M.turbineBlue, M.steelDark, M.metalCut, true, true
  );
  hpShell.rotation.z = Math.PI / 2;
  hpShell.position.x = -3.4;
  turbGroup.add(hpShell);

  [-0.3, 3.8].forEach((cx) => {
    const lpShell = Geo.createThickCutawayLathe(
      [[2.08, -1.7], [2.08, 1.7]], [[1.88, -1.7], [1.88, 1.7]],
      36, Math.PI * 0.52, Math.PI * 1.38, M.turbineBlue, M.steelDark, M.metalCut, true, true
    );
    lpShell.rotation.z = Math.PI / 2;
    lpShell.position.x = cx;
    turbGroup.add(lpShell);
  });

  Geo.tagComponent(turbGroup, 'steam-turbine', [0, 3.2, 0]);
  root.add(turbGroup);

  const genGroup = new THREE.Group();
  genGroup.position.set(13.8, 7.1, 0);
  const genPlantOuter = [
    [1.92, -2.7], [1.92, -1.6], [2.05, -1.55], [2.05, -1.4], [1.92, -1.35],
    [1.92, -0.1], [2.05, -0.05], [2.05, 0.1], [1.92, 0.15],
    [1.92, 1.35], [2.05, 1.4], [2.05, 1.55], [1.92, 1.6], [1.92, 2.7]
  ];
  const genPlantInner = genPlantOuter.map(([, y]) => [1.66, y]);
  const genShell = Geo.createThickCutawayLathe(
    genPlantOuter, genPlantInner,
    36, Math.PI * 0.52, Math.PI * 1.38, M.generatorBlue, M.statorCore, M.metalCut, true, true
  );
  genShell.rotation.z = Math.PI / 2;
  genGroup.add(genShell);
  const statorRing = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.24, 12, 28), M.copper);
  statorRing.rotation.y = Math.PI / 2;
  statorRing.position.x = -2.15;
  const statorRing2 = statorRing.clone();
  statorRing2.position.x = 2.15;
  const genRotor = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 4.8, 16), M.steelDark);
  genRotor.rotation.z = Math.PI / 2;
  genRotor.userData.spinAxis = 'x';
  genRotor.userData.spinType = 'turbine';
  const exciter = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.0, 2.1), M.steelLight);
  exciter.position.set(3.6, 0, 0);
  genGroup.add(statorRing, statorRing2, genRotor, exciter);

  Geo.tagComponent(genGroup, 'generator', [4.5, 3.0, 0]);
  root.add(genGroup);

  const msrGroup = new THREE.Group();
  [-4.2, 4.2].forEach((mz) => {
    const msrPts = [
      ...Geo.makeDomePts(0.95, -3.7, 0.8, 8, false),
      [0.95, 3.7],
      ...Geo.makeDomePts(0.95, 3.7, 0.8, 8, true)
    ];
    const vessel = new THREE.Mesh(new THREE.LatheGeometry(msrPts.map(([r, y]) => new THREE.Vector2(r, y)), 28), M.steelLight);
    vessel.rotation.z = Math.PI / 2;
    vessel.position.set(5.2, 7.8, mz);
    const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.8, 1.8), M.steelDark);
    s1.position.set(2.8, 6.5, mz);
    const s2 = s1.clone();
    s2.position.set(7.6, 6.5, mz);
    msrGroup.add(vessel, s1, s2);
  });
  Geo.tagComponent(msrGroup, 'msr', [0, 4.8, 2.8]);
  root.add(msrGroup);

  // Secondary Steam & Feedwater Piping with Flanges & Clamps
  const steamLine1 = Geo.createPipe([[-13.3, 10.9, 3.5], [-8.5, 10.6, 2.6], [-2.5, 9.6, 1.2], [1.1, 8.6, 0]], 0.34, M.pipeSteam, 44, { addFlanges: [0.06, 0.94], addBands: true });
  const steamLine2 = Geo.createPipe([[-13.3, 10.9, -3.5], [-8.5, 10.6, -2.6], [-2.5, 9.6, -1.2], [1.1, 8.6, 0]], 0.34, M.pipeSteam, 44, { addFlanges: [0.06, 0.94], addBands: true });
  const msrCross = Geo.createPipe([[2.0, 8.2, 0.8], [3.0, 8.4, 4.2], [7.8, 8.6, 4.2], [8.3, 9.2, 0]], 0.26, M.pipeSteam, 36);
  const feedLine = Geo.createPipe([[6.5, 1.5, 2.5], [-2.0, 1.5, 4.2], [-9.2, 1.8, 4.2], [-12.2, 7.5, 3.5]], 0.28, M.pipeFeed, 44, { addFlanges: [0.08, 0.92] });
  const feedLine2 = Geo.createPipe([[6.5, 1.5, -2.5], [-2.0, 1.5, -4.2], [-9.2, 1.8, -4.2], [-12.2, 7.5, -3.5]], 0.28, M.pipeFeed, 44, { addFlanges: [0.08, 0.92] });
  [steamLine1, steamLine2, msrCross, feedLine, feedLine2].forEach(p => {
    Geo.tagComponent(p.mesh, 'turbine-hall');
    root.add(p.mesh);
  });

  const pipeRack = new THREE.Mesh(new THREE.BoxGeometry(0.45, 9.5, 7.2), M.steelDark);
  pipeRack.position.set(-7.5, 4.75, 0);
  pipeRack.castShadow = true;
  pipeRack.receiveShadow = true;
  root.add(pipeRack);

  const fSteam1 = Geo.createFlowStream(steamLine1.curve, { count: 9, color: 0xf59e0b, radius: 0.26, speed: 0.30, circuit: 'secondary' });
  const fSteam2 = Geo.createFlowStream(steamLine2.curve, { count: 9, color: 0xf59e0b, radius: 0.26, speed: 0.30, circuit: 'secondary' });
  const fMsr = Geo.createFlowStream(msrCross.curve, { count: 6, color: 0xfbbf24, radius: 0.21, speed: 0.32, circuit: 'secondary' });
  const fFeed1 = Geo.createFlowStream(feedLine.curve, { count: 10, color: 0x06b6d4, radius: 0.23, speed: 0.26, circuit: 'secondary' });
  [fSteam1, fSteam2, fMsr, fFeed1].forEach(f => { root.add(f.group); flows.push(f); });

  // ============================================================
  // C. HYPERBOLIC COOLING TOWER (x = 32, z = -1)
  // ============================================================
  const ctGroup = new THREE.Group();
  ctGroup.position.set(32, 0, -1);

  const lathePts = [];
  const ctH = 26.5;
  const yThroat = 19.5;
  for (let i = 0; i <= 28; i++) {
    const y = 2.6 + (i / 28) * (ctH - 2.6);
    const dy = (y - yThroat) / 11.2;
    const r = 5.6 * Math.sqrt(1 + dy * dy);
    lathePts.push([r, y]);
  }
  const latheIn = Geo.offsetProfileInward(lathePts, 0.38);
  const ctShell = Geo.createThickCutawayLathe(
    lathePts, latheIn, 52, Math.PI * 0.38, Math.PI * 1.48,
    M.towerConcrete, M.concreteDark, M.concreteCut, true, true
  );
  ctGroup.add(ctShell);

  const topR = lathePts[lathePts.length - 1][0];
  const cornice = new THREE.Mesh(new THREE.TorusGeometry(topR, 0.26, 10, 48), M.concreteDark);
  cornice.rotation.x = Math.PI / 2;
  cornice.position.y = ctH;
  ctGroup.add(cornice);

  const baseR = lathePts[0][0];
  const colGeo = new THREE.CylinderGeometry(0.18, 0.22, 3.1, 10);
  const colCount = 32;
  const colInst = new THREE.InstancedMesh(colGeo, M.concreteDark, colCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < colCount; i++) {
    const a = (i / colCount) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * (baseR - 0.1), 1.4, Math.sin(a) * (baseR - 0.1));
    dummy.rotation.set(0, -a, (i % 2 === 0 ? 0.34 : -0.34));
    dummy.updateMatrix();
    colInst.setMatrixAt(i, dummy.matrix);
  }
  ctGroup.add(colInst);

  // Cold Water Collection Basin + Planar Reflection + Flow Map Water Surface (y = 0.71)
  const basinRim = new THREE.Mesh(new THREE.CylinderGeometry(baseR + 0.55, baseR + 0.7, 1.0, 48, 1, true), M.concreteDark);
  basinRim.position.y = 0.5;
  const basinFloor = new THREE.Mesh(new THREE.CylinderGeometry(baseR + 0.55, baseR + 0.55, 0.25, 48), M.concreteDark);
  basinFloor.position.y = 0.12;
  const basinWater = new FlowReflector(new THREE.CircleGeometry(baseR + 0.3, 48), {
    clipBias: 0.003,
    flowMap: Materials.waterFlowMap,
    normalMap: Materials.waterNormalTex,
    flowSpeed: 0.42,
    foamIntensity: 0.58,
    waterTint: 0x134e6f
  });
  basinWater.rotation.x = -Math.PI / 2;
  basinWater.position.y = 0.71;
  basinWater.name = 'basinWater';
  ctGroup.add(basinRim, basinFloor, basinWater);
  reflectors.push(basinWater);

  // Internal Fill Packing Deck, Lower Lintel Ring & Radial Spray Distribution Headers inside cutaway
  const lintelRing = new THREE.Mesh(new THREE.TorusGeometry(baseR - 0.1, 0.22, 8, 44), M.concreteDark);
  lintelRing.rotation.x = Math.PI / 2;
  lintelRing.position.y = 2.9;
  const fillDeck = new THREE.Mesh(new THREE.CylinderGeometry(baseR - 0.6, baseR - 0.4, 1.3, 36), M.fillPack);
  fillDeck.position.y = 4.2;
  const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.75, 5.8, 18), M.pipeCoolingWarm);
  riser.position.y = 3.0;
  const sprayRing = new THREE.Mesh(new THREE.TorusGeometry(baseR * 0.52, 0.22, 12, 32), M.pipeCoolingWarm);
  sprayRing.rotation.x = Math.PI / 2;
  sprayRing.position.y = 5.6;
  for (let s = 0; s < 6; s++) {
    const sa = (s / 6) * Math.PI * 2;
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, baseR * 0.65, 10), M.pipeCoolingWarm);
    spoke.rotation.z = Math.PI / 2;
    spoke.rotation.y = sa;
    spoke.position.set(Math.cos(sa) * baseR * 0.32, 5.6, -Math.sin(sa) * baseR * 0.32);
    ctGroup.add(spoke);
  }
  ctGroup.add(lintelRing, fillDeck, riser, sprayRing);

  // R2 Particle System: GPU Mist & Falling Spray under sprayRing/fillDeck & coolWarmPipe outfall
  const mistParticles = Geo.createOutfallMistParticles({
    sprayRadius: baseR * 0.72,
    sprayY: 5.3,
    outfallLocalPos: new THREE.Vector3(-5.8, 3.2, -1.6),
    count: 480
  });
  ctGroup.add(mistParticles);
  particleSystems.push(mistParticles);

  // Soft Billowing Water-Vapor Plume
  const plume = Geo.createVaporPlume(ctH - 3.2, 6.2, 46, 1.2);
  ctGroup.add(plume.group);
  animatables.push(plume);

  Geo.tagComponent(ctGroup, 'cooling-tower', [7, 0, 0]);
  root.add(ctGroup);

  // Tertiary Cooling Water Circulation Pipes + Flanges
  const coolWarmPipe = Geo.createPipe([[9.5, 2.2, -2.5], [18.5, 1.4, -3.2], [25.5, 1.4, -2.8], [32.0, 5.2, -1.0]], 0.40, M.pipeCoolingWarm, 44, { addFlanges: [0.1, 0.85] });
  const coolColdPipe = Geo.createPipe([[32.0, 0.9, 4.5], [24.0, 0.9, 5.6], [16.5, 1.2, 3.8], [9.5, 1.8, 1.8]], 0.40, M.pipeCoolingCold, 44, { addFlanges: [0.1, 0.85] });
  [coolWarmPipe, coolColdPipe].forEach(p => {
    Geo.tagComponent(p.mesh, 'cooling-tower');
    root.add(p.mesh);
  });
  const fCoolWarm = Geo.createFlowStream(coolWarmPipe.curve, { count: 9, color: 0x60a5fa, radius: 0.28, speed: 0.22, circuit: 'cooling' });
  const fCoolCold = Geo.createFlowStream(coolColdPipe.curve, { count: 9, color: 0x1d4ed8, radius: 0.28, speed: 0.22, circuit: 'cooling' });
  [fCoolWarm, fCoolCold].forEach(f => { root.add(f.group); flows.push(f); });

  // Detailed Main Step-Up Transformer, Isolated Bus Ducts & Transmission Pylon
  const swGroup = new THREE.Group();
  swGroup.position.set(17.5, 0, 11.2);
  const xfmrPad = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.35, 4.6), M.concreteDark);
  xfmrPad.position.y = 0.175;
  const xfmr = new THREE.Mesh(new THREE.BoxGeometry(3.4, 2.7, 2.4), M.switchyard);
  xfmr.position.y = 1.65;
  const conservator = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 2.6, 16), M.steelLight);
  conservator.rotation.z = Math.PI / 2;
  conservator.position.set(0, 3.45, -0.7);
  swGroup.add(xfmrPad, xfmr, conservator);

  [-1.95, 1.95].forEach((rx) => {
    for (let f = -2; f <= 2; f++) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.1, 0.08), M.steelLight);
      fin.position.set(rx, 1.65, f * 0.38);
      swGroup.add(fin);
    }
  });
  for (let b = -1; b <= 1; b++) {
    const bushing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.20, 1.85, 16), M.porcelain);
    bushing.position.set(b * 0.95, 3.85, 0.4);
    swGroup.add(bushing);
    for (let s = 0; s < 5; s++) {
      const shed = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 16), M.porcelain);
      shed.position.set(b * 0.95, 3.25 + s * 0.28, 0.4);
      swGroup.add(shed);
    }
    const busDuct = Geo.createPipe([[0, 6.2, -9.8], [b * 0.7, 3.2, -4.5], [b * 0.95, 2.6, -1.2]], 0.14, M.steelLight, 20);
    swGroup.add(busDuct.mesh);
  }
  const pylonX = 9.5, pylonZ = 2.0, pylonH = 12.5;
  const pylonUp = new THREE.Vector3(0, 1, 0);
  const pylonCorners = [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]];
  pylonCorners.forEach(([lx, lz]) => {
    const p0 = new THREE.Vector3(pylonX + lx, 0, pylonZ + lz);
    const p1 = new THREE.Vector3(pylonX + lx * 0.34, pylonH, pylonZ + lz * 0.34);
    const segVec = p1.clone().sub(p0);
    const legMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.11, segVec.length(), 8), M.steelDark);
    legMesh.position.copy(p0).addScaledVector(segVec, 0.5);
    legMesh.quaternion.setFromUnitVectors(pylonUp, segVec.normalize());
    swGroup.add(legMesh);
  });
  [3.2, 6.4, 9.5].forEach((hy) => {
    const t = hy / pylonH;
    const halfSpan = (1 - t * 0.66) * 1.7;
    const tier = new THREE.Mesh(new THREE.BoxGeometry(halfSpan, 0.12, halfSpan), M.steelDark);
    tier.position.set(pylonX, hy, pylonZ);
    swGroup.add(tier);
  });
  const crossArm = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.22, 0.32), M.steelDark);
  crossArm.position.set(pylonX, 11.2, pylonZ);
  swGroup.add(crossArm);
  for (let b = -1; b <= 1; b++) {
    const wire = Geo.createPipe([[b * 0.95, 4.75, 0.4], [pylonX * 0.48 + b * 1.4, 7.2, 1.2], [pylonX + b * 2.0, 11.1, pylonZ]], 0.045, M.steelDark, 24);
    swGroup.add(wire.mesh);
  }
  Geo.tagComponent(swGroup, 'switchyard', [2, 0, 3]);
  root.add(swGroup);

  // Apply R2 In-Place Site Upgrades (Displacement Rock, Fractal Trees, Alpha Foliage, Wood/Bark/Moss, PCSS Railings, Bloom Lanterns, Volumetric Cones)
  const siteUpgrade = applyEnvironmentSiteUpgrade({
    root,
    siteGround,
    grassFront,
    grassBack,
    roadStrip,
    auxGroup,
    rbGroup,
    thGroup,
    ctGroup,
    swGroup,
    ctBaseR: baseR,
    ctHeight: ctH,
    ctTopR: topR
  });

  // Compact Callout Labels for Complete Plant (including distinct Auxiliary & Switchyard tags)
  labels.push(
    { id: 'lbl-aux', title: 'Auxiliary / CVCS', system: 'auxiliary', pos: new THREE.Vector3(-28.5, 13.4, -9.0), componentId: 'auxiliary' },
    { id: 'lbl-rb', title: 'Containment', system: 'safety', pos: new THREE.Vector3(-19.5, 27.6, -1.0), componentId: 'reactor-building' },
    { id: 'lbl-rpv', title: 'RPV Core', system: 'primary', pos: new THREE.Vector3(-18.2, 9.2, 0.5), componentId: 'reactor' },
    { id: 'lbl-sg', title: 'Steam Gen', system: 'primary', pos: new THREE.Vector3(-12.6, 12.6, 3.8), componentId: 'steam-generator' },
    { id: 'lbl-pzr', title: 'Pressurizer', system: 'primary', pos: new THREE.Vector3(-22.2, 11.4, -3.8), componentId: 'pressurizer' },
    { id: 'lbl-rcp', title: 'RCP Pumps', system: 'primary', pos: new THREE.Vector3(-16.2, 3.8, 7.2), componentId: 'rcp' },
    { id: 'lbl-th', title: 'Turbine Hall', system: 'secondary', pos: new THREE.Vector3(7.5, 16.4, -3.5), componentId: 'turbine-hall' },
    { id: 'lbl-st', title: 'Turbine', system: 'secondary', pos: new THREE.Vector3(2.8, 10.6, -0.5), componentId: 'steam-turbine' },
    { id: 'lbl-msr', title: 'MSR', system: 'secondary', pos: new THREE.Vector3(6.2, 9.6, 5.4), componentId: 'msr' },
    { id: 'lbl-gen', title: 'Generator', system: 'electrical', pos: new THREE.Vector3(15.2, 10.8, 0.5), componentId: 'generator' },
    { id: 'lbl-sw', title: '400 kV Switchyard', system: 'electrical', pos: new THREE.Vector3(21.5, 9.5, 12.5), componentId: 'switchyard' },
    { id: 'lbl-ct', title: 'Cooling Tower', system: 'cooling', pos: new THREE.Vector3(27.5, 20.5, 2.5), componentId: 'cooling-tower' }
  );

  return {
    group: root,
    labels,
    flows,
    animatables,
    reflectors,
    particleSystems,
    siteUpgrade,
    viewpoints: PLANT_VIEWPOINTS
  };
}
