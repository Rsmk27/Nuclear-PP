import { Materials } from '../materials.js';
import { Geo, makeStandardViewpoints } from '../geometry.js';

export function buildReactorBuildingScene() {
  const root = new THREE.Group();
  const M = Materials.cache;
  const labels = [];
  const flows = [];
  const animatables = [];

  // Heavy Reinforced Concrete Foundation Basemat with stepped equipment ring
  const basemat = new THREE.Mesh(new THREE.CylinderGeometry(12.4, 12.8, 1.5, 56), M.concreteDark);
  basemat.position.y = 0.75;
  const plinthRing = new THREE.Mesh(new THREE.CylinderGeometry(11.6, 11.75, 0.35, 56), M.concrete);
  plinthRing.position.y = 1.65;
  root.add(basemat, plinthRing);

  // Outer Prestressed Concrete Shell + Inner Steel Containment Liner (Thick Solid Cutaway)
  const wallPts = [[11.45, 1.8], [11.45, 19.0]];
  const wallInPts = [[10.62, 1.8], [10.62, 19.0]];
  const rbWall = Geo.createThickCutawayLathe(
    wallPts, wallInPts, 52, Math.PI * 0.42, Math.PI * 1.46,
    M.concrete, M.steelLiner, M.concreteCut, true, true
  );
  root.add(rbWall);

  // Vertical Post-Tensioning Buttress Pilasters around exterior
  [Math.PI * 0.65, Math.PI * 1.15, Math.PI * 1.65].forEach((ang) => {
    const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.95, 17.2, 0.85), M.concreteDark);
    pilaster.position.set(Math.sin(ang) * 11.6, 10.4, Math.cos(ang) * 11.6);
    pilaster.rotation.y = ang;
    root.add(pilaster);
  });

  // Containment Ring Girder & Thick Hemispherical Dome (Explodable)
  const domeGroup = new THREE.Group();
  const ringGirder = Geo.createThickCutawayLathe(
    [[11.68, 18.6], [11.68, 19.35]], [[10.62, 18.6], [10.62, 19.35]],
    52, Math.PI * 0.42, Math.PI * 1.46, M.concreteDark, M.steelLiner, M.concreteCut, true, true
  );
  const domeOuter = Geo.makeDomePts(11.45, 19.0, 11.2, 16, true);
  const domeInner = Geo.offsetProfileInward(domeOuter, 0.78);
  const domeShell = Geo.createThickCutawayLathe(
    domeOuter, domeInner, 52, Math.PI * 0.42, Math.PI * 1.46,
    M.concrete, M.steelLiner, M.concreteCut, true, true
  );
  domeGroup.add(ringGirder, domeShell);
  Geo.markExplodable(domeGroup, 0, 7.5, 0);
  root.add(domeGroup);

  // Containment Spray Header Ring + 16 Brass Spray Nozzles inside Dome
  const sprayGroup = new THREE.Group();
  const sprayRing = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.22, 14, 44), M.pipeCoolingCold);
  sprayRing.rotation.x = Math.PI / 2;
  sprayRing.position.y = 24.5;
  sprayGroup.add(sprayRing);
  const nozGeo = new THREE.ConeGeometry(0.14, 0.34, 10);
  const nozInst = new THREE.InstancedMesh(nozGeo, M.brass, 16);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 6.8, 24.22, Math.sin(a) * 6.8);
    dummy.rotation.set(Math.PI, 0, 0);
    dummy.updateMatrix();
    nozInst.setMatrixAt(i, dummy.matrix);
  }
  sprayGroup.add(nozInst);
  Geo.markExplodable(sprayGroup, 0, 6.2, 0);
  root.add(sprayGroup);

  // Biological Shield Concrete Pit & Refueling Cavity Liner + Operating Deck with Handrails
  const bioOuter = [[3.55, 1.8], [3.55, 9.8]];
  const bioInner = [[2.85, 1.8], [2.85, 9.8]];
  const bioShield = Geo.createThickCutawayLathe(
    bioOuter, bioInner, 36, Math.PI * 0.35, Math.PI * 1.55,
    M.concrete, M.steelLight, M.concreteCut, false, true
  );
  root.add(bioShield);

  const opDeckGroup = new THREE.Group();
  const opFloor = new THREE.Mesh(new THREE.CylinderGeometry(10.55, 10.55, 0.45, 44, 1, false, Math.PI * 0.35, Math.PI * 1.65), M.concreteDark);
  opFloor.position.y = 9.8;
  // Cutaway hole cutout visual ring around refueling cavity
  const cavityRim = new THREE.Mesh(new THREE.TorusGeometry(3.55, 0.16, 10, 36, Math.PI * 1.55), M.steelLight);
  cavityRim.rotation.x = Math.PI / 2;
  cavityRim.rotation.z = -Math.PI * 0.35 + Math.PI / 2;
  cavityRim.position.y = 10.05;
  opDeckGroup.add(opFloor, cavityRim);

  // Safety Yellow Guardrail around Refueling Cavity
  const railR = 3.85;
  const safetyRail = new THREE.Mesh(new THREE.TorusGeometry(railR, 0.055, 8, 36, Math.PI * 1.45), M.craneYellow);
  safetyRail.rotation.x = Math.PI / 2;
  safetyRail.rotation.z = -Math.PI * 0.35 + Math.PI / 2;
  safetyRail.position.y = 10.75;
  opDeckGroup.add(safetyRail);
  const postGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.72, 8);
  const postInst = new THREE.InstancedMesh(postGeo, M.craneYellow, 10);
  for (let i = 0; i < 10; i++) {
    const a = Math.PI * 0.45 + (i / 9) * Math.PI * 1.35;
    dummy.position.set(Math.sin(a) * railR, 10.4, Math.cos(a) * railR);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    postInst.setMatrixAt(i, dummy.matrix);
  }
  opDeckGroup.add(postInst);
  Geo.markExplodable(opDeckGroup, 0, 2.2, 0);
  root.add(opDeckGroup);

  // Bolted Equipment Hatch & Personnel Airlock on Containment Wall
  const equipHatch = Geo.createManway(2.35, 1.4, M.steelForged, M.steelDark);
  equipHatch.rotation.z = Math.PI / 2;
  equipHatch.position.set(-11.2, 5.4, 1.6);
  const airlock = Geo.createManway(1.1, 1.3, M.steelLight, M.steelDark);
  airlock.rotation.z = Math.PI / 2;
  airlock.position.set(-11.1, 11.2, -2.5);
  root.add(equipHatch, airlock);

  // Detailed 360° Polar Overhead Crane (Rail, Twin Box Girders, Walkway, Cab, Trolley & Hook)
  const craneRail = new THREE.Mesh(new THREE.TorusGeometry(10.18, 0.24, 10, 52), M.steelDark);
  craneRail.rotation.x = Math.PI / 2;
  craneRail.position.y = 17.15;
  root.add(craneRail);

  const polarCrane = new THREE.Group();
  polarCrane.position.y = 17.5;
  const girder1 = new THREE.Mesh(new THREE.BoxGeometry(20.0, 0.9, 0.58), M.craneYellow);
  girder1.position.z = 0.85;
  const girder2 = girder1.clone();
  girder2.position.z = -0.85;
  const endTruckL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.95, 3.2), M.steelDark);
  endTruckL.position.x = -9.6;
  const endTruckR = endTruckL.clone();
  endTruckR.position.x = 9.6;
  const walkway = new THREE.Mesh(new THREE.BoxGeometry(18.2, 0.12, 0.75), M.steelLight);
  walkway.position.set(0, 0.45, 1.48);
  const hoist = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.05, 2.2), M.steelDark);
  hoist.position.set(2.5, 0.35, 0);
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.35, 18), M.steelForged);
  drum.rotation.z = Math.PI / 2;
  drum.position.set(2.5, 0.65, 0);
  const cab = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, 1.2), M.glassCut);
  cab.position.set(-4.5, -0.75, 1.4);
  const rope1 = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 4.1, 8), M.steelDark);
  rope1.position.set(2.25, -1.9, 0);
  const rope2 = rope1.clone();
  rope2.position.set(2.75, -1.9, 0);
  const hookBlock = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.65, 0.55), M.craneYellow);
  hookBlock.position.set(2.5, -4.0, 0);
  polarCrane.add(girder1, girder2, endTruckL, endTruckR, walkway, hoist, drum, cab, rope1, rope2, hookBlock);
  Geo.markExplodable(polarCrane, 0, 4.5, 0);
  root.add(polarCrane);
  animatables.push({ type: 'polarCrane', obj: polarCrane, speed: 0.16 });

  Geo.tagComponent(root, 'reactor-building');

  // Internal NSSS Equipment + Subtle Reactor Core Illumination
  const coreLight = new THREE.PointLight(0x3b9eff, 0.85, 14, 1.5);
  coreLight.position.set(0, 5.2, 1.2);
  root.add(coreLight);

  const rpv = Geo.buildCompactRPV(1.25);
  rpv.position.set(0, 1.8, 0);
  Geo.tagComponent(rpv, 'reactor', [0, 2.8, 0]);
  root.add(rpv);

  const sg1 = Geo.buildCompactSG(1.08);
  sg1.position.set(5.4, 2.0, 3.6);
  Geo.tagComponent(sg1, 'steam-generator', [3.2, 1.5, 2.5]);
  root.add(sg1);

  const sg2 = Geo.buildCompactSG(1.08);
  sg2.position.set(5.4, 2.0, -3.6);
  Geo.tagComponent(sg2, 'steam-generator', [3.2, 1.5, -2.5]);
  root.add(sg2);

  const pzr = Geo.buildCompactPressurizer(1.15);
  pzr.position.set(-5.0, 4.8, -3.5);
  Geo.tagComponent(pzr, 'pressurizer', [-3.0, 2.5, -2.5]);
  root.add(pzr);

  const rcp1 = Geo.buildCompactRCP(0.95);
  rcp1.position.set(2.4, 1.8, 5.8);
  Geo.tagComponent(rcp1, 'rcp', [1.5, 1.0, 3.8]);
  root.add(rcp1);

  const rcp2 = Geo.buildCompactRCP(0.95);
  rcp2.position.set(2.4, 1.8, -5.8);
  Geo.tagComponent(rcp2, 'rcp', [1.5, 1.0, -3.8]);
  root.add(rcp2);

  // Primary Loop Piping with Flanges & Valves + Flows
  const hot1 = Geo.createPipe([[1.6, 6.2, 0.8], [3.6, 6.2, 2.4], [5.1, 3.2, 3.4]], 0.36, M.pipeHot, 48, { addFlanges: [0.08, 0.92] });
  const cold1 = Geo.createPipe([[5.5, 2.8, 4.4], [2.4, 2.6, 5.8], [1.4, 5.6, 1.5]], 0.34, M.pipeCold, 48, { addFlanges: [0.08, 0.92] });
  const hot2 = Geo.createPipe([[1.6, 6.2, -0.8], [3.6, 6.2, -2.4], [5.1, 3.2, -3.4]], 0.36, M.pipeHot, 48, { addFlanges: [0.08, 0.92] });
  const cold2 = Geo.createPipe([[5.5, 2.8, -4.4], [2.4, 2.6, -5.8], [1.4, 5.6, -1.5]], 0.34, M.pipeCold, 48, { addFlanges: [0.08, 0.92] });
  const surge = Geo.createPipe([[1.4, 6.1, -1.0], [-2.5, 5.4, -2.6], [-5.0, 5.2, -3.5]], 0.22, M.pipeHot, 40, { addFlanges: [0.1, 0.9] });
  const stmExit = Geo.createPipe([[5.4, 13.6, 3.6], [8.5, 13.6, 3.6], [12.5, 10.5, 3.6]], 0.36, M.pipeSteam, 40, { addFlanges: [0.08, 0.85] });
  [hot1, cold1, hot2, cold2, surge, stmExit].forEach(p => { root.add(p.mesh); });

  // Main Steam Isolation Valve (MSIV) outside containment penetration
  const msiv = Geo.createValve(0.95, M.pipeSteam, M.hazardRed);
  msiv.position.set(11.0, 11.8, 3.6);
  msiv.rotation.z = -0.35;
  root.add(msiv);

  [
    Geo.createFlowStream(hot1.curve, { count: 7, color: 0xff4b26, radius: 0.26, speed: 0.34, circuit: 'primary' }),
    Geo.createFlowStream(cold1.curve, { count: 7, color: 0x3b82f6, radius: 0.25, speed: 0.34, circuit: 'primary' }),
    Geo.createFlowStream(hot2.curve, { count: 6, color: 0xff4b26, radius: 0.24, speed: 0.34, circuit: 'primary' }),
    Geo.createFlowStream(stmExit.curve, { count: 6, color: 0xf59e0b, radius: 0.26, speed: 0.30, circuit: 'secondary' })
  ].forEach(f => { root.add(f.group); flows.push(f); });

  labels.push(
    { id: 'rb-dome', title: 'Containment Dome', system: 'structural', pos: new THREE.Vector3(0, 29.8, 0), componentId: 'reactor-building' },
    { id: 'rb-crane', title: 'Polar Overhead Crane', system: 'structural', pos: new THREE.Vector3(3.5, 18.8, 0), componentId: 'reactor-building' },
    { id: 'rb-rpv', title: 'Reactor Pressure Vessel', system: 'primary', pos: new THREE.Vector3(0, 10.5, 0), componentId: 'reactor' },
    { id: 'rb-sg', title: 'Steam Generator', system: 'primary', pos: new THREE.Vector3(5.4, 14.2, 3.6), componentId: 'steam-generator' },
    { id: 'rb-pzr', title: 'Pressurizer', system: 'primary', pos: new THREE.Vector3(-5.0, 12.4, -3.5), componentId: 'pressurizer' },
    { id: 'rb-rcp', title: 'Reactor Coolant Pump', system: 'primary', pos: new THREE.Vector3(2.4, 7.2, 6.2), componentId: 'rcp' }
  );

  return { group: root, labels, flows, animatables, viewpoints: makeStandardViewpoints([0, 11.5, 0], 34) };
}
