// ============================================================
// VILLA 3D — 00_prelude.js
// Namespace, hằng số kích thước, helpers hình học, thư viện vật liệu.
// File này chạy TRONG một <script type="module"> đã có sẵn:
//   import * as THREE from 'three'
// Mọi module sau đăng ký builder qua VILLA.register(name, fn).
// ============================================================

const VILLA = { builders: [] , register(name, fn){ this.builders.push({ name, fn }); } };
window.VILLA = VILLA;

// ---------- Hằng số kích thước (mét, trục Y hướng lên) ----------
const C = {
  STORY: 3.5,                 // chiều cao 1 tầng (sàn->sàn)
  SLAB: 0.2,                  // bề dày sàn
  CLEAR: 3.3,                 // thông thủy
  FLOOR_Y: [0.2, 3.7, 7.2, 10.7, 14.2],  // cao độ MẶT SÀN hoàn thiện: T1..T4, Tum
  LEVELS: 5,                  // 0..4 (4 = tum); tag 5 = mái tum (luôn ẩn khi cắt tầng)
  HOUSE: { x0: -6, x1: 6, z0: -8, z1: 2 },     // mép ngoài tường bao
  IN:    { x0: -5.8, x1: 5.8, z0: -7.8, z1: 1.8 }, // mặt trong tường bao
  PLOT:  { x0: -12, x1: 12, z0: -10, z1: 10.5 },   // ranh giới khu đất
  STAIR: { x0: 3.0, x1: 5.8, z0: -7.8, z1: -4.6 }, // lồng thang (mọi tầng)
  STAIRHOLE: { x0: 3.15, x1: 5.65, z0: -7.8, z1: -4.75 }, // lỗ thông sàn
  WC:    { x0: 3.0, x1: 5.8, z0: -4.6, z1: -2.6 }, // khối WC (tầng 1,2,4)
  TUM:   { x0: -1.0, x1: 6.0, z0: -8.0, z1: -1.5 },// khối tum trên mái
  TUM_H: 3.0,                 // chiều cao tường tum
};

