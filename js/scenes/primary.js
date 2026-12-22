import { Materials } from '../materials.js';
import { Geo, makeStandardViewpoints } from '../geometry.js';

export const primaryBuilders = {
  'reactor'() {
    const root = new THREE.Group();
    const M = Materials.cache;
    const labels = [];
    const flows = [];
    const animatables = [];

    // Heavy Forged Outer Vessel Shell + Hemispherical Lower Head (Thick Solid Cutaway)
    const rpvOuterPts = [
      ...Geo.makeDomePts(3.58, 1.0, 3.2, 14, false),
      [3.58, 10.3]
    ];
    const rpvInnerPts = Geo.offsetProfileInward(rpvOuterPts, 0.42);
    const rpvBody = Geo.createThickCutawayLathe(
      rpvOuterPts, rpvInnerPts, 52, Math.PI * 0.36, Math.PI * 1.48,
      M.steelForged, M.steelLight, M.metalCut, true, true
    );
    root.add(rpvBody);

    // Vessel Structural Support Pads & Pedestal Shoes at Nozzle Belt
    [-1.3, 1.3].forEach((sz) => {
      [-3.75, 3.75].forEach((sx) => {
        const pad = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.7, 0.9), M.steelDark);
        pad.position.set(sx, 7.3, sz);
        root.add(pad);
      });
    });

    // Curved Bottom-Mounted In-Core Instrumentation (BMI) Guide Tubes
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j++) {
        const bmi = Geo.createPipe(
          [[i * 0.65, -1.9, j * 0.65], [i * 0.68, -2.9, j * 0.68], [i * 1.1, -3.6, j * 1.1]],
          0.08, M.steelDark, 16, { radialSegs: 10 }
        );
        root.add(bmi.mesh);
      }
    }

    // Main Bolted Closure Flange + Removable Upper Closure Head + Detailed CRDMs
    const upperAssembly = new THREE.Group();
    const mainFlange = Geo.createFlange(4.22, 3.16, 0.88, 36, M.steelLight, M.steelDark);
    mainFlange.position.y = 10.52;
    upperAssembly.add(mainFlange);

    const headPts = Geo.makeDomePts(3.58, 10.95, 3.15, 16, true);
    const headInPts = Geo.offsetProfileInward(headPts, 0.34);
    const upperDome = Geo.createThickCutawayLathe(
      headPts, headInPts, 48, 0, Math.PI * 2,
      M.steelForged, M.steelLight, M.metalCut, false, false
    );
    upperAssembly.add(upperDome);

    // Head Cooling Shroud Collar & 3 Lifting Lugs
    const shroudRing = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.85, 1.1, 36, 1, true), M.steelLight);
    shroudRing.position.y = 13.55;
    upperAssembly.add(shroudRing);
    for (let l = 0; l < 3; l++) {
      const a = (l / 3) * Math.PI * 2 + 0.4;
      const lug = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.85, 0.72), M.steelDark);
      lug.position.set(Math.cos(a) * 3.1, 12.1, Math.sin(a) * 3.1);
      lug.rotation.y = -a;
      upperAssembly.add(lug);
    }

    // 21 Instanced Stepped CRDM Drive Housings + Magnetic Latch Coil Sleeves + Seismic Plate
    const crdmShaftGeo = new THREE.CylinderGeometry(0.14, 0.16, 3.9, 14);
    const crdmCoilGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.7, 14);
    const crdmInst = new THREE.InstancedMesh(crdmShaftGeo, M.steelDark, 21);
    const crdmCoilInst = new THREE.InstancedMesh(crdmCoilGeo, M.steelLight, 21);
    const dummy = new THREE.Object3D();
    let ci = 0;
    for (let x = -2; x <= 2; x++) {
      for (let z = -2; z <= 2; z++) {
        if (Math.abs(x) === 2 && Math.abs(z) === 2) continue;
        const baseY = 14.7 - (x * x + z * z) * 0.14;
        dummy.position.set(x * 0.72, baseY, z * 0.72);
        dummy.updateMatrix();
        crdmInst.setMatrixAt(ci, dummy.matrix);

        dummy.position.set(x * 0.72, baseY + 0.35, z * 0.72);
        dummy.updateMatrix();
        crdmCoilInst.setMatrixAt(ci, dummy.matrix);
        ci++;
      }
    }
    const seismicPlate = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.35, 0.18, 28), M.steelDark);
    seismicPlate.position.y = 16.05;
    upperAssembly.add(crdmInst, crdmCoilInst, seismicPlate);
    Geo.markExplodable(upperAssembly, 0, 3.6, 0);
    root.add(upperAssembly);

    // Thermal Shield, Core Barrel & Upper Internals Guide Tubes
    const thermalShield = new THREE.Mesh(
      new THREE.CylinderGeometry(2.86, 2.86, 4.6, 40, 1, true, Math.PI * 0.42, Math.PI * 1.44),
      M.steelDark
    );
    thermalShield.position.y = 4.0;
    root.add(thermalShield);

    const coreBarrelPts = [[2.58, 1.3], [2.58, 8.2]];
    const coreBarrelIn = [[2.44, 1.3], [2.44, 8.2]];
    const coreBarrel = Geo.createThickCutawayLathe(
      coreBarrelPts, coreBarrelIn, 40, Math.PI * 0.40, Math.PI * 1.45,
      M.steelLight, M.steelForged, M.metalCut, false, true
    );
    Geo.markExplodable(coreBarrel, 0, 1.1, 0);
    root.add(coreBarrel);

    const lowerPlate = new THREE.Mesh(new THREE.CylinderGeometry(2.50, 2.50, 0.36, 36), M.steelDark);
    lowerPlate.position.y = 1.35;
    const flowSkirt = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 1.95, 0.9, 32, 1, true), M.steelLight);
    flowSkirt.position.y = 0.72;
    root.add(lowerPlate, flowSkirt);

    const upperInternals = new THREE.Group();
    const upperPlate = new THREE.Mesh(new THREE.CylinderGeometry(2.50, 2.50, 0.36, 36), M.steelDark);
    upperPlate.position.y = 7.15;
    const upperSupportPlate = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.65, 0.32, 36), M.steelLight);
    upperSupportPlate.position.y = 9.45;
    upperInternals.add(upperPlate, upperSupportPlate);
    // Slotted Control Rod Guide Columns in Upper Plenum
    const guideGeo = new THREE.CylinderGeometry(0.16, 0.16, 2.15, 12);
    const guideInst = new THREE.InstancedMesh(guideGeo, M.steelLight, 9);
    let gi = 0;
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        dummy.position.set(x * 0.95, 8.3, z * 0.95);
        dummy.updateMatrix();
        guideInst.setMatrixAt(gi++, dummy.matrix);
      }
    }
    upperInternals.add(guideInst);
    Geo.markExplodable(upperInternals, 0, 2.0, 0);
    root.add(upperInternals);

    // Reactor Core: 21 Fuel Assemblies + Spacer Bands + Custom Cherenkov Shader Glow
    const coreGroup = new THREE.Group();
    const faGeo = new THREE.BoxGeometry(0.66, 4.9, 0.66);
    const faInst = new THREE.InstancedMesh(faGeo, M.zircaloy, 21);
    const gridBandGeo = new THREE.BoxGeometry(0.70, 0.16, 0.70);
    const gridInst = new THREE.InstancedMesh(gridBandGeo, M.brass, 21 * 3);
    let fi = 0, gbi = 0;
    for (let x = -2; x <= 2; x++) {
      for (let z = -2; z <= 2; z++) {
        if (Math.abs(x) === 2 && Math.abs(z) === 2) continue;
        const fx = x * 0.78, fz = z * 0.78;
        dummy.position.set(fx, 4.05, fz);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        faInst.setMatrixAt(fi++, dummy.matrix);

        [2.4, 4.05, 5.7].forEach((gy) => {
          dummy.position.set(fx, gy, fz);
          dummy.updateMatrix();
          gridInst.setMatrixAt(gbi++, dummy.matrix);
        });
      }
    }
    coreGroup.add(faInst, gridInst);

    const cherenkovMat = Materials.createCherenkovMaterial();
    const glow = new THREE.Mesh(new THREE.CylinderGeometry(2.30, 2.30, 5.05, 36, 1, false), cherenkovMat);
    glow.position.y = 4.05;
    glow.userData.isCoreGlow = true;
    glow.userData.skipHighlight = true;
    glow.userData.noShadow = true;
    coreGroup.add(glow);

    const coreLight = new THREE.PointLight(0x3b9eff, 1.15, 11, 1.6);
    coreLight.position.set(0, 4.1, 1.2);
    coreLight.userData.isCoreLight = true;
    coreGroup.add(coreLight);

    Geo.tagComponent(coreGroup, 'fuel-assembly', [0, -1.8, 0]);
    root.add(coreGroup);

    // Movable Control Rod Cluster Assembly (Responds to Power Slider)
    const rodCluster = new THREE.Group();
    rodCluster.position.y = 7.6;
    rodCluster.userData.isControlRodGroup = true;
    rodCluster.userData.rodMinY = 4.2;
    rodCluster.userData.rodMaxY = 8.4;
    for (let x = -1; x <= 1; x++) {
      for (let z = -1; z <= 1; z++) {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 4.7, 12), M.controlRod);
        rod.position.set(x * 0.95, 0, z * 0.95);
        const driveStem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 8), M.chrome);
        driveStem.position.set(x * 0.95, 3.5, z * 0.95);
        rodCluster.add(rod, driveStem);
      }
    }
    root.add(rodCluster);

    // Tapered Forged Cold Leg Inlet & Hot Leg Outlet Nozzles with Safe-End Flanges
    const makeNozzle = (xSign, mat) => {
      const nGrp = new THREE.Group();
      const throat = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.88, 2.7, 28), mat);
      throat.rotation.z = Math.PI / 2;
      const weldCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.96, 0.42, 28), M.steelLight);
      weldCollar.rotation.z = Math.PI / 2;
      weldCollar.position.x = -xSign * 0.95;
      const fl = Geo.createFlange(1.06, 0.66, 0.34, 14, M.steelLight, M.steelDark);
      fl.rotation.z = Math.PI / 2;
      fl.position.x = xSign * 1.25;
      nGrp.add(throat, weldCollar, fl);
      nGrp.position.set(xSign * 4.6, 8.65, 0);
      return nGrp;
    };
    root.add(makeNozzle(-1, M.pipeCold), makeNozzle(1, M.pipeHot));

    // Animated Coolant Flow Path through Downcomer -> Lower Plenum -> Core -> Outlet
    const downcomerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-6.2, 8.65, 0),
      new THREE.Vector3(-3.0, 8.55, 0),
      new THREE.Vector3(-2.85, 4.8, 0.4),
      new THREE.Vector3(-2.6, 1.2, 0.6),
      new THREE.Vector3(-1.2, -0.8, 0.4)
    ]);
    const coreRiseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.6, -0.6, 0.3),
      new THREE.Vector3(0, 2.2, 0.5),
      new THREE.Vector3(0.4, 5.2, 0.5),
      new THREE.Vector3(1.6, 8.5, 0.2),
      new THREE.Vector3(6.2, 8.65, 0)
    ]);
    const fDown = Geo.createFlowStream(downcomerCurve, { count: 9, color: 0x3b82f6, radius: 0.24, speed: 0.28, circuit: 'primary' });
    const fUp = Geo.createFlowStream(coreRiseCurve, { count: 9, color: 0xff4b26, radius: 0.24, speed: 0.28, circuit: 'primary' });
    root.add(fDown.group, fUp.group);
    flows.push(fDown, fUp);

    Geo.tagComponent(root, 'reactor');

    const upperBasePos = upperAssembly.position.clone();
    labels.push(
      { id: 'rpv-crdm', title: 'Control Rod Drives (CRDMs)', system: 'primary', pos: new THREE.Vector3(0, 15.6, 0), componentId: 'reactor', followObj: upperAssembly, followBase: upperBasePos },
      { id: 'rpv-head', title: 'Bolted Closure Head', system: 'primary', pos: new THREE.Vector3(3.8, 11.0, 0), componentId: 'reactor', followObj: upperAssembly, followBase: upperBasePos },
      { id: 'rpv-in', title: 'Cold Leg Inlet Nozzle', system: 'primary', pos: new THREE.Vector3(-5.2, 9.8, 0), componentId: 'rcp' },
      { id: 'rpv-out', title: 'Hot Leg Outlet Nozzle', system: 'primary', pos: new THREE.Vector3(5.2, 9.8, 0), componentId: 'steam-generator' },
      { id: 'rpv-core', title: 'Nuclear Fuel Core', system: 'primary', pos: new THREE.Vector3(0, 4.0, 2.5), componentId: 'fuel-assembly' },
      { id: 'rpv-plenum', title: 'Lower Plenum', system: 'primary', pos: new THREE.Vector3(0, -1.6, 1.5), componentId: 'reactor' }
    );

    return { group: root, labels, flows, animatables, viewpoints: makeStandardViewpoints([0, 7.6, 0], 27) };
  },

  /* -------------------------------------------------------------------
     SCENE 4: PWR FUEL ASSEMBLY (17x17 REPRESENTATIVE DETAIL)
     ------------------------------------------------------------------- */
  'fuel-assembly'() {
    const root = new THREE.Group();
    const M = Materials.cache;
    const labels = [];
    const flows = [];
    const animatables = [];
    const dummy = new THREE.Object3D();

    // Bottom Stainless-Steel Tie Nozzle with Corner Support Legs & Debris Filter Plate
    const botNozzle = new THREE.Group();
    const botPlate = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.36, 3.26), M.steelForged);
    botPlate.position.y = 0.72;
    const skirtBot = new THREE.Mesh(new THREE.BoxGeometry(3.20, 0.24, 3.20), M.steelDark);
    skirtBot.position.y = 0.14;
    botNozzle.add(botPlate, skirtBot);
    [[-1.35, -1.35], [1.35, -1.35], [-1.35, 1.35], [1.35, 1.35]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.56, 0.45), M.steelForged);
      leg.position.set(lx, 0.36, lz);
      botNozzle.add(leg);
    });
    Geo.markExplodable(botNozzle, 0, -2.2, 0);
    root.add(botNozzle);

    // Top Tie Nozzle with Adapter Frame & Multi-Leaf Hold-Down Spring Packs
    const topNozzle = new THREE.Group();
    const topFrame = new THREE.Mesh(new THREE.BoxGeometry(3.26, 0.48, 3.26), M.steelForged);
    topFrame.position.y = 14.05;
    const topRim = new THREE.Mesh(new THREE.BoxGeometry(3.32, 0.26, 3.32), M.steelLight);
    topRim.position.y = 14.42;
    topNozzle.add(topFrame, topRim);
    for (let s = 0; s < 4; s++) {
      const a = (s * Math.PI) / 2;
      const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.42), M.steelDark);
      clamp.position.set(Math.cos(a) * 1.35, 14.62, Math.sin(a) * 1.35);
      topNozzle.add(clamp);
      for (let leaf = 0; leaf < 3; leaf++) {
        const spring = new THREE.Mesh(new THREE.BoxGeometry(1.75 - leaf * 0.2, 0.06, 0.30), M.chrome);
        spring.position.set(Math.cos(a) * 0.9, 14.68 + leaf * 0.075, Math.sin(a) * 0.9);
        spring.rotation.y = a;
        spring.rotation.z = 0.22;
        topNozzle.add(spring);
      }
    }
    Geo.markExplodable(topNozzle, 0, 2.5, 0);
    root.add(topNozzle);

    // 6 Precision Egg-Crate Spacer Grids with Interlocking Straps & Mixing Vanes
    const spacerHeights = [1.8, 4.2, 6.6, 9.0, 11.4, 13.2];
    const vaneGeo = new THREE.BoxGeometry(0.14, 0.16, 0.04);
    spacerHeights.forEach((sy, idx) => {
      const grid = new THREE.Group();
      // Outer perimeter band
      [[-1.63, 0, 3.28, 0.05], [1.63, 0, 3.28, 0.05], [0, -1.63, 0.05, 3.28], [0, 1.63, 0.05, 3.28]].forEach(([px, pz, sx, sz]) => {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(sx, 0.36, sz), M.brass);
        wall.position.set(px, sy, pz);
        grid.add(wall);
      });
      // Internal egg-crate strap lattice (10x10 slots)
      const strapXGeo = new THREE.BoxGeometry(3.24, 0.30, 0.025);
      const strapZGeo = new THREE.BoxGeometry(0.025, 0.30, 3.24);
      const sxInst = new THREE.InstancedMesh(strapXGeo, M.brass, 10);
      const szInst = new THREE.InstancedMesh(strapZGeo, M.brass, 10);
      for (let k = 0; k < 10; k++) {
        const offset = -1.53 + k * 0.34;
        dummy.position.set(0, sy, offset); dummy.rotation.set(0, 0, 0); dummy.updateMatrix();
        sxInst.setMatrixAt(k, dummy.matrix);
        dummy.position.set(offset, sy, 0); dummy.updateMatrix();
        szInst.setMatrixAt(k, dummy.matrix);
      }
      grid.add(sxInst, szInst);

      // Angled flow-mixing vanes on top of spacer grid
      const vaneInst = new THREE.InstancedMesh(vaneGeo, M.chrome, 36);
      let vi = 0;
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          dummy.position.set(-1.2 + r * 0.48, sy + 0.22, -1.2 + c * 0.48);
          dummy.rotation.set(0.35, (r + c) % 2 === 0 ? 0.45 : -0.45, 0.3);
          dummy.updateMatrix();
          vaneInst.setMatrixAt(vi++, dummy.matrix);
        }
      }
      grid.add(vaneInst);
      Geo.markExplodable(grid, (idx % 2 === 0 ? 1.4 : -1.4), 0, 0);
      root.add(grid);
    });

    // 9x9 Lattice of Zircaloy-4 Fuel Cladding Rods + Welded Conical End Plugs
    const rodGeo = new THREE.CylinderGeometry(0.11, 0.11, 12.6, 14);
    const capGeo = new THREE.ConeGeometry(0.11, 0.16, 14);
    const guidePositions = new Set(['2,2', '2,6', '6,2', '6,6', '4,4']);
    const rodCoords = [];
    for (let ix = 0; ix < 9; ix++) {
      for (let iz = 0; iz < 9; iz++) {
        if (guidePositions.has(`${ix},${iz}`)) continue;
        if (ix >= 7 && iz >= 7) continue; // Cutaway corner for exposed pellets
        rodCoords.push([ix, iz]);
      }
    }
    const rodInst = new THREE.InstancedMesh(rodGeo, M.zircaloy, rodCoords.length);
    const topCapInst = new THREE.InstancedMesh(capGeo, M.chrome, rodCoords.length);
    rodCoords.forEach(([ix, iz], idx) => {
      const rx = (ix - 4) * 0.34, rz = (iz - 4) * 0.34;
      dummy.position.set(rx, 7.25, rz); dummy.rotation.set(0, 0, 0); dummy.updateMatrix();
      rodInst.setMatrixAt(idx, dummy.matrix);
      dummy.position.set(rx, 13.62, rz); dummy.updateMatrix();
      topCapInst.setMatrixAt(idx, dummy.matrix);
    });
    root.add(rodInst, topCapInst);

    // Guide Thimble Tubes (for RCCA absorber rodlets)
    Array.from(guidePositions).forEach((key) => {
      const [gx, gz] = key.split(',').map(Number);
      const thimble = new THREE.Mesh(
        new THREE.CylinderGeometry(0.145, 0.145, 13.1, 16, 1, true),
        M.steelLight
      );
      thimble.position.set((gx - 4) * 0.34, 7.35, (gz - 4) * 0.34);
      root.add(thimble);
    });

    // Exposed Cutaway Corner Rods revealing Plenum Spring, Alumina Disk & Stacked UO2 Pellets!
    const pelletGroup = new THREE.Group();
    const pelletGeo = new THREE.CylinderGeometry(0.092, 0.092, 0.24, 14);
    const pelletPositions = [[7, 7], [8, 7], [7, 8], [8, 8]];
    const pelletInst = new THREE.InstancedMesh(pelletGeo, M.uo2Pellet, pelletPositions.length * 34);
    let pi = 0;
    pelletPositions.forEach(([ix, iz]) => {
      const px = (ix - 4) * 0.34;
      const pz = (iz - 4) * 0.34;
      // Half-sliced cladding behind pellets
      const slice = new THREE.Mesh(
        new THREE.CylinderGeometry(0.118, 0.118, 12.6, 14, 1, true, Math.PI * 0.85, Math.PI * 1.15),
        M.zircaloy
      );
      slice.position.set(px, 7.25, pz);
      const endPlug = new THREE.Mesh(capGeo, M.chrome);
      endPlug.position.set(px, 13.62, pz);
      // Helical plenum spring inside upper fission gas plenum
      const plenumSpring = Geo.createHelixCoil(0.075, 1.1, 7, 0.016, M.chrome, 42);
      plenumSpring.position.set(px, 12.85, pz);
      // Alumina insulator pellet
      const alumina = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.14, 12), M.porcelain);
      alumina.position.set(px, 12.18, pz);
      pelletGroup.add(slice, endPlug, plenumSpring, alumina);

      for (let k = 0; k < 34; k++) {
        dummy.position.set(px, 1.35 + k * 0.31, pz);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        pelletInst.setMatrixAt(pi++, dummy.matrix);
      }
    });
    pelletGroup.add(pelletInst);
    Geo.markExplodable(pelletGroup, 1.8, 0, 1.8);
    root.add(pelletGroup);

    // Movable Rod Cluster Control Assembly (RCCA) Spider Hub + Absorber Rodlets with Bullet Tips
    const rcca = new THREE.Group();
    rcca.position.y = 14.5;
    rcca.userData.isControlRodGroup = true;
    rcca.userData.rodMinY = 7.6;
    rcca.userData.rodMaxY = 15.6;
    const spiderHub = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 1.15, 20), M.steelDark);
    spiderHub.position.y = 6.2;
    const hubCoupler = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.65, 16), M.chrome);
    hubCoupler.position.y = 7.05;
    rcca.add(spiderHub, hubCoupler);
    [[2, 2], [2, 6], [6, 2], [6, 6]].forEach(([gx, gz]) => {
      const rx = (gx - 4) * 0.34;
      const rz = (gz - 4) * 0.34;
      const vane = new THREE.Mesh(new THREE.BoxGeometry(Math.hypot(rx, rz), 0.18, 0.08), M.steelDark);
      vane.position.set(rx / 2, 5.9, rz / 2);
      vane.rotation.y = -Math.atan2(rz, rx);
      rcca.add(vane);
      const absorber = new THREE.Mesh(new THREE.CylinderGeometry(0.122, 0.122, 11.7, 14), M.controlRod);
      absorber.position.set(rx, 0.05, rz);
      const bulletTip = new THREE.Mesh(new THREE.ConeGeometry(0.122, 0.32, 14), M.chrome);
      bulletTip.rotation.x = Math.PI;
      bulletTip.position.set(rx, -5.96, rz);
      rcca.add(absorber, bulletTip);
    });
    root.add(rcca);

    // Upward Coolant Flow Streams through Fuel Channels
    const coolUp1 = new THREE.CatmullRomCurve3([new THREE.Vector3(-1.8, 0.2, 1.8), new THREE.Vector3(-1.8, 7.2, 1.8), new THREE.Vector3(-1.8, 14.8, 1.8)]);
    const coolUp2 = new THREE.CatmullRomCurve3([new THREE.Vector3(1.8, 0.2, -1.8), new THREE.Vector3(1.8, 7.2, -1.8), new THREE.Vector3(1.8, 14.8, -1.8)]);
    const f1 = Geo.createFlowStream(coolUp1, { count: 9, color: 0x3b82f6, radius: 0.18, speed: 0.25, circuit: 'primary' });
    const f2 = Geo.createFlowStream(coolUp2, { count: 9, color: 0xff5a2c, radius: 0.18, speed: 0.25, circuit: 'primary' });
    root.add(f1.group, f2.group);
    flows.push(f1, f2);

    Geo.tagComponent(root, 'fuel-assembly');

    labels.push(
      { id: 'fa-rcca', title: 'Control Rod Spider (RCCA)', system: 'primary', pos: new THREE.Vector3(0, 19.2, 0), componentId: 'fuel-assembly' },
      { id: 'fa-top', title: 'Top Tie Nozzle & Springs', system: 'primary', pos: new THREE.Vector3(-1.8, 14.5, 1.2), componentId: 'fuel-assembly' },
      { id: 'fa-grid', title: 'Spacer Grid (Mixing Vanes)', system: 'primary', pos: new THREE.Vector3(-2.1, 10.0, 1.6), componentId: 'fuel-assembly' },
      { id: 'fa-pellets', title: 'UO₂ Ceramic Fuel Pellets', system: 'primary', pos: new THREE.Vector3(2.1, 6.2, 2.1), componentId: 'fuel-assembly' },
      { id: 'fa-bot', title: 'Bottom Tie Nozzle', system: 'primary', pos: new THREE.Vector3(0, 0.4, 2.2), componentId: 'fuel-assembly' }
    );

    return { group: root, labels, flows, animatables, viewpoints: makeStandardViewpoints([0, 8.2, 0], 24) };
  },

  /* -------------------------------------------------------------------
     SCENE 5: VERTICAL U-TUBE STEAM GENERATOR (HERO CUTAWAY)
     ------------------------------------------------------------------- */
  'steam-generator'() {
    const root = new THREE.Group();
    const M = Materials.cache;
    const labels = [];
    const flows = [];
    const animatables = [];

    // Lower Hemisphere Channel Head & Lower Cylindrical Pressure Shell (Thick Solid Cutaway)
    const lowerShellPts = [
      ...Geo.makeDomePts(2.68, 2.8, 2.45, 12, false),
      [2.68, 13.6]
    ];
    const lowerShellIn = Geo.offsetProfileInward(lowerShellPts, 0.24);
    const lowerVessel = Geo.createThickCutawayLathe(
      lowerShellPts, lowerShellIn, 48, Math.PI * 0.35, Math.PI * 1.48,
      M.steelForged, M.steelLight, M.metalCut, true, true
    );
    root.add(lowerVessel);

    // Central Divider Plate separating Hot Inlet Plenum & Cold Outlet Plenum
    const divider = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.35, 4.4), M.steelDark);
    divider.position.set(0, 1.55, 0);
    root.add(divider);

    // Forged Tubesheet + Primary Manway Inspection Hatches
    const tubesheet = new THREE.Mesh(new THREE.CylinderGeometry(2.48, 2.48, 0.58, 40), M.steelDark);
    tubesheet.position.y = 2.95;
    root.add(tubesheet);

    const manway1 = Geo.createManway(0.65, 0.45, M.steelForged, M.steelDark);
    manway1.rotation.z = Math.PI * 0.65;
    manway1.position.set(-2.1, 1.65, -1.2);
    const manway2 = Geo.createManway(0.65, 0.45, M.steelForged, M.steelDark);
    manway2.rotation.z = -Math.PI * 0.65;
    manway2.position.set(2.1, 1.65, -1.2);
    root.add(manway1, manway2);

    // Inner Shroud Wrapper forming the Annular Feedwater Downcomer
    const wrapper = new THREE.Mesh(
      new THREE.CylinderGeometry(2.16, 2.16, 10.2, 40, 1, true, Math.PI * 0.38, Math.PI * 1.42),
      M.steelDark
    );
    wrapper.position.y = 8.4;
    root.add(wrapper);

    // Transition Cone & Upper Steam Drum (Thick Solid Cutaway, Explodable)
    const upperDrumGroup = new THREE.Group();
    const upperPts = [
      [2.68, 13.6],
      [3.48, 15.8],
      [3.48, 20.3],
      ...Geo.makeDomePts(3.48, 20.3, 3.05, 14, true)
    ];
    const upperIn = Geo.offsetProfileInward(upperPts, 0.24);
    const upperDrumShell = Geo.createThickCutawayLathe(
      upperPts, upperIn, 48, Math.PI * 0.35, Math.PI * 1.48,
      M.steelLight, M.steelForged, M.metalCut, true, true
    );
    upperDrumGroup.add(upperDrumShell);

    // Main Steam Outlet Nozzle with Venturi Flow Restrictor & Heavy Bolted Flange
    const steamOutNoz = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.88, 2.1, 28), M.pipeSteam);
    steamOutNoz.position.y = 24.3;
    const steamOutFlange = Geo.createFlange(1.05, 0.64, 0.32, 16, M.steelLight, M.steelDark);
    steamOutFlange.position.y = 25.35;
    upperDrumGroup.add(steamOutNoz, steamOutFlange);

    // Secondary Shell Manway
    const secManway = Geo.createManway(0.62, 0.4, M.steelLight, M.steelDark);
    secManway.rotation.z = Math.PI / 2;
    secManway.position.set(-3.45, 18.2, -1.2);
    upperDrumGroup.add(secManway);

    Geo.markExplodable(upperDrumGroup, 0, 3.6, 0);
    root.add(upperDrumGroup);

    // Dense 3D Multi-Row Inverted U-Tube Bundle + Tube Support Plates + Anti-Vibration Bars
    const tubeBundle = new THREE.Group();
    const zLayers = [-1.25, -0.75, -0.25, 0.25, 0.75, 1.25];
    for (let row = 0; row < 6; row++) {
      const r = 0.32 + row * 0.32;
      const h = 10.6 + row * 0.56;
      for (const zOff of zLayers) {
        if (Math.hypot(r, zOff) > 1.98) continue;
        const leftLeg = Geo.createPipe([[-r, 3.2, zOff], [-r, h, zOff], [0, h + r * 0.72, zOff]], 0.048, M.pipeHot, 20, { radialSegs: 10 });
        const rightLeg = Geo.createPipe([[0, h + r * 0.72, zOff], [r, h, zOff], [r, 3.2, zOff]], 0.048, M.pipeCold, 20, { radialSegs: 10 });
        tubeBundle.add(leftLeg.mesh, rightLeg.mesh);
      }
    }
    // Horizontal Broached Tube Support Plates
    [5.6, 8.2, 10.8, 12.8].forEach((py) => {
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(2.12, 2.12, 0.14, 32), M.steelDark);
      plate.position.y = py;
      tubeBundle.add(plate);
    });
    // Fanned V-Shaped Anti-Vibration Bars (AVBs) at U-bend crown
    [-0.45, 0.45].forEach((avbAng) => {
      const avb = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.4, 2.8), M.steelLight);
      avb.position.set(Math.sin(avbAng) * 0.85, 13.5, 0);
      avb.rotation.z = avbAng;
      tubeBundle.add(avb);
    });
    Geo.markExplodable(tubeBundle, 0, 1.2, 2.6);
    root.add(tubeBundle);

    // Feedwater J-Tube Ring, Primary Swirl Cyclone Separators & Corrugated Chevron Dryers
    const sepDeck = new THREE.Group();
    const feedRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.2, 14, 44), M.pipeFeed);
    feedRing.rotation.x = Math.PI / 2;
    feedRing.position.y = 14.5;
    sepDeck.add(feedRing);
    // 12 Feedwater J-tubes pointing down into annular downcomer
    for (let j = 0; j < 12; j++) {
      const a = (j / 12) * Math.PI * 2;
      const jTube = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.48, 8), M.pipeFeed);
      jTube.position.set(Math.cos(a) * 2.45, 14.55, Math.sin(a) * 2.45);
      sepDeck.add(jTube);
    }

    const sepBasePlate = new THREE.Mesh(new THREE.CylinderGeometry(2.72, 2.72, 0.18, 36), M.steelDark);
    sepBasePlate.position.y = 15.6;
    sepDeck.add(sepBasePlate);

    // 10 Primary Cyclone Swirl Separators with Skirts & Internal Swirl Vanes
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const rad = i < 7 ? 1.82 : 0.72;
      const ang = i < 7 ? (i / 7) * Math.PI * 2 : ((i - 7) / 3) * Math.PI * 2;
      const cyc = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 2.3, 18), M.steelForged);
      cyc.position.set(Math.cos(ang) * rad, 16.8, Math.sin(ang) * rad);
      const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.1, 18, 1, true), M.steelLight);
      skirt.position.set(Math.cos(ang) * rad, 16.25, Math.sin(ang) * rad);
      sepDeck.add(cyc, skirt);
    }
    // Double-Bank Corrugated Chevron Steam Dryer Assembly + Drain Downcomers
    const dryerBox = new THREE.Mesh(new THREE.CylinderGeometry(2.58, 2.58, 1.45, 36), M.fillPack);
    dryerBox.position.y = 19.65;
    const dryerFrame = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.65, 0.22, 36), M.brass);
    dryerFrame.position.y = 20.4;
    const dryerBot = dryerFrame.clone();
    dryerBot.position.y = 18.9;
    sepDeck.add(dryerBox, dryerFrame, dryerBot);
    Geo.markExplodable(sepDeck, 0, 2.8, 0);
    root.add(sepDeck);

    // Primary Inlet / Outlet Nozzles & Secondary Feedwater Nozzle with Bolted Flanges
    const pIn = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.65, 2.2, 24), M.pipeHot);
    pIn.rotation.z = Math.PI / 2.6; pIn.position.set(-2.6, 1.1, 0);
    const pInFl = Geo.createFlange(0.78, 0.50, 0.22, 12, M.steelLight, M.steelDark);
    pInFl.rotation.z = Math.PI / 2.6; pInFl.position.set(-3.55, 0.72, 0);

    const pOut = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.65, 2.2, 24), M.pipeCold);
    pOut.rotation.z = -Math.PI / 2.6; pOut.position.set(2.6, 1.1, 0);
    const pOutFl = Geo.createFlange(0.78, 0.50, 0.22, 12, M.steelLight, M.steelDark);
    pOutFl.rotation.z = -Math.PI / 2.6; pOutFl.position.set(3.55, 0.72, 0);

    const fwIn = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 2.2, 22), M.pipeFeed);
    fwIn.rotation.z = Math.PI / 2; fwIn.position.set(-3.6, 14.5, 0);
    const fwFl = Geo.createFlange(0.58, 0.36, 0.2, 10, M.steelLight, M.steelDark);
    fwFl.rotation.z = Math.PI / 2; fwFl.position.set(-4.65, 14.5, 0);
    root.add(pIn, pInFl, pOut, pOutFl, fwIn, fwFl);

    // Animated Flow Paths: Primary U-tube loop + Secondary Feedwater -> Boiling Steam
    const primaryCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.8, 0.6, 0),
      new THREE.Vector3(-1.3, 1.8, 0.5),
      new THREE.Vector3(-1.3, 12.2, 0.5),
      new THREE.Vector3(0, 13.8, 0.5),
      new THREE.Vector3(1.3, 12.2, 0.5),
      new THREE.Vector3(1.3, 1.8, 0.5),
      new THREE.Vector3(3.8, 0.6, 0)
    ]);
    const steamCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.6, 14.5, 0),
      new THREE.Vector3(-2.35, 13.8, 0.6),
      new THREE.Vector3(-2.35, 5.2, 0.6),
      new THREE.Vector3(0, 8.5, 1.5),
      new THREE.Vector3(0, 16.5, 1.2),
      new THREE.Vector3(0, 21.5, 0.2),
      new THREE.Vector3(0, 25.8, 0)
    ]);
    const fPrim = Geo.createFlowStream(primaryCurve, { count: 12, color: 0xff5026, radius: 0.22, speed: 0.25, circuit: 'primary' });
    const fSec = Geo.createFlowStream(steamCurve, { count: 12, color: 0xf59e0b, radius: 0.24, speed: 0.24, circuit: 'secondary' });
    root.add(fPrim.group, fSec.group);
    flows.push(fPrim, fSec);

    Geo.tagComponent(root, 'steam-generator');

    labels.push(
      { id: 'sg-out', title: 'Main Steam Outlet', system: 'secondary', pos: new THREE.Vector3(0, 25.6, 0), componentId: 'steam-turbine' },
      { id: 'sg-dry', title: 'Chevron Steam Dryers', system: 'secondary', pos: new THREE.Vector3(2.8, 19.6, 1.2), componentId: 'steam-generator' },
      { id: 'sg-sep', title: 'Cyclone Separators', system: 'secondary', pos: new THREE.Vector3(-2.8, 17.0, 1.2), componentId: 'steam-generator' },
      { id: 'sg-fw', title: 'Feedwater Inlet Ring', system: 'secondary', pos: new THREE.Vector3(-4.4, 15.3, 0), componentId: 'turbine-hall' },
      { id: 'sg-tubes', title: 'Inverted U-Tube Bundle', system: 'primary', pos: new THREE.Vector3(2.2, 10.2, 1.6), componentId: 'steam-generator' },
      { id: 'sg-head', title: 'Primary Channel Head', system: 'primary', pos: new THREE.Vector3(-3.0, 1.0, 1.2), componentId: 'reactor' }
    );

    return { group: root, labels, flows, animatables, viewpoints: makeStandardViewpoints([0, 12.2, 0], 29) };
  },

  /* -------------------------------------------------------------------
     SCENE 6: PRESSURIZER (HERO CUTAWAY)
     ------------------------------------------------------------------- */
  'pressurizer'() {
    const root = new THREE.Group();
    const M = Materials.cache;
    const labels = [];
    const flows = [];
    const animatables = [];

    // Structural Support Skirt with Anchor-Bolt Base Flange
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.35, 2.3, 36, 1, true), M.steelDark);
    skirt.position.y = 1.15;
    const baseFlange = Geo.createFlange(2.75, 2.15, 0.28, 24, M.steelDark, M.steelLight);
    baseFlange.position.y = 0.14;
    root.add(skirt, baseFlange);

    // Thick-Walled Forged Lower Head & Cylindrical Vessel Body (Cutaway)
    const pzrLowerPts = [
      ...Geo.makeDomePts(2.28, 3.2, 2.05, 12, false),
      [2.28, 14.6]
    ];
    const pzrLowerIn = Geo.offsetProfileInward(pzrLowerPts, 0.25);
    const pzrVessel = Geo.createThickCutawayLathe(
      pzrLowerPts, pzrLowerIn, 44, Math.PI * 0.35, Math.PI * 1.48,
      M.steelForged, M.steelLight, M.metalCut, true, true
    );
    root.add(pzrVessel);

    // Upper Head Dome + Spray Manifold + PORVs + Spring-Loaded ASME Safety Valves (Explodable)
    const upperHead = new THREE.Group();
    const uDomePts = Geo.makeDomePts(2.28, 14.6, 2.05, 12, true);
    const uDomeIn = Geo.offsetProfileInward(uDomePts, 0.25);
    const uDome = Geo.createThickCutawayLathe(
      uDomePts, uDomeIn, 44, Math.PI * 0.35, Math.PI * 1.48,
      M.steelForged, M.steelLight, M.metalCut, true, true
    );
    upperHead.add(uDome);

    // Upper Bolted Manway
    const pzrManway = Geo.createManway(0.55, 0.45, M.steelForged, M.steelDark);
    pzrManway.position.set(1.25, 15.8, -1.1);
    pzrManway.rotation.z = -0.45;
    upperHead.add(pzrManway);

    // Spray Nozzle Cone + Insulated Cold-Leg Spray Pipe & Control Valve
    const sprayNoz = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.72, 20), M.brass);
    sprayNoz.position.set(0, 15.5, 0);
    upperHead.add(sprayNoz);
    const sprayPipe = Geo.createPipe([[-4.4, 15.4, 0], [-1.8, 17.2, 0], [0, 16.9, 0], [0, 15.7, 0]], 0.16, M.pipeCold, 36, { addFlanges: [0.05] });
    upperHead.add(sprayPipe.mesh);
    const sprayValve = Geo.createValve(0.55, M.pipeCold, M.hazardRed);
    sprayValve.position.set(-3.2, 16.3, 0);
    sprayValve.rotation.z = 0.65;
    upperHead.add(sprayValve);

    // PORV & Spring-Loaded ASME Safety Relief Valves with visible Helical Coils
    [-0.85, 0.85].forEach((vx, idx) => {
      const vNoz = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.85, 14), M.steelLight);
      vNoz.position.set(vx, 16.85, 0);
      const vFl = Geo.createFlange(0.32, 0.16, 0.12, 8, M.steelLight, M.steelDark);
      vFl.position.set(vx, 17.28, 0);
      const vCoil = Geo.createHelixCoil(0.16, 0.65, 6, 0.032, M.chrome, 36);
      vCoil.position.set(vx, 17.68, 0);
      const vCap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.35, 14), idx === 0 ? M.brass : M.hazardRed);
      vCap.position.set(vx, 18.12, 0);
      upperHead.add(vNoz, vFl, vCoil, vCap);
    });
    Geo.markExplodable(upperHead, 0, 3.2, 0);
    root.add(upperHead);

    // Saturated Water Volume (60% bottom) + Steam Cushion (40% top) + Meniscus Ring
    const waterVol = new THREE.Mesh(new THREE.CylinderGeometry(1.98, 1.98, 7.6, 36), M.waterPrimary);
    waterVol.position.y = 6.9;
    waterVol.userData.isPressurizerWater = true;
    waterVol.userData.skipHighlight = true;
    root.add(waterVol);

    const meniscus = new THREE.Mesh(new THREE.TorusGeometry(1.94, 0.05, 8, 36), M.pipeCoolingWarm);
    meniscus.rotation.x = Math.PI / 2;
    meniscus.position.y = 10.7;
    root.add(meniscus);

    const steamVol = new THREE.Mesh(new THREE.CylinderGeometry(1.96, 1.96, 4.2, 32), M.steamSpace);
    steamVol.position.y = 12.9;
    steamVol.userData.skipHighlight = true;
    root.add(steamVol);

    // Bank of 24 Hairpin Electric Immersion Heaters + Support Baffles + Bottom Flange Box
    const heaterBank = new THREE.Group();
    const heaterFlange = Geo.createFlange(1.55, 0.4, 0.28, 18, M.steelLight, M.steelDark);
    heaterFlange.position.y = 1.45;
    const termBox = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.75, 24), M.steelDark);
    termBox.position.y = 0.95;
    const hGrid1 = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 0.08, 28), M.steelLight);
    hGrid1.position.y = 2.85;
    const hGrid2 = hGrid1.clone();
    hGrid2.position.y = 4.45;
    heaterBank.add(heaterFlange, termBox, hGrid1, hGrid2);

    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const r = i % 2 === 0 ? 1.22 : 0.68;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 3.4, 12), M.heaterGlow);
      rod.position.set(Math.cos(a) * r, 3.45, Math.sin(a) * r);
      rod.userData.isHeaterGlow = true;
      heaterBank.add(rod);
    }
    Geo.markExplodable(heaterBank, 0, -2.2, 1.8);
    root.add(heaterBank);

    // Surge Line to Hot Leg with Bolted Flanges & Thermal Sleeve
    const surgePipe = Geo.createPipe([[0, 1.1, 0], [0, -0.4, 0], [3.8, -0.4, 0]], 0.36, M.pipeHot, 36, { addFlanges: [0.95] });
    root.add(surgePipe.mesh);

    // Animated Thermal Bubbles Rising + Spray Droplets Descending
    const bubbleCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.6, 3.4, 0.5), new THREE.Vector3(-0.3, 7.2, 0.6), new THREE.Vector3(0.2, 11.4, 0.4)]);
    const sprayCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(-3.8, 15.4, 0), new THREE.Vector3(-1.5, 17.2, 0), new THREE.Vector3(0, 15.6, 0), new THREE.Vector3(0, 11.6, 0)]);
    const fBub = Geo.createFlowStream(bubbleCurve, { count: 8, color: 0xff6b35, radius: 0.16, speed: 0.24, circuit: 'primary' });
    const fSpr = Geo.createFlowStream(sprayCurve, { count: 8, color: 0x38bdf8, radius: 0.14, speed: 0.28, circuit: 'primary' });
    root.add(fBub.group, fSpr.group);
    flows.push(fBub, fSpr);

    Geo.tagComponent(root, 'pressurizer');

    const pzrUpBase = upperHead.position.clone();
    labels.push(
      { id: 'pzr-valves', title: 'Relief & Safety Valves (PORV)', system: 'primary', pos: new THREE.Vector3(1.2, 18.2, 0), componentId: 'pressurizer', followObj: upperHead, followBase: pzrUpBase },
      { id: 'pzr-spray', title: 'Cold-Leg Spray Nozzle', system: 'primary', pos: new THREE.Vector3(-3.4, 16.8, 0), componentId: 'rcp', followObj: upperHead, followBase: pzrUpBase },
      { id: 'pzr-steam', title: 'Saturated Steam Cushion', system: 'primary', pos: new THREE.Vector3(1.8, 13.0, 1.2), componentId: 'pressurizer' },
      { id: 'pzr-water', title: 'Pressurized Water Level', system: 'primary', pos: new THREE.Vector3(1.8, 7.8, 1.2), componentId: 'pressurizer' },
      { id: 'pzr-heat', title: 'Electric Immersion Heaters', system: 'primary', pos: new THREE.Vector3(-1.8, 3.8, 1.4), componentId: 'pressurizer' },
      { id: 'pzr-surge', title: 'Surge Line to Hot Leg', system: 'primary', pos: new THREE.Vector3(3.4, 0.3, 0), componentId: 'reactor' }
    );

    return { group: root, labels, flows, animatables, viewpoints: makeStandardViewpoints([0, 8.8, 0], 23) };
  },

  /* -------------------------------------------------------------------
     SCENE 7: REACTOR COOLANT PUMP (RCP HERO CUTAWAY)
     ------------------------------------------------------------------- */
  'rcp'() {
    const root = new THREE.Group();
    const M = Materials.cache;
    const labels = [];
    const flows = [];
    const animatables = [];

    // Cast Stainless-Steel Volute Pump Casing (Thick Solid Cutaway)
    const volPts = [
      [1.25, 0.7], [2.75, 1.45], [2.85, 4.35]
    ];
    const volInPts = Geo.offsetProfileInward(volPts, 0.28);
    const volute = Geo.createThickCutawayLathe(
      volPts, volInPts, 48, Math.PI * 0.35, Math.PI * 1.48,
      M.steelForged, M.steelLight, M.metalCut, true, true
    );
    root.add(volute);

    // Suction & Discharge Nozzles with Heavy Bolted ANSI Flanges
    const suctionPipe = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.22, 2.2, 28), M.pipeCold);
    suctionPipe.position.y = -0.3;
    const sucFl = Geo.createFlange(1.52, 1.08, 0.28, 16, M.steelLight, M.steelDark);
    sucFl.position.y = -1.35;

    const dischargePipe = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.15, 3.2, 28), M.pipeCold);
    dischargePipe.rotation.z = Math.PI / 2;
    dischargePipe.position.set(3.8, 2.85, 0);
    const disFl = Geo.createFlange(1.42, 0.98, 0.28, 16, M.steelLight, M.steelDark);
    disFl.rotation.z = Math.PI / 2;
    disFl.position.set(5.4, 2.85, 0);
    root.add(suctionPipe, sucFl, dischargePipe, disFl);

    // Stationary Diffuser Guide Vane Ring inside Volute
    const diffGeo = new THREE.BoxGeometry(0.45, 0.85, 0.12);
    const diffInst = new THREE.InstancedMesh(diffGeo, M.steelDark, 10);
    const dummy = new THREE.Object3D();
    for (let d = 0; d < 10; d++) {
      const a = (d / 10) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * 2.15, 2.7, Math.sin(a) * 2.15);
      dummy.rotation.set(0, -a + 0.4, 0);
      dummy.updateMatrix();
      diffInst.setMatrixAt(d, dummy.matrix);
    }
    root.add(diffInst);

    // Main Pump Flange + Helical Copper Thermal Barrier + 3-Stage Mechanical Seal Package
    const sealSection = new THREE.Group();
    const pumpFlange = Geo.createFlange(3.25, 1.75, 0.62, 28, M.steelLight, M.steelDark);
    pumpFlange.position.y = 4.65;
    const barrierHousing = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.68, 1.55, 32, 1, true, Math.PI * 0.35, Math.PI * 1.48), M.steelDark);
    barrierHousing.position.y = 5.65;
    const barrierCoil = Geo.createHelixCoil(1.18, 1.25, 6, 0.085, M.copper, 72);
    barrierCoil.position.y = 5.65;
    const sealHousingPts = [[1.28, 6.45], [1.22, 8.95]];
    const sealInPts = [[0.92, 6.45], [0.92, 8.95]];
    const sealHousing = Geo.createThickCutawayLathe(
      sealHousingPts, sealInPts, 32, Math.PI * 0.35, Math.PI * 1.48,
      M.steelLight, M.steelForged, M.metalCut, true, true
    );
    // 3 Silicon-Carbide Seal Runner Rings along shaft
    [6.9, 7.65, 8.4].forEach((sy) => {
      const sRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.12, 10, 24), M.controlRod);
      sRing.rotation.x = Math.PI / 2;
      sRing.position.y = sy;
      sealSection.add(sRing);
    });
    sealSection.add(pumpFlange, barrierHousing, barrierCoil, sealHousing);
    Geo.markExplodable(sealSection, 0, 1.8, 0);
    root.add(sealSection);

    // Open Ribbed Cast-Steel Motor Support Stand + Accessible Shaft Coupling
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.46, 4.1, 0.46), M.steelDark);
      strut.position.set(Math.cos(a) * 1.95, 7.0, Math.sin(a) * 1.95);
      root.add(strut);
    }
    const standTopRing = Geo.createFlange(2.55, 1.55, 0.36, 16, M.steelDark, M.steelLight);
    standTopRing.position.y = 9.05;
    root.add(standTopRing);

    // Upper Vertical Induction Motor (Thick Cutaway + Cooling Fins + Laminated Stator + Copper End Turns)
    const motorGroup = new THREE.Group();
    const motorPts = [[2.45, 9.2], [2.45, 14.35]];
    const motorInPts = [[2.15, 9.2], [2.15, 14.35]];
    const motorFrame = Geo.createThickCutawayLathe(
      motorPts, motorInPts, 44, Math.PI * 0.35, Math.PI * 1.48,
      M.turbineBlue, M.steelDark, M.metalCut, true, true
    );
    motorGroup.add(motorFrame);
    // External Motor Cooling Fins
    for (let r = 0; r < 5; r++) {
      const fin = new THREE.Mesh(new THREE.TorusGeometry(2.48, 0.075, 8, 36, Math.PI * 1.48), M.turbineBlue);
      fin.rotation.x = Math.PI / 2;
      fin.rotation.z = -Math.PI * 0.35 + Math.PI / 2;
      fin.position.y = 9.8 + r * 0.98;
      motorGroup.add(fin);
    }
    // Laminated Silicon-Steel Stator Core & Copper End-Turn Baskets
    const statorCore = new THREE.Mesh(
      new THREE.CylinderGeometry(1.92, 1.92, 3.6, 32, 1, true, Math.PI * 0.35, Math.PI * 1.48),
      M.statorCore
    );
    statorCore.position.y = 11.75;
    const copperTop = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.24, 12, 32, Math.PI * 1.48), M.copper);
    copperTop.rotation.x = Math.PI / 2;
    copperTop.rotation.z = -Math.PI * 0.35 + Math.PI / 2;
    copperTop.position.y = 13.7;
    const copperBot = copperTop.clone();
    copperBot.position.y = 9.85;
    const topHood = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.48, 1.05, 36), M.turbineBlue);
    topHood.position.y = 14.88;
    motorGroup.add(statorCore, copperTop, copperBot, topHood);
    Geo.markExplodable(motorGroup, 0, 4.0, 0);
    root.add(motorGroup);

    // Rotating Shaft + Swept 3D Centrifugal Impeller + Heavy Forged Flywheel
    const rotorAssembly = new THREE.Group();
    rotorAssembly.userData.spinAxis = 'y';
    rotorAssembly.userData.spinType = 'pump';
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 13.8, 22), M.chrome);
    shaft.position.y = 9.05;
    const shaftCoupling = Geo.createFlange(0.62, 0.32, 0.42, 8, M.chrome, M.steelDark);
    shaftCoupling.position.y = 8.95;
    rotorAssembly.add(shaft, shaftCoupling);

    // Contoured Impeller Hub, Upper Shroud & 7 Swept Curved Impeller Vanes
    const impHub = new THREE.Mesh(new THREE.ConeGeometry(1.22, 1.55, 28), M.chrome);
    impHub.position.y = 2.75;
    const impShroud = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.75, 0.22, 28, 1, true), M.steelLight);
    impShroud.position.y = 3.45;
    rotorAssembly.add(impHub, impShroud);

    const vaneGeo = Geo.createCurvedVaneGeometry(0.45, 1.75, 1.05, 0.72, 0.14);
    const vaneInst = new THREE.InstancedMesh(vaneGeo, M.steelLight, 7);
    for (let b = 0; b < 7; b++) {
      const a = (b / 7) * Math.PI * 2;
      dummy.position.set(0, 2.75, 0);
      dummy.rotation.set(0, a, 0);
      dummy.updateMatrix();
      vaneInst.setMatrixAt(b, dummy.matrix);
    }
    rotorAssembly.add(vaneInst);

    // Squirrel-Cage Rotor Core with Cooling Fan Blades
    const mRotor = new THREE.Mesh(new THREE.CylinderGeometry(1.24, 1.24, 3.4, 24), M.steelDark);
    mRotor.position.y = 11.75;
    rotorAssembly.add(mRotor);

    // Heavy Forged Inertia Flywheel on Top with Rim Bolts & Strobe Balance Marker
    const flywheel = Geo.createFlange(2.02, 0.45, 0.65, 18, M.steelDark, M.chrome);
    flywheel.position.y = 15.85;
    const fwStripe = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.70, 0.24), M.craneYellow);
    fwStripe.position.y = 15.85;
    rotorAssembly.add(flywheel, fwStripe);
    root.add(rotorAssembly);

    // Animated Coolant Flow: Up through Suction -> Swirl through Impeller -> Out Side Discharge
    const pumpFlowCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -1.8, 0),
      new THREE.Vector3(0, 1.2, 0.3),
      new THREE.Vector3(0.8, 2.6, 1.6),
      new THREE.Vector3(2.2, 2.9, 0.7),
      new THREE.Vector3(5.8, 2.9, 0)
    ]);
    const fPump = Geo.createFlowStream(pumpFlowCurve, { count: 10, color: 0x3b82f6, radius: 0.24, speed: 0.36, circuit: 'primary' });
    root.add(fPump.group);
    flows.push(fPump);

    Geo.tagComponent(root, 'rcp');

    labels.push(
      { id: 'rcp-fw', title: 'Inertia Flywheel', system: 'primary', pos: new THREE.Vector3(0, 16.9, 0), componentId: 'rcp' },
      { id: 'rcp-mot', title: 'Vertical Induction Motor', system: 'electrical', pos: new THREE.Vector3(-2.8, 12.2, 0), componentId: 'rcp' },
      { id: 'rcp-seal', title: 'Mechanical Shaft Seals', system: 'primary', pos: new THREE.Vector3(-2.2, 7.6, 0.5), componentId: 'rcp' },
      { id: 'rcp-imp', title: 'Centrifugal Impeller', system: 'primary', pos: new THREE.Vector3(0, 3.0, 2.4), componentId: 'rcp' },
      { id: 'rcp-dis', title: 'Discharge to Reactor', system: 'primary', pos: new THREE.Vector3(4.6, 3.9, 0), componentId: 'reactor' },
      { id: 'rcp-suc', title: 'Suction from Steam Gen.', system: 'primary', pos: new THREE.Vector3(0, -1.2, 1.5), componentId: 'steam-generator' }
    );

    return { group: root, labels, flows, animatables, viewpoints: makeStandardViewpoints([0.5, 7.5, 0], 22) };
  },
};
