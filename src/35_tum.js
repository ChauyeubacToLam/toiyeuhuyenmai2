// ============================================================
// VILLA 3D — 35_tum.js
// Tầng tum (level 4): Phòng thờ trang nghiêm (tưởng niệm Chủ tịch
// Hồ Chí Minh & Đại tướng Võ Nguyên Giáp) + Sân thượng quanh tum
// (giàn hoa giấy, vườn rau thơm, bồn nước inox, năng lượng mặt trời).
// ============================================================

VILLA.register('tum', function(ctx){
  const { THREE, H, M, C } = ctx;
  const g = new THREE.Group();
  g.userData.level = 4;

  const FY = C.FLOOR_Y[4];            // 14.2
  const rng = H.rng(3535);

  // ---------- vật liệu riêng ----------
  const emberMat   = M.get(0xff7733, { e: 0xff5511, ei: 2.21, r: 0.55 }); // riêng để nhấp nháy
  const redLampMat = M.get(0xff4444, { e: 0xdd1111, ei: 1.6, r: 0.5 });
  const stickMat   = M.get(0x9a7a52, { r: 0.9 });
  const ceramic    = M.get(0xeef2f4, { r: 0.32 });
  const porcelain  = M.get(0xf6f1e6, { r: 0.4 });
  const terracotta = M.get(0xb0603f, { r: 0.9 });
  const rattan     = M.get(0xb08d5f, { r: 0.9 });
  const magenta    = M.get(0xd6408e, { r: 0.85 });
  const lemon      = M.get(0xf5c84f, { r: 0.35, transparent: true, opacity: 0.85 });
  const solarBlue  = M.get(0x16283e, { r: 0.15, m: 0.4 });
  const canBlue    = M.get(0x5a8fb5, { r: 0.5, m: 0.3 });
  const cushRed    = M.get(0xa8322a, { r: 0.9 });
  const tileOut    = M.get(0xd6cec0, { r: 0.92 });
  const yellowMum  = M.get(0xf2c22e, { r: 0.9 });

  function tmat(tex, r, doubleSide){
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: r === undefined ? 0.75 : r });
    if (doubleSide) m.side = THREE.DoubleSide;
    return m;
  }
  function starPath(gc, cx, cy, R, rot){
    gc.beginPath();
    for (let i = 0; i < 10; i++){
      const a = rot + i * Math.PI / 5, r = (i % 2 === 0) ? R : R * 0.42;
      const px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
      if (i === 0) gc.moveTo(px, py); else gc.lineTo(px, py);
    }
    gc.closePath();
  }
  function fitFont(gc, txt, maxW, px){
    let s = px;
    gc.font = 'bold ' + s + 'px Georgia, serif';
    while (gc.measureText(txt).width > maxW && s > 16){ s -= 2; gc.font = 'bold ' + s + 'px Georgia, serif'; }
  }

  // ============================================================
  // A) PHÒNG THỜ  (x -0.85..2.95, z -7.75..-1.65)
  // ============================================================

  // Sàn gỗ sẫm + len tường
  g.add(H.bbox(3.8, 0.02, 6.1, M.woodDark, 1.05, FY, -4.7));
  g.add(H.bbox(3.74, 0.1, 0.03, M.woodDarkFlat, 1.05, FY + 0.02, -7.735)); // sau
  g.add(H.bbox(0.03, 0.1, 6.0, M.woodDarkFlat, -0.835, FY + 0.02, -4.7));  // trái
  g.add(H.bbox(0.03, 0.1, 6.0, M.woodDarkFlat, 2.935, FY + 0.02, -4.7));   // phải
  g.add(H.bbox(1.7, 0.1, 0.03, M.woodDarkFlat, 0.0, FY + 0.02, -1.667));   // trước (trái cửa)
  g.add(H.bbox(1.1, 0.1, 0.03, M.woodDarkFlat, 2.4, FY + 0.02, -1.667));   // trước (phải cửa)

  // ---------- TỦ THỜ hai cấp ----------
  const cabTop = FY + 1.05; // 15.25
  g.add(H.bbox(1.9, 1.05, 0.62, M.woodDark, 1.05, FY, -7.44));
  // viền vàng
  g.add(H.box(1.9, 0.025, 0.025, M.gold, 1.05, cabTop - 0.012, -7.125));
  g.add(H.box(1.9, 0.025, 0.025, M.gold, 1.05, FY + 0.12, -7.125));
  g.add(H.box(0.025, 1.05, 0.025, M.gold, 0.113, FY + 0.525, -7.125));
  g.add(H.box(0.025, 1.05, 0.025, M.gold, 1.987, FY + 0.525, -7.125));
  g.add(H.box(0.025, 0.025, 0.62, M.gold, 0.113, cabTop - 0.012, -7.44));
  g.add(H.box(0.025, 0.025, 0.62, M.gold, 1.987, cabTop - 0.012, -7.44));
  // ô cánh chạm khắc (khung vàng + lòng gỗ)
  for (const px of [0.45, 1.05, 1.65]){
    g.add(H.box(0.5, 0.62, 0.02, M.gold, px, FY + 0.55, -7.122));
    g.add(H.box(0.42, 0.54, 0.028, M.woodDarkFlat, px, FY + 0.55, -7.12));
  }
  // cấp trên
  const tierTop = cabTop + 0.35; // 15.6
  g.add(H.bbox(1.3, 0.35, 0.35, M.woodDark, 1.05, cabTop, -7.575));
  g.add(H.box(1.3, 0.02, 0.02, M.gold, 1.05, tierTop - 0.01, -7.39));
  g.add(H.box(1.3, 0.02, 0.02, M.gold, 1.05, cabTop + 0.02, -7.39));

  // ---------- DI ẢNH (bài vị trang nghiêm — sao vàng nền đỏ thẫm) ----------
  function memorialTex(title, name, years){
    return H.canvasTex(360, 480, (gc, w, h) => {
      const grd = gc.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, '#6d1116'); grd.addColorStop(0.5, '#8d1a1f'); grd.addColorStop(1, '#5a0d12');
      gc.fillStyle = grd; gc.fillRect(0, 0, w, h);
      gc.strokeStyle = '#e8c85a';
      gc.lineWidth = 6; gc.strokeRect(14, 14, w - 28, h - 28);
      gc.lineWidth = 2; gc.strokeRect(26, 26, w - 52, h - 52);
      gc.lineWidth = 3;
      [[44, 44, 1, 1], [w - 44, 44, -1, 1], [44, h - 44, 1, -1], [w - 44, h - 44, -1, -1]].forEach(f => {
        const cx = f[0], cy = f[1], sx = f[2], sy = f[3];
        gc.beginPath(); gc.moveTo(cx + sx * 26, cy); gc.quadraticCurveTo(cx, cy, cx, cy + sy * 26); gc.stroke();
        gc.beginPath(); gc.arc(cx + sx * 7, cy + sy * 7, 3.5, 0, Math.PI * 2); gc.stroke();
      });
      // ngôi sao tỏa hào quang
      const scx = w / 2, scy = 138, R = 44;
      gc.strokeStyle = 'rgba(232,200,90,0.55)';
      for (let i = 0; i < 16; i++){
        const a = i * Math.PI / 8, r0 = R + 8, r1 = R + (i % 2 ? 18 : 30);
        gc.lineWidth = i % 2 ? 1.5 : 2.5;
        gc.beginPath();
        gc.moveTo(scx + Math.cos(a) * r0, scy + Math.sin(a) * r0);
        gc.lineTo(scx + Math.cos(a) * r1, scy + Math.sin(a) * r1);
        gc.stroke();
      }
      gc.fillStyle = '#f5d76e';
      starPath(gc, scx, scy, R, -Math.PI / 2); gc.fill();
      gc.strokeStyle = '#b8933a'; gc.lineWidth = 2; gc.stroke();
      // chữ vàng trang trọng
      gc.fillStyle = '#e8c85a'; gc.textAlign = 'center';
      fitFont(gc, title, w - 70, 34); gc.fillText(title, w / 2, 266);
      fitFont(gc, name, w - 56, 40); gc.fillText(name, w / 2, 330);
      gc.strokeStyle = 'rgba(232,200,90,0.6)'; gc.lineWidth = 1.5;
      gc.beginPath(); gc.moveTo(w / 2 - 70, 356); gc.lineTo(w / 2 + 70, 356); gc.stroke();
      gc.font = '28px Georgia, serif'; gc.fillText(years, w / 2, 398);
    });
  }
  function makePlaque(tex, W, Ht){
    const pg = new THREE.Group();
    pg.add(H.bbox(W + 0.1, Ht + 0.1, 0.025, M.gold, 0, 0, 0));
    pg.add(H.bbox(W + 0.04, Ht + 0.04, 0.035, M.gold, 0, 0.03, 0.006));
    pg.add(H.plane(W, Ht, tmat(tex, 0.6), 0, 0.05 + Ht / 2, 0.026));
    const strut = H.box(0.05, Ht * 0.7, 0.02, M.woodDarkFlat, 0, Ht * 0.3, -0.085);
    strut.rotation.x = 0.3;
    pg.add(strut);
    return pg;
  }
  const plaqueHo = makePlaque(memorialTex('CHỦ TỊCH', 'HỒ CHÍ MINH', '1890 – 1969'), 0.46, 0.6);
  H.at(plaqueHo, 0.72, tierTop, -7.55, 0.14);
  const plaqueGiap = makePlaque(memorialTex('ĐẠI TƯỚNG', 'VÕ NGUYÊN GIÁP', '1911 – 2013'), 0.42, 0.56);
  H.at(plaqueGiap, 1.42, tierTop, -7.55, -0.14);
  g.add(plaqueHo, plaqueGiap);

  // ---------- CỜ CHÉO (cờ Tổ quốc + cờ Đảng) ----------
  const flagVN = H.canvasTex(128, 86, (gc, w, h) => {
    gc.fillStyle = '#da251d'; gc.fillRect(0, 0, w, h);
    gc.fillStyle = '#ffde00'; starPath(gc, w / 2, h / 2, 24, -Math.PI / 2); gc.fill();
  });
  const flagParty = H.canvasTex(128, 86, (gc, w, h) => {
    gc.fillStyle = '#da251d'; gc.fillRect(0, 0, w, h);
    gc.strokeStyle = '#ffde00'; gc.fillStyle = '#ffde00';
    // liềm
    gc.lineWidth = 7;
    gc.beginPath(); gc.arc(w / 2 - 4, h / 2 + 2, 17, -1.1, 2.6); gc.stroke();
    gc.lineWidth = 4;
    gc.beginPath(); gc.moveTo(w / 2 + 8, h / 2 + 14); gc.lineTo(w / 2 + 16, h / 2 + 22); gc.stroke();
    // búa
    gc.save(); gc.translate(w / 2 + 2, h / 2 - 6); gc.rotate(-0.65);
    gc.fillRect(-11, -13, 22, 7); gc.fillRect(-2.5, -13, 5, 27);
    gc.restore();
  });
  const flagGroup = new THREE.Group();
  const pole1 = H.cyl(0.007, 0.007, 0.5, M.gold, 0, 0, 0, 8); pole1.rotation.z = 0.38;
  const pole2 = H.cyl(0.007, 0.007, 0.5, M.gold, 0, 0, 0, 8); pole2.rotation.z = -0.38;
  flagGroup.add(pole1, pole2);
  flagGroup.add(H.sph(0.013, M.gold, -0.093, 0.481, 0, 8));
  flagGroup.add(H.sph(0.013, M.gold, 0.093, 0.481, 0, 8));
  const fl1 = H.plane(0.24, 0.16, tmat(flagVN, 0.85, true), 0.035, 0.4, 0.012); fl1.rotation.z = -0.12;
  const fl2 = H.plane(0.24, 0.16, tmat(flagParty, 0.85, true), -0.035, 0.4, -0.012); fl2.rotation.z = 0.12;
  flagGroup.add(fl1, fl2);
  H.at(flagGroup, 1.07, tierTop, -7.68);
  g.add(flagGroup);

  // ---------- BÁT HƯƠNG + nhang cháy (nhấp nháy) ----------
  g.add(H.lathe([[0.001, 0], [0.07, 0], [0.1, 0.04], [0.12, 0.1], [0.11, 0.16], [0.088, 0.2], [0.095, 0.225]],
    M.bronze, 1.05, cabTop, -7.28, 20));
  g.add(H.torus(0.095, 0.008, M.gold, 1.05, cabTop + 0.225, -7.28, Math.PI / 2));
  const incGroup = new THREE.Group();
  for (let i = 0; i < 5; i++){
    const ix = 1.05 + (rng() - 0.5) * 0.09, iz = -7.28 + (rng() - 0.5) * 0.09;
    const st = H.cyl(0.0035, 0.0035, 0.3, stickMat, ix, cabTop + 0.1, iz, 6);
    st.rotation.z = (rng() - 0.5) * 0.1; st.rotation.x = (rng() - 0.5) * 0.1;
    incGroup.add(st);
    incGroup.add(H.sph(0.007, emberMat, ix, cabTop + 0.405, iz, 6));
  }
  incGroup.userData.tick = (t) => {
    emberMat.emissiveIntensity = 1.9 + Math.sin(t * 6.1) * 0.45 + Math.sin(t * 13.3) * 0.25;
  };
  g.add(incGroup);

  // ---------- ĐÔI HẠC ĐỒNG cưỡi rùa ----------
  function makeCrane(){
    const cg = new THREE.Group();
    const shell = H.sph(0.09, M.bronze, 0, 0.045, 0, 12); shell.scale.y = 0.5;
    const tHead = H.sph(0.028, M.bronze, 0, 0.05, 0.1, 8);
    const leg1 = H.cyl(0.006, 0.006, 0.1, M.bronze, -0.02, 0.08, 0.01, 6);
    const leg2 = H.cyl(0.006, 0.006, 0.1, M.bronze, 0.02, 0.08, -0.015, 6);
    const body = H.sph(0.055, M.bronze, 0, 0.21, -0.01, 12); body.scale.set(0.85, 0.8, 1.35);
    const tail = H.cone(0.02, 0.09, M.bronze, 0, 0.2, -0.09, 8); tail.rotation.x = -1.9;
    const neck = H.cyl(0.011, 0.014, 0.26, M.bronze, 0, 0.24, 0.045, 8); neck.rotation.x = -0.18;
    const head = H.sph(0.024, M.bronze, 0, 0.52, 0.075, 8);
    const beak = H.cone(0.008, 0.07, M.bronze, 0, 0.53, 0.09, 6); beak.rotation.x = 0.25;
    cg.add(shell, tHead, leg1, leg2, body, tail, neck, head, beak);
    return cg;
  }
  const craneL = makeCrane(); H.at(craneL, 0.25, cabTop, -7.5, 0.5);
  const craneR = makeCrane(); H.at(craneR, 1.85, cabTop, -7.5, -0.5);
  g.add(craneL, craneR);

  // ---------- CHÂN NẾN + ĐÈN THỜ ĐỎ + CHÉN NƯỚC ----------
  for (const cx of [0.52, 1.58]){
    g.add(H.cyl(0.03, 0.045, 0.02, M.gold, cx, cabTop, -7.3, 12));
    g.add(H.cyl(0.011, 0.011, 0.13, M.gold, cx, cabTop + 0.02, -7.3, 8));
    g.add(H.cyl(0.028, 0.02, 0.02, M.gold, cx, cabTop + 0.15, -7.3, 10));
    g.add(H.cyl(0.018, 0.018, 0.09, cushRed, cx, cabTop + 0.17, -7.3, 10));
    g.add(H.cone(0.011, 0.035, emberMat, cx, cabTop + 0.26, -7.3, 8));
  }
  for (const lx of [0.33, 1.77]){
    g.add(H.cyl(0.035, 0.045, 0.045, M.gold, lx, cabTop, -7.24, 12));
    g.add(H.cyl(0.012, 0.012, 0.1, M.gold, lx, cabTop + 0.045, -7.24, 8));
    const drop = H.sph(0.045, redLampMat, lx, cabTop + 0.2, -7.24, 12); drop.scale.y = 1.35;
    g.add(drop);
    g.add(H.cone(0.014, 0.03, M.gold, lx, cabTop + 0.26, -7.24, 8));
  }
  for (const wx of [0.97, 1.05, 1.13]) g.add(H.cyl(0.018, 0.014, 0.032, porcelain, wx, cabTop, -7.17, 10));

  // ---------- MÂM NGŨ QUẢ ----------
  g.add(H.cyl(0.15, 0.12, 0.018, M.gold, 0.78, cabTop, -7.27, 20));
  g.add(H.torus(0.148, 0.008, M.gold, 0.78, cabTop + 0.02, -7.27, Math.PI / 2));
  g.add(H.sph(0.055, M.get(0x8fae42, { r: 0.7 }), 0.78, cabTop + 0.07, -7.29, 12));            // bưởi
  g.add(H.sph(0.032, M.orange, 0.7, cabTop + 0.05, -7.21, 10));                                 // cam
  g.add(H.sph(0.032, M.orange, 0.86, cabTop + 0.05, -7.21, 10));
  g.add(H.sph(0.03, M.get(0xc0392b, { r: 0.5 }), 0.69, cabTop + 0.05, -7.33, 10));              // táo đỏ
  const mango = H.sph(0.03, yellowMum, 0.87, cabTop + 0.05, -7.33, 10); mango.scale.set(1.45, 0.8, 0.9);
  g.add(mango);                                                                                  // xoài
  const dragon = H.sph(0.035, M.get(0xe85f8a, { r: 0.6 }), 0.78, cabTop + 0.15, -7.27, 10);     // thanh long
  dragon.scale.y = 1.3; g.add(dragon);
  const sc1 = H.cone(0.008, 0.024, M.leaf, 0.755, cabTop + 0.185, -7.255, 6); sc1.rotation.z = 0.7;
  const sc2 = H.cone(0.008, 0.024, M.leaf, 0.805, cabTop + 0.185, -7.255, 6); sc2.rotation.z = -0.7;
  const sc3 = H.cone(0.008, 0.024, M.leaf, 0.78, cabTop + 0.19, -7.295, 6); sc3.rotation.x = -0.7;
  g.add(sc1, sc2, sc3);

  // ---------- BÌNH CÚC VÀNG (hoa instanced) ----------
  const vaseProf = [[0.001, 0], [0.045, 0], [0.062, 0.03], [0.075, 0.09], [0.05, 0.16], [0.035, 0.19], [0.046, 0.215]];
  g.add(H.lathe(vaseProf, ceramic, 0.16, cabTop, -7.3, 18));
  g.add(H.lathe(vaseProf, ceramic, 1.94, cabTop, -7.3, 18));
  const mumList = [], mumLeafList = [];
  for (const vx of [0.16, 1.94]){
    for (let i = 0; i < 7; i++){
      const a = i / 7 * Math.PI * 2;
      mumList.push({ p: [vx + Math.cos(a) * 0.045 * (i ? 1 : 0), cabTop + 0.24 + (i ? 0.02 : 0.06) + rng() * 0.02, -7.3 + Math.sin(a) * 0.045 * (i ? 1 : 0)], s: 0.8 + rng() * 0.5 });
    }
    for (let i = 0; i < 3; i++){
      const a = rng() * Math.PI * 2;
      mumLeafList.push({ p: [vx + Math.cos(a) * 0.06, cabTop + 0.2, -7.3 + Math.sin(a) * 0.06], ry: a, s: [1.6, 0.5, 0.9] });
    }
  }
  g.add(H.instanced(new THREE.SphereGeometry(0.03, 10, 8), yellowMum, mumList));
  g.add(H.instanced(new THREE.SphereGeometry(0.028, 8, 6), M.leafDark, mumLeafList));

  // ---------- HOÀNH PHI ----------
  const hpTex = H.canvasTex(1024, 210, (gc, w, h) => {
    const grd = gc.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, '#57150e'); grd.addColorStop(0.5, '#6d1d12'); grd.addColorStop(1, '#48100b');
    gc.fillStyle = grd; gc.fillRect(0, 0, w, h);
    gc.strokeStyle = '#e8c85a'; gc.lineWidth = 8; gc.strokeRect(12, 12, w - 24, h - 24);
    gc.lineWidth = 2.5; gc.strokeRect(26, 26, w - 52, h - 52);
    gc.lineWidth = 3;
    for (const f of [[40, 40], [w - 40, 40], [40, h - 40], [w - 40, h - 40]]){
      gc.beginPath(); gc.arc(f[0], f[1], 8, 0, Math.PI * 2); gc.stroke();
    }
    gc.fillStyle = '#f0cf60'; gc.textAlign = 'center';
    fitFont(gc, 'ĐỜI ĐỜI NHỚ ƠN BÁC', w - 130, 86);
    gc.fillText('ĐỜI ĐỜI NHỚ ƠN BÁC', w / 2, h / 2 + 32);
  });
  g.add(H.box(2.2, 0.45, 0.06, tmat(hpTex, 0.5), 1.05, 16.72, -7.71));
  g.add(H.cyl(0.045, 0.045, 0.5, M.gold, -0.05, 16.47, -7.71, 12));
  g.add(H.cyl(0.045, 0.045, 0.5, M.gold, 2.15, 16.47, -7.71, 12));

  // ---------- CÂU ĐỐI ----------
  function cauDoiTex(words){
    return H.canvasTex(128, 680, (gc, w, h) => {
      const grd = gc.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, '#7a1216'); grd.addColorStop(1, '#5c0d10');
      gc.fillStyle = grd; gc.fillRect(0, 0, w, h);
      gc.strokeStyle = '#e8c85a'; gc.lineWidth = 4; gc.strokeRect(8, 8, w - 16, h - 16);
      gc.fillStyle = '#f0cf60'; gc.textAlign = 'center';
      words.forEach((wd, i) => {
        fitFont(gc, wd, w - 26, 34);
        gc.fillText(wd, w / 2, 105 + i * 118);
      });
    });
  }
  g.add(H.box(0.32, 1.7, 0.05, tmat(cauDoiTex(['NƯỚC', 'NON', 'GHI', 'CÔNG', 'ĐỨC']), 0.6), -0.35, 15.9, -7.72));
  g.add(H.box(0.32, 1.7, 0.05, tmat(cauDoiTex(['DÂN', 'TỘC', 'NHỚ', 'ƠN', 'NGƯỜI']), 0.6), 2.45, 15.9, -7.72));

  // ---------- THẢM ĐỎ + ĐỆM QUỲ ----------
  const carpetTex = H.canvasTex(256, 640, (gc, w, h) => {
    gc.fillStyle = '#7c1418'; gc.fillRect(0, 0, w, h);
    gc.strokeStyle = '#d8b04a';
    gc.lineWidth = 8; gc.strokeRect(12, 12, w - 24, h - 24);
    gc.lineWidth = 2.5; gc.strokeRect(26, 26, w - 52, h - 52);
    gc.save(); gc.translate(w / 2, h / 2); gc.rotate(Math.PI / 4);
    gc.lineWidth = 3; gc.strokeRect(-46, -46, 92, 92); gc.strokeRect(-32, -32, 64, 64);
    gc.restore();
    gc.fillStyle = 'rgba(216,176,74,0.85)';
    for (const dy of [-210, 210]){
      gc.save(); gc.translate(w / 2, h / 2 + dy); gc.rotate(Math.PI / 4);
      gc.fillRect(-12, -12, 24, 24); gc.restore();
    }
  });
  g.add(H.bbox(1.2, 0.016, 3.0, tmat(carpetTex, 0.95), 1.05, FY + 0.022, -5.4));
  for (const kx of [0.78, 1.32]){
    g.add(H.cyl(0.2, 0.22, 0.09, cushRed, kx, FY + 0.04, -6.4, 16));
    g.add(H.sph(0.02, M.gold, kx, FY + 0.135, -6.4, 8));
  }

  // ---------- LỤC BÌNH + TỦ NHỎ ĐỒ LỄ + ĐÈN TƯỜNG ----------
  const lbProf = [[0.001, 0], [0.13, 0], [0.19, 0.14], [0.23, 0.44], [0.15, 0.74], [0.085, 0.9], [0.1, 1.0], [0.125, 1.08]];
  g.add(H.lathe(lbProf, ceramic, -0.45, FY, -7.35, 20));
  g.add(H.lathe(lbProf, ceramic, 2.55, FY, -7.35, 20));

  g.add(H.bbox(0.4, 0.7, 0.9, M.woodDark, -0.63, FY, -4.0));
  g.add(H.sph(0.016, M.gold, -0.42, FY + 0.42, -4.2, 8));
  g.add(H.sph(0.016, M.gold, -0.42, FY + 0.42, -3.8, 8));
  g.add(H.sph(0.035, M.orange, -0.63, FY + 0.735, -4.25, 10));
  g.add(H.sph(0.035, M.orange, -0.56, FY + 0.735, -4.12, 10));
  g.add(H.sph(0.032, M.get(0xc0392b, { r: 0.5 }), -0.68, FY + 0.732, -4.1, 10));
  g.add(H.bbox(0.16, 0.05, 0.1, cushRed, -0.62, FY + 0.7, -3.85));       // hộp nhang
  g.add(H.bbox(0.12, 0.04, 0.08, yellowMum, -0.62, FY + 0.7, -3.68));    // giấy tiền vàng

  for (const s of [[-0.83, -0.79], [2.93, 2.89]]){
    g.add(H.box(0.04, 0.22, 0.09, M.woodDarkFlat, s[0], 15.95, -4.7));
    g.add(H.cyl(0.035, 0.035, 0.12, M.lampWarm, s[1], 15.9, -4.7, 10));
  }

  // ============================================================
  // B) CHIẾU NGHỈ THANG (x 3.0..5.8, z -4.6..-1.65)
  // ============================================================
  g.add(H.cyl(0.14, 0.17, 0.26, terracotta, 4.6, FY, -2.15, 14));
  g.add(H.cyl(0.02, 0.03, 0.5, M.trunk, 4.6, FY + 0.24, -2.15, 8));
  g.add(H.sph(0.22, M.leaf, 4.6, FY + 0.85, -2.15, 12));
  g.add(H.sph(0.15, M.leafDark, 4.72, FY + 0.68, -2.05, 10));
  const lotusTex = H.canvasTex(300, 400, (gc, w, h) => {
    const grd = gc.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, '#dfeee6'); grd.addColorStop(1, '#9cc4b2');
    gc.fillStyle = grd; gc.fillRect(0, 0, w, h);
    gc.fillStyle = 'rgba(47,107,74,0.5)';
    gc.beginPath(); gc.ellipse(w / 2 - 40, h - 78, 88, 26, 0, 0, Math.PI * 2); gc.fill();
    gc.strokeStyle = '#4a8f5c'; gc.lineWidth = 6;
    gc.beginPath(); gc.moveTo(w / 2, h - 90); gc.quadraticCurveTo(w / 2 - 12, h - 170, w / 2, h - 236); gc.stroke();
    gc.fillStyle = '#e87ba6';
    for (let i = 0; i < 5; i++){
      const a = Math.PI + i * Math.PI / 4 - Math.PI / 8;
      gc.save(); gc.translate(w / 2, h - 236); gc.rotate(a + Math.PI / 2);
      gc.beginPath(); gc.ellipse(0, -34, 17, 36, 0, 0, Math.PI * 2); gc.fill(); gc.restore();
    }
    gc.fillStyle = '#f2a6c0';
    gc.beginPath(); gc.ellipse(w / 2 - 13, h - 258, 15, 30, -0.25, 0, Math.PI * 2); gc.fill();
    gc.beginPath(); gc.ellipse(w / 2 + 13, h - 258, 15, 30, 0.25, 0, Math.PI * 2); gc.fill();
    gc.fillStyle = '#f1c40f';
    gc.beginPath(); gc.arc(w / 2, h - 246, 9, 0, Math.PI * 2); gc.fill();
    gc.strokeStyle = '#d8b04a'; gc.lineWidth = 8; gc.strokeRect(10, 10, w - 20, h - 20);
  });
  g.add(H.box(0.05, 0.72, 0.54, M.woodDarkFlat, 3.06, 15.75, -3.2));
  const lotusPic = H.plane(0.44, 0.6, tmat(lotusTex, 0.7), 3.09, 15.75, -3.2, 0, Math.PI / 2);
  g.add(lotusPic);

  // ============================================================
  // C) SÂN THƯỢNG (mái quanh tum)
  // ============================================================
  // lát gạch ngoài trời
  g.add(H.bbox(4.8, 0.02, 9.6, tileOut, -3.4, FY, -3.0));
  g.add(H.bbox(6.8, 0.02, 3.3, tileOut, 2.4, FY, 0.15));

  // ---------- GIÀN PERGOLA + HOA GIẤY + ĐÈN DÂY ----------
  for (const p of [[-5.4, -1.1], [-1.7, -1.1], [-5.4, 1.6], [-1.7, 1.6]])
    g.add(H.bbox(0.12, 2.5, 0.12, M.white, p[0], FY, p[1]));
  g.add(H.bbox(4.1, 0.15, 0.12, M.white, -3.55, FY + 2.5, -1.1));
  g.add(H.bbox(4.1, 0.15, 0.12, M.white, -3.55, FY + 2.5, 1.6));
  const slatList = [];
  for (let i = 0; i < 7; i++) slatList.push({ p: [-5.3 + i * 0.6, FY + 2.69, 0.25] });
  g.add(H.instanced(new THREE.BoxGeometry(0.06, 0.08, 3.1), M.white, slatList));
  // dây leo
  for (const px of [-5.4, -1.7]){
    for (let i = 0; i < 3; i++){
      const v = H.cyl(0.012, 0.016, 2.55, M.trunk, px + (i - 1) * 0.07, FY, 1.6 + (i - 1) * 0.06, 6);
      v.rotation.z = (i - 1) * 0.05; v.rotation.x = (rng() - 0.5) * 0.06;
      g.add(v);
    }
  }
  // hoa giấy hồng cánh sen (instanced) + lá
  const blossom = [], bleaf = [];
  for (let i = 0; i < 7; i++) blossom.push({ p: [-5.4 + (rng() - 0.5) * 0.3, FY + 0.7 + i * 0.27, 1.6 + (rng() - 0.5) * 0.3], s: 0.7 + rng() * 0.8 });
  for (let i = 0; i < 6; i++) blossom.push({ p: [-1.7 + (rng() - 0.5) * 0.3, FY + 0.95 + i * 0.28, 1.6 + (rng() - 0.5) * 0.3], s: 0.7 + rng() * 0.8 });
  for (let i = 0; i < 27; i++) blossom.push({ p: [-5.3 + rng() * 3.5, FY + 2.72 + rng() * 0.16, -1.0 + rng() * 2.6], s: 0.7 + rng() * 0.9 });
  for (let i = 0; i < 10; i++) bleaf.push({ p: [(i % 2 ? -5.4 : -1.7) + (rng() - 0.5) * 0.34, FY + 0.8 + rng() * 1.7, 1.6 + (rng() - 0.5) * 0.34], s: 0.7 + rng() * 0.7 });
  for (let i = 0; i < 20; i++) bleaf.push({ p: [-5.3 + rng() * 3.5, FY + 2.68 + rng() * 0.2, -1.0 + rng() * 2.6], s: 0.7 + rng() * 0.8 });
  g.add(H.instanced(new THREE.SphereGeometry(0.065, 8, 6), magenta, blossom));
  g.add(H.instanced(new THREE.SphereGeometry(0.055, 8, 6), M.leaf, bleaf));
  // đèn dây zíc-zắc dưới giàn
  const zig = [];
  for (let i = 0; i < 7; i++) zig.push([-5.3 + i * 0.6, FY + 2.35, i % 2 ? -0.85 : 1.35]);
  const wireList = [], bulbList = [];
  for (let i = 0; i < 6; i++){
    const a = zig[i], b = zig[i + 1];
    const dx = b[0] - a[0], dz = b[2] - a[2], len = Math.sqrt(dx * dx + dz * dz);
    wireList.push({ p: [(a[0] + b[0]) / 2, a[1], (a[2] + b[2]) / 2], ry: Math.atan2(-dz, dx), s: [len, 1, 1] });
    for (const f of [0.2, 0.4, 0.6, 0.8])
      bulbList.push({ p: [a[0] + dx * f, a[1] - 0.045 - Math.sin(Math.PI * f) * 0.05, a[2] + dz * f] });
  }
  g.add(H.instanced(new THREE.BoxGeometry(1, 0.012, 0.012), M.black, wireList));
  g.add(H.instanced(new THREE.SphereGeometry(0.022, 8, 6), M.lampWarm, bulbList));

  // ---------- BỘ BÀN GHẾ MÂY ----------
  g.add(H.bbox(1.35, 0.32, 0.62, rattan, -3.55, FY, 1.2));
  g.add(H.bbox(1.35, 0.5, 0.14, rattan, -3.55, FY + 0.3, 1.46));
  g.add(H.bbox(0.14, 0.5, 0.62, rattan, -4.3, FY, 1.2));
  g.add(H.bbox(0.14, 0.5, 0.62, rattan, -2.8, FY, 1.2));
  g.add(H.bbox(0.56, 0.09, 0.46, M.fabricCream, -3.85, FY + 0.32, 1.14));
  g.add(H.bbox(0.56, 0.09, 0.46, M.fabricCream, -3.25, FY + 0.32, 1.14));
  g.add(H.bbox(0.5, 0.3, 0.1, M.fabricBlue, -3.85, FY + 0.42, 1.38));
  g.add(H.bbox(0.5, 0.3, 0.1, M.fabricBlue, -3.25, FY + 0.42, 1.38));
  function makeChair(){
    const cg = new THREE.Group();
    cg.add(H.bbox(0.62, 0.3, 0.6, rattan, 0, 0, 0));
    cg.add(H.bbox(0.62, 0.52, 0.12, rattan, 0, 0.24, -0.26));
    cg.add(H.bbox(0.5, 0.08, 0.46, M.fabricCream, 0, 0.3, 0.02));
    cg.add(H.bbox(0.46, 0.26, 0.09, M.fabricBlue, 0, 0.4, -0.19));
    return cg;
  }
  const ch1 = makeChair(); H.at(ch1, -4.85, FY, 0.25, Math.PI / 2);
  const ch2 = makeChair(); H.at(ch2, -2.25, FY, 0.25, -Math.PI / 2);
  g.add(ch1, ch2);
  g.add(H.cyl(0.11, 0.14, 0.32, rattan, -3.55, FY, 0.25, 14));
  g.add(H.cyl(0.42, 0.42, 0.05, rattan, -3.55, FY + 0.32, 0.25, 20));
  g.add(H.cyl(0.14, 0.14, 0.016, M.woodLight, -3.55, FY + 0.37, 0.25, 16));
  g.add(H.lathe([[0.001, 0], [0.05, 0], [0.066, 0.02], [0.075, 0.1], [0.05, 0.17], [0.056, 0.2]], lemon, -3.62, FY + 0.386, 0.2, 14));
  g.add(H.cyl(0.024, 0.02, 0.07, lemon, -3.45, FY + 0.386, 0.3, 10));
  g.add(H.cyl(0.024, 0.02, 0.07, lemon, -3.45, FY + 0.386, 0.16, 10));

  // ---------- VƯỜN RAU THƠM ----------
  for (const tx of [-4.75, -2.65]){
    g.add(H.bbox(1.9, 0.32, 0.5, M.wood, tx, FY, -7.55));
    g.add(H.bbox(1.78, 0.05, 0.4, M.soil, tx, FY + 0.27, -7.55));
  }
  const herbG = [], herbP = [];
  for (const tx of [-4.75, -2.65]){
    for (let i = 0; i < 10; i++){
      const hx = tx - 0.8 + (i % 5) * 0.4 + (rng() - 0.5) * 0.08;
      const hz = -7.66 + Math.floor(i / 5) * 0.2 + (rng() - 0.5) * 0.05;
      herbG.push({ p: [hx, FY + 0.34, hz], s: 0.7 + rng() * 0.8 });
    }
    for (let i = 0; i < 5; i++)
      herbP.push({ p: [tx - 0.7 + i * 0.35 + (rng() - 0.5) * 0.1, FY + 0.34, -7.56 + (rng() - 0.5) * 0.1], s: 0.6 + rng() * 0.7 });
  }
  g.add(H.instanced(new THREE.SphereGeometry(0.05, 8, 6), M.leaf, herbG));
  g.add(H.instanced(new THREE.SphereGeometry(0.045, 8, 6), M.get(0x6b4a7a, { r: 0.9 }), herbP));
  g.add(H.cyl(0.09, 0.1, 0.18, canBlue, -2.0, FY, -6.95, 14));            // bình tưới
  const spout = H.cyl(0.013, 0.02, 0.24, canBlue, -2.15, FY + 0.06, -6.95, 8);
  spout.rotation.z = 0.9; g.add(spout);
  g.add(H.torus(0.06, 0.01, canBlue, -1.9, FY + 0.16, -6.95, 0));
  const trowel = H.G(
    H.cyl(0.012, 0.012, 0.13, M.wood, 0, 0.1, 0, 8),
    H.bbox(0.05, 0.1, 0.012, M.steel, 0, 0, 0.008)
  );
  trowel.rotation.x = -0.45; H.at(trowel, -4.0, FY + 0.02, -7.22);
  g.add(trowel);

  // ---------- BỒN NƯỚC INOX + NĂNG LƯỢNG MẶT TRỜI ----------
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.6, 20), M.steel);
  tank.rotation.z = Math.PI / 2; tank.position.set(-4.6, 15.32, -6.2);
  tank.castShadow = true; tank.receiveShadow = true;
  g.add(tank);
  const capA = H.sph(0.55, M.steel, -5.4, 15.32, -6.2, 16); capA.scale.x = 0.5;
  const capB = H.sph(0.55, M.steel, -3.8, 15.32, -6.2, 16); capB.scale.x = 0.5;
  g.add(capA, capB);
  g.add(H.cyl(0.09, 0.09, 0.12, M.steel, -4.6, 15.85, -6.2, 12));
  for (const lx of [-5.15, -4.05]){
    const l1 = H.box(0.05, 1.15, 0.06, M.metalDark, lx, FY + 0.55, -6.2); l1.rotation.x = 0.42;
    const l2 = H.box(0.05, 1.15, 0.06, M.metalDark, lx, FY + 0.55, -6.2); l2.rotation.x = -0.42;
    g.add(l1, l2);
  }
  g.add(H.box(1.4, 0.05, 0.05, M.metalDark, -4.6, FY + 0.24, -6.43));
  g.add(H.box(1.4, 0.05, 0.05, M.metalDark, -4.6, FY + 0.24, -5.97));
  // máy nước nóng mặt trời
  const panel = H.box(1.6, 0.06, 1.0, solarBlue, -2.5, FY + 0.42, -6.5);
  panel.rotation.x = 0.52; g.add(panel);
  const solarTank = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 1.7, 16), M.steel);
  solarTank.rotation.z = Math.PI / 2; solarTank.position.set(-2.5, 15.0, -6.97);
  solarTank.castShadow = true; solarTank.receiveShadow = true;
  g.add(solarTank);
  g.add(H.bbox(0.05, 0.66, 0.05, M.metalDark, -3.2, FY, -6.88));
  g.add(H.bbox(0.05, 0.66, 0.05, M.metalDark, -1.8, FY, -6.88));
  g.add(H.bbox(0.05, 0.15, 0.05, M.metalDark, -3.2, FY, -6.12));
  g.add(H.bbox(0.05, 0.15, 0.05, M.metalDark, -1.8, FY, -6.12));

  // ---------- GHẾ NẰM PHƠI NẮNG + Ô DÙ ----------
  g.add(H.bbox(1.62, 0.16, 0.6, rattan, 1.7, FY + 0.02, 1.1));
  g.add(H.bbox(1.08, 0.07, 0.52, M.fabricCream, 1.44, FY + 0.18, 1.1));
  const backRest = H.box(0.62, 0.07, 0.52, M.fabricCream, 2.32, FY + 0.34, 1.1);
  backRest.rotation.z = 0.55; g.add(backRest);
  g.add(H.cyl(0.15, 0.17, 0.4, rattan, 0.72, FY + 0.02, 1.15, 14));
  g.add(H.cyl(0.02, 0.02, 2.0, M.metalDark, 2.9, FY + 0.02, 1.45, 10));
  g.add(H.cone(0.13, 1.1, M.get(0xd96a4f, { r: 0.85 }), 2.9, FY + 0.85, 1.45, 12));
  g.add(H.sph(0.03, M.metalDark, 2.9, FY + 2.06, 1.45, 8));

  // ---------- CHẬU CÂY LỚN DỌC LAN CAN ----------
  for (const p of [[5.35, 1.3], [4.3, 1.55], [-5.45, -2.5], [-5.45, -4.4]]){
    g.add(H.cyl(0.2, 0.25, 0.36, terracotta, p[0], FY + 0.02, p[1], 14));
    g.add(H.cyl(0.17, 0.17, 0.05, M.soil, p[0], FY + 0.33, p[1], 12));
    g.add(H.sph(0.27, M.leaf, p[0], FY + 0.68, p[1], 12));
    g.add(H.sph(0.18, M.leafDark, p[0] + 0.13, FY + 0.52, p[1] - 0.09, 10));
  }

  // ---------- ĐÔI ĐÈN LỒNG bên cửa tum ----------
  for (const lx of [0.75, 1.95]){
    g.add(H.bbox(0.08, 0.6, 0.08, M.metalDark, lx, FY + 0.02, -1.18));
    g.add(H.bbox(0.16, 0.2, 0.16, M.metalDark, lx, FY + 0.62, -1.18));
    g.add(H.bbox(0.1, 0.14, 0.1, M.lampWarm, lx, FY + 0.65, -1.18));
    g.add(H.cone(0.12, 0.09, M.metalDark, lx, FY + 0.82, -1.18, 4));
  }

  // ============================================================
  return {
    group: g,
    rooms: [
      { id: 'tum-tho', name: 'Phòng thờ', icon: '🙏', level: 4,
        pos: [1.05, 16.0, -2.4], look: [1.05, 15.4, -7.2] },
      { id: 'tum-santhuong', name: 'Sân thượng', icon: '🪴', level: 4,
        pos: [2.0, 16.4, 1.0], look: [-4.0, 14.9, -2.0] }
    ]
  };
});
