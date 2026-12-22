import { Materials } from './materials.js';

export const Geo = {
  /* Tag an object and its children with selectable componentId and shadow casting */
  tagComponent(obj, componentId, explodeVec = null) {
    obj.userData.componentId = componentId;
    if (explodeVec) {
      obj.userData.basePos = obj.position.clone();
      obj.userData.explodeOffset = new THREE.Vector3(explodeVec[0], explodeVec[1], explodeVec[2]);
    }
    obj.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = !child.userData.noShadow;
        child.receiveShadow = true;
        if (!child.userData.componentId) {
          child.userData.componentId = componentId;
        }
      }
    });
    return obj;
  },

  /* Mark an outer wall/cover that hides when Cutaway mode is active */
  markCutawayCover(obj) {
    obj.userData.isCutawayCover = true;
    return obj;
  },

  /* Mark a structural part for exploded-view displacement */
  markExplodable(obj, dx, dy, dz) {
    obj.userData.basePos = obj.position.clone();
    obj.userData.explodeOffset = new THREE.Vector3(dx, dy, dz);
    return obj;
  },

  /* Offset a 2D [r, y] profile inward by wall thickness for thick cutaway shells */
  offsetProfileInward(outerPts, thickness) {
    const n = outerPts.length;
    const inner = [];
    for (let i = 0; i < n; i++) {
      const [r, y] = outerPts[i];
      if (r <= 0.001) {
        const nextY = i === 0 ? y + thickness : y - thickness;
        inner.push([0, nextY]);
        continue;
      }
      const prev = outerPts[Math.max(0, i - 1)];
      const next = outerPts[Math.min(n - 1, i + 1)];
      let tr = next[0] - prev[0];
      let ty = next[1] - prev[1];
      const len = Math.hypot(tr, ty) || 1;
      tr /= len;
      ty /= len;
      // Inward normal (-ty, tr)
      const ir = Math.max(0.0, r - ty * thickness);
      const iy = y + tr * thickness;
      inner.push([ir, iy]);
    }
    return inner;
  },

  /* Build a true solid thick-walled cutaway vessel/dome/lathe with machined cross-section end caps */
  createThickCutawayLathe(outerPts, innerPts, radialSegs, phiStart, phiLength, outerMat, innerMat, cutMat, addCover = true, capEnds = false) {
    const group = new THREE.Group();
    const isOpen = phiLength < Math.PI * 2 - 0.001;

    // Deduplicate coincident consecutive [r,y] points so LatheGeometry & cut-caps never produce zero-area NaN normals
    const keepIdx = [];
    for (let i = 0; i < outerPts.length; i++) {
      if (i === 0 || Math.hypot(outerPts[i][0] - outerPts[keepIdx[keepIdx.length - 1]][0], outerPts[i][1] - outerPts[keepIdx[keepIdx.length - 1]][1]) > 1e-4) {
        keepIdx.push(i);
      }
    }
    const oPts = keepIdx.map(i => outerPts[i]);
    const iPts = keepIdx.map(i => innerPts[i] || outerPts[i]);

    const outVecs = oPts.map(([r, y]) => new THREE.Vector2(r, y));
    const inVecsRev = iPts.slice().reverse().map(([r, y]) => new THREE.Vector2(r, y));

    const outerMesh = new THREE.Mesh(new THREE.LatheGeometry(outVecs, radialSegs, phiStart, phiLength), outerMat);
    group.add(outerMesh);

    const innerMesh = new THREE.Mesh(new THREE.LatheGeometry(inVecsRev, radialSegs, phiStart, phiLength), innerMat || outerMat);
    group.add(innerMesh);

    const cMat = cutMat || Materials.cache.metalCut;
    if (capEnds) {
      if (oPts[0][0] > 0.01) {
        const botRim = new THREE.Mesh(
          new THREE.LatheGeometry([new THREE.Vector2(iPts[0][0], iPts[0][1]), new THREE.Vector2(oPts[0][0], oPts[0][1])], radialSegs, phiStart, phiLength),
          cMat
        );
        group.add(botRim);
      }
      const last = oPts.length - 1;
      if (oPts[last][0] > 0.01) {
        const topRim = new THREE.Mesh(
          new THREE.LatheGeometry([new THREE.Vector2(oPts[last][0], oPts[last][1]), new THREE.Vector2(iPts[last][0], iPts[last][1])], radialSegs, phiStart, phiLength),
          cMat
        );
        group.add(topRim);
      }
    }

    if (isOpen) {
      // Build crisp solid cross-section cut faces at phiStart & phiStart + phiLength
      const cutMesh = this._buildCutCaps(oPts, iPts, phiStart, phiStart + phiLength, cMat);
      group.add(cutMesh);

      if (addCover) {
        const coverGroup = new THREE.Group();
        const coverStart = phiStart + phiLength;
        const coverLen = Math.PI * 2 - phiLength;
        const covSegs = Math.max(12, Math.round(radialSegs * (coverLen / phiLength)));
        const covOut = new THREE.Mesh(new THREE.LatheGeometry(outVecs, covSegs, coverStart, coverLen), outerMat);
        const covIn = new THREE.Mesh(new THREE.LatheGeometry(inVecsRev, covSegs, coverStart, coverLen), innerMat || outerMat);
        const covCut = this._buildCutCaps(oPts, iPts, coverStart, coverStart + coverLen, cMat);
        coverGroup.add(covOut, covIn, covCut);
        if (capEnds) {
          if (oPts[0][0] > 0.01) {
            coverGroup.add(new THREE.Mesh(
              new THREE.LatheGeometry([new THREE.Vector2(iPts[0][0], iPts[0][1]), new THREE.Vector2(oPts[0][0], oPts[0][1])], covSegs, coverStart, coverLen),
              cMat
            ));
          }
          const last = oPts.length - 1;
          if (oPts[last][0] > 0.01) {
            coverGroup.add(new THREE.Mesh(
              new THREE.LatheGeometry([new THREE.Vector2(oPts[last][0], oPts[last][1]), new THREE.Vector2(iPts[last][0], iPts[last][1])], covSegs, coverStart, coverLen),
              cMat
            ));
          }
        }
        Geo.markCutawayCover(coverGroup);
        group.add(coverGroup);
      }
    }
    return group;
  },

  /* Create a smooth 3D helical coil (springs, thermal barrier heat exchangers) */
  createHelixCoil(radius, height, turns, tubeRadius, material, segs = 64) {
    const pts = [];
    const steps = Math.max(24, turns * 16);
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = t * turns * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, (t - 0.5) * height, Math.sin(a) * radius));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.Mesh(new THREE.TubeGeometry(curve, segs, tubeRadius, 10, false), material);
  },

  /* Create an extruded/lofted curved centrifugal impeller vane */
  createCurvedVaneGeometry(rIn, rOut, height, sweepAngle, thickness = 0.14) {
    const spanSegs = 8;
    const ringPts = 8;
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let s = 0; s <= spanSegs; s++) {
      const u = s / spanSegs;
      const r = rIn + (rOut - rIn) * u;
      const a = u * sweepAngle;
      const h = height * (1.0 - 0.35 * u);
      const cx = Math.cos(a) * r;
      const cz = Math.sin(a) * r;
      // Normal tangent to spiral
      const tx = -Math.sin(a);
      const tz = Math.cos(a);
      const halfT = thickness * (1.0 - 0.3 * u) * 0.5;
      const halfH = h * 0.5;

      for (let i = 0; i < ringPts; i++) {
        const ang = (i / ringPts) * Math.PI * 2;
        const localN = Math.cos(ang) * halfT;
        const localY = Math.sin(ang) * halfH;
        positions.push(cx + tx * localN, localY, cz + tz * localN);
        uvs.push(i / ringPts, u);
      }
    }
    for (let s = 0; s < spanSegs; s++) {
      for (let i = 0; i < ringPts; i++) {
        const ni = (i + 1) % ringPts;
        const a = s * ringPts + i;
        const b = s * ringPts + ni;
        const c = (s + 1) * ringPts + ni;
        const d = (s + 1) * ringPts + i;
        indices.push(a, b, c, a, c, d);
      }
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    return geom;
  },

  _buildCutCaps(outerPts, innerPts, phi0, phi1, cutMat) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const indices = [];
    let vIdx = 0;

    const emitCap = (phi, flipNormal) => {
      const sin = Math.sin(phi);
      const cos = Math.cos(phi);
      // Outward normal perpendicular to radial slice plane
      const sign = flipNormal ? 1 : -1;
      const nx = sign * cos;
      const nz = -sign * sin;

      for (let i = 0; i < outerPts.length - 1; i++) {
        const [or0, oy0] = outerPts[i];
        const [ir0, iy0] = innerPts[i];
        const [or1, oy1] = outerPts[i + 1];
        const [ir1, iy1] = innerPts[i + 1];

        const pts = [
          [or0 * sin, oy0, or0 * cos, or0 * 0.4, oy0 * 0.4],
          [ir0 * sin, iy0, ir0 * cos, ir0 * 0.4, iy0 * 0.4],
          [ir1 * sin, iy1, ir1 * cos, ir1 * 0.4, iy1 * 0.4],
          [or1 * sin, oy1, or1 * cos, or1 * 0.4, oy1 * 0.4]
        ];
        for (const p of pts) {
          positions.push(p[0], p[1], p[2]);
          normals.push(nx, 0, nz);
          uvs.push(p[3], p[4]);
        }
        if (!flipNormal) {
          indices.push(vIdx, vIdx + 1, vIdx + 2, vIdx, vIdx + 2, vIdx + 3);
        } else {
          indices.push(vIdx, vIdx + 2, vIdx + 1, vIdx, vIdx + 3, vIdx + 2);
        }
        vIdx += 4;
      }
    };

    emitCap(phi0, false);
    emitCap(phi1, true);

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    return new THREE.Mesh(geom, cutMat);
  },

  /* Generate smooth ellipsoidal or hemispherical dome points for Lathe profiles */
  makeDomePts(radius, yBase, height, segs = 12, isTop = true) {
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      const a = isTop ? t * (Math.PI / 2) : (1 - t) * (Math.PI / 2);
      const r = radius * Math.cos(a);
      const y = yBase + (isTop ? 1 : -1) * height * Math.sin(a);
      pts.push([r, y]);
    }
    return pts;
  },

  /* Create a smooth 3D pipe from array of [x,y,z] waypoints with optional end flanges & hangers */
  createPipe(pointsArr, radius, material, tubularSegs = 32, options = {}) {
    tubularSegs = Math.min(tubularSegs, 36);
    const vecs = [];
    for (const p of pointsArr) {
      const v = new THREE.Vector3(p[0], p[1], p[2]);
      if (vecs.length === 0 || v.distanceTo(vecs[vecs.length - 1]) > 1e-4) vecs.push(v);
    }
    if (vecs.length === 2) {
      vecs.splice(1, 0, vecs[0].clone().lerp(vecs[1], 0.5));
    }
    const curve = new THREE.CatmullRomCurve3(vecs, false, 'catmullrom', 0.16);
    const radialSegs = options.radialSegs || 14;
    const geom = new THREE.TubeGeometry(curve, tubularSegs, radius, radialSegs, false);
    const mesh = new THREE.Mesh(geom, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;

    if (options.addFlanges || options.addBands) {
      const group = new THREE.Group();
      group.add(mesh);
      const up = new THREE.Vector3(0, 1, 0);
      if (options.addFlanges) {
        const flangeTs = Array.isArray(options.addFlanges) ? options.addFlanges : [0.02, 0.98];
        for (const u of flangeTs) {
          const p = curve.getPointAt(u);
          const t = curve.getTangentAt(u).normalize();
          const fl = Geo.createFlange(radius * 1.42, radius * 0.95, radius * 0.42, 10, Materials.cache.steelLight, Materials.cache.steelDark);
          fl.position.copy(p);
          fl.quaternion.setFromUnitVectors(up, t);
          group.add(fl);
        }
      }
      if (options.addBands) {
        const bandGeo = new THREE.CylinderGeometry(radius * 1.09, radius * 1.09, radius * 0.32, 18);
        const count = options.bandCount || 4;
        for (let i = 1; i <= count; i++) {
          const u = i / (count + 1);
          const p = curve.getPointAt(u);
          const t = curve.getTangentAt(u).normalize();
          const b = new THREE.Mesh(bandGeo, Materials.cache.steelDark);
          b.position.copy(p);
          b.quaternion.setFromUnitVectors(up, t);
          group.add(b);
        }
      }
      return { mesh: group, pipeMesh: mesh, curve };
    }
    return { mesh, curve };
  },

  /* Create an animated streamlined hydrodynamic flow stream along a 3D CatmullRom curve */
  createFlowStream(curve, options) {
    const {
      count = 10,
      color = 0xff5522,
      radius = 0.24,
      speed = 0.22,
      circuit = 'primary'
    } = options;

    const group = new THREE.Group();
    group.userData.isFlowGroup = true;

    // Smooth streamlined teardrop-chevron dart profile (aligned along +Z)
    const dartPts = [
      new THREE.Vector2(0.001, -radius * 1.35),
      new THREE.Vector2(radius * 0.58, -radius * 0.95),
      new THREE.Vector2(radius * 0.92, -radius * 0.25),
      new THREE.Vector2(radius * 0.85, radius * 0.35),
      new THREE.Vector2(radius * 0.42, radius * 1.05),
      new THREE.Vector2(0.001, radius * 1.65)
    ];
    const dartGeo = new THREE.LatheGeometry(dartPts, 10);
    dartGeo.rotateX(Math.PI / 2);

    const mat = new THREE.MeshStandardMaterial({
      color: color,
      emissive: color,
      emissiveIntensity: 0.65,
      roughness: 0.2,
      metalness: 0.15
    });

    const particles = [];
    for (let i = 0; i < count; i++) {
      const m = new THREE.Mesh(dartGeo, mat);
      m.userData.noShadow = true;
      group.add(m);
      particles.push({ mesh: m, offset: i / count });
    }

    return {
      group,
      curve,
      particles,
      speed,
      circuit,
      phase: 0
    };
  },

  /* Create a precision hollow bolted ring flange with raised face & hex stud nuts */
  createFlange(outerR, innerR, height, boltCount, mat, boltMat) {
    const g = new THREE.Group();
    const rIn = Math.max(0.05, Math.min(innerR, outerR * 0.82));
    const halfH = height * 0.5;
    const rimMid = rIn + (outerR - rIn) * 0.35;

    // Hollow machined flange profile with weld-neck bevel & raised gasket face
    const profile = [
      new THREE.Vector2(rIn, -halfH * 1.35),
      new THREE.Vector2(rimMid, -halfH * 1.35),
      new THREE.Vector2(rimMid + (outerR - rimMid) * 0.25, -halfH),
      new THREE.Vector2(outerR, -halfH),
      new THREE.Vector2(outerR, halfH),
      new THREE.Vector2(rimMid, halfH),
      new THREE.Vector2(rimMid, halfH * 1.15),
      new THREE.Vector2(rIn, halfH * 1.15),
      new THREE.Vector2(rIn, -halfH * 1.35)
    ];
    const ring = new THREE.Mesh(new THREE.LatheGeometry(profile, 24), mat || Materials.cache.steelLight);
    g.add(ring);

    if (boltCount > 0) {
      const boltR = (rimMid + outerR) * 0.52;
      const studRad = Math.min((outerR - rIn) * 0.22, (Math.PI * 2 * boltR) / (boltCount * 3.1));
      // Hex nut + protruding stud
      const studGeo = new THREE.CylinderGeometry(studRad * 0.68, studRad * 0.68, height * 1.85, 6);
      const nutGeo = new THREE.CylinderGeometry(studRad * 1.15, studRad * 1.15, height * 0.55, 6);
      const bMat = boltMat || Materials.cache.steelDark;
      const studInst = new THREE.InstancedMesh(studGeo, bMat, boltCount);
      const nutTopInst = new THREE.InstancedMesh(nutGeo, Materials.cache.chrome, boltCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < boltCount; i++) {
        const a = (i / boltCount) * Math.PI * 2;
        const bx = Math.cos(a) * boltR;
        const bz = Math.sin(a) * boltR;
        dummy.position.set(bx, 0, bz);
        dummy.rotation.set(0, a, 0);
        dummy.updateMatrix();
        studInst.setMatrixAt(i, dummy.matrix);

        dummy.position.set(bx, halfH + height * 0.24, bz);
        dummy.updateMatrix();
        nutTopInst.setMatrixAt(i, dummy.matrix);
      }
      g.add(studInst, nutTopInst);
    }
    return g;
  },

  /* Create a bolted circular pressure vessel inspection manway */
  createManway(radius, neckLen, mat, boltMat) {
    const g = new THREE.Group();
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.78, radius * 0.85, neckLen, 24), mat || Materials.cache.steelForged);
    neck.position.y = neckLen * 0.5;
    g.add(neck);
    const flange = Geo.createFlange(radius, radius * 0.65, radius * 0.24, 12, Materials.cache.steelLight, boltMat);
    flange.position.y = neckLen;
    g.add(flange);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.82, 24, 10, 0, Math.PI * 2, 0, Math.PI * 0.42), Materials.cache.steelLight);
    cap.scale.set(1, 0.45, 1);
    cap.position.y = neckLen + radius * 0.04;
    g.add(cap);
    return g;
  },

  /* Create an industrial flanged handwheel valve */
  createValve(scale = 1, bodyMat = null, wheelMat = null) {
    const g = new THREE.Group();
    const M = Materials.cache;
    const bMat = bodyMat || M.steelForged;
    const wMat = wheelMat || M.hazardRed;

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), bMat);
    const pipeH = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 1.2, 16), bMat);
    pipeH.rotation.z = Math.PI / 2;
    const fL = Geo.createFlange(0.44, 0.26, 0.12, 6, M.steelLight, M.steelDark);
    fL.rotation.z = Math.PI / 2; fL.position.x = -0.58;
    const fR = fL.clone(); fR.position.x = 0.58;

    const bonnet = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.65, 16), bMat);
    bonnet.position.y = 0.52;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.72, 12), M.chrome);
    stem.position.y = 1.05;

    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 10, 24), wMat);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.y = 1.38;
    for (let s = 0; s < 3; s++) {
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.82, 8), wMat);
      sp.rotation.z = Math.PI / 2;
      sp.rotation.y = (s / 3) * Math.PI;
      sp.position.y = 1.38;
      g.add(sp);
    }
    g.add(body, pipeH, fL, fR, bonnet, stem, wheel);
    g.scale.setScalar(scale);
    return g;
  },

  /* Create a lofted, tapered, cambered & twisted 3D turbine airfoil blade BufferGeometry */
  createTwistedBladeGeometry(bladeLen, rootChord, tipChord, twistRad) {
    const spanSegs = 7;
    const ringPts = 10;
    const positions = [];
    const uvs = [];
    const indices = [];

    for (let s = 0; s <= spanSegs; s++) {
      const v = s / spanSegs;
      const y = (v - 0.5) * bladeLen;
      const chord = rootChord * (1 - v) + tipChord * v;
      const thick = chord * (0.20 * (1 - v * 0.45));
      const angle = -0.35 + v * twistRad;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      for (let i = 0; i < ringPts; i++) {
        const u = i / ringPts;
        const theta = u * Math.PI * 2;
        const lx = Math.cos(theta) * (chord * 0.5);
        // Cambered airfoil cross-section
        const camber = 0.12 * chord * (1 - Math.cos(theta) * Math.cos(theta));
        const lz = Math.sin(theta) * (thick * 0.5) + camber;
        // Rotate by twist angle around radial Y axis
        const wx = lx * cosA - lz * sinA;
        const wz = lx * sinA + lz * cosA;
        positions.push(wx, y, wz);
        uvs.push(u, v);
      }
    }

    for (let s = 0; s < spanSegs; s++) {
      for (let i = 0; i < ringPts; i++) {
        const nextI = (i + 1) % ringPts;
        const a = s * ringPts + i;
        const b = s * ringPts + nextI;
        const c = (s + 1) * ringPts + nextI;
        const d = (s + 1) * ringPts + i;
        indices.push(a, b, c, a, c, d);
      }
    }

    // Tip cap
    const tipStart = spanSegs * ringPts;
    for (let i = 1; i < ringPts - 1; i++) {
      indices.push(tipStart, tipStart + i, tipStart + i + 1);
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    return geom;
  },

  /* Precision bladed turbine rotor wheel disk with twisted airfoil blades & shroud band */
  createBladedDisk(hubR, bladeLen, bladeCount, thickness, matHub, matBlade, addShroud = true) {
    const disk = new THREE.Group();

    // Stepped forged rotor wheel disk profile
    const webR = hubR * 0.72;
    const rimR = hubR;
    const halfT = thickness * 0.5;
    const diskProf = [
      new THREE.Vector2(0.08, -halfT * 1.15),
      new THREE.Vector2(webR, -halfT * 1.15),
      new THREE.Vector2(webR + (rimR - webR) * 0.25, -halfT * 0.65),
      new THREE.Vector2(rimR * 0.92, -halfT * 0.65),
      new THREE.Vector2(rimR, -halfT),
      new THREE.Vector2(rimR, halfT),
      new THREE.Vector2(rimR * 0.92, halfT * 0.65),
      new THREE.Vector2(webR + (rimR - webR) * 0.25, halfT * 0.65),
      new THREE.Vector2(webR, halfT * 1.15),
      new THREE.Vector2(0.08, halfT * 1.15)
    ];
    const hub = new THREE.Mesh(new THREE.LatheGeometry(diskProf, 36), matHub);
    hub.rotation.z = Math.PI / 2;
    disk.add(hub);

    const rootChord = Math.max(thickness * 0.78, bladeLen * 0.24);
    const tipChord = rootChord * 0.64;
    const twist = bladeLen > 1.1 ? 0.78 : 0.42;
    const bladeGeo = Geo.createTwistedBladeGeometry(bladeLen, rootChord, tipChord, twist);
    const inst = new THREE.InstancedMesh(bladeGeo, matBlade, bladeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < bladeCount; i++) {
      const a = (i / bladeCount) * Math.PI * 2;
      const r = hubR + bladeLen * 0.48;
      dummy.position.set(0, Math.cos(a) * r, Math.sin(a) * r);
      dummy.rotation.set(a, 0, 0);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    disk.add(inst);

    if (addShroud) {
      const shroudR = hubR + bladeLen * 0.98;
      const shroud = new THREE.Mesh(
        new THREE.CylinderGeometry(shroudR, shroudR, thickness * 0.52, 40, 1, true),
        matBlade
      );
      shroud.rotation.z = Math.PI / 2;
      disk.add(shroud);
    }
    return disk;
  },

  /* Reusable high-detail compact RPV for Plant & Reactor Building scenes */
  buildCompactRPV(scale = 1) {
    const g = new THREE.Group();
    const M = Materials.cache;

    // Thick cutaway vessel shell (lower dome + cylinder)
    const outerPts = [
      ...Geo.makeDomePts(1.45, 1.45, 1.15, 10, false),
      [1.45, 4.75]
    ];
    const innerPts = Geo.offsetProfileInward(outerPts, 0.20);
    const vesselShell = Geo.createThickCutawayLathe(
      outerPts, innerPts, 36, Math.PI * 0.25, Math.PI * 1.5,
      M.steelForged, M.steelLight, M.metalCut, true
    );
    g.add(vesselShell);

    // Main bolted flange & closure head
    const flange = Geo.createFlange(1.72, 1.24, 0.36, 20, M.steelLight, M.steelDark);
    flange.position.y = 4.90;
    g.add(flange);

    const head = new THREE.Mesh(
      new THREE.LatheGeometry(Geo.makeDomePts(1.45, 5.05, 1.15, 12, true).map(([r, y]) => new THREE.Vector2(r, y)), 36),
      M.steelForged
    );
    g.add(head);

    // CRDM drive housings + cooling shroud ring
    const crdmGeo = new THREE.CylinderGeometry(0.075, 0.085, 1.45, 12);
    const crdmInst = new THREE.InstancedMesh(crdmGeo, M.steelDark, 9);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let ix = -1; ix <= 1; ix++) {
      for (let iz = -1; iz <= 1; iz++) {
        dummy.position.set(ix * 0.40, 6.45 - (ix * ix + iz * iz) * 0.08, iz * 0.40);
        dummy.updateMatrix();
        crdmInst.setMatrixAt(idx++, dummy.matrix);
      }
    }
    g.add(crdmInst);

    // Internal Core Barrel & Cherenkov Shader Glow
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(1.02, 1.02, 2.7, 28, 1, true, Math.PI * 0.32, Math.PI * 1.45),
      M.steelLight
    );
    barrel.position.y = 2.35;
    g.add(barrel);

    const coreMat = Materials.createCherenkovMaterial();
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.90, 0.90, 2.15, 24), coreMat);
    core.position.y = 2.15;
    core.userData.isCoreGlow = true;
    core.userData.skipHighlight = true;
    core.userData.noShadow = true;
    g.add(core);

    // Movable control rods inside
    const rods = new THREE.Group();
    rods.position.y = 3.5;
    rods.userData.isControlRodGroup = true;
    rods.userData.rodMinY = 2.25;
    rods.userData.rodMaxY = 4.15;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.9, 10), M.controlRod);
      r.position.set(Math.cos(a) * 0.42, 0, Math.sin(a) * 0.42);
      rods.add(r);
    }
    g.add(rods);

    g.scale.setScalar(scale);
    return g;
  },

  /* Reusable high-detail compact Steam Generator */
  buildCompactSG(scale = 1) {
    const g = new THREE.Group();
    const M = Materials.cache;

    const outerPts = [
      ...Geo.makeDomePts(1.15, 1.15, 1.05, 10, false),
      [1.15, 5.9],
      [1.52, 7.0],
      [1.52, 9.2],
      ...Geo.makeDomePts(1.52, 9.2, 1.25, 10, true)
    ];
    const innerPts = Geo.offsetProfileInward(outerPts, 0.14);
    const sgShell = Geo.createThickCutawayLathe(
      outerPts, innerPts, 36, Math.PI * 0.28, Math.PI * 1.44,
      M.steelLight, M.steelForged, M.metalCut, true
    );
    g.add(sgShell);

    // Forged tubesheet + divider plate
    const ts = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.06, 0.26, 28), M.steelDark);
    ts.position.y = 1.3;
    const div = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.0, 1.85), M.steelDark);
    div.position.y = 0.72;
    g.add(ts, div);

    // Multi-row inverted U-tubes visible inside cutaway
    for (let i = 0; i < 5; i++) {
      const r = 0.18 + i * 0.18;
      const pts = [
        [-r, 1.4, 0], [-r, 4.5 + i * 0.22, 0], [0, 5.0 + i * 0.26, 0], [r, 4.5 + i * 0.22, 0], [r, 1.4, 0]
      ];
      const tubeMat = i < 3 ? M.pipeHot : M.pipeCold;
      const p = Geo.createPipe(pts, 0.048, tubeMat, 22, { radialSegs: 12 });
      g.add(p.mesh);
    }

    // Top steam outlet nozzle + flange
    const stmNoz = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.7, 18), M.pipeSteam);
    stmNoz.position.y = 10.65;
    const stmFl = Geo.createFlange(0.48, 0.3, 0.16, 8, M.steelLight, M.steelDark);
    stmFl.position.y = 10.95;
    g.add(stmNoz, stmFl);

    g.scale.setScalar(scale);
    return g;
  },

  /* Reusable high-detail compact Pressurizer */
  buildCompactPressurizer(scale = 1) {
    const g = new THREE.Group();
    const M = Materials.cache;

    const outerPts = [
      ...Geo.makeDomePts(0.78, 0.85, 0.72, 10, false),
      [0.78, 5.1],
      ...Geo.makeDomePts(0.78, 5.1, 0.72, 10, true)
    ];
    const innerPts = Geo.offsetProfileInward(outerPts, 0.12);
    const pzrShell = Geo.createThickCutawayLathe(
      outerPts, innerPts, 32, Math.PI * 0.25, Math.PI * 1.5,
      M.steelForged, M.steelLight, M.metalCut, true
    );
    g.add(pzrShell);

    // Water & steam volumes
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 2.6, 24), M.waterPrimary);
    water.position.y = 2.1;
    water.userData.skipHighlight = true;
    g.add(water);

    // Bank of glowing bottom heaters
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const hRod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.05, 10), M.heaterGlow);
      hRod.position.set(Math.cos(a) * 0.28, 1.25, Math.sin(a) * 0.28);
      hRod.userData.isHeaterGlow = true;
      g.add(hRod);
    }

    // Top relief valves + spray manifold
    for (const vx of [-0.25, 0.25]) {
      const v = Geo.createValve(0.32, M.brass, M.hazardRed);
      v.position.set(vx, 6.05, 0);
      g.add(v);
    }

    g.scale.setScalar(scale);
    return g;
  },

  /* Reusable high-detail compact Reactor Coolant Pump */
  buildCompactRCP(scale = 1) {
    const g = new THREE.Group();
    const M = Materials.cache;

    // Volute casing + bolted flange
    const volute = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.82, 1.15, 28), M.steelForged);
    volute.position.y = 0.75;
    const fl = Geo.createFlange(1.02, 0.55, 0.2, 12, M.steelLight, M.steelDark);
    fl.position.y = 1.38;
    g.add(volute, fl);

    // Thermal barrier & seal spool
    const barrier = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.60, 0.55, 22), M.copper);
    barrier.position.y = 1.72;
    const spool = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.54, 0.9, 20), M.steelLight);
    spool.position.y = 2.4;
    g.add(barrier, spool);

    // Motor stand struts
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.2, 0.12), M.steelDark);
      strut.position.set(Math.cos(a) * 0.56, 2.25, Math.sin(a) * 0.56);
      g.add(strut);
    }

    // Ribbed vertical induction motor
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.80, 0.80, 2.05, 28), M.turbineBlue);
    motor.position.y = 3.8;
    g.add(motor);
    for (let r = 0; r < 3; r++) {
      const rib = new THREE.Mesh(new THREE.TorusGeometry(0.81, 0.045, 8, 28), M.steelDark);
      rib.rotation.x = Math.PI / 2;
      rib.position.y = 3.15 + r * 0.65;
      g.add(rib);
    }

    // Spinning flywheel cap
    const flywheel = new THREE.Group();
    flywheel.position.y = 5.02;
    flywheel.userData.spinAxis = 'y';
    flywheel.userData.spinType = 'pump';
    const fwDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.24, 28), M.steelDark);
    const fwRim = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.06, 10, 28), M.chrome);
    fwRim.rotation.x = Math.PI / 2;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.26, 0.14), M.craneYellow);
    flywheel.add(fwDisk, fwRim, spoke);
    g.add(flywheel);

    g.scale.setScalar(scale);
    return g;
  },

  /* Create soft billowing atmospheric water-vapor cloud sprites for Cooling Towers */
  createVaporPlume(originY, topRadius, count = 46, scaleFactor = 1) {
    const group = new THREE.Group();
    const tex = Materials.vaporSpriteTex;
    const puffs = [];
    for (let i = 0; i < count; i++) {
      const mat = new THREE.SpriteMaterial({
        map: tex,
        color: 0xffffff,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
        fog: false
      });
      const sp = new THREE.Sprite(mat);
      sp.userData.noShadow = true;
      const phase = i / count;
      const angle = Math.random() * Math.PI * 2;
      const radial = Math.random() * topRadius * 0.62;
      group.add(sp);
      puffs.push({
        mesh: sp,
        mat,
        phase,
        angle,
        radial,
        rotSpeed: (Math.random() - 0.5) * 0.35,
        driftX: 0.45 + Math.random() * 0.65,
        driftZ: (Math.random() - 0.5) * 0.45,
        baseScale: (3.2 + Math.random() * 2.4) * scaleFactor
      });
    }
    return {
      type: 'plume',
      group,
      puffs,
      originY,
      height: 17 * scaleFactor,
      speed: 0.12
    };
  }
};

export function makeStandardViewpoints(center, dist) {
  const [cx, cy, cz] = center;
  return [
    { id: 'iso', name: 'Isometric View', pos: [cx + dist * 0.78, cy + dist * 0.55, cz + dist * 0.85], target: [cx, cy, cz] },
    { id: 'front', name: 'Front Cutaway', pos: [cx, cy + dist * 0.12, cz + dist * 1.25], target: [cx, cy, cz] },
    { id: 'side', name: 'Side Profile', pos: [cx + dist * 1.25, cy + dist * 0.15, cz + dist * 0.08], target: [cx, cy, cz] },
    { id: 'top', name: 'Top Plan View', pos: [cx, cy + dist * 1.35, cz + dist * 0.25], target: [cx, cy, cz] }
  ];
}