// ---------- PRNG có seed (kết quả ổn định giữa các lần tải) ----------
function mulberry32(seed){
  let a = seed >>> 0;
  return function(){
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Xưởng texture procedural (canvas) ----------
const TEX = (() => {
  function cv(w, h){ const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function toTex(canvas, srgb){
    const t = new THREE.CanvasTexture(canvas);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }
  // nhiễu mềm: vẽ nhiễu thô ở 64px rồi phóng to có nội suy => loang mềm
  function softNoise(size, base, amp, seed){
    const small = cv(64, 64), g = small.getContext('2d');
    const rnd = mulberry32(seed);
    const img = g.createImageData(64, 64);
    for (let i = 0; i < 64 * 64; i++){
      const v = Math.max(0, Math.min(255, base + (rnd() - 0.5) * 2 * amp));
      img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const big = cv(size, size), G = big.getContext('2d');
    G.imageSmoothingEnabled = true;
    G.drawImage(small, 0, 0, size, size);
    return big;
  }
  function fineNoiseOver(canvas, alpha, seed){
    const g = canvas.getContext('2d');
    const rnd = mulberry32(seed);
    const w = canvas.width, h = canvas.height;
    const img = g.getImageData(0, 0, w, h);
    for (let i = 0; i < w * h; i++){
      const n = (rnd() - 0.5) * 2 * alpha * 255;
      img.data[i * 4] += n; img.data[i * 4 + 1] += n; img.data[i * 4 + 2] += n;
    }
    g.putImageData(img, 0, 0);
    return canvas;
  }
  // Vữa/thạch cao: màu + bump
  function plaster(){
    const c = cv(256, 256), g = c.getContext('2d');
    g.fillStyle = '#f2ede2'; g.fillRect(0, 0, 256, 256);
    g.globalAlpha = 0.08; g.drawImage(softNoise(256, 128, 90, 31), 0, 0); g.globalAlpha = 1;
    fineNoiseOver(c, 0.025, 32);
    const bump = softNoise(256, 128, 26, 33);
    fineNoiseOver(bump, 0.06, 34);
    return { map: toTex(c, true), bump: toTex(bump, false) };
  }
  // Bê tông cốp pha: vạch ngang + lỗ ti + nhiễu
  function boardConcrete(){
    const c = cv(256, 256), g = c.getContext('2d');
    g.fillStyle = '#a9a49a'; g.fillRect(0, 0, 256, 256);
    g.globalAlpha = 0.12; g.drawImage(softNoise(256, 128, 80, 41), 0, 0); g.globalAlpha = 1;
    const b = cv(256, 256), gb = b.getContext('2d');
    gb.fillStyle = '#808080'; gb.fillRect(0, 0, 256, 256);
    for (let y = 0; y <= 256; y += 43){
      g.strokeStyle = 'rgba(60,55,50,0.35)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(0, y); g.lineTo(256, y); g.stroke();
      gb.strokeStyle = 'rgba(40,40,40,0.8)'; gb.lineWidth = 2;
      gb.beginPath(); gb.moveTo(0, y); gb.lineTo(256, y); gb.stroke();
    }
    const rnd = mulberry32(43);
    for (let i = 0; i < 8; i++){
      const x = 20 + rnd() * 216, y = 21 + Math.floor(rnd() * 6) * 43;
      g.fillStyle = 'rgba(70,65,60,0.4)'; g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fill();
      gb.fillStyle = 'rgba(30,30,30,0.9)'; gb.beginPath(); gb.arc(x, y, 3.5, 0, 7); gb.fill();
    }
    fineNoiseOver(c, 0.03, 44); fineNoiseOver(b, 0.05, 45);
    return { map: toTex(c, true), bump: toTex(b, false) };
  }
  // Đá ốp ledgestone: hàng đá chữ nhật lệch hàng
  function ledgestone(){
    const c = cv(256, 256), g = c.getContext('2d');
    const b = cv(256, 256), gb = b.getContext('2d');
    g.fillStyle = '#57524b'; g.fillRect(0, 0, 256, 256);
    gb.fillStyle = '#303030'; gb.fillRect(0, 0, 256, 256);
    const rnd = mulberry32(51);
    let y = 0;
    while (y < 256){
      const rh = 20 + rnd() * 12;
      let x = -rnd() * 30;
      while (x < 256){
        const rw = 34 + rnd() * 46;
        const light = 128 + (rnd() - 0.5) * 44;
        const warm = 8 + rnd() * 14;
        g.fillStyle = 'rgb(' + Math.round(light + warm) + ',' + Math.round(light) + ',' + Math.round(light - warm - 6) + ')';
        g.fillRect(x + 1.5, y + 1.5, rw - 3, rh - 3);
        const bl = 130 + (rnd() - 0.5) * 50;
        gb.fillStyle = 'rgb(' + bl + ',' + bl + ',' + bl + ')';
        gb.fillRect(x + 1.5, y + 1.5, rw - 3, rh - 3);
        x += rw;
      }
      y += rh;
    }
    fineNoiseOver(c, 0.04, 52); fineNoiseOver(b, 0.05, 53);
    return { map: toTex(c, true), bump: toTex(b, false) };
  }
  // Ván gỗ sàn
  function woodPlanks(base, dark, plankW, seed){
    const c = cv(512, 512), g = c.getContext('2d');
    const rnd = mulberry32(seed);
    for (let x = 0; x < 512; x += plankW){
      const l = (rnd() - 0.5) * 26;
      g.fillStyle = shade(base, l);
      g.fillRect(x, 0, plankW, 512);
      g.strokeStyle = 'rgba(35,22,10,0.55)'; g.lineWidth = 2.2;
      g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 512); g.stroke();
      for (let i = 0; i < 30; i++){
        const gx = x + rnd() * plankW, gy = rnd() * 512, len = 40 + rnd() * 150;
        g.strokeStyle = 'rgba(45,28,12,' + (0.05 + rnd() * 0.1).toFixed(3) + ')';
        g.lineWidth = 0.8 + rnd() * 1.4;
        g.beginPath(); g.moveTo(gx, gy);
        g.bezierCurveTo(gx + 3, gy + len * 0.3, gx - 3, gy + len * 0.6, gx + (rnd() - 0.5) * 8, gy + len);
        g.stroke();
      }
      // mạch ngang ngẫu nhiên
      const ny = rnd() * 512;
      g.strokeStyle = 'rgba(35,22,10,0.5)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(x, ny); g.lineTo(x + plankW, ny); g.stroke();
    }
    fineNoiseOver(c, 0.03, seed + 1);
    return toTex(c, true);
  }
  function shade(hex, dl){
    const r = Math.max(0, Math.min(255, ((hex >> 16) & 255) + dl));
    const gg = Math.max(0, Math.min(255, ((hex >> 8) & 255) + dl));
    const bb = Math.max(0, Math.min(255, (hex & 255) + dl));
    return 'rgb(' + Math.round(r) + ',' + Math.round(gg) + ',' + Math.round(bb) + ')';
  }
  // Đá marble
  function marble(baseCss, veinCss, seed){
    const c = cv(512, 512), g = c.getContext('2d');
    g.fillStyle = baseCss; g.fillRect(0, 0, 512, 512);
    const rnd = mulberry32(seed);
    for (let i = 0; i < 24; i++){
      g.strokeStyle = veinCss; g.lineWidth = 0.7 + rnd() * 1.8; g.globalAlpha = 0.08 + rnd() * 0.15;
      g.beginPath();
      let x = rnd() * 512, y = 0;
      g.moveTo(x, y);
      while (y < 512){ x += (rnd() - 0.5) * 64; y += 16 + rnd() * 30; g.lineTo(x, y); }
      g.stroke();
    }
    g.globalAlpha = 1;
    fineNoiseOver(c, 0.015, seed + 1);
    return toTex(c, true);
  }
  // Cỏ
  function grass(){
    const c = cv(256, 256), g = c.getContext('2d');
    g.fillStyle = '#4e6f38'; g.fillRect(0, 0, 256, 256);
    g.globalAlpha = 0.18; g.drawImage(softNoise(256, 120, 70, 61), 0, 0); g.globalAlpha = 1;
    const rnd = mulberry32(62);
    for (let i = 0; i < 900; i++){
      const x = rnd() * 256, y = rnd() * 256;
      const glv = 0.35 + rnd() * 0.4;
      g.strokeStyle = 'rgba(' + Math.round(50 + rnd() * 40) + ',' + Math.round(95 + rnd() * 55) + ',' + Math.round(35 + rnd() * 25) + ',' + glv + ')';
      g.lineWidth = 1;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + (rnd() - 0.5) * 3, y - 2 - rnd() * 3); g.stroke();
    }
    return toTex(c, true);
  }
  // Nhựa đường
  function asphalt(){
    const c = cv(256, 256), g = c.getContext('2d');
    g.fillStyle = '#33353a'; g.fillRect(0, 0, 256, 256);
    g.globalAlpha = 0.15; g.drawImage(softNoise(256, 110, 60, 71), 0, 0); g.globalAlpha = 1;
    fineNoiseOver(c, 0.07, 72);
    return toTex(c, true);
  }
  return { cv, toTex, softNoise, fineNoiseOver, plaster, boardConcrete, ledgestone, woodPlanks, marble, grass, asphalt, shade };
})();

// ---------- Thư viện vật liệu (cache) ----------
const M = (() => {
  const cache = new Map();
  function get(hex, opts = {}){
    const key = hex + '|' + JSON.stringify(Object.keys(opts).sort().map(k => [k, (opts[k] && opts[k].isTexture) ? 'tex' + opts[k].id : opts[k]]));
    if (cache.has(key)) return cache.get(key);
    const p = {
      color: hex,
      roughness: opts.r !== undefined ? opts.r : 0.82,
      metalness: opts.m !== undefined ? opts.m : 0.0,
    };
    if (opts.e !== undefined){ p.emissive = opts.e; p.emissiveIntensity = opts.ei !== undefined ? opts.ei : 1.0; }
    if (opts.side === 'double') p.side = THREE.DoubleSide;
    if (opts.transparent){ p.transparent = true; p.opacity = opts.opacity !== undefined ? opts.opacity : 0.5; }
    if (opts.flat) p.flatShading = true;
    const mat = new THREE.MeshStandardMaterial(p);
    if (opts.map) mat.map = opts.map;
    if (opts.bump){ mat.bumpMap = opts.bump; mat.bumpScale = opts.bumpScale !== undefined ? opts.bumpScale : 0.5; }
    if (opts.envi !== undefined) mat.envMapIntensity = opts.envi;
    if (opts.depthWrite === false) mat.depthWrite = false;
    cache.set(key, mat);
    return mat;
  }

  const plasterT = TEX.plaster();
  plasterT.map.repeat.set(2.5, 2.5); plasterT.bump.repeat.set(2.5, 2.5);
  const concreteT = TEX.boardConcrete();
  const stoneT = TEX.ledgestone();
  const woodFloorMap = TEX.woodPlanks(0xb08757, 0x5a3a20, 64, 7);
  woodFloorMap.repeat.set(3, 3);
  const woodDarkMap = TEX.woodPlanks(0x6b4527, 0x33200e, 96, 9);
  const marbleMap = TEX.marble('#eeebe4', '#a9a294', 21);
  marbleMap.repeat.set(2, 2);
  const marblePinkMap = TEX.marble('#f3dde3', '#cf9dae', 25);
  const grassMap = TEX.grass(); grassMap.repeat.set(9, 9);
  const asphaltMap = TEX.asphalt(); asphaltMap.repeat.set(14, 1.2);

  const lib = {
    get,
    // — kiến trúc —
    wall:       get(0xf4efe4, { r: 0.92, map: plasterT.map, bump: plasterT.bump, bumpScale: 0.4 }),
    wallPink:   get(0xf0d6dd, { r: 0.9, bump: plasterT.bump, bumpScale: 0.3 }),
    wallCream:  get(0xefe6d2, { r: 0.9, bump: plasterT.bump, bumpScale: 0.3 }),
    concrete:   get(0xa8a49b, { r: 0.95, map: concreteT.map, bump: concreteT.bump, bumpScale: 0.5 }),
    stone:      get(0x968d81, { r: 0.95, map: stoneT.map, bump: stoneT.bump, bumpScale: 0.6 }),
    floorWood:  get(0xc7a06f, { map: woodFloorMap, r: 0.55 }),
    floorTile:  get(0xf2efe8, { map: marbleMap, r: 0.32, envi: 0.9 }),
    marblePink: get(0xf5e2e8, { map: marblePinkMap, r: 0.32, envi: 0.9 }),
    glass:      get(0x86a0ac, { r: 0.06, m: 0.9, transparent: true, opacity: 0.32, side: 'double', depthWrite: false, envi: 1.4 }),
    glassPink:  get(0xf0bcd0, { r: 0.06, m: 0.5, transparent: true, opacity: 0.35, side: 'double', depthWrite: false, envi: 1.2 }),
    grass:      get(0x62804a, { r: 1.0, map: grassMap }),
    grassFar:   get(0x35492a, { r: 1.0 }),
    asphalt:    get(0x35373c, { r: 0.95, map: asphaltMap }),
    // — gỗ / kim loại —
    wood:       get(0xa87c4e, { r: 0.68 }),
    woodLight:  get(0xd2b088, { r: 0.7 }),
    woodDark:   get(0xcfa77a, { map: woodDarkMap, r: 0.6 }),
    woodDarkFlat: get(0x5f3d22, { r: 0.62 }),
    metal:      get(0xaab0b7, { r: 0.32, m: 0.9 }),
    metalDark:  get(0x2c3034, { r: 0.42, m: 0.85 }),
    steel:      get(0xd8dde2, { r: 0.22, m: 0.95, envi: 1.2 }),
    gold:       get(0xc9a53f, { r: 0.28, m: 1.0, envi: 1.3 }),
    bronze:     get(0x8d6228, { r: 0.38, m: 0.9 }),
    chrome:     get(0xe8ecf0, { r: 0.1, m: 1.0, envi: 1.5 }),
    // — màu hồng công chúa —
    pink:       get(0xe9a0b8, { r: 0.78 }),
    pinkPastel: get(0xf4c9d6, { r: 0.82 }),
    pinkHot:    get(0xd6608f, { r: 0.72 }),
    pinkDeep:   get(0xb44a75, { r: 0.72 }),
    // — vải / nội thất —
    fabricCream: get(0xe9dfd0, { r: 0.96 }),
    fabricGray:  get(0xa8a29a, { r: 0.96 }),
    fabricBlue:  get(0x8ba3b8, { r: 0.96 }),
    white:      get(0xf5f4f0, { r: 0.6 }),
    cream:      get(0xeadfca, { r: 0.82 }),
    black:      get(0x232326, { r: 0.68 }),
    gray:       get(0x84848a, { r: 0.86 }),
    brown:      get(0x7c4f2c, { r: 0.8 }),
    red:        get(0xa93226, { r: 0.72 }),
    redFlag:    get(0xce2418, { r: 0.78, side: 'double' }),
    yellow:     get(0xe0b224, { r: 0.72 }),
    orange:     get(0xd2691e, { r: 0.76 }),
    // — thiên nhiên —
    leaf:       get(0x4c7434, { r: 0.92 }),
    leafDark:   get(0x2f4d22, { r: 0.92 }),
    soil:       get(0x4a3826, { r: 1.0 }),
    trunk:      get(0x5d452e, { r: 0.95 }),
    water:      get(0x4f7d94, { r: 0.08, m: 0.35, transparent: true, opacity: 0.82, envi: 1.5 }),
    // — phát sáng —
    lampWarm:   get(0xffe8bf, { e: 0xffc36b, ei: 2.4, r: 0.4 }),
    lampPink:   get(0xffd7e6, { e: 0xff9ec4, ei: 1.8, r: 0.4 }),
    ember:      get(0xff7733, { e: 0xff5511, ei: 2.6, r: 0.5 }),
    glowWindow: get(0xffdca4, { e: 0xffb45e, ei: 1.35, r: 0.6, side: 'double' }),
  };
  return lib;
})();

// ---------- Helpers hình học ----------
const H = {
  // Box, neo TÂM
  box(w, h, d, mat, x = 0, y = 0, z = 0, ry = 0){
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.rotation.y = ry;
    m.castShadow = true; m.receiveShadow = true;
    return m;
  },
  // Box, neo ĐÁY (y = mặt dưới) — dùng cho nội thất đặt trên sàn
  bbox(w, h, d, mat, x = 0, yBottom = 0, z = 0, ry = 0){
    return H.box(w, h, d, mat, x, yBottom + h / 2, z, ry);
  },
  // Trụ, neo ĐÁY
  cyl(rT, rB, h, mat, x = 0, yBottom = 0, z = 0, seg = 24){
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rT, rB, h, seg), mat);
    m.position.set(x, yBottom + h / 2, z);
    m.castShadow = true; m.receiveShadow = true;
    return m;
  },
  // Cầu, neo TÂM
  sph(r, mat, x = 0, y = 0, z = 0, seg = 16){
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg * 0.75 | 0)), mat);
    m.position.set(x, y, z);
    m.castShadow = true; m.receiveShadow = true;
    return m;
  },
  // Nón, neo ĐÁY
  cone(r, h, mat, x = 0, yBottom = 0, z = 0, seg = 16){
    const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), mat);
    m.position.set(x, yBottom + h / 2, z);
    m.castShadow = true; m.receiveShadow = true;
    return m;
  },
  plane(w, h, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0){
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z); m.rotation.x = rx; m.rotation.y = ry;
    m.receiveShadow = true;
    return m;
  },
  torus(r, tube, mat, x = 0, y = 0, z = 0, rx = 0, arc = Math.PI * 2){
    const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 12, 32, arc), mat);
    m.position.set(x, y, z); m.rotation.x = rx;
    m.castShadow = true;
    return m;
  },
  lathe(pts, mat, x = 0, yBottom = 0, z = 0, seg = 24){
    // pts: mảng [r, y] từ dưới lên
    const v = pts.map(p => new THREE.Vector2(p[0], p[1]));
    const m = new THREE.Mesh(new THREE.LatheGeometry(v, seg), mat);
    m.position.set(x, yBottom, z);
    m.castShadow = true; m.receiveShadow = true;
    return m;
  },
  G(...children){
    const g = new THREE.Group();
    for (const c of children) g.add(c);
    return g;
  },
  at(obj, x, y, z, ry = 0){ obj.position.set(x, y, z); obj.rotation.y = ry; return obj; },
  // Texture từ canvas 2D: draw(ctx2d, w, h)
  canvasTex(w, h, draw){
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    draw(cv.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  },
  // InstancedMesh: list phần tử {p:[x,y,z], ry?, s?}  (s = scale đều hoặc [sx,sy,sz])
  instanced(geo, mat, list){
    const im = new THREE.InstancedMesh(geo, mat, list.length);
    const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(),
          pos = new THREE.Vector3(), scl = new THREE.Vector3(), eul = new THREE.Euler();
    list.forEach((it, i) => {
      pos.set(it.p[0], it.p[1], it.p[2]);
      eul.set(0, it.ry || 0, 0); q.setFromEuler(eul);
      const s = it.s === undefined ? 1 : it.s;
      if (Array.isArray(s)) scl.set(s[0], s[1], s[2]); else scl.set(s, s, s);
      mtx.compose(pos, q, scl);
      im.setMatrixAt(i, mtx);
    });
    im.castShadow = true; im.receiveShadow = true;
    return im;
  },
  rng: mulberry32,
  // Gấu bông — dùng chung mọi phòng. size ~ chiều cao tổng (m). Neo ĐÁY.
  teddy(size, colorHex, accentHex){
    const fur = M.get(colorHex, { r: 0.95 });
    const pad = M.get(accentHex !== undefined ? accentHex : 0xf7e6d0, { r: 0.9 });
    const s = size / 0.5; // thiết kế gốc cao 0.5
    const g = new THREE.Group();
    const body = H.sph(0.13 * s, fur, 0, 0.14 * s, 0, 12); body.scale.y = 1.25;
    const head = H.sph(0.1 * s, fur, 0, 0.36 * s, 0, 12);
    const muzzle = H.sph(0.045 * s, pad, 0, 0.335 * s, 0.075 * s, 10); muzzle.scale.z = 0.7;
    const nose = H.sph(0.016 * s, M.black, 0, 0.345 * s, 0.11 * s, 8);
    const eyeL = H.sph(0.012 * s, M.black, -0.035 * s, 0.385 * s, 0.088 * s, 8);
    const eyeR = H.sph(0.012 * s, M.black, 0.035 * s, 0.385 * s, 0.088 * s, 8);
    const earL = H.sph(0.038 * s, fur, -0.07 * s, 0.445 * s, 0, 10);
    const earR = H.sph(0.038 * s, fur, 0.07 * s, 0.445 * s, 0, 10);
    const armL = H.sph(0.045 * s, fur, -0.125 * s, 0.2 * s, 0.02 * s, 10); armL.scale.set(0.8, 1.5, 0.8);
    const armR = H.sph(0.045 * s, fur, 0.125 * s, 0.2 * s, 0.02 * s, 10); armR.scale.set(0.8, 1.5, 0.8);
    const legL = H.sph(0.055 * s, fur, -0.07 * s, 0.05 * s, 0.05 * s, 10); legL.scale.set(0.9, 0.8, 1.3);
    const legR = H.sph(0.055 * s, fur, 0.07 * s, 0.05 * s, 0.05 * s, 10); legR.scale.set(0.9, 0.8, 1.3);
    const belly = H.sph(0.09 * s, pad, 0, 0.15 * s, 0.065 * s, 10); belly.scale.set(0.8, 1.0, 0.5);
    g.add(body, head, muzzle, nose, eyeL, eyeR, earL, earR, armL, armR, legL, legR, belly);
    return g;
  },
  // Lá cờ vải bay — neo mép trái tại x=0, kéo dài sang +x. tex = CanvasTexture.
  flagCloth(w, h, tex, opts = {}){
    const amp = opts.amp !== undefined ? opts.amp : 0.07;
    const speed = opts.speed !== undefined ? opts.speed : 2.6;
    const geo = new THREE.PlaneGeometry(w, h, 20, 10);
    geo.translate(w / 2, 0, 0);
    const mat = new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.85 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    const posAttr = geo.attributes.position;
    const base = posAttr.array.slice();
    mesh.userData.tick = (t) => {
      for (let i = 0; i < posAttr.count; i++){
        const x = base[i * 3], y = base[i * 3 + 1];
        const k = x / w;
        posAttr.array[i * 3 + 2] = Math.sin(x * 3.2 - t * speed + y * 1.2) * amp * k;
      }
      posAttr.needsUpdate = true;
      geo.computeVertexNormals();
    };
    return mesh;
  },
  // Rèm vải (tấm phẳng gợn sóng tĩnh) — neo mép TRÊN tại y=0, rủ xuống -y
  curtain(w, h, mat, waves = 6){
    const geo = new THREE.PlaneGeometry(w, h, waves * 4, 1);
    geo.translate(0, -h / 2, 0);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++){
      const x = p.getX(i);
      p.setZ(i, Math.sin(x / w * Math.PI * waves) * 0.06);
    }
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true;
    return m;
  },
};

// Bảng tên phòng dùng chung cho UI
const LEVEL_NAMES = ['Tầng 1', 'Tầng 2', 'Tầng 3', 'Tầng 4', 'Tầng tum'];
