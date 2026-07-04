// ============================================================
// VILLA 3D — 20_exterior.js
// Ngoại thất: sân vườn, hàng rào, cổng + cờ Tổ quốc & cờ Đảng,
// luống tulip, mẫu đơn hồng, hồ sen, cây cối, xích đu, xe máy...
// ============================================================
VILLA.register('exterior', function(ctx){
  const { THREE, H, M, C } = ctx;
  const g = new THREE.Group();
  const R = H.rng(42);
  const TAU = Math.PI * 2;

  // ================= 1) THẢM CỎ & LỐI ĐI =================
  // Cỏ (5 mảng quanh nhà + lối xe)
  g.add(H.box(10.14, 0.02, 8.5, M.grass, -6.93, 0.01, 6.25));   // trước, trái lối xe
  g.add(H.box(10.14, 0.02, 8.5, M.grass,  6.93, 0.01, 6.25));   // trước, phải lối xe
  g.add(H.box(6, 0.02, 12, M.grass, -9, 0.01, -4));             // hông trái
  g.add(H.box(6, 0.02, 12, M.grass,  9, 0.01, -4));             // hông phải
  g.add(H.box(12, 0.02, 2, M.grass, 0, 0.01, -9));              // sau nhà

  // Lối xe: nền tối + 2 viền + đá lát sáng (instanced)
  const mDrivBase = M.get(0x777b80, { r: 0.95 });
  const mBorder = M.get(0x565a5f, { r: 0.9 });
  g.add(H.bbox(3.85, 0.03, 6.9, mDrivBase, 0, 0, 7.05));
  g.add(H.bbox(0.14, 0.07, 6.9, mBorder, -1.93, 0, 7.05));
  g.add(H.bbox(0.14, 0.07, 6.9, mBorder,  1.93, 0, 7.05));
  const paverList = [];
  for (let i = 0; i < 6; i++)
    for (let j = -1; j <= 1; j++)
      paverList.push({ p: [j * 1.2, 0.055, 4.2 + i * 1.2] });
  g.add(H.instanced(new THREE.BoxGeometry(1.1, 0.05, 1.1), M.get(0xd8d4cc, { r: 0.85 }), paverList));

  // Đường đá bước dạo vòng sang hông phải nhà
  const stepPts = [[2.35,4.15],[3.4,3.9],[4.5,3.7],[5.7,3.5],[6.8,3.2],[7.4,2.4],
                   [7.55,1.3],[7.5,0.1],[7.55,-1.1],[7.45,-2.3],[7.55,-3.5],[7.45,-4.6]];
  const stoneList = stepPts.map(p => ({
    p: [p[0] + (R() - 0.5) * 0.1, 0.035, p[1] + (R() - 0.5) * 0.1],
    ry: R() * TAU, s: [0.85 + R() * 0.3, 1, 0.85 + R() * 0.3]
  }));
  g.add(H.instanced(new THREE.CylinderGeometry(0.27, 0.31, 0.06, 9), M.get(0xc9c4ba, { r: 0.9 }), stoneList));

  // ================= 2) HÀNG RÀO =================
  const pierList = [], capList = [], picketList = [];
  function fenceRun(ax, az, bx, bz){
    const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz);
    const ux = dx / len, uz = dz / len;
    const ry = Math.atan2(ux, uz);
    const mx = (ax + bx) / 2, mz = (az + bz) / 2;
    g.add(H.box(0.18, 0.45, len, M.stone, mx, 0.225, mz, ry));        // tường thấp
    g.add(H.box(0.06, 0.05, len, M.metalDark, mx, 1.42, mz, ry));     // thanh rail trên
    const n = Math.max(2, Math.round(len / 2.9) + 1);
    for (let i = 0; i < n; i++){
      const t = i / (n - 1), px = ax + dx * t, pz = az + dz * t;
      pierList.push({ p: [px, 0.9, pz] });
      capList.push({ p: [px, 1.845, pz] });
    }
    const k = Math.floor((len - 0.4) / 0.14), s0 = (len - k * 0.14) / 2;
    for (let j = 0; j <= k; j++){
      const d = s0 + j * 0.14;
      picketList.push({ p: [ax + ux * d, 0.925, az + uz * d] });
    }
  }
  fenceRun(-12, 10.5, -2.85, 10.5);   // trước — trái cổng
  fenceRun(2.85, 10.5, 12, 10.5);     // trước — phải cổng
  fenceRun(12, 10.5, 12, -10);        // hông phải
  fenceRun(12, -10, -12, -10);        // sau
  fenceRun(-12, -10, -12, 10.5);      // hông trái
  g.add(H.instanced(new THREE.BoxGeometry(0.4, 1.8, 0.4), M.stone, pierList));
  g.add(H.instanced(new THREE.BoxGeometry(0.52, 0.09, 0.52), M.white, capList));
  g.add(H.instanced(new THREE.CylinderGeometry(0.015, 0.015, 0.95, 6), M.metalDark, picketList));

  // ================= 3) CỔNG CHÍNH =================
  for (const s of [-1, 1]){
    const px = s * 2.575;
    g.add(H.bbox(0.55, 2.7, 0.55, M.stone, px, 0, 10.5));      // trụ cổng
    g.add(H.bbox(0.72, 0.1, 0.72, M.white, px, 2.7, 10.5));    // mũ trụ trắng
    // Đèn lồng ấm trên trụ
    g.add(H.bbox(0.2, 0.035, 0.2, M.metalDark, px, 2.8, 10.5));
    for (const cx of [-1, 1]) for (const cz of [-1, 1])
      g.add(H.bbox(0.016, 0.17, 0.016, M.metalDark, px + cx * 0.075, 2.835, 10.5 + cz * 0.075));
    g.add(H.sph(0.082, M.lampWarm, px, 2.92, 10.5, 10));
    g.add(H.cone(0.14, 0.11, M.metalDark, px, 3.005, 10.5, 10));
  }
  // Cánh cổng sắt kép, mở vào trong ~30°
  function gateLeaf(sign){
    const lg = new THREE.Group();
    lg.position.set(sign * 2.3, 0, 10.5);
    lg.rotation.y = -sign * 0.52;
    const e = -sign; // hướng vươn của cánh (về tâm cổng khi đóng)
    lg.add(H.bbox(2.1, 0.08, 0.05, M.metalDark, e * 1.05, 0.14, 0));   // rail dưới
    lg.add(H.bbox(2.1, 0.08, 0.05, M.metalDark, e * 1.05, 1.62, 0));   // rail trên
    lg.add(H.bbox(0.07, 1.62, 0.07, M.metalDark, e * 0.05, 0.1, 0));   // đố đứng bản lề
    lg.add(H.bbox(0.07, 1.62, 0.07, M.metalDark, e * 2.05, 0.1, 0));   // đố đứng ngoài
    const bars = [];
    for (let i = 0; i < 12; i++) bars.push({ p: [e * (0.2 + i * 0.152), 0.92, 0] });
    lg.add(H.instanced(new THREE.CylinderGeometry(0.016, 0.016, 1.4, 8), M.metalDark, bars));
    lg.add(H.torus(0.32, 0.035, M.gold, e * 1.05, 0.92, 0));           // hoa văn tròn vàng
    lg.add(H.sph(0.07, M.gold, e * 1.05, 0.92, 0, 10));
    return lg;
  }
  g.add(gateLeaf(-1), gateLeaf(1));

  // ================= 4) CỜ TỔ QUỐC & CỜ ĐẢNG trên trụ cổng =================
  function drawStar(c, cx, cy, rO, rI){
    c.beginPath();
    for (let i = 0; i < 10; i++){
      const r = (i % 2 === 0) ? rO : rI;
      const a = -Math.PI / 2 + i * Math.PI / 5;
      if (i === 0) c.moveTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
      else c.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a));
    }
    c.closePath(); c.fill();
  }
  const texVN = H.canvasTex(256, 171, (c, w, h) => {
    c.fillStyle = '#DA251D'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#FFDE00';
    drawStar(c, 128, 85.5, 60, 23);
  });
  const texParty = H.canvasTex(256, 171, (c, w, h) => {
    c.fillStyle = '#DA251D'; c.fillRect(0, 0, w, h);
    c.strokeStyle = c.fillStyle = '#FFDE00';
    c.save(); c.translate(128, 88);
    // Lưỡi liềm: vành cong dày + cán ngắn
    c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath(); c.arc(2, -4, 38, -1.05 * Math.PI, 0.62 * Math.PI); c.stroke();
    c.save(); c.translate(-14, 29); c.rotate(0.42); c.fillRect(-6, 0, 12, 32); c.restore();
    // Búa chéo 45°
    c.save(); c.rotate(-Math.PI / 4);
    c.fillRect(-6.5, -12, 13, 56);
    c.fillRect(-27, -34, 54, 19);
    c.restore(); c.restore();
  });
  function flagpole(sx){ // sx=-1: trụ trái (cờ đỏ sao vàng), sx=+1: trụ phải (cờ Đảng)
    const pg = new THREE.Group();
    pg.position.set(sx * 2.72, 2.78, 10.55);
    pg.rotation.x = 0.61;          // nghiêng ~35° về phía đường (+z)
    pg.rotation.z = -sx * 0.13;    // hơi ngả ra ngoài
    pg.add(H.cyl(0.02, 0.028, 2.6, M.metal, 0, 0, 0, 10));
    pg.add(H.sph(0.05, M.gold, 0, 2.64, 0, 10));
    const cloth = H.flagCloth(1.5, 1.0, sx < 0 ? texVN : texParty, { amp: 0.08, speed: 2.8 });
    cloth.position.set(0, 2.02, 0);
    cloth.rotation.y = sx < 0 ? Math.PI : 0; // bay ra phía ngoài
    pg.add(cloth);
    return pg;
  }
  g.add(flagpole(-1), flagpole(1));

  // ================= 5) LUỐNG TULIP =================
  const stems = [], tLeaves = [], hPink = [], hMagenta = [], hYellow = [], hWhite = [];
  const tulipBeds = [
    { x0: -2.6, x1: -1.9, z0: 4.2, z1: 10.2 },   // trái lối xe
    { x0:  1.9, x1:  2.6, z0: 4.2, z1: 10.2 },   // phải lối xe
    { x0: -4.6, x1: -1.6, z0: 2.4, z1: 3.0 },    // dưới cửa sổ trái
    { x0:  1.7, x1:  4.7, z0: 2.4, z1: 3.0 },    // dưới cửa sổ phải
  ];
  for (const b of tulipBeds){
    const w = b.x1 - b.x0, d = b.z1 - b.z0;
    const cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
    g.add(H.bbox(w + 0.16, 0.1, d + 0.16, M.stone, cx, 0, cz));  // viền đá
    g.add(H.bbox(w, 0.08, d, M.soil, cx, 0.08, cz));             // đất trồng
    const nL = Math.floor(Math.max(w, d) / 0.3);
    for (let i = 0; i < nL; i++) for (let j = 0; j < 2; j++){
      const u = (i + 0.5) / nL, v = (j + 0.5) / 2 + (i % 2 ? 0.1 : -0.1);
      let x, z;
      if (w >= d){ x = b.x0 + u * w; z = b.z0 + v * d; }
      else { z = b.z0 + u * d; x = b.x0 + v * w; }
      x += (R() - 0.5) * 0.06; z += (R() - 0.5) * 0.06;
      stems.push({ p: [x, 0.33, z] });
      tLeaves.push({ p: [x, 0.16, z], ry: R() * TAU });
      tLeaves.push({ p: [x, 0.16, z], ry: R() * TAU });
      const c = R();
      const list = c < 0.34 ? hPink : c < 0.6 ? hMagenta : c < 0.85 ? hYellow : hWhite;
      list.push({ p: [x, 0.47, z], ry: R() * TAU, s: 0.9 + R() * 0.25 });
    }
  }
  g.add(H.instanced(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 6), M.leaf, stems));
  const tLeafGeo = new THREE.ConeGeometry(0.03, 0.17, 5);
  tLeafGeo.scale(1, 1, 0.35); tLeafGeo.rotateZ(0.5); tLeafGeo.translate(0.045, 0.07, 0);
  g.add(H.instanced(tLeafGeo, M.leaf, tLeaves));
  const headPts = [[0.001,0],[0.045,0.01],[0.055,0.05],[0.045,0.1],[0.03,0.12]]
    .map(p => new THREE.Vector2(p[0], p[1]));
  const headGeo = new THREE.LatheGeometry(headPts, 10);
  g.add(H.instanced(headGeo, M.get(0xf06eaa, { r: 0.8 }), hPink));
  g.add(H.instanced(headGeo, M.get(0xe0356a, { r: 0.8 }), hMagenta));
  g.add(H.instanced(headGeo, M.get(0xf7c948, { r: 0.8 }), hYellow));
  g.add(H.instanced(headGeo, M.get(0xffffff, { r: 0.8 }), hWhite));

  // ================= 6) BỤI MẪU ĐƠN HỒNG =================
  const peonyPos = [[-2.8,3.7],[2.8,3.7],[-10.5,8.9],[10.6,7.2],[8.2,9.5],
                    [-11.1,1.2],[-11.1,-2.6],[-11.1,-6.2]];
  const pFol = [], pMain = [], pTiny = [];
  for (const [px, pz] of peonyPos){
    for (let i = 0; i < 4; i++){
      const a = R() * TAU, rr = 0.1 + R() * 0.18;
      pFol.push({ p: [px + Math.cos(a) * rr, 0.26 + R() * 0.14, pz + Math.sin(a) * rr],
                  s: 0.3 + R() * 0.15 });
    }
    const nB = 7 + Math.floor(R() * 3);
    for (let i = 0; i < nB; i++){
      const a = R() * TAU, rr = R() * 0.32;
      const bx = px + Math.cos(a) * rr, bz = pz + Math.sin(a) * rr;
      const by = 0.52 + R() * 0.18 - rr * 0.25;
      pMain.push({ p: [bx, by, bz], s: 0.85 + R() * 0.4 });
      const nT = 2 + (R() < 0.5 ? 1 : 0);
      for (let k = 0; k < nT; k++)
        pTiny.push({ p: [bx + (R() - 0.5) * 0.07, by + 0.045 + R() * 0.03, bz + (R() - 0.5) * 0.07],
                     s: 0.8 + R() * 0.5 });
    }
  }
  g.add(H.instanced(new THREE.SphereGeometry(1, 10, 8), M.get(0x2f6b2a, { r: 0.92, flat: true }), pFol));
  g.add(H.instanced(new THREE.SphereGeometry(0.075, 10, 8), M.get(0xe86a9e, { r: 0.85 }), pMain));
  g.add(H.instanced(new THREE.SphereGeometry(0.035, 8, 6), M.get(0xf9cfdd, { r: 0.9 }), pTiny));

  // ================= 7) HỒ SEN =================
  const pondX = -8.5, pondZ = 5.5;
  const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.7, 0.12, 24), M.get(0x475055, { r: 0.95 }));
  basin.position.set(pondX, 0.05, pondZ); basin.scale.set(1, 1, 0.73);
  basin.receiveShadow = true;
  g.add(basin);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.05, 24), M.water);
  water.position.set(pondX, 0.095, pondZ); water.scale.set(1, 1, 0.7);
  g.add(water);
  const rimList = [];
  for (let i = 0; i < 16; i++){
    const a = i / 16 * TAU;
    rimList.push({ p: [pondX + Math.cos(a) * 1.62, 0.1, pondZ + Math.sin(a) * 1.15],
                   ry: R() * TAU, s: 0.75 + R() * 0.5 });
  }
  const rimGeo = new THREE.SphereGeometry(0.17, 8, 6);
  rimGeo.scale(1.25, 0.6, 1);
  g.add(H.instanced(rimGeo, M.stone, rimList));
  // Lá sen
  const mLotusLeaf = M.get(0x3e8e4f, { r: 0.9 });
  const lotusLeafPos = [[-0.6,0.3,0.3],[0.4,0.5,0.24],[0.9,-0.2,0.28],[-1.0,-0.35,0.22],
                        [0.1,-0.6,0.26],[-0.3,-0.05,0.19],[0.65,0.12,0.2]];
  for (const lp of lotusLeafPos)
    g.add(H.cyl(lp[2], lp[2], 0.012, mLotusLeaf, pondX + lp[0], 0.122, pondZ + lp[1] * 0.9, 14));
  // Hoa sen hồng (2 bông)
  function lotusFlower(x, z){
    const lf = new THREE.Group();
    lf.position.set(x, 0.12, z);
    lf.add(H.lathe([[0.002,0],[0.05,0.02],[0.075,0.08],[0.045,0.15],[0.006,0.2]], M.pinkHot, 0, 0.02, 0, 12));
    for (let k = 0; k < 4; k++){
      const a = k * Math.PI / 2 + 0.45;
      const p = H.cone(0.035, 0.15, M.pink, 0, 0, 0, 8);
      p.position.set(Math.cos(a) * 0.075, 0.09, Math.sin(a) * 0.075);
      p.rotation.set(0.55 * Math.sin(a), 0, -0.55 * Math.cos(a));
      lf.add(p);
    }
    return lf;
  }
  g.add(lotusFlower(pondX - 0.45, pondZ - 0.35), lotusFlower(pondX + 0.55, pondZ + 0.42));
  // Cá koi bơi vòng dưới mặt nước
  const koiG = new THREE.Group();
  koiG.position.set(pondX, 0, pondZ);
  const mKoi = M.get(0xe8732a, { r: 0.7 });
  const koiA = [0.3, 2.4, 4.5], koiR = [0.75, 0.55, 0.88];
  for (let i = 0; i < 3; i++){
    const a = koiA[i], r = koiR[i];
    const bx = r * Math.cos(a), bz = r * Math.sin(a);
    const body = H.sph(0.085, mKoi, bx, 0.055, bz, 10);
    body.scale.set(1.9, 0.6, 0.65);
    body.rotation.y = Math.PI / 2 - a;
    const tail = H.cone(0.05, 0.13, mKoi, 0, 0, 0, 8);
    tail.position.set(bx - 0.2 * Math.sin(a), 0.055, bz + 0.2 * Math.cos(a));
    tail.rotation.set(0, 1.5 * Math.PI - a, -Math.PI / 2);
    koiG.add(body, tail);
  }
  koiG.userData.tick = (t) => { koiG.rotation.y = t * 0.35; };
  g.add(koiG);
  // Ghế đá cạnh hồ
  g.add(H.bbox(0.16, 0.34, 0.34, M.stone, -8.92, 0, 7.75));
  g.add(H.bbox(0.16, 0.34, 0.34, M.stone, -8.08, 0, 7.75));
  g.add(H.bbox(1.15, 0.09, 0.4, M.stone, -8.5, 0.34, 7.75));

  // ================= 8) CÂY CỐI =================
  // Cây sứ (frangipani) cạnh hồ sen
  const fr = new THREE.Group();
  fr.position.set(-7.0, 0, 8.9);
  fr.add(H.cyl(0.1, 0.16, 1.3, M.trunk, 0, 0, 0, 10));
  const br1 = H.cyl(0.055, 0.085, 1.1, M.trunk, 0, 0, 0, 8);
  br1.position.set(0.28, 1.55, 0.05); br1.rotation.z = -0.55;
  const br2 = H.cyl(0.05, 0.08, 1.0, M.trunk, 0, 0, 0, 8);
  br2.position.set(-0.2, 1.5, 0.25); br2.rotation.x = 0.5; br2.rotation.z = 0.35;
  fr.add(br1, br2);
  const canopy = [[0.75,2.35,0.1,0.62],[-0.55,2.3,0.6,0.55],[0.1,2.65,-0.35,0.6],[0.2,2.15,0.5,0.5]];
  for (const cc of canopy){
    const s = H.sph(cc[3], M.leaf, cc[0], cc[1], cc[2], 12);
    s.scale.y = 0.72;
    fr.add(s);
  }
  const fBloss = [];
  for (let i = 0; i < 15; i++){
    const cc = canopy[i % 4];
    const a = R() * TAU, ph = Math.acos(R() * 2 - 1);
    const rr = cc[3] * (0.88 + R() * 0.15);
    fBloss.push({ p: [cc[0] + Math.sin(ph) * Math.cos(a) * rr,
                      cc[1] + Math.cos(ph) * rr * 0.68,
                      cc[2] + Math.sin(ph) * Math.sin(a) * rr],
                  s: 0.8 + R() * 0.6 });
  }
  fr.add(H.instanced(new THREE.SphereGeometry(0.05, 8, 6), M.get(0xfdeaf2, { r: 0.9 }), fBloss));
  g.add(fr);
  // 2 cây cau góc sau khu đất
  const ringList = [], frondList = [];
  const frondGeo = new THREE.BoxGeometry(0.16, 0.025, 1.8);
  frondGeo.translate(0, 0, 0.95); frondGeo.rotateX(0.38);
  for (const px of [-10.9, 10.9]){
    const pz = -8.9;
    g.add(H.cyl(0.07, 0.11, 5, M.get(0xb9a681, { r: 0.9 }), px, 0, pz, 10));
    g.add(H.sph(0.26, M.leafDark, px, 4.95, pz, 10));
    for (const ry of [0.5, 1.2, 1.9, 2.6, 3.3, 4.0]){
      const sc = 1 - (ry / 5) * 0.3;
      ringList.push({ p: [px, ry, pz], s: [sc, 1, sc] });
    }
    for (let k = 0; k < 8; k++)
      frondList.push({ p: [px, 4.9, pz], ry: k * TAU / 8 + R() * 0.4, s: 0.8 + R() * 0.35 });
  }
  g.add(H.instanced(new THREE.CylinderGeometry(0.115, 0.115, 0.05, 10), M.get(0x8f7c5c, { r: 0.9 }), ringList));
  g.add(H.instanced(frondGeo, M.leaf, frondList));
  // Cây hoa đào góc trước bên phải
  g.add(H.cyl(0.09, 0.13, 1.5, M.trunk, 9.6, 0, 8.8, 10));
  const dBr = [[0.35, -0.55, 0.1], [-0.3, 0.5, -0.3], [0.05, 0.1, 0.55]];
  for (const bb of dBr){
    const b = H.cyl(0.035, 0.055, 0.95, M.trunk, 0, 0, 0, 8);
    b.position.set(9.6 + bb[0], 1.75, 8.8 + bb[2] * 0.5);
    b.rotation.z = bb[1]; b.rotation.x = bb[2];
    g.add(b);
  }
  const daoBloss = [];
  for (let i = 0; i < 60; i++){
    const a = R() * TAU, ph = Math.acos(R() * 2 - 1), rr = 0.45 + 0.55 * R();
    daoBloss.push({ p: [9.6 + Math.sin(ph) * Math.cos(a) * 1.05 * rr,
                        2.35 + Math.cos(ph) * 0.75 * rr,
                        8.8 + Math.sin(ph) * Math.sin(a) * 1.05 * rr],
                    s: 0.7 + R() * 0.7 });
  }
  g.add(H.instanced(new THREE.SphereGeometry(0.045, 8, 6), M.get(0xf291b9, { r: 0.85, flat: true }), daoBloss));

  // ================= 9) TIỂU CẢNH SÂN VƯỜN =================
  // Xích đu trắng nệm hồng (gần cây sứ, nhìn ra hồ sen)
  const sw = new THREE.Group();
  sw.position.set(-5.5, 0, 9.35);
  sw.rotation.y = -Math.PI / 2;
  const mW = M.get(0xf7f4f2, { r: 0.5, m: 0.2 });
  for (const lx of [-0.85, 0.85]) for (const lz of [-1, 1]){
    const leg = H.cyl(0.03, 0.035, 2.05, mW, 0, 0, 0, 8);
    leg.position.set(lx, 0.93, lz * 0.21);
    leg.rotation.x = lz * 0.42;
    sw.add(leg);
  }
  const bar = H.cyl(0.035, 0.035, 1.95, mW, 0, 0, 0, 8);
  bar.position.set(0, 1.88, 0); bar.rotation.z = Math.PI / 2;
  sw.add(bar);
  const hg = new THREE.Group();
  hg.position.set(0, 1.86, 0);
  for (const cx of [-0.48, 0.48]) for (const cz of [-0.16, 0.16])
    hg.add(H.box(0.022, 1.15, 0.022, M.metalDark, cx, -0.58, cz));
  hg.add(H.box(1.05, 0.06, 0.45, mW, 0, -1.16, 0.02));
  const swBack = H.box(1.05, 0.55, 0.05, mW, 0, -0.88, -0.21);
  swBack.rotation.x = -0.15;
  hg.add(swBack);
  hg.add(H.box(0.98, 0.07, 0.4, M.pink, 0, -1.09, 0.03));
  for (const px of [-0.3, 0.3]){
    const pl = H.box(0.3, 0.2, 0.09, M.pinkPastel, px, -0.93, -0.14);
    pl.rotation.x = -0.2;
    hg.add(pl);
  }
  hg.userData.tick = (t) => { hg.rotation.x = Math.sin(t * 0.8) * 0.05; };
  sw.add(hg);
  g.add(sw);
  // 6 trụ đèn lối xe (instanced)
  const bollPost = [], bollHead = [];
  for (const bx of [-2.95, 2.95]) for (const bz of [4.6, 6.9, 9.2]){
    bollPost.push({ p: [bx, 0.31, bz] });
    bollHead.push({ p: [bx, 0.68, bz] });
  }
  g.add(H.instanced(new THREE.CylinderGeometry(0.045, 0.055, 0.62, 10), M.metalDark, bollPost));
  g.add(H.instanced(new THREE.SphereGeometry(0.075, 10, 8), M.lampWarm, bollHead));
  // Xe máy hồng pastel kiểu Vespa (đỗ bên phải hiên)
  const sc = new THREE.Group();
  sc.position.set(3.75, 0, 4.65);
  sc.rotation.y = -0.4;
  const mScoot = M.get(0xf6b8cc, { r: 0.45, m: 0.1 });
  sc.add(H.torus(0.16, 0.06, M.black, 0.5, 0.22, 0));
  sc.add(H.torus(0.16, 0.06, M.black, -0.5, 0.22, 0));
  sc.add(H.box(0.62, 0.07, 0.26, mScoot, -0.02, 0.3, 0));
  const rear = H.sph(0.23, mScoot, -0.42, 0.5, 0, 12);
  rear.scale.set(1.5, 0.9, 0.9);
  sc.add(rear);
  sc.add(H.box(0.42, 0.08, 0.24, M.get(0x59413f, { r: 0.7 }), -0.35, 0.72, 0));
  const shield = H.box(0.05, 0.62, 0.3, mScoot, 0.42, 0.55, 0);
  shield.rotation.z = -0.18;
  sc.add(shield);
  const fender = H.sph(0.14, mScoot, 0.5, 0.3, 0, 10);
  fender.scale.set(1.4, 0.8, 1.05);
  sc.add(fender);
  const column = H.cyl(0.022, 0.022, 0.5, M.chrome, 0, 0, 0, 8);
  column.position.set(0.49, 0.85, 0); column.rotation.z = -0.32;
  sc.add(column);
  const hbar = H.cyl(0.018, 0.018, 0.42, M.chrome, 0, 0, 0, 8);
  hbar.position.set(0.56, 1.07, 0); hbar.rotation.x = Math.PI / 2;
  sc.add(hbar);
  sc.add(H.cyl(0.008, 0.008, 0.15, M.chrome, 0.55, 1.08, 0.12, 6));
  sc.add(H.sph(0.035, M.chrome, 0.55, 1.24, 0.12, 8));
  sc.add(H.sph(0.05, M.lampWarm, 0.5, 0.9, 0, 8));
  g.add(sc);
  // Cục nóng điều hòa — hông phải nhà
  const mAC = M.get(0xeff0ee, { r: 0.7 });
  const mGrill = M.get(0x4a4d52, { r: 0.8 });
  for (const az of [-6.9, -6.0, -5.1]){
    g.add(H.bbox(0.34, 0.62, 0.82, mAC, 6.18, 0.1, az));
    g.add(H.bbox(0.015, 0.5, 0.66, mGrill, 6.36, 0.16, az));
  }
  // Chậu gốm + cây bụi cạnh hiên
  for (const px of [-2.15, 2.15]){
    g.add(H.lathe([[0.1,0],[0.14,0.03],[0.17,0.3],[0.14,0.36],[0.155,0.4]],
                  M.get(0xf0dcd4, { r: 0.7 }), px, 0, 3.9, 16));
    const shrub = H.sph(0.24, M.leafDark, px, 0.58, 3.9, 10);
    shrub.scale.y = 0.85;
    g.add(shrub);
  }

  // ================= 10) HỘP THƯ & SỐ NHÀ =================
  const mMail = M.get(0xf6b8cc, { r: 0.6 });
  g.add(H.cyl(0.03, 0.035, 0.8, M.metalDark, 2.95, 0, 10.1, 8));
  g.add(H.bbox(0.34, 0.26, 0.22, mMail, 2.95, 0.8, 10.1));
  g.add(H.bbox(0.38, 0.04, 0.26, M.white, 2.95, 1.06, 10.1));
  g.add(H.sph(0.03, M.white, 2.923, 0.945, 10.22, 8));
  g.add(H.sph(0.03, M.white, 2.977, 0.945, 10.22, 8));
  const heartCone = H.cone(0.045, 0.06, M.white, 2.95, 0.875, 10.22, 8);
  heartCone.rotation.z = Math.PI;
  g.add(heartCone);
  const texNum = H.canvasTex(160, 200, (c, w, h) => {
    c.fillStyle = '#fdf6f7'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#d96a92'; c.lineWidth = 10; c.strokeRect(7, 7, w - 14, h - 14);
    c.fillStyle = '#c94f82'; c.textAlign = 'center';
    c.font = 'bold 84px Georgia, serif'; c.fillText('68', w / 2, 108);
    c.font = 'bold 22px Georgia, serif'; c.fillText('Hồng Ngọc', w / 2, 158);
  });
  const numTile = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.3),
    new THREE.MeshStandardMaterial({ map: texNum, roughness: 0.7 }));
  numTile.position.set(2.575, 1.55, 10.782);
  g.add(numTile);

  // ================= VIEWPOINTS =================
  return {
    group: g,
    rooms: [
      { id: 'ngoai-cong',  name: 'Cổng & Quốc kỳ',  icon: '🚩', pos: [5.2, 2.6, 17.2], look: [-0.6, 3.4, 9.6] },
      { id: 'ngoai-vuon',  name: 'Vườn tulip',      icon: '🌷', pos: [4.6, 1.7, 8.2],  look: [-1.5, 0.7, 4.5] },
      { id: 'ngoai-hosen', name: 'Hồ sen & xích đu', icon: '🌸', pos: [-4.6, 1.8, 9.0], look: [-8.4, 0.6, 5.4] },
      { id: 'ngoai-hien',  name: 'Hiên nhà',        icon: '🚪', pos: [3.4, 1.9, 6.4],  look: [0, 1.5, 2.4] },
    ],
  };
});
