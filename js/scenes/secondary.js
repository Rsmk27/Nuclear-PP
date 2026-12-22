import { Materials } from '../materials.js';
import { Geo, makeStandardViewpoints } from '../geometry.js';

export const secondaryBuilders = {
  'turbine-hall'() {
    const root = new THREE.Group();
    const M = Materials.cache;
    const labels = [];
    const flows = [];
    const animatables = [];

    // Building Slab & Portal Steel Frame with Clerestory Windows
    const slab = new THREE.Mesh(new THREE.BoxGeometry(34, 0.9, 20), M.concreteDark);
    slab.position.y = 0.45;
    root.add(slab);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(34, 15, 0.55), M.buildingWall);
    backWall.position.set(0, 7.9, -9.7);
    const backWin = new THREE.Mesh(new THREE.BoxGeometry(30, 2.2, 0.65), M.glassCut);
    backWin.position.set(0, 12.6, -9.7);
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.55, 15, 20), M.buildingWall);
    leftWall.position.set(-16.7, 7.9, 0);
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.55, 15, 20), M.buildingWall);
    rightWall.position.set(16.7, 7.9, 0);
    root.add(backWall, backWin, leftWall, rightWall);

    // Steel Portal Columns, Crane Runway Beams & Roof Trusses
    for (let x = -14; x <= 14; x += 5.6) {
      const truss = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.85, 20), M.steelDark);
      truss.position.set(x, 15.2, 0);
      const colB = new THREE.Mesh(new THREE.BoxGeometry(0.5, 15, 0.55), M.steelDark);
      colB.position.set(x, 7.9, -9.3);
      root.add(truss, colB);
    }
    const runwayB = new THREE.Mesh(new THREE.BoxGeometry(33.2, 0.55, 0.45), M.steelDark);
    runwayB.position.set(0, 12.9, -9.2);
    const runwayF = runwayB.clone();
    runwayF.position.set(0, 12.9, 9.2);
    root.add(runwayB, runwayF);

    // Cutaway Cover
    const cover = new THREE.Group();
    const fWall = new THREE.Mesh(new THREE.BoxGeometry(34, 15, 0.45), M.buildingWall);
    fWall.position.set(0, 7.9, 9.75);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(34.5, 0.5, 20.4), M.roofSteel);
    roof.position.set(0, 15.7, 0);
    cover.add(fWall, roof);
    Geo.markCutawayCover(cover);
    root.add(cover);

    // Detailed Twin-Girder Travelling Overhead Bridge Crane
    const crane = new THREE.Group();
    crane.position.set(-4, 13.4, 0);
    const beam1 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.9, 18.8), M.craneYellow);
    beam1.position.x = -0.58;
    const beam2 = beam1.clone();
    beam2.position.x = 0.58;
    const hoist = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.95, 2.3), M.steelDark);
    hoist.position.set(0, -0.35, 0.8);
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 8), M.steelDark);
    rope.position.set(0, -1.9, 0.8);
    const hookBlock = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.5, 0.5), M.craneYellow);
    hookBlock.position.set(0, -3.2, 0.8);
    crane.add(beam1, beam2, hoist, rope, hookBlock);
    Geo.markExplodable(crane, 0, 3.8, 0);
    root.add(crane);
    animatables.push({ type: 'bridgeCrane', obj: crane, baseX: 0, span: 9.5, speed: 0.22 });

    // Reinforced Concrete Turbine Pedestal
    const ped = new THREE.Mesh(new THREE.BoxGeometry(27, 1.0, 6.8), M.concrete);
    ped.position.set(0.5, 6.0, 0);
    root.add(ped);
    for (let px = -11; px <= 12; px += 5.75) {
      for (const pz of [-2.7, 2.7]) {
        const col = new THREE.Mesh(new THREE.BoxGeometry(1.2, 5.2, 1.2), M.concrete);
        col.position.set(px, 3.0, pz);
        root.add(col);
      }
    }

    // Surface Condenser with Exposed Tube Sheet, Waterbox & Condenser Tubes
    const condenser = new THREE.Group();
    const condBox = new THREE.Mesh(new THREE.BoxGeometry(11.6, 4.0, 5.0), M.steelForged);
    condBox.position.set(-1.5, 3.0, 0);
    const hotwell = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.85, 3.6), M.steelDark);
    hotwell.position.set(-1.5, 1.15, 0);
    const tubeSheet = new THREE.Mesh(new THREE.BoxGeometry(11.0, 3.4, 0.24), M.brass);
    tubeSheet.position.set(-1.5, 3.0, 2.52);
    condenser.add(condBox, hotwell, tubeSheet);
    for (let ty = 1.85; ty <= 4.1; ty += 0.45) {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 10.6, 12), M.pipeCoolingCold);
      tube.rotation.z = Math.PI / 2;
      tube.position.set(-1.5, ty, 2.66);
      condenser.add(tube);
    }
    Geo.markExplodable(condenser, 0, -2.5, 0);
    root.add(condenser);

    // Feedwater Heater Tanks, Saddles & Motor-Driven Feed Pumps
    for (let i = 0; i < 2; i++) {
      const fwTank = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 5.4, 24), M.pipeFeed);
      fwTank.rotation.z = Math.PI / 2;
      fwTank.position.set(-9.5, 2.2, 5.2 + i * 2.3);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.95, 18, 12), M.pipeFeed);
      cap.position.set(-6.8, 2.2, 5.2 + i * 2.3);
      const cap2 = cap.clone();
      cap2.position.set(-12.2, 2.2, 5.2 + i * 2.3);
      const fPump = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.8, 16), M.turbineBlue);
      fPump.rotation.z = Math.PI / 2;
      fPump.position.set(-4.5, 1.65, 5.2 + i * 2.3);
      root.add(fwTank, cap, cap2, fPump);
    }

    Geo.tagComponent(root, 'turbine-hall');

    // Spinning Turbine + Generator Train
    const turb = new THREE.Group();
    turb.position.set(-3.5, 8.2, 0);
    const shaft = new THREE.Group();
    shaft.userData.spinAxis = 'x';
    shaft.userData.spinType = 'turbine';
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 23.5, 20), M.chrome);
    bar.rotation.z = Math.PI / 2;
    bar.position.x = 4.0;
    shaft.add(bar);

    for (let i = 0; i < 4; i++) {
      const d = Geo.createBladedDisk(0.5, 0.62 + i * 0.05, 22, 0.3, M.steelLight, M.chrome);
      d.position.x = -5.6 + i * 0.65;
      shaft.add(d);
    }
    [-0.8, 4.2].forEach((cx) => {
      [-1, 1].forEach((dir) => {
        for (let s = 0; s < 3; s++) {
          const d = Geo.createBladedDisk(0.55, 0.85 + s * 0.32, 26, 0.32, M.steelLight, M.chrome);
          d.position.x = cx + dir * (0.4 + s * 0.55);
          shaft.add(d);
        }
      });
    });
    turb.add(shaft);

    const hpC = Geo.createThickCutawayLathe(
      [[1.52, -1.8], [1.52, 1.8]], [[1.32, -1.8], [1.32, 1.8]],
      32, Math.PI * 0.52, Math.PI * 1.38, M.turbineBlue, M.steelDark, M.metalCut, true, true
    );
    hpC.rotation.z = Math.PI / 2;
    hpC.position.x = -4.6;
    turb.add(hpC);
    [-0.8, 4.2].forEach((cx) => {
      const lpC = Geo.createThickCutawayLathe(
        [[2.38, -2.1], [2.38, 2.1]], [[2.15, -2.1], [2.15, 2.1]],
        36, Math.PI * 0.52, Math.PI * 1.38, M.turbineBlue, M.steelDark, M.metalCut, true, true
      );
      lpC.rotation.z = Math.PI / 2;
      lpC.position.x = cx;
      turb.add(lpC);
    });
    Geo.tagComponent(turb, 'steam-turbine', [0, 3.2, 0]);
    root.add(turb);

    // Electric Generator with Stator Windings & Exciter
    const gen = new THREE.Group();
    gen.position.set(8.2, 8.2, 0);
    const genBody = Geo.createThickCutawayLathe(
      [[2.28, -3.1], [2.28, 3.1]], [[2.0, -3.1], [2.0, 3.1]],
      36, Math.PI * 0.52, Math.PI * 1.38, M.generatorBlue, M.statorCore, M.metalCut, true, true
    );
    genBody.rotation.z = Math.PI / 2;
    const statorC1 = new THREE.Mesh(new THREE.TorusGeometry(1.52, 0.28, 12, 28), M.copper);
    statorC1.rotation.y = Math.PI / 2; statorC1.position.x = -2.4;
    const statorC2 = statorC1.clone(); statorC2.position.x = 2.4;
    const gRotor = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 5.6, 18), M.steelDark);
    gRotor.rotation.z = Math.PI / 2;
    gRotor.userData.spinAxis = 'x';
    gRotor.userData.spinType = 'turbine';
    const exc = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.4, 2.4), M.steelLight);
    exc.position.set(4.2, 0, 0);
    gen.add(genBody, statorC1, statorC2, gRotor, exc);
    Geo.tagComponent(gen, 'generator', [4.5, 3.2, 0]);
    root.add(gen);

    // Twin Moisture Separator Reheaters (MSRs) with Rounded Heads & Saddles
    const msrs = new THREE.Group();
    [-5.2, 5.2].forEach((mz) => {
      const msrPts = [
        ...Geo.makeDomePts(1.12, -4.5, 0.9, 8, false),
        [1.12, 4.5],
        ...Geo.makeDomePts(1.12, 4.5, 0.9, 8, true)
      ];
      const v = new THREE.Mesh(new THREE.LatheGeometry(msrPts.map(([r, y]) => new THREE.Vector2(r, y)), 28), M.steelLight);
      v.rotation.z = Math.PI / 2;
      v.position.set(-2.2, 8.8, mz);
      const s1 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 2.2, 2.0), M.steelDark);
      s1.position.set(-5.2, 7.2, mz);
      const s2 = s1.clone();
      s2.position.set(0.8, 7.2, mz);
      msrs.add(v, s1, s2);
    });
    Geo.tagComponent(msrs, 'msr', [0, 4.5, 3.0]);
    root.add(msrs);

    // Piping with Flanges & Animated Secondary + Cooling Flows
    const mainStm = Geo.createPipe([[-16.5, 11.2, 0], [-11.0, 10.6, 0], [-8.1, 9.8, 0]], 0.42, M.pipeSteam, 40, { addFlanges: [0.06, 0.92] });
    const crossStm = Geo.createPipe([[-7.2, 9.4, 1.0], [-5.8, 9.4, 5.2], [0.5, 9.8, 5.2], [0.7, 10.6, 0]], 0.30, M.pipeSteam, 40);
    const feedOut = Geo.createPipe([[-2.0, 1.6, 2.6], [-8.5, 1.8, 5.2], [-16.5, 2.4, 5.2]], 0.32, M.pipeFeed, 40, { addFlanges: [0.1, 0.92] });
    const coolIn = Geo.createPipe([[16.5, 2.2, 4.2], [8.5, 2.2, 3.2], [4.0, 2.4, 2.0]], 0.38, M.pipeCoolingCold, 40, { addFlanges: [0.08, 0.9] });
    const coolOut = Geo.createPipe([[4.0, 3.2, -2.0], [10.0, 3.2, -3.2], [16.5, 3.2, -4.2]], 0.38, M.pipeCoolingWarm, 40, { addFlanges: [0.08, 0.9] });
    [mainStm, crossStm, feedOut, coolIn, coolOut].forEach(p => root.add(p.mesh));

    [
      Geo.createFlowStream(mainStm.curve, { count: 7, color: 0xf59e0b, radius: 0.28, speed: 0.32, circuit: 'secondary' }),
      Geo.createFlowStream(crossStm.curve, { count: 7, color: 0xfbbf24, radius: 0.22, speed: 0.32, circuit: 'secondary' }),
      Geo.createFlowStream(feedOut.curve, { count: 8, color: 0x06b6d4, radius: 0.24, speed: 0.26, circuit: 'secondary' }),
      Geo.createFlowStream(coolIn.curve, { count: 7, color: 0x1d4ed8, radius: 0.26, speed: 0.24, circuit: 'cooling' }),
      Geo.createFlowStream(coolOut.curve, { count: 7, color: 0x60a5fa, radius: 0.26, speed: 0.24, circuit: 'cooling' })
    ].forEach(f => { root.add(f.group); flows.push(f); });

    labels.push(
      { id: 'th-hp', title: 'HP & LP Steam Turbines', system: 'secondary', pos: new THREE.Vector3(-4.0, 11.4, 0), componentId: 'steam-turbine' },
      { id: 'th-msr', title: 'Moisture Separator Reheater', system: 'secondary', pos: new THREE.Vector3(-2.2, 10.5, 5.4), componentId: 'msr' },
      { id: 'th-gen', title: 'Electric Generator', system: 'electrical', pos: new THREE.Vector3(8.5, 11.4, 0), componentId: 'generator' },
      { id: 'th-cond', title: 'Surface Condenser', system: 'cooling', pos: new THREE.Vector3(-1.5, 4.4, 3.4), componentId: 'cooling-tower' },
      { id: 'th-fw', title: 'Feedwater Heaters', system: 'secondary', pos: new THREE.Vector3(-9.5, 3.6, 6.2), componentId: 'steam-generator' },
      { id: 'th-crane', title: 'Overhead Bridge Crane', system: 'structural', pos: new THREE.Vector3(0, 14.8, 0), componentId: 'turbine-hall' }
    );

    return { group: root, labels, flows, animatables, viewpoints: makeStandardViewpoints([0, 7.2, 0], 35) };
  },

  /* -------------------------------------------------------------------
     SCENE 9: STEAM TURBINE (HP & DOUBLE-FLOW LP HERO CUTAWAY)
     ------------------------------------------------------------------- */
  'steam-turbine'() {
    const root = new THREE.Group();
    const M = Materials.cache;
    const labels = [];
    const flows = [];
    const animatables = [];

    // Bearing Pedestals, Journal Caps & Foundation Baseplate
    const base = new THREE.Mesh(new THREE.BoxGeometry(24.5, 1.1, 7.6), M.concreteDark);
    base.position.y = 0.55;
    root.add(base);
    [-10.4, -3.6, 3.3, 10.4].forEach((bx) => {
      const bearing = new THREE.Mesh(new THREE.BoxGeometry(1.45, 3.9, 2.3), M.steelDark);
      bearing.position.set(bx, 3.0, 0);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.4, 24), M.steelForged);
      cap.rotation.z = Math.PI / 2;
      cap.position.set(bx, 5.2, 0);
      const gland = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 1.7, 20), M.brass);
      gland.rotation.z = Math.PI / 2;
      gland.position.set(bx, 5.2, 0);
      root.add(bearing, cap, gland);
    });

    // Continuous Forged Stepped Rotor Shaft + Bolted Shaft Couplings + Twisted Airfoil Disks
    const rotor = new THREE.Group();
    rotor.position.y = 5.2;
    rotor.userData.spinAxis = 'x';
    rotor.userData.spinType = 'turbine';

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 22.8, 28), M.chrome);
    shaft.rotation.z = Math.PI / 2;
    rotor.add(shaft);
    [-3.6, 3.3, 10.9].forEach((cx) => {
      const coupling = Geo.createFlange(0.88, 0.45, 0.45, 10, M.chrome, M.steelDark);
      coupling.rotation.z = Math.PI / 2;
      coupling.position.x = cx;
      rotor.add(coupling);
    });

    // HP Section (6 compact progressive twisted-blade stages)
    for (let i = 0; i < 6; i++) {
      const d = Geo.createBladedDisk(0.68, 0.68 + i * 0.08, 28, 0.34, M.steelLight, M.chrome, true);
      d.position.x = -8.6 + i * 0.68;
      rotor.add(d);
    }

    // LP Section 1 & LP Section 2 (Double-Flow Expanding Twisted Airfoil Stages)
    [-0.2, 6.8].forEach((cx) => {
      [-1, 1].forEach((dir) => {
        for (let s = 0; s < 4; s++) {
          const d = Geo.createBladedDisk(0.75, 0.92 + s * 0.42, 34, 0.36, M.steelLight, M.chrome, s < 3);
          d.position.x = cx + dir * (0.46 + s * 0.62);
          rotor.add(d);
        }
      });
    });
    root.add(rotor);

    // Thick-Walled Split Turbine Casings + Annular Gland End-Wall Diaphragms + Stator Diaphragms
    const addEndDiaphragm = (xPos, outerR, phiStart, phiLen, isCover) => {
      const endDisc = new THREE.Mesh(new THREE.RingGeometry(0.54, outerR, 36, 1, phiStart, phiLen), M.steelDark);
      endDisc.rotation.y = -Math.PI / 2;
      endDisc.position.set(xPos, 5.2, 0);
      const sealCollar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.68, 0.24, 24, 1, true, phiStart, phiLen),
        M.brass
      );
      sealCollar.rotation.z = Math.PI / 2;
      sealCollar.position.set(xPos, 5.2, 0);
      const grp = new THREE.Group();
      grp.add(endDisc, sealCollar);
      if (isCover) Geo.markCutawayCover(grp);
      root.add(grp);
    };

    const hpShell = Geo.createThickCutawayLathe(
      [[2.12, -2.6], [2.12, 2.6]], [[1.82, -2.6], [1.82, 2.6]],
      44, Math.PI * 0.52, Math.PI * 1.38, M.turbineBlue, M.steelDark, M.metalCut, true, true
    );
    hpShell.rotation.z = Math.PI / 2;
    hpShell.position.set(-6.9, 5.2, 0);
    [-9.45, -4.35].forEach((ex) => {
      addEndDiaphragm(ex, 1.88, Math.PI * 0.52, Math.PI * 1.38, false);
      addEndDiaphragm(ex, 1.88, Math.PI * 1.90, Math.PI * 0.62, true);
    });
    // Horizontal split-flange bolt bars
    [-2.25, 2.25].forEach((fz) => {
      const splitBar = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.28, 0.55), M.steelLight);
      splitBar.position.set(-6.9, 5.2, fz);
      root.add(splitBar);
    });
    root.add(hpShell);

    [-0.2, 6.8].forEach((cx) => {
      const lpOuter = [
        [3.28, -2.85], [3.28, -1.8], [2.85, -1.5], [2.85, 1.5], [3.28, 1.8], [3.28, 2.85]
      ];
      const lpInner = Geo.offsetProfileInward(lpOuter, 0.26);
      const lpShell = Geo.createThickCutawayLathe(
        lpOuter, lpInner, 48, Math.PI * 0.52, Math.PI * 1.38,
        M.turbineBlue, M.steelDark, M.metalCut, true, true
      );
      lpShell.rotation.z = Math.PI / 2;
      lpShell.position.set(cx, 5.2, 0);
      root.add(lpShell);
      [cx - 2.80, cx + 2.80].forEach((ex) => {
        addEndDiaphragm(ex, 3.04, Math.PI * 0.52, Math.PI * 1.38, false);
        addEndDiaphragm(ex, 3.04, Math.PI * 1.90, Math.PI * 0.62, true);
      });

      // Stationary Stator Diaphragm Rings in Lower Casing between rotor wheels
      [-1, 1].forEach((dir) => {
        for (let s = 0; s < 3; s++) {
          const statorRing = new THREE.Mesh(
            new THREE.TorusGeometry(1.55 + s * 0.36, 0.08, 8, 32, Math.PI * 1.2),
            M.brass
          );
          statorRing.rotation.y = Math.PI / 2;
          statorRing.rotation.z = Math.PI * 0.65;
          statorRing.position.set(cx + dir * (0.77 + s * 0.62), 5.2, 0);
          root.add(statorRing);
        }
      });

      // Flared Exhaust Hood to Condenser below
      const hood = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.25, 5.6), M.steelDark);
      hood.position.set(cx, 2.2, 0);
      root.add(hood);
    });

    // Main Steam Stop/Governor Valve Chest + Hydraulic Actuator + Crossover Pipe with Expansion Bellows
    const valveChest = new THREE.Group();
    const chestBody = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.85, 2.6, 24), M.pipeSteam);
    chestBody.position.set(-8.2, 8.2, -1.6);
    const actuator = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.35, 18), M.steelDark);
    actuator.position.set(-8.2, 10.1, -1.6);
    const valveWheel = Geo.createValve(0.75, M.pipeSteam, M.hazardRed);
    valveWheel.position.set(-8.2, 9.6, -0.5);
    valveWheel.rotation.x = Math.PI / 2;
    valveChest.add(chestBody, actuator, valveWheel);
    root.add(valveChest);

    const crossover = Geo.createPipe(
      [[-5.2, 7.6, -1.2], [-2.8, 9.6, -1.6], [-0.2, 9.0, -0.4], [6.8, 9.0, -0.4]],
      0.48, M.pipeSteam, 48, { addFlanges: [0.05, 0.55, 0.95] }
    );
    // Expansion bellows rings on crossover pipe
    for (let b = 0; b < 5; b++) {
      const bel = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.06, 8, 24), M.chrome);
      bel.rotation.y = Math.PI / 2;
      bel.position.set(2.4 + b * 0.24, 9.08, -0.42);
      crossover.mesh.add(bel);
    }
    Geo.markExplodable(crossover.mesh, 0, 2.8, -1.5);
    root.add(crossover.mesh);

    // Animated Steam Expansion Flows
    const hpFlowCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-8.2, 9.8, -1.6),
      new THREE.Vector3(-8.2, 6.4, 0.5),
      new THREE.Vector3(-5.2, 6.4, 0.6),
      new THREE.Vector3(-2.8, 9.6, -1.6),
      new THREE.Vector3(-0.2, 8.6, 0.2),
      new THREE.Vector3(6.8, 8.6, 0.2)
    ]);
    const lpExh1 = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.2, 7.8, 0.8), new THREE.Vector3(-2.2, 5.2, 1.5), new THREE.Vector3(-2.2, 1.5, 1.2)]);
    const lpExh2 = new THREE.CatmullRomCurve3([new THREE.Vector3(6.8, 7.8, 0.8), new THREE.Vector3(8.8, 5.2, 1.5), new THREE.Vector3(8.8, 1.5, 1.2)]);
    [
      Geo.createFlowStream(hpFlowCurve, { count: 12, color: 0xf59e0b, radius: 0.28, speed: 0.34, circuit: 'secondary' }),
      Geo.createFlowStream(lpExh1, { count: 6, color: 0x38bdf8, radius: 0.24, speed: 0.34, circuit: 'secondary' }),
      Geo.createFlowStream(lpExh2, { count: 6, color: 0x38bdf8, radius: 0.24, speed: 0.34, circuit: 'secondary' })
    ].forEach(f => { root.add(f.group); flows.push(f); });

    Geo.tagComponent(root, 'steam-turbine');

    labels.push(
      { id: 'st-valves', title: 'Steam Admission Valves', system: 'secondary', pos: new THREE.Vector3(-8.2, 10.6, -1.6), componentId: 'steam-generator' },
      { id: 'st-hp', title: 'High-Pressure (HP) Stages', system: 'secondary', pos: new THREE.Vector3(-6.8, 7.8, 1.2), componentId: 'steam-turbine' },
      { id: 'st-cross', title: 'Reheated Steam Crossover', system: 'secondary', pos: new THREE.Vector3(3.2, 10.2, -0.6), componentId: 'msr' },
      { id: 'st-lp', title: 'Double-Flow LP Stages', system: 'secondary', pos: new THREE.Vector3(6.8, 8.2, 1.6), componentId: 'steam-turbine' },
      { id: 'st-exh', title: 'Exhaust to Condenser', system: 'cooling', pos: new THREE.Vector3(-0.2, 1.8, 2.8), componentId: 'turbine-hall' },
      { id: 'st-coup', title: 'Shaft Coupling to Generator', system: 'electrical', pos: new THREE.Vector3(11.4, 5.8, 0), componentId: 'generator' }
    );

    return { group: root, labels, flows, animatables, viewpoints: makeStandardViewpoints([0, 5.5, 0], 26) };
  },

  /* -------------------------------------------------------------------
     SCENE 10: ELECTRIC GENERATOR (HYDROGEN-COOLED SYNCHRONOUS CUTAWAY)
     ------------------------------------------------------------------- */
  'generator'() {
    const root = new THREE.Group();
    const M = Materials.cache;
    const labels = [];
    const flows = [];
    const animatables = [];

    // Concrete Mounting Plinth & Steel Soleplates
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(18.0, 1.2, 7.8), M.concreteDark);
    plinth.position.y = 0.6;
    const soleplate = new THREE.Mesh(new THREE.BoxGeometry(15.5, 0.28, 6.2), M.steelDark);
    soleplate.position.y = 1.34;
    root.add(plinth, soleplate);

    // Gas-Tight Thick Ribbed Outer Stator Frame (Integrated ribs via Lathe profile!)
    const frameGroup = new THREE.Group();
    const genOuter = [
      [2.45, -5.2], [3.58, -5.1], [3.58, -4.1], [3.82, -4.02], [3.82, -3.72], [3.58, -3.64],
      [3.58, -2.1], [3.82, -2.02], [3.82, -1.72], [3.58, -1.64],
      [3.58, -0.15], [3.82, -0.07], [3.82, 0.23], [3.58, 0.31],
      [3.58, 1.64], [3.82, 1.72], [3.82, 2.02], [3.58, 2.1],
      [3.58, 3.64], [3.82, 3.72], [3.82, 4.02], [3.58, 4.1], [3.58, 5.1], [2.45, 5.2]
    ];
    const genInner = genOuter.map(([r, y]) => [Math.min(r - 0.28, 3.22), y]);
    const outerFrame = Geo.createThickCutawayLathe(
      genOuter, genInner, 48, Math.PI * 0.52, Math.PI * 1.38,
      M.generatorBlue, M.steelForged, M.metalCut, true, true
    );
    outerFrame.rotation.z = Math.PI / 2;
    outerFrame.position.set(-1.0, 4.9, 0);
    frameGroup.add(outerFrame);

    // Top Hydrogen-to-Water Gas Cooler Housings with Exposed Finned Tube Banks
    const coolerBox = new THREE.Group();
    const cHousing = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.6, 3.6), M.steelLight);
    cHousing.position.set(-1.0, 9.1, 0);
    coolerBox.add(cHousing);
    for (let b = 0; b < 4; b++) {
      const bank = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.1, 3.8), M.copper);
      bank.position.set(-3.6 + b * 1.75, 9.1, 0);
      coolerBox.add(bank);
    }
    Geo.markExplodable(coolerBox, 0, 3.8, 0);
    frameGroup.add(coolerBox);
    root.add(frameGroup);

    // Laminated Silicon-Steel Stator Core & Double-Layer Woven Copper End-Winding Basket
    const statorGroup = new THREE.Group();
    statorGroup.position.set(-1.0, 4.9, 0);
    const coreOuter = [[2.88, -3.75], [2.88, 3.75]];
    const coreInner = [[2.18, -3.75], [2.18, 3.75]];
    const statorCore = Geo.createThickCutawayLathe(
      coreOuter, coreInner, 44, Math.PI * 0.52, Math.PI * 1.38,
      M.statorCore, M.statorCore, M.metalCut, false, true
    );
    statorCore.rotation.z = Math.PI / 2;
    statorGroup.add(statorCore);

    // Dense Double-Layer Copper Roebel Stator End-Winding Bars + Binding Rings
    const barGeo = new THREE.BoxGeometry(1.18, 0.14, 0.22);
    const barCount = 52;
    const barInst = new THREE.InstancedMesh(barGeo, M.copper, barCount * 2);
    const dummy = new THREE.Object3D();
    let bi = 0;
    [-4.15, 4.15].forEach((ex, sideIdx) => {
      const slope = sideIdx === 0 ? 0.34 : -0.34;
      for (let i = 0; i < barCount; i++) {
        const a = (i / barCount) * Math.PI * 2;
        dummy.position.set(ex, Math.cos(a) * 2.18, Math.sin(a) * 2.18);
        dummy.rotation.set(a, slope, 0.14);
        dummy.updateMatrix();
        barInst.setMatrixAt(bi++, dummy.matrix);
      }
      const bindRing = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.08, 10, 40), M.brass);
      bindRing.rotation.y = Math.PI / 2;
      bindRing.position.x = ex * 1.05;
      statorGroup.add(bindRing);
    });
    statorGroup.add(barInst);
    Geo.markExplodable(statorGroup, 0, 2.2, -2.0);
    root.add(statorGroup);

    // Spinning 4-Pole Electromagnetic Rotor + Copper Field Coils + Retaining Rings + Cooling Fans
    const rotor = new THREE.Group();
    rotor.position.set(-1.0, 4.9, 0);
    rotor.userData.spinAxis = 'x';
    rotor.userData.spinType = 'turbine';

    const rShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 16.4, 24), M.chrome);
    rShaft.rotation.z = Math.PI / 2;
    rShaft.position.x = 1.2;
    rotor.add(rShaft);

    const rBody = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.52, 7.2, 32), M.steelForged);
    rBody.rotation.z = Math.PI / 2;
    rotor.add(rBody);

    // 4 Copper Field Pole Windings + Non-Magnetic Retaining Rings
    for (let p = 0; p < 4; p++) {
      const a = (p / 4) * Math.PI * 2;
      const pole = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.52, 0.88), M.copper);
      pole.position.set(0, Math.cos(a) * 1.48, Math.sin(a) * 1.48);
      pole.rotation.x = a;
      rotor.add(pole);
    }
    [-3.65, 3.65].forEach((rx) => {
      const retRing = new THREE.Mesh(new THREE.CylinderGeometry(1.56, 1.56, 0.65, 32), M.chrome);
      retRing.rotation.z = Math.PI / 2;
      retRing.position.x = rx;
      rotor.add(retRing);
    });
    [-4.15, 4.15].forEach((fx) => {
      const fan = Geo.createBladedDisk(0.95, 0.65, 18, 0.35, M.steelLight, M.brass, true);
      fan.position.x = fx;
      rotor.add(fan);
    });
    root.add(rotor);

    // Brushless Rotating Exciter Cutaway Housing on Right (showing Diode Wheel & PM Pilot)
    const exciter = new THREE.Group();
    exciter.position.set(6.5, 4.9, 0);
    const excShell = Geo.createThickCutawayLathe(
      [[1.95, -1.6], [1.95, 1.6]], [[1.75, -1.6], [1.75, 1.6]],
      32, Math.PI * 0.52, Math.PI * 1.38, M.steelLight, M.steelDark, M.metalCut, true, true
    );
    excShell.rotation.z = Math.PI / 2;
    const diodeWheel = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.35, 24), M.brass);
    diodeWheel.rotation.z = Math.PI / 2;
    diodeWheel.position.x = -0.6;
    const excArm = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 1.15, 24), M.copper);
    excArm.rotation.z = Math.PI / 2;
    excArm.position.x = 0.45;
    exciter.add(excShell, diodeWheel, excArm);
    Geo.markExplodable(exciter, 3.2, 0, 0);
    root.add(exciter);

    // 3-Phase 24 kV AC Output Busbar Terminals with Ribbed Porcelain Insulators
    for (let ph = -1; ph <= 1; ph++) {
      const bus = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 3.3, 18), M.copper);
      bus.position.set(-1.0 + ph * 1.45, 2.2, 3.5);
      bus.rotation.x = Math.PI / 3;
      const insul = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 0.85, 18), M.porcelain);
      insul.position.set(-1.0 + ph * 1.45, 2.75, 2.55);
      insul.rotation.x = Math.PI / 3;
      root.add(bus, insul);
    }

    // Animated Hydrogen Cooling Gas Circulation Loops inside Casing
    const h2Curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.6, 5.2, 1.4),
      new THREE.Vector3(-4.2, 8.6, 0.8),
      new THREE.Vector3(2.2, 8.6, 0.8),
      new THREE.Vector3(2.6, 5.2, 1.4),
      new THREE.Vector3(-1.0, 5.2, 2.0)
    ], true);
    const fH2 = Geo.createFlowStream(h2Curve, { count: 10, color: 0x38bdf8, radius: 0.18, speed: 0.32, circuit: 'secondary' });
    root.add(fH2.group);
    flows.push(fH2);

    Geo.tagComponent(root, 'generator');

    labels.push(
      { id: 'gen-cool', title: 'Hydrogen Gas Coolers', system: 'cooling', pos: new THREE.Vector3(-1.0, 10.6, 0), componentId: 'generator' },
      { id: 'gen-stat', title: 'Copper Stator Windings', system: 'electrical', pos: new THREE.Vector3(-5.0, 7.2, 2.0), componentId: 'generator' },
      { id: 'gen-rot', title: '4-Pole Electromagnetic Rotor', system: 'electrical', pos: new THREE.Vector3(-1.0, 5.2, 2.6), componentId: 'generator' },
      { id: 'gen-exc', title: 'Brushless Exciter', system: 'electrical', pos: new THREE.Vector3(6.6, 7.4, 0), componentId: 'generator' },
      { id: 'gen-bus', title: '24 kV 3-Phase Output Terminals', system: 'electrical', pos: new THREE.Vector3(-1.0, 1.8, 4.8), componentId: 'generator' },
      { id: 'gen-in', title: 'Drive Shaft from Turbine', system: 'secondary', pos: new THREE.Vector3(-8.4, 5.5, 0), componentId: 'steam-turbine' }
    );

    return { group: root, labels, flows, animatables, viewpoints: makeStandardViewpoints([0, 5.2, 0], 21) };
  },

  /* -------------------------------------------------------------------
     SCENE 11: MOISTURE SEPARATOR REHEATER (MSR HERO CUTAWAY)
     ------------------------------------------------------------------- */
  'msr'() {
    const root = new THREE.Group();
    const M = Materials.cache;
    const labels = [];
    const flows = [];
    const animatables = [];

    // Heavy Steel Saddle Supports with Concrete Piers & Anchor Bolts
    [-6.5, 0, 6.5].forEach((sx) => {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.6, 6.4), M.concreteDark);
      pier.position.set(sx, 0.3, 0);
      const saddle = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.5, 5.4), M.steelDark);
      saddle.position.set(sx, 1.75, 0);
      root.add(pier, saddle);
    });

    // Thick-Walled Horizontal Cylindrical Vessel & Ellipsoidal Heads (Cutaway)
    const msrOuter = [
      ...Geo.makeDomePts(3.18, -8.75, 2.25, 10, false),
      [3.18, 8.75],
      ...Geo.makeDomePts(3.18, 8.75, 2.25, 10, true)
    ];
    const msrInner = Geo.offsetProfileInward(msrOuter, 0.24);
    const msrShell = Geo.createThickCutawayLathe(
      msrOuter, msrInner, 48, Math.PI * 0.52, Math.PI * 1.38,
      M.steelLight, M.steelForged, M.metalCut, true, true
    );
    msrShell.rotation.z = Math.PI / 2;
    msrShell.position.y = 5.4;
    root.add(msrShell);

    // End Inspection Manways on Ellipsoidal Heads
    const mwL = Geo.createManway(0.65, 0.5, M.steelForged, M.steelDark);
    mwL.rotation.z = Math.PI / 2; mwL.position.set(-11.0, 5.4, 0);
    const mwR = Geo.createManway(0.65, 0.5, M.steelForged, M.steelDark);
    mwR.rotation.z = -Math.PI / 2; mwR.position.set(11.0, 5.4, 0);
    root.add(mwL, mwR);

    // Lower Perforated Wet-Steam Inlet Distribution Manifold + Baffle Plate
    const manifold = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 15.2, 24), M.pipeFeed);
    manifold.rotation.z = Math.PI / 2;
    manifold.position.set(0, 3.2, 0);
    const baffle = new THREE.Mesh(new THREE.BoxGeometry(14.8, 0.12, 3.8), M.steelDark);
    baffle.position.set(0, 3.92, 0);
    root.add(manifold, baffle);

    // Angled Corrugated Chevron-Vane Moisture Separator Banks + Drain Downcomers
    const chevGroup = new THREE.Group();
    [-1.35, 1.35].forEach((cz) => {
      const bank = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.55, 1.75), M.fillPack);
      bank.position.set(0, 4.75, cz);
      bank.rotation.x = cz > 0 ? 0.38 : -0.38;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(14.6, 0.62, 0.16), M.steelDark);
      frame.position.set(0, 4.4, cz * 1.55);
      chevGroup.add(bank, frame);
    });
    [-5.0, 0, 5.0].forEach((dx) => {
      const downcomer = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 1.9, 12), M.pipeFeed);
      downcomer.position.set(dx, 3.2, 1.85);
      chevGroup.add(downcomer);
    });
    Geo.markExplodable(chevGroup, 0, 0, 3.2);
    root.add(chevGroup);

    // Stage-1 & Stage-2 Horizontal U-Tube Reheater Bundles + Support Baffles
    const reheatGroup = new THREE.Group();
    for (let row = 0; row < 4; row++) {
      for (let col = -3; col <= 3; col++) {
        const mat = row < 2 ? M.brass : M.pipeSteam;
        const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 14.8, 12), mat);
        tube.rotation.z = Math.PI / 2;
        tube.position.set(0, 5.8 + row * 0.38, col * 0.42);
        reheatGroup.add(tube);
      }
    }
    [-5.5, 0, 5.5].forEach((bx) => {
      const bafflePlate = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.75, 3.0), M.steelDark);
      bafflePlate.position.set(bx, 6.4, 0);
      reheatGroup.add(bafflePlate);
    });
    Geo.markExplodable(reheatGroup, 0, 3.4, 0);
    root.add(reheatGroup);

    // Flanged Top Superheated Steam Outlets + Condensate Drain Nozzle
    [-4.5, 4.5].forEach((nx) => {
      const outNoz = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.80, 1.9, 24), M.pipeSteam);
      outNoz.position.set(nx, 9.25, 0);
      const outFl = Geo.createFlange(0.98, 0.62, 0.24, 14, M.steelLight, M.steelDark);
      outFl.position.set(nx, 10.2, 0);
      root.add(outNoz, outFl);
    });
    const drainNoz = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 1.8, 18), M.pipeFeed);
    drainNoz.position.set(0, 1.4, 0);
    const drainFl = Geo.createFlange(0.52, 0.28, 0.18, 8, M.steelLight, M.steelDark);
    drainFl.position.set(0, 0.5, 0);
    root.add(drainNoz, drainFl);

    // Animated Steam Flow
    const flowL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-10.5, 3.2, 0),
      new THREE.Vector3(-4.5, 3.4, 0.8),
      new THREE.Vector3(-4.5, 5.2, 1.4),
      new THREE.Vector3(-4.5, 7.2, 0.6),
      new THREE.Vector3(-4.5, 10.6, 0)
    ]);
    const flowR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-10.5, 3.2, 0),
      new THREE.Vector3(4.5, 3.4, 0.8),
      new THREE.Vector3(4.5, 5.2, 1.4),
      new THREE.Vector3(4.5, 7.2, 0.6),
      new THREE.Vector3(4.5, 10.6, 0)
    ]);
    const drainCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 4.4, 1.2),
      new THREE.Vector3(0, 2.5, 0.4),
      new THREE.Vector3(0, 0.2, 0)
    ]);
    [
      Geo.createFlowStream(flowL, { count: 9, color: 0xf59e0b, radius: 0.24, speed: 0.28, circuit: 'secondary' }),
      Geo.createFlowStream(flowR, { count: 10, color: 0xfbbf24, radius: 0.24, speed: 0.28, circuit: 'secondary' }),
      Geo.createFlowStream(drainCurve, { count: 5, color: 0x06b6d4, radius: 0.16, speed: 0.22, circuit: 'secondary' })
    ].forEach(f => { root.add(f.group); flows.push(f); });

    Geo.tagComponent(root, 'msr');

    labels.push(
      { id: 'msr-out', title: 'Superheated Steam to LP Turbine', system: 'secondary', pos: new THREE.Vector3(4.5, 10.8, 0), componentId: 'steam-turbine' },
      { id: 'msr-reheat', title: '2-Stage Reheater Tube Bundles', system: 'secondary', pos: new THREE.Vector3(-1.0, 7.4, 2.2), componentId: 'msr' },
      { id: 'msr-chev', title: 'Chevron Moisture Separators', system: 'secondary', pos: new THREE.Vector3(3.2, 4.8, 2.4), componentId: 'msr' },
      { id: 'msr-in', title: 'Wet HP Exhaust Inlet', system: 'secondary', pos: new THREE.Vector3(-10.8, 4.0, 0), componentId: 'steam-turbine' },
      { id: 'msr-drain', title: 'Separated Condensate Drain', system: 'secondary', pos: new THREE.Vector3(0, 1.2, 1.4), componentId: 'turbine-hall' }
    );

    return { group: root, labels, flows, animatables, viewpoints: makeStandardViewpoints([0, 5.4, 0], 22) };
  },

  /* -------------------------------------------------------------------
     SCENE 12: HYPERBOLIC COOLING TOWER (HERO CUTAWAY)
     ------------------------------------------------------------------- */
  'cooling-tower'() {
    const root = new THREE.Group();
    const M = Materials.cache;
    const labels = [];
    const flows = [];
    const animatables = [];

    // Thick-Walled Hyperbolic Concrete Veil + Top Cornice Walkway + Aviation Beacons
    const H = 28;
    const yThroat = 20.5;
    const pts = [];
    for (let i = 0; i <= 32; i++) {
      const y = 3.0 + (i / 32) * (H - 3.0);
      const dy = (y - yThroat) / 11.4;
      const r = 6.0 * Math.sqrt(1 + dy * dy);
      pts.push([r, y]);
    }
    const ptsIn = Geo.offsetProfileInward(pts, 0.42);
    const shell = Geo.createThickCutawayLathe(
      pts, ptsIn, 56, Math.PI * 0.36, Math.PI * 1.48,
      M.towerConcrete, M.concreteDark, M.concreteCut, true, true
    );
    Geo.markExplodable(shell, 0, 4.5, 0);
    root.add(shell);

    const topR = pts[pts.length - 1][0];
    const cornice = new THREE.Mesh(new THREE.TorusGeometry(topR, 0.28, 12, 56), M.concreteDark);
    cornice.rotation.x = Math.PI / 2;
    cornice.position.y = H;
    root.add(cornice);
    for (let b = 0; b < 4; b++) {
      const a = (b / 4) * Math.PI * 2 + 0.4;
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), M.hazardRed);
      beacon.position.set(Math.cos(a) * topR, H + 0.42, Math.sin(a) * topR);
      root.add(beacon);
    }

    // Diagonal X-Support Concrete Columns & Individual Concrete Pier Footings
    const baseR = pts[0][0];
    const lintel = new THREE.Mesh(new THREE.TorusGeometry(baseR - 0.15, 0.26, 10, 52), M.concreteDark);
    lintel.rotation.x = Math.PI / 2;
    lintel.position.y = 3.05;
    root.add(lintel);

    const colGeo = new THREE.CylinderGeometry(0.20, 0.24, 3.65, 12);
    const colCount = 36;
    const colInst = new THREE.InstancedMesh(colGeo, M.concreteDark, colCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < colCount; i++) {
      const a = (i / colCount) * Math.PI * 2;
      dummy.position.set(Math.cos(a) * (baseR - 0.12), 1.65, Math.sin(a) * (baseR - 0.12));
      dummy.rotation.set(0, -a, i % 2 === 0 ? 0.36 : -0.36);
      dummy.updateMatrix();
      colInst.setMatrixAt(i, dummy.matrix);
    }
    root.add(colInst);

    // Cold Water Collection Basin + Animated Shimmering Water
    const basinWall = new THREE.Mesh(new THREE.CylinderGeometry(baseR + 0.72, baseR + 0.88, 1.35, 52, 1, true), M.concreteDark);
    basinWall.position.y = 0.68;
    const basinFloor = new THREE.Mesh(new THREE.CylinderGeometry(baseR + 0.72, baseR + 0.72, 0.3, 52), M.concreteDark);
    basinFloor.position.y = 0.15;
    const pool = new THREE.Mesh(new THREE.CylinderGeometry(baseR + 0.52, baseR + 0.52, 0.78, 52), M.waterCool);
    pool.position.y = 0.55;
    pool.userData.skipHighlight = true;
    root.add(basinWall, basinFloor, pool);

    // Internal Counter-Flow PVC Fill Packing Deck + Concrete Support Columns
    const fillDeck = new THREE.Mesh(new THREE.CylinderGeometry(baseR - 0.55, baseR - 0.35, 1.75, 44), M.fillPack);
    fillDeck.position.y = 4.65;
    Geo.markExplodable(fillDeck, 0, 1.0, 0);
    root.add(fillDeck);

    // Central Water Riser Standpipe & Radial Spray Header Distribution Manifold + Spray Nozzles
    const sprayGroup = new THREE.Group();
    const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.88, 6.8, 24), M.pipeCoolingWarm);
    riser.position.y = 3.5;
    sprayGroup.add(riser);
    const sprayRing = new THREE.Mesh(new THREE.TorusGeometry(baseR * 0.55, 0.25, 12, 40), M.pipeCoolingWarm);
    sprayRing.rotation.x = Math.PI / 2;
    sprayRing.position.y = 6.3;
    sprayGroup.add(sprayRing);
    const nozzleGeo = new THREE.ConeGeometry(0.14, 0.32, 10);
    const nozInst = new THREE.InstancedMesh(nozzleGeo, M.brass, 16);
    let ni = 0;
    for (let arm = 0; arm < 8; arm++) {
      const a = (arm / 8) * Math.PI * 2;
      const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, baseR * 0.86, 12), M.pipeCoolingWarm);
      spoke.rotation.z = Math.PI / 2;
      spoke.rotation.y = a;
      spoke.position.set(Math.cos(a) * baseR * 0.43, 6.3, Math.sin(a) * baseR * 0.43);
      sprayGroup.add(spoke);
      for (const rr of [0.35, 0.72]) {
        dummy.position.set(Math.cos(a) * baseR * rr, 6.02, Math.sin(a) * baseR * rr);
        dummy.rotation.set(Math.PI, 0, 0);
        dummy.updateMatrix();
        nozInst.setMatrixAt(ni++, dummy.matrix);
      }
    }
    sprayGroup.add(nozInst);
    Geo.markExplodable(sprayGroup, 0, 2.6, 0);
    root.add(sprayGroup);

    // Cellular Drift Eliminator Baffle Layer above Sprays
    const driftDeck = new THREE.Mesh(new THREE.CylinderGeometry(baseR - 1.3, baseR - 1.1, 0.55, 40), M.fillPack);
    driftDeck.position.y = 7.7;
    const driftRim = new THREE.Mesh(new THREE.TorusGeometry(baseR - 1.2, 0.14, 8, 40), M.steelLight);
    driftRim.rotation.x = Math.PI / 2;
    driftRim.position.y = 7.7;
    const driftGroup = new THREE.Group();
    driftGroup.add(driftDeck, driftRim);
    Geo.markExplodable(driftGroup, 0, 3.8, 0);
    root.add(driftGroup);

    // External Warm Water Inlet & Cold Water Return Piping with Flanges & Valves
    const warmIn = Geo.createPipe([[-15.5, 2.0, 0], [-9.2, 2.0, 0], [-4.5, 2.0, 0], [0, 3.2, 0]], 0.55, M.pipeCoolingWarm, 44, { addFlanges: [0.05, 0.5] });
    const coldOut = Geo.createPipe([[0, 0.7, 5.5], [0, 0.7, 11.0], [-14.0, 1.0, 9.5]], 0.55, M.pipeCoolingCold, 44, { addFlanges: [0.4, 0.95] });
    const inletValve = Geo.createValve(1.15, M.pipeCoolingWarm, M.hazardRed);
    inletValve.position.set(-12.2, 2.0, 0);
    root.add(warmIn.mesh, coldOut.mesh, inletValve);

    // Animated Flows: Warm Water Up + Falling Droplets + Cool Ambient Air Updraft
    const warmCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-15.5, 2.0, 0),
      new THREE.Vector3(-4.0, 2.0, 0),
      new THREE.Vector3(0, 3.2, 0),
      new THREE.Vector3(0, 6.3, 0),
      new THREE.Vector3(4.5, 6.3, 2.5)
    ]);
    const dropCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(3.6, 6.1, 2.2), new THREE.Vector3(3.6, 3.4, 2.2), new THREE.Vector3(3.6, 0.8, 2.2)]);
    const updraftCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(10.8, 1.8, 4.5),
      new THREE.Vector3(5.2, 3.0, 2.4),
      new THREE.Vector3(1.8, 10.0, 1.2),
      new THREE.Vector3(0.5, 20.0, 0.5),
      new THREE.Vector3(0, 29.0, 0)
    ]);
    [
      Geo.createFlowStream(warmCurve, { count: 9, color: 0x60a5fa, radius: 0.28, speed: 0.26, circuit: 'cooling' }),
      Geo.createFlowStream(dropCurve, { count: 6, color: 0x2563eb, radius: 0.20, speed: 0.34, circuit: 'cooling' }),
      Geo.createFlowStream(updraftCurve, { count: 10, color: 0xe2e8f0, radius: 0.34, speed: 0.22, circuit: 'cooling' }),
      Geo.createFlowStream(coldOut.curve, { count: 7, color: 0x1d4ed8, radius: 0.28, speed: 0.24, circuit: 'cooling' })
    ].forEach(f => { root.add(f.group); flows.push(f); });

    // Soft Billowing Water-Vapor Plume Cloud Sprites
    const plume = Geo.createVaporPlume(H - 0.8, 6.8, 48, 1.35);
    root.add(plume.group);
    animatables.push(plume);

    Geo.tagComponent(root, 'cooling-tower');

    labels.push(
      { id: 'ct-plume', title: 'Clean Water Vapor Plume', system: 'cooling', pos: new THREE.Vector3(0, 32.5, 0), componentId: 'cooling-tower' },
      { id: 'ct-drift', title: 'Drift Eliminators', system: 'cooling', pos: new THREE.Vector3(4.5, 8.2, 3.2), componentId: 'cooling-tower' },
      { id: 'ct-spray', title: 'Warm Water Spray Headers', system: 'cooling', pos: new THREE.Vector3(-4.5, 6.6, 3.2), componentId: 'cooling-tower' },
      { id: 'ct-fill', title: 'Counter-Flow Fill Packing', system: 'cooling', pos: new THREE.Vector3(5.5, 4.6, 3.8), componentId: 'cooling-tower' },
      { id: 'ct-air', title: 'Natural Draft Air Intake', system: 'cooling', pos: new THREE.Vector3(9.8, 2.2, 4.5), componentId: 'cooling-tower' },
      { id: 'ct-basin', title: 'Cold Water Basin to Condenser', system: 'cooling', pos: new THREE.Vector3(-6.0, 1.4, 9.2), componentId: 'turbine-hall' }
    );

    return { group: root, labels, flows, animatables, viewpoints: makeStandardViewpoints([0, 13.5, 0], 39) };
  }
};
