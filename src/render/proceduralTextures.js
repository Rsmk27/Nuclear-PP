import * as THREE from 'three';

function createSeededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function hash2D(ix, iy, seed = 1337) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

function valueNoise2D(x, y, periodX = 16, periodY = 16, seed = 1337) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);

  const wx0 = ((x0 % periodX) + periodX) % periodX;
  const wy0 = ((y0 % periodY) + periodY) % periodY;
  const wx1 = (wx0 + 1) % periodX;
  const wy1 = (wy0 + 1) % periodY;

  const a = hash2D(wx0, wy0, seed);
  const b = hash2D(wx1, wy0, seed);
  const c = hash2D(wx0, wy1, seed);
  const d = hash2D(wx1, wy1, seed);

  return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
}

function fbm2D(x, y, period, octaves = 4, seed = 1337) {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  let norm = 0;
  for (let i = 0; i < octaves; i++) {
    val += amp * valueNoise2D(x * freq, y * freq, period * freq, period * freq, seed + i * 97);
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return val / norm;
}

export function configureTex(canvas, repX = 1, repY = 1, isColor = true, maxAnisotropy = 4, textures = null) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repX, repY);
  tex.anisotropy = maxAnisotropy;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  if (textures) textures.push(tex);
  return tex;
}

export function heightToNormalTex(heightCanvas, strength = 1.6, repX = 1, repY = 1, maxAnisotropy = 4, textures = null) {
  const w = heightCanvas.width;
  const h = heightCanvas.height;
  const src = heightCanvas.getContext('2d').getImageData(0, 0, w, h).data;
  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const ctx = outCanvas.getContext('2d');
  const img = ctx.createImageData(w, h);
  const dst = img.data;

  const lum = (x, y) => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    return src[(wy * w + wx) * 4] / 255.0;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const tl = lum(x - 1, y - 1), t = lum(x, y - 1), tr = lum(x + 1, y - 1);
      const l = lum(x - 1, y), r = lum(x + 1, y);
      const bl = lum(x - 1, y + 1), b = lum(x, y + 1), br = lum(x + 1, y + 1);
      const dx = (tr + 2 * r + br) - (tl + 2 * l + bl);
      const dy = (bl + 2 * b + br) - (tl + 2 * t + tr);
      let nx = -dx * strength;
      let ny = -dy * strength;
      let nz = 1.0;
      const invLen = 1.0 / Math.hypot(nx, ny, nz);
      nx *= invLen;
      ny *= invLen;
      nz *= invLen;
      const idx = (y * w + x) * 4;
      dst[idx] = Math.round((nx * 0.5 + 0.5) * 255);
      dst[idx + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      dst[idx + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return configureTex(outCanvas, repX, repY, false, maxAnisotropy, textures);
}

/**
 * Code-generated Wood Grain PBR maps (industrial maintenance timber deck planking)
 */
export function createWoodGrainMaps(size = 256, repX = 3, repY = 3, maxAnisotropy = 4, textures = null) {
  const c = document.createElement('canvas');
  const h = document.createElement('canvas');
  const r = document.createElement('canvas');
  c.width = c.height = h.width = h.height = r.width = r.height = size;

  const cCtx = c.getContext('2d');
  const hCtx = h.getContext('2d');
  const rCtx = r.getContext('2d');
  const cImg = cCtx.createImageData(size, size);
  const hImg = hCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);

  const plankCount = 4;
  const plankH = size / plankCount;

  for (let y = 0; y < size; y++) {
    const plankIdx = Math.floor(y / plankH);
    const localY = y % plankH;
    const seamDist = Math.min(localY, plankH - localY);
    const plankTint = 0.88 + hash2D(plankIdx, 7, 401) * 0.22;
    const offsetU = hash2D(plankIdx, 19, 401) * 8.0;

    for (let x = 0; x < size; x++) {
      const u = (x / size) * 6.0 + offsetU;
      const v = (y / size) * 18.0;
      const warp = fbm2D(u * 0.7, v * 0.4, 16, 3, 211) * 2.4;
      const rings = Math.sin((v * 2.2 + warp * 4.5 + plankIdx * 1.7) * Math.PI);
      const fiber = fbm2D(u * 4.0, v * 0.6, 32, 3, 509);
      const grain = 0.5 + 0.35 * rings + 0.15 * (fiber - 0.5);

      const seamMask = seamDist < 2.2 ? (seamDist / 2.2) * 0.45 : 1.0;
      const idx = (y * size + x) * 4;

      const baseR = (132 + grain * 44) * plankTint * seamMask;
      const baseG = (96 + grain * 34) * plankTint * seamMask;
      const baseB = (62 + grain * 22) * plankTint * seamMask;

      cImg.data[idx] = Math.min(255, Math.max(0, Math.round(baseR)));
      cImg.data[idx + 1] = Math.min(255, Math.max(0, Math.round(baseG)));
      cImg.data[idx + 2] = Math.min(255, Math.max(0, Math.round(baseB)));
      cImg.data[idx + 3] = 255;

      const hVal = Math.round(Math.min(255, Math.max(0, (90 + grain * 120) * seamMask)));
      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = hVal;
      hImg.data[idx + 3] = 255;

      const roughVal = Math.round(Math.min(255, Math.max(120, 218 - grain * 48 + (1 - seamMask) * 35)));
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = roughVal;
      rImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  hCtx.putImageData(hImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  // Bolt / nail heads along plank ends
  cCtx.fillStyle = '#3d362f';
  hCtx.fillStyle = '#353535';
  for (let p = 0; p < plankCount; p++) {
    const py = p * plankH + plankH * 0.5;
    const jointX = ((p * 67 + 24) % size);
    for (const bx of [jointX, (jointX + 10) % size]) {
      cCtx.beginPath(); cCtx.arc(bx, py - 8, 2, 0, Math.PI * 2); cCtx.fill();
      cCtx.beginPath(); cCtx.arc(bx, py + 8, 2, 0, Math.PI * 2); cCtx.fill();
      hCtx.beginPath(); hCtx.arc(bx, py - 8, 2, 0, Math.PI * 2); hCtx.fill();
      hCtx.beginPath(); hCtx.arc(bx, py + 8, 2, 0, Math.PI * 2); hCtx.fill();
    }
  }

  return {
    name: 'woodGrain',
    size,
    map: configureTex(c, repX, repY, true, maxAnisotropy, textures),
    normalMap: heightToNormalTex(h, 1.9, repX, repY, maxAnisotropy, textures),
    roughnessMap: configureTex(r, repX, repY, false, maxAnisotropy, textures)
  };
}

/**
 * Code-generated Furrowed Bark PBR maps (for fractal verge trees)
 */
export function createBarkMaps(size = 256, repX = 2, repY = 3, maxAnisotropy = 4, textures = null) {
  const c = document.createElement('canvas');
  const h = document.createElement('canvas');
  const r = document.createElement('canvas');
  c.width = c.height = h.width = h.height = r.width = r.height = size;

  const cCtx = c.getContext('2d');
  const hCtx = h.getContext('2d');
  const rCtx = r.getContext('2d');
  const cImg = cCtx.createImageData(size, size);
  const hImg = hCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * 14.0;
      const v = (y / size) * 5.0;
      const warp = fbm2D(u * 0.6, v * 0.8, 16, 3, 701) * 1.8;
      const furrow = Math.abs(Math.sin((u + warp) * Math.PI * 1.3));
      const detail = fbm2D(u * 2.5, v * 3.0, 32, 4, 911);
      const ridge = Math.pow(furrow, 0.72) * 0.7 + detail * 0.3;

      const idx = (y * size + x) * 4;
      cImg.data[idx] = Math.round(58 + ridge * 56);
      cImg.data[idx + 1] = Math.round(44 + ridge * 44);
      cImg.data[idx + 2] = Math.round(32 + ridge * 32);
      cImg.data[idx + 3] = 255;

      const hv = Math.round(45 + ridge * 195);
      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = hv;
      hImg.data[idx + 3] = 255;

      const rv = Math.round(235 - ridge * 40);
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  hCtx.putImageData(hImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  return {
    name: 'bark',
    size,
    map: configureTex(c, repX, repY, true, maxAnisotropy, textures),
    normalMap: heightToNormalTex(h, 2.5, repX, repY, maxAnisotropy, textures),
    roughnessMap: configureTex(r, repX, repY, false, maxAnisotropy, textures)
  };
}

/**
 * Code-generated Organic Moss PBR maps (for damp embankments, basin rim & verge curbs)
 */
export function createMossMaps(size = 256, repX = 3, repY = 3, maxAnisotropy = 4, textures = null) {
  const c = document.createElement('canvas');
  const h = document.createElement('canvas');
  const r = document.createElement('canvas');
  c.width = c.height = h.width = h.height = r.width = r.height = size;

  const cCtx = c.getContext('2d');
  const hCtx = h.getContext('2d');
  const rCtx = r.getContext('2d');
  const cImg = cCtx.createImageData(size, size);
  const hImg = hCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = (x / size) * 8.0;
      const v = (y / size) * 8.0;
      const clump = fbm2D(u, v, 8, 4, 1201);
      const micro = fbm2D(u * 4.0, v * 4.0, 32, 3, 1409);
      const tuft = clamp01(clump * 0.65 + micro * 0.35);

      const idx = (y * size + x) * 4;
      cImg.data[idx] = Math.round(48 + tuft * 52);
      cImg.data[idx + 1] = Math.round(86 + tuft * 68);
      cImg.data[idx + 2] = Math.round(38 + tuft * 30);
      cImg.data[idx + 3] = 255;

      const hv = Math.round(60 + tuft * 185);
      hImg.data[idx] = hImg.data[idx + 1] = hImg.data[idx + 2] = hv;
      hImg.data[idx + 3] = 255;

      const rv = Math.round(245 - tuft * 30);
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  hCtx.putImageData(hImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  return {
    name: 'moss',
    size,
    map: configureTex(c, repX, repY, true, maxAnisotropy, textures),
    normalMap: heightToNormalTex(h, 2.2, repX, repY, maxAnisotropy, textures),
    roughnessMap: configureTex(r, repX, repY, false, maxAnisotropy, textures)
  };
}

/**
 * Code-generated Rock Fracture / Strata Crack Maps for Displacement Mapping on perimeter embankments
 */
export function createRockCrackMaps(size = 256, repX = 4, repY = 1, maxAnisotropy = 4, textures = null) {
  const c = document.createElement('canvas');
  const d = document.createElement('canvas');
  const r = document.createElement('canvas');
  const ao = document.createElement('canvas');
  c.width = c.height = d.width = d.height = r.width = r.height = ao.width = ao.height = size;

  const cCtx = c.getContext('2d');
  const dCtx = d.getContext('2d');
  const rCtx = r.getContext('2d');
  const aoCtx = ao.getContext('2d');

  const cImg = cCtx.createImageData(size, size);
  const dImg = dCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);
  const aoImg = aoCtx.createImageData(size, size);

  // Build deterministic Voronoi cell sites for realistic fractured rock joints
  const grid = 6;
  const sites = [];
  for (let gy = 0; gy < grid; gy++) {
    for (let gx = 0; gx < grid; gx++) {
      sites.push({
        x: gx + 0.18 + hash2D(gx, gy, 307) * 0.64,
        y: gy + 0.18 + hash2D(gx, gy, 613) * 0.64
      });
    }
  }

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const fx = (x / size) * grid;
      const fy = (y / size) * grid;
      const warpX = (fbm2D(fx * 1.4, fy * 1.4, 8, 3, 881) - 0.5) * 0.52;
      const warpY = (fbm2D(fx * 1.4 + 3.1, fy * 1.4 + 1.7, 8, 3, 997) - 0.5) * 0.52;
      const wx = ((fx + warpX) % grid + grid) % grid;
      const wy = ((fy + warpY) % grid + grid) % grid;

      let d1 = 999;
      let d2 = 999;
      const gx0 = Math.floor(wx);
      const gy0 = Math.floor(wy);

      for (let oy = -1; oy <= 1; oy++) {
        for (let ox = -1; ox <= 1; ox++) {
          const ngx = ((gx0 + ox) % grid + grid) % grid;
          const ngy = ((gy0 + oy) % grid + grid) % grid;
          const s = sites[ngy * grid + ngx];
          let dx = s.x - wx;
          let dy = s.y - wy;
          if (dx > grid * 0.5) dx -= grid;
          if (dx < -grid * 0.5) dx += grid;
          if (dy > grid * 0.5) dy -= grid;
          if (dy < -grid * 0.5) dy += grid;
          const dist = Math.hypot(dx, dy);
          if (dist < d1) {
            d2 = d1;
            d1 = dist;
          } else if (dist < d2) {
            d2 = dist;
          }
        }
      }

      const edgeDist = clamp01((d2 - d1) * 2.2);
      const crack = Math.pow(edgeDist, 0.58);
      const strata = 0.5 + 0.5 * Math.sin((fy * 3.8 + warpY * 3.2) * Math.PI);
      const grain = fbm2D(fx * 3.0, fy * 3.0, 16, 4, 433);
      const height = clamp01(crack * 0.72 + strata * 0.16 + grain * 0.12);

      // Subtle mossy staining near bottom & damp cracks
      const mossMask = clamp01((1.0 - edgeDist) * 0.35 + (y / size > 0.68 ? (y / size - 0.68) * 1.4 : 0) * grain);
      const rockR = 112 + height * 54 - mossMask * 34;
      const rockG = 116 + height * 52 + mossMask * 12;
      const rockB = 122 + height * 46 - mossMask * 42;

      const idx = (y * size + x) * 4;
      cImg.data[idx] = Math.round(clamp01(rockR / 255) * 255);
      cImg.data[idx + 1] = Math.round(clamp01(rockG / 255) * 255);
      cImg.data[idx + 2] = Math.round(clamp01(rockB / 255) * 255);
      cImg.data[idx + 3] = 255;

      const dv = Math.round(height * 255);
      dImg.data[idx] = dImg.data[idx + 1] = dImg.data[idx + 2] = dv;
      dImg.data[idx + 3] = 255;

      const rv = Math.round(238 - height * 36);
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;

      const aov = Math.round((0.35 + 0.65 * crack) * 255);
      aoImg.data[idx] = aoImg.data[idx + 1] = aoImg.data[idx + 2] = aov;
      aoImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  dCtx.putImageData(dImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  aoCtx.putImageData(aoImg, 0, 0);

  return {
    name: 'rockCrack',
    size,
    map: configureTex(c, repX, repY, true, maxAnisotropy, textures),
    displacementMap: configureTex(d, repX, repY, false, maxAnisotropy, textures),
    normalMap: heightToNormalTex(d, 2.8, repX, repY, maxAnisotropy, textures),
    roughnessMap: configureTex(r, repX, repY, false, maxAnisotropy, textures),
    aoMap: configureTex(ao, repX, repY, false, maxAnisotropy, textures)
  };
}

/**
 * Code-generated structural crevice AO map for concrete pads, walls & foundations
 */
export function createCreviceAOMap(size = 128, repX = 1, repY = 1, maxAnisotropy = 4, textures = null) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    const v = y / (size - 1);
    const edgeV = Math.min(v, 1 - v);
    const seamDark = edgeV < 0.08 ? 0.62 + (edgeV / 0.08) * 0.38 : 1.0;
    for (let x = 0; x < size; x++) {
      const u = x / (size - 1);
      const edgeU = Math.min(u, 1 - u);
      const seamU = edgeU < 0.06 ? 0.72 + (edgeU / 0.06) * 0.28 : 1.0;
      const n = 0.88 + 0.12 * fbm2D(u * 6, v * 6, 8, 3, 557);
      const val = Math.round(clamp01(seamDark * seamU * n) * 255);
      const idx = (y * size + x) * 4;
      img.data[idx] = img.data[idx + 1] = img.data[idx + 2] = val;
      img.data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return configureTex(c, repX, repY, false, maxAnisotropy, textures);
}

/**
 * Code-generated RGBA Alpha-Masked Foliage Cutout Textures ('leaf' | 'fern' | 'vine')
 */
export function createFoliageCardTexture(kind = 'leaf', size = 256, textures = null) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const rand = createSeededRandom(kind === 'fern' ? 9182 : kind === 'vine' ? 4421 : 7319);

  if (kind === 'leaf') {
    // Cluster of crisp tree leaves & twigs for alphaTest: 0.5 tree canopy cards
    ctx.strokeStyle = '#3b2e22';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(size * 0.5, size * 0.96);
    ctx.quadraticCurveTo(size * 0.48, size * 0.55, size * 0.52, size * 0.14);
    ctx.stroke();

    const drawLeaf = (cx, cy, rx, ry, rot, hueShift) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      const grad = ctx.createLinearGradient(-rx, 0, rx, 0);
      grad.addColorStop(0, `rgb(${44 + hueShift}, ${98 + hueShift}, 42)`);
      grad.addColorStop(0.5, `rgb(${74 + hueShift}, ${136 + hueShift}, 56)`);
      grad.addColorStop(1, `rgb(${52 + hueShift}, ${112 + hueShift}, 46)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -ry);
      ctx.bezierCurveTo(rx * 0.9, -ry * 0.45, rx * 0.9, ry * 0.45, 0, ry);
      ctx.bezierCurveTo(-rx * 0.9, ry * 0.45, -rx * 0.9, -ry * 0.45, 0, -ry);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(130, 175, 92, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -ry * 0.85);
      ctx.lineTo(0, ry * 0.85);
      ctx.stroke();
      ctx.restore();
    };

    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2 + (rand() - 0.5) * 0.3;
      const dist = (0.14 + rand() * 0.28) * size;
      const lx = size * 0.5 + Math.cos(ang) * dist;
      const ly = size * 0.48 + Math.sin(ang) * dist * 0.9;
      drawLeaf(lx, ly, size * (0.07 + rand() * 0.04), size * (0.13 + rand() * 0.06), ang + Math.PI * 0.5, Math.round((rand() - 0.5) * 26));
    }
    drawLeaf(size * 0.5, size * 0.44, size * 0.09, size * 0.16, 0.2, 8);
  } else if (kind === 'fern') {
    // Radiating pinnate fern fronds
    const frondCount = 5;
    for (let f = 0; f < frondCount; f++) {
      const baseAngle = -Math.PI * 0.5 + (f - (frondCount - 1) * 0.5) * 0.36;
      const frondLen = size * (0.76 - Math.abs(f - 2) * 0.08);
      ctx.save();
      ctx.translate(size * 0.5, size * 0.96);
      ctx.rotate(baseAngle + Math.PI * 0.5);

      ctx.strokeStyle = '#3f6e2d';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -frondLen);
      ctx.stroke();

      const pinnae = 12;
      for (let p = 1; p <= pinnae; p++) {
        const t = p / pinnae;
        const py = -frondLen * t;
        const pw = size * 0.14 * Math.sin(t * Math.PI * 0.92);
        const ph = size * 0.032;
        ctx.fillStyle = p % 2 === 0 ? '#4d8a34' : '#5ca13e';
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.ellipse(side * pw * 0.55, py, pw * 0.6, ph, side * -0.25, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  } else {
    // Trailing embankment vines with heart-shaped leaves
    for (let s = 0; s < 3; s++) {
      const sx = size * (0.24 + s * 0.26);
      ctx.strokeStyle = '#3e5c29';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      for (let y = 0; y <= size; y += 16) {
        ctx.lineTo(sx + Math.sin(y * 0.04 + s) * 10, y);
      }
      ctx.stroke();

      for (let k = 0; k < 7; k++) {
        const ly = size * (0.09 + k * 0.12);
        const lx = sx + Math.sin(ly * 0.04 + s) * 10 + (k % 2 === 0 ? 12 : -12);
        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(k % 2 === 0 ? 0.55 : -0.55);
        ctx.fillStyle = k % 2 === 0 ? '#447e31' : '#57963d';
        ctx.beginPath();
        ctx.ellipse(0, 0, size * 0.055, size * 0.085, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  if (textures) textures.push(tex);
  return tex;
}

/**
 * Code-generated 2D RG Flow Map Texture for cooling basin planar reflection water
 * Encodes radial + swirl + outfall channel current vectors in R (u) and G (v)
 */
export function createWaterFlowMap(size = 256, textures = null) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;

  for (let y = 0; y < size; y++) {
    const ny = (y / (size - 1)) * 2 - 1;
    for (let x = 0; x < size; x++) {
      const nx = (x / (size - 1)) * 2 - 1;
      const dist = Math.hypot(nx, ny) || 0.001;

      // Radial outflow from central spray riser + swirl circulation toward cold intake
      const radX = nx / dist;
      const radY = ny / dist;
      const tanX = -ny / dist;
      const tanY = nx / dist;

      // Outfall discharge jet from (-0.55, -0.25) swirling toward (+0.0, +0.75) cold outlet
      const vx = radX * 0.55 + tanX * 0.45;
      const vy = radY * 0.55 + tanY * 0.45;
      const len = Math.hypot(vx, vy) || 1;
      const fx = vx / len;
      const fy = vy / len;

      // Noise perturbation for natural turbulent ripples
      const turb = (fbm2D(x * 0.04, y * 0.04, 16, 3, 271) - 0.5) * 0.25;
      const idx = (y * size + x) * 4;
      d[idx] = Math.round(clamp01(0.5 + (fx + turb) * 0.45) * 255);
      d[idx + 1] = Math.round(clamp01(0.5 + (fy - turb) * 0.45) * 255);
      d[idx + 2] = Math.round(clamp01(1.0 - dist * 0.45) * 255); // B channel = turbulence/foam mask
      d[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  if (textures) textures.push(tex);
  return tex;
}

/**
 * Procedural soft spray/mist droplet sprite texture for GPU particle system
 */
export function createMistDropletTexture(size = 128, textures = null) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const g = ctx.createRadialGradient(size * 0.5, size * 0.5, 0, size * 0.5, size * 0.5, size * 0.48);
  g.addColorStop(0.0, 'rgba(255, 255, 255, 0.95)');
  g.addColorStop(0.32, 'rgba(224, 242, 254, 0.72)');
  g.addColorStop(0.68, 'rgba(186, 230, 253, 0.24)');
  g.addColorStop(1.0, 'rgba(186, 230, 253, 0.0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(size * 0.5, size * 0.5, size * 0.48, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  if (textures) textures.push(tex);
  return tex;
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}
