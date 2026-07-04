// ============================================================
// VILLA 3D — 33_floor3.js
// TẦNG 3 — MASTER SUITE CÔNG CHÚA HỒNG: giường màn khung vàng,
// vương miện, 17 gấu bông, bàn trang điểm, đèn chùm hồng,
// phòng thay đồ, phòng tắm master. Level 2, sàn y = 7.2.
// ============================================================

VILLA.register('floor3', function(ctx){
  const { THREE, H, M, C } = ctx;
  const g = new THREE.Group();
  g.userData.level = 2;
  const FY = C.FLOOR_Y[2]; // 7.2
  const PI = Math.PI;
  const rnd = H.rng(303);

  // Vật liệu riêng của tầng (không đụng vật liệu chung)
  const sheer   = M.get(0xf8d3e2, { transparent: true, opacity: 0.32, side: 'double', r: 0.9 });
  const velvet  = M.get(0xd9769f, { r: 0.95 });
  const rugPink = M.get(0xfad2da, { r: 1.0 });
  const rugWhite= M.get(0xf3efe9, { r: 1.0 });
  const fairyMat= M.get(0xffd7e6, { e: 0xff9ec4, ei: 1.21, r: 0.4 });
  const mirrorM = M.get(0xcfe0ea, { r: 0.03, m: 1.0, envi: 1.6 });

  // ---------- sàn thảm gỗ + panel tường hồng ----------
  // panel hồng ốp tường đầu giường (z=-3.5) + tường trái (x=-5.8)
  g.add(H.box(8.75, 3.28, 0.035, M.wallPink, -1.42, FY + 1.65, -3.44));
  g.add(H.box(0.035, 3.28, 5.28, M.wallPink, -5.76, FY + 1.65, -0.85));
  // wainscot trắng + chỉ vàng
  g.add(H.box(8.75, 0.9, 0.02, M.white, -1.42, FY + 0.45, -3.42));
  g.add(H.box(8.75, 0.035, 0.02, M.gold, -1.42, FY + 0.92, -3.415));
  g.add(H.box(0.02, 0.9, 5.28, M.white, -5.74, FY + 0.45, -0.85));
  g.add(H.box(0.02, 0.035, 5.28, M.gold, -5.735, FY + 0.92, -0.85));

  // ================= GIƯỜNG MÀN CÔNG CHÚA =================
  const bed = new THREE.Group();
  const BX = -2.4, BZ = -2.2; // tâm giường, đầu giường sát tường z=-3.5
  // bệ + chân váy giường
  bed.add(H.bbox(2.3, 0.32, 2.2, M.white, BX, FY, BZ));
  bed.add(H.bbox(2.26, 0.3, 2.16, M.pinkPastel, BX, FY + 0.01, BZ + 0.02));
  // đệm + ga
  bed.add(H.bbox(2.2, 0.28, 2.05, M.get(0xfdfbf7, { r: 0.9 }), BX, FY + 0.32, BZ + 0.04));
  // chăn hồng phủ 2/3 dưới
  bed.add(H.bbox(2.24, 0.14, 1.35, M.pinkPastel, BX, FY + 0.55, BZ + 0.38));
  // dải chăn đậm gấp cuối giường
  bed.add(H.bbox(2.24, 0.16, 0.45, M.pinkDeep, BX, FY + 0.56, BZ + 0.82));
  // đầu giường bọc nệm hoa hồng + nút
  bed.add(H.bbox(2.3, 1.25, 0.14, velvet, BX, FY + 0.32, BZ - 1.02));
  {
    const btnList = [];
    for (let r = 0; r < 3; r++)
      for (let c = 0; c < 7; c++)
        btnList.push({ p: [BX - 0.9 + c * 0.3, FY + 0.75 + r * 0.28, BZ - 0.945] });
    bed.add(H.instanced(new THREE.SphereGeometry(0.022, 8, 6), M.get(0xc65f8b, { r: 0.6 }), btnList));
  }
  // gối: 4 trắng + 2 hồng (cầu nén dẹt cho mềm mại)
  const pilMat = [M.white, M.white, M.white, M.white, M.pinkPastel, M.pink];
  for (let i = 0; i < 6; i++){
    const row = i < 4 ? 0 : 1;
    const px = BX - 0.78 + (i % 4) * 0.52 + (row ? 0.35 : 0);
    const p = H.sph(0.24, pilMat[i], px, FY + 0.68 + row * 0.1, BZ - 0.78 + row * 0.16, 12);
    p.scale.set(1, 0.42, 0.62);
    p.rotation.y = (rnd() - 0.5) * 0.3;
    p.rotation.x = -0.35;
    bed.add(p);
  }
  // 4 cột vàng + khung màn trên
  const postXZ = [[-1.1, -1.05], [1.1, -1.05], [-1.1, 1.05], [1.1, 1.05]];
  for (const [dx, dz] of postXZ){
    bed.add(H.cyl(0.035, 0.035, 2.5, M.gold, BX + dx, FY, BZ + dz, 10));
    bed.add(H.sph(0.06, M.gold, BX + dx, FY + 2.53, BZ + dz, 10));
  }
  bed.add(H.box(2.28, 0.05, 0.05, M.gold, BX, FY + 2.48, BZ - 1.05));
  bed.add(H.box(2.28, 0.05, 0.05, M.gold, BX, FY + 2.48, BZ + 1.05));
  bed.add(H.box(0.05, 0.05, 2.15, M.gold, BX - 1.1, FY + 2.48, BZ));
  bed.add(H.box(0.05, 0.05, 2.15, M.gold, BX + 1.1, FY + 2.48, BZ));
  // màn voan 4 góc + drape đỉnh
  for (const [dx, dz] of postXZ){
    const cur = H.curtain(0.55, 2.35, sheer, 4);
    cur.position.set(BX + dx - 0.02 * Math.sign(dx), FY + 2.47, BZ + dz);
    cur.rotation.y = dz < 0 ? 0 : PI;
    bed.add(cur);
  }
  const swag = H.curtain(2.3, 0.5, sheer, 7);
  swag.position.set(BX, FY + 2.5, BZ + 1.07);
  bed.add(swag);
  g.add(bed);

  // Vương miện vàng trên tường đầu giường + voan rủ 2 bên
  {
    const crown = new THREE.Group();
    crown.add(H.cyl(0.16, 0.18, 0.1, M.gold, 0, 0, 0, 12));
    for (let i = 0; i < 5; i++){
      const a = (i / 5) * PI * 2;
      crown.add(H.cone(0.035, 0.14, M.gold, Math.cos(a) * 0.14, 0.1, Math.sin(a) * 0.14, 8));
      crown.add(H.sph(0.02, M.gold, Math.cos(a) * 0.14, 0.27, Math.sin(a) * 0.14, 8));
    }
    crown.position.set(BX, FY + 2.9, -3.38);
    crown.rotation.x = 0.25;
    g.add(crown);
    for (const s of [-1, 1]){
      const drape = H.curtain(0.7, 2.2, sheer, 4);
      drape.position.set(BX + s * 0.45, FY + 2.85, -3.4);
      drape.rotation.y = s * 0.35;
      g.add(drape);
    }
  }

  // Đèn dây fairy nhấp nháy dọc khung màn + tường đầu giường
  {
    const pts = [];
    for (let i = 0; i < 22; i++) pts.push({ p: [BX - 1.1 + (i / 21) * 2.2, FY + 2.48 + Math.sin(i * 1.3) * 0.06, BZ + 1.08] });
    for (let i = 0; i < 18; i++) pts.push({ p: [BX - 1.7 + (i / 17) * 3.4, FY + 2.75 + Math.sin(i * 0.9) * 0.09, -3.4] });
    const fairy = H.instanced(new THREE.SphereGeometry(0.018, 6, 5), fairyMat, pts);
    fairy.castShadow = false;
    const holder = new THREE.Group();
    holder.add(fairy);
    holder.userData.tick = (t) => { fairyMat.emissiveIntensity = 1.35 + Math.sin(t * 2.2) * 0.45; };
    g.add(holder);
  }

  // ================= 17 GẤU BÔNG =================
  const bearCols = [0xd9a066, 0xffffff, 0xf3b8cc, 0xc8a2c8, 0x8a6642, 0xe8d3b8];
  function bear(size, ci, x, y, z, ry){
    const b = H.teddy(size, bearCols[ci % bearCols.length]);
    b.position.set(x, y, z); b.rotation.y = ry;
    return b;
  }
  // 5 trên giường
  g.add(bear(0.42, 0, BX - 0.7, FY + 0.62, BZ - 0.55, 0.5));
  g.add(bear(0.3, 1, BX - 0.25, FY + 0.62, BZ - 0.62, -0.3));
  g.add(bear(0.34, 2, BX + 0.35, FY + 0.62, BZ - 0.5, 0.15));
  g.add(bear(0.26, 3, BX + 0.8, FY + 0.62, BZ - 0.6, -0.6));
  g.add(bear(0.3, 4, BX + 0.1, FY + 0.7, BZ + 0.55, 2.8));
  // 2 gấu to ngồi sàn hai bên giường
  g.add(bear(0.72, 0, BX - 1.55, FY, BZ + 0.9, 0.9));
  g.add(bear(0.62, 2, BX + 1.55, FY, BZ + 0.95, -0.9));
  // kệ gấu trắng 3 tầng bên tường trái + 6 gấu
  {
    const SX = -5.55, SZ = 1.0;
    g.add(H.bbox(1.25, 0.05, 0.32, M.white, SX, FY + 0.5, SZ, PI / 2));
    g.add(H.bbox(1.25, 0.05, 0.32, M.white, SX, FY + 0.95, SZ, PI / 2));
    g.add(H.bbox(1.25, 0.05, 0.32, M.white, SX, FY + 1.4, SZ, PI / 2));
    g.add(H.bbox(0.05, 1.5, 0.32, M.white, SX, FY, SZ - 0.62, PI / 2));
    g.add(H.bbox(0.05, 1.5, 0.32, M.white, SX, FY, SZ + 0.62, PI / 2));
    const sy = [0.55, 0.55, 1.0, 1.0, 1.45, 1.45];
    for (let i = 0; i < 6; i++){
      g.add(bear(0.24 + (i % 3) * 0.03, i, SX + 0.02, FY + sy[i], SZ - 0.3 + (i % 2) * 0.6, PI / 2 + (rnd() - 0.5) * 0.5));
    }
  }
  // 1 trên ghế bành, 1 ở đôn trang điểm, 1 góc đọc sách, 1 ban công (thêm dưới)
  g.add(bear(0.3, 5, 1.9, FY + 0.42, 0.7, -2.2));
  g.add(bear(0.22, 1, -4.85, FY + 0.48, -1.9, 1.2));

  // ================= BÀN TRANG ĐIỂM =================
  {
    const VX = -5.45, VZ = -0.35;
    const v = new THREE.Group();
    v.add(H.bbox(0.42, 0.06, 1.1, M.white, VX, FY + 0.72, VZ));
    for (const [dx, dz] of [[-0.16, -0.48], [-0.16, 0.48], [0.16, -0.48], [0.16, 0.48]]){
      const leg = H.cyl(0.02, 0.028, 0.72, M.white, VX + dx, FY, VZ + dz, 8);
      v.add(leg);
    }
    // gương oval khung vàng
    const frame = H.torus(0.34, 0.028, M.gold, VX - 0.05, FY + 1.45, VZ, 0);
    frame.rotation.y = PI / 2; frame.scale.y = 1.25;
    v.add(frame);
    const mir = new THREE.Mesh(new THREE.CircleGeometry(0.32, 24), mirrorM);
    mir.position.set(VX - 0.04, FY + 1.45, VZ);
    mir.rotation.y = PI / 2; mir.scale.y = 1.25;
    v.add(mir);
    // bóng đèn quanh gương
    const bulbs = [];
    for (let i = 0; i < 10; i++){
      const a = -PI / 2 + (i / 9) * PI;
      bulbs.push({ p: [VX - 0.045, FY + 1.45 + Math.sin(a) * 0.47, VZ + Math.cos(a) * 0.4] });
    }
    const bl = H.instanced(new THREE.SphereGeometry(0.022, 8, 6), M.lampWarm, bulbs);
    bl.castShadow = false;
    v.add(bl);
    // đôn nhung hồng + mỹ phẩm
    v.add(H.cyl(0.16, 0.18, 0.42, velvet, VX + 0.55, FY, VZ, 14));
    v.add(H.cyl(0.02, 0.02, 0.09, M.gold, VX - 0.05, FY + 0.78, VZ - 0.3, 8));
    v.add(H.cyl(0.03, 0.03, 0.06, M.pinkHot, VX - 0.02, FY + 0.78, VZ - 0.18, 8));
    v.add(H.lathe([[0.001, 0], [0.035, 0.01], [0.04, 0.06], [0.018, 0.09], [0.022, 0.12]], M.get(0xe8c8d8, { r: 0.2, m: 0.3, envi: 1.3 }), VX - 0.06, FY + 0.78, VZ + 0.12, 12));
    v.add(H.lathe([[0.001, 0], [0.028, 0.01], [0.032, 0.05], [0.014, 0.07], [0.016, 0.1]], M.get(0xd4af6a, { r: 0.2, m: 0.6, envi: 1.3 }), VX + 0.02, FY + 0.78, VZ + 0.28, 12));
    g.add(v);
  }

  // ================= ĐÈN CHÙM HỒNG =================
  {
    const ch = new THREE.Group();
    const CX = -1.4, CY = FY + 2.72, CZ = -0.8;
    ch.add(H.cyl(0.01, 0.01, 0.55, M.gold, CX, CY + 0.18, CZ, 6));
    const ring = H.torus(0.4, 0.03, M.gold, CX, CY, CZ, PI / 2);
    ch.add(ring);
    const core = H.sph(0.09, M.lampWarm, CX, CY - 0.05, CZ, 10);
    core.castShadow = false;
    ch.add(core);
    const drops = [];
    for (let i = 0; i < 16; i++){
      const a = (i / 16) * PI * 2;
      drops.push({ p: [CX + Math.cos(a) * 0.4, CY - 0.16 - (i % 2) * 0.07, CZ + Math.sin(a) * 0.4] });
    }
    const dr = H.instanced(new THREE.ConeGeometry(0.028, 0.12, 6), M.glassPink, drops);
    dr.castShadow = false;
    ch.add(dr);
    g.add(ch);
  }

  // ================= THẢM + GHẾ + TV + TỦ =================
  {
    const rug = H.cyl(1.65, 1.65, 0.025, rugPink, BX, FY + 0.001, BZ + 1.9, 28);
    rug.receiveShadow = true;
    g.add(rug);
    g.add(H.bbox(1.3, 0.02, 0.7, rugWhite, -4.6, FY + 0.002, -0.3));
    // ghế bành nhung hồng + bàn trà nhỏ
    const arm = new THREE.Group();
    arm.add(H.bbox(0.7, 0.32, 0.65, velvet, 1.9, FY + 0.08, 0.7));
    arm.add(H.bbox(0.7, 0.5, 0.16, velvet, 1.9, FY + 0.3, 0.98));
    arm.add(H.bbox(0.14, 0.3, 0.55, velvet, 1.58, FY + 0.28, 0.7));
    arm.add(H.bbox(0.14, 0.3, 0.55, velvet, 2.22, FY + 0.28, 0.7));
    g.add(arm);
    g.add(H.cyl(0.22, 0.25, 0.45, M.white, 1.15, FY, 0.85, 14));
    g.add(H.lathe([[0.001, 0], [0.05, 0.005], [0.055, 0.05], [0.02, 0.07], [0.028, 0.13], [0.05, 0.15]], M.gold, 1.12, FY + 0.45, 0.85, 12));
    // TV 50" tường đầu giường phía đối diện + console vàng kem
    g.add(H.bbox(1.5, 0.4, 0.35, M.get(0xf0e3d0, { r: 0.7 }), 0.9, FY, -3.28));
    g.add(H.box(1.15, 0.66, 0.035, M.black, 0.9, FY + 1.35, -3.4));
    const tvGlow = H.box(1.08, 0.6, 0.01, M.get(0x1a1626, { e: 0x4a3960, ei: 0.5, r: 0.5 }), 0.9, FY + 1.35, -3.375);
    tvGlow.castShadow = false;
    g.add(tvGlow);
    // tủ quần áo trắng tay nắm vàng (góc phải đầu giường)
    const ward = new THREE.Group();
    ward.add(H.bbox(1.7, 2.5, 0.55, M.white, 2.1, FY, -3.2));
    ward.add(H.box(0.02, 2.3, 0.02, M.gold, 2.05, FY + 1.3, -2.91));
    ward.add(H.cyl(0.015, 0.015, 0.22, M.gold, 1.9, FY + 1.15, -2.9, 6));
    ward.add(H.cyl(0.015, 0.015, 0.22, M.gold, 2.3, FY + 1.15, -2.9, 6));
    g.add(ward);
  }

  // ================= TRANH TƯỜNG + CỜ DÂY =================
  {
    // tranh lâu đài cổ tích
    const castleTex = H.canvasTex(360, 260, (c, w, h) => {
      const grd = c.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, '#3a2a55'); grd.addColorStop(0.55, '#b06a8e'); grd.addColorStop(1, '#f2b8a0');
      c.fillStyle = grd; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,0.9)';
      for (let i = 0; i < 40; i++){ c.fillRect(Math.random() * w, Math.random() * h * 0.5, 1.6, 1.6); }
      c.fillStyle = '#2a1f3d';
      c.fillRect(140, 120, 80, 90);
      c.fillRect(120, 100, 20, 110); c.fillRect(220, 100, 20, 110);
      c.beginPath(); c.moveTo(110, 100); c.lineTo(130, 60); c.lineTo(150, 100); c.fill();
      c.beginPath(); c.moveTo(210, 100); c.lineTo(230, 60); c.lineTo(250, 100); c.fill();
      c.beginPath(); c.moveTo(155, 120); c.lineTo(180, 75); c.lineTo(205, 120); c.fill();
      c.fillStyle = '#ffd9a0'; c.fillRect(172, 160, 16, 26);
    });
    const p1 = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.85), new THREE.MeshStandardMaterial({ map: castleTex, roughness: 0.85 }));
    p1.position.set(-3.9, FY + 1.95, -3.41);
    g.add(p1);
    g.add(H.box(1.23, 0.93, 0.03, M.gold, -3.9, FY + 1.95, -3.425));
    // tranh kỳ lân cute
    const uniTex = H.canvasTex(300, 300, (c, w, h) => {
      c.fillStyle = '#fbe9f1'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffffff';
      c.beginPath(); c.ellipse(150, 190, 62, 42, 0, 0, PI * 2); c.fill();
      c.beginPath(); c.ellipse(198, 130, 30, 26, 0.3, 0, PI * 2); c.fill();
      c.strokeStyle = '#e896bb'; c.lineWidth = 9; c.lineCap = 'round';
      for (let i = 0; i < 4; i++){
        c.beginPath(); c.arc(196 - i * 14, 118 + i * 12, 16, PI * 0.3, PI * 1.2); c.stroke();
      }
      c.fillStyle = '#e8c85a';
      c.beginPath(); c.moveTo(212, 108); c.lineTo(230, 70); c.lineTo(220, 106); c.fill();
      c.fillStyle = '#3a3340';
      c.beginPath(); c.arc(206, 128, 3.4, 0, PI * 2); c.fill();
      for (const [lx, ly] of [[110, 222], [135, 228], [165, 228], [190, 222]]){
        c.fillStyle = '#ffffff'; c.fillRect(lx, ly, 12, 34);
      }
      c.fillStyle = '#f4b8d0';
      c.beginPath(); c.arc(96, 190, 20, 0, PI * 2); c.fill();
      c.beginPath(); c.arc(80, 205, 14, 0, PI * 2); c.fill();
    });
    const p2 = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshStandardMaterial({ map: uniTex, roughness: 0.85 }));
    p2.position.set(-5.765, FY + 1.9, -2.5);
    p2.rotation.y = PI / 2;
    g.add(p2);
    g.add(H.box(0.03, 0.88, 0.88, M.gold, -5.775, FY + 1.9, -2.5));
    // dây cờ tam giác pastel
    const bunting = [];
    const bcols = [0xf4b8cc, 0xbfd8f0, 0xf7e3b0, 0xcfe8c8, 0xe0c8ec];
    for (let i = 0; i < 9; i++){
      bunting.push({ p: [-5.72, FY + 2.62 - Math.sin((i / 8) * PI) * 0.22, 0.05 - 1.3 + i * 0.32], ry: PI / 2, s: 1 });
    }
    bunting.forEach((b, i) => {
      const tri = H.cone(0.07, 0.16, M.get(bcols[i % 5], { r: 0.9 }), 0, 0, 0, 4);
      tri.rotation.z = PI;
      tri.position.set(b.p[0], b.p[1], b.p[2]);
      g.add(tri);
    });
  }

  // ================= GÓC ĐỌC SÁCH (nook phải) =================
  {
    // ghế băng cửa sổ + nệm hồng
    g.add(H.bbox(0.6, 0.42, 2.2, M.white, 5.45, FY, 0.5));
    g.add(H.bbox(0.56, 0.09, 2.1, M.pinkPastel, 5.45, FY + 0.42, 0.5));
    g.add(H.bbox(0.5, 0.14, 0.36, M.pink, 5.42, FY + 0.51, -0.1, 0.2));
    g.add(bear(0.28, 3, 5.4, FY + 0.51, 1.0, -PI / 2));
    // kệ sách trắng + sách pastel instanced
    g.add(H.bbox(1.0, 1.5, 0.28, M.white, 4.0, FY, -2.4));
    const books = [];
    const bookGeo = new THREE.BoxGeometry(0.035, 0.2, 0.16);
    for (let s = 0; s < 3; s++){
      let bx = 3.56;
      while (bx < 4.42){
        books.push({ p: [bx, FY + 0.28 + s * 0.45 + 0.1, -2.4], s: [1, 0.8 + rnd() * 0.5, 1] });
        bx += 0.045 + rnd() * 0.02;
      }
    }
    const bookMat = M.get(0xf0c8d8, { r: 0.85 });
    const bm = H.instanced(bookGeo, bookMat, books);
    bm.castShadow = false;
    g.add(bm);
    // bàn trà nhỏ + hộp nhạc + giày búp bê
    g.add(H.cyl(0.24, 0.26, 0.4, M.woodLight, 4.6, FY, 0.6, 14));
    g.add(H.bbox(0.14, 0.1, 0.1, M.gold, 4.58, FY + 0.4, 0.55));
    g.add(H.bbox(0.07, 0.04, 0.18, M.pinkHot, 4.4, FY + 0.001, 1.15, 0.4));
    g.add(H.bbox(0.07, 0.04, 0.18, M.pinkHot, 4.52, FY + 0.001, 1.18, 0.15));
  }

  // ================= RÈM CỬA SỔ TRƯỚC =================
  for (const wx of [1.8, 4.3]){
    const rod = H.cyl(0.018, 0.018, 1.9, M.gold, wx, FY + 2.62, 1.62, 8);
    rod.rotation.z = PI / 2;
    g.add(rod);
    for (const s of [-0.75, 0.75]){
      const cur = H.curtain(0.5, 2.5, M.get(0xeab8cc, { r: 0.92, side: 'double' }), 4);
      cur.position.set(wx + s, FY + 2.6, 1.58);
      g.add(cur);
    }
    const sheerC = H.curtain(1.3, 2.45, sheer, 6);
    sheerC.position.set(wx, FY + 2.58, 1.62);
    g.add(sheerC);
  }

  // ================= BAN CÔNG HOA HỒNG =================
  {
    const bal = new THREE.Group();
    // bàn bistro + 2 ghế
    bal.add(H.cyl(0.3, 0.03, 0.04, M.white, -0.9, FY + 0.72, 2.65, 14));
    bal.add(H.cyl(0.03, 0.03, 0.72, M.white, -0.9, FY, 2.65, 8));
    bal.add(H.cyl(0.2, 0.22, 0.06, M.white, -0.9, FY + 0.03, 2.65, 12));
    for (const s of [-0.62, 0.62]){
      bal.add(H.cyl(0.19, 0.2, 0.44, M.get(0xf3dee8, { r: 0.9 }), -0.9 + s, FY, 2.7, 12));
    }
    bal.add(H.lathe([[0.001, 0], [0.04, 0.005], [0.05, 0.07], [0.03, 0.1], [0.035, 0.14]], M.glassPink, -0.98, FY + 0.76, 2.6, 10));
    bal.add(H.lathe([[0.001, 0], [0.04, 0.005], [0.05, 0.07], [0.03, 0.1], [0.035, 0.14]], M.glassPink, -0.8, FY + 0.76, 2.68, 10));
    // giàn hoa hồng leo 2 đầu ban công
    for (const ex of [-3.85, 3.85]){
      bal.add(H.box(0.06, 1.1, 1.2, M.white, ex, FY + 0.6, 2.65));
      const roses = [], leaves = [];
      for (let i = 0; i < 22; i++){
        roses.push({ p: [ex + (rnd() - 0.5) * 0.16, FY + 0.25 + rnd() * 1.0, 2.15 + rnd() * 1.0], s: 0.8 + rnd() * 0.5 });
        leaves.push({ p: [ex + (rnd() - 0.5) * 0.2, FY + 0.2 + rnd() * 1.05, 2.1 + rnd() * 1.1], s: 0.8 + rnd() * 0.6 });
      }
      const rm = H.instanced(new THREE.SphereGeometry(0.045, 8, 6), M.get(0xe0709c, { r: 0.85 }), roses);
      const lm = H.instanced(new THREE.SphereGeometry(0.05, 7, 5), M.leaf, leaves);
      rm.castShadow = false; lm.castShadow = false;
      bal.add(rm, lm);
    }
    // 6 chậu hoa trên lan can
    const boxes = [];
    for (let i = 0; i < 6; i++) boxes.push({ p: [-3.2 + i * 1.28, FY + 0.95, 3.22] });
    bal.add(H.instanced(new THREE.BoxGeometry(0.55, 0.2, 0.2), M.get(0xe8e2d6, { r: 0.9 }), boxes));
    const blooms = [];
    for (let i = 0; i < 6; i++){
      for (let j = 0; j < 5; j++){
        blooms.push({ p: [-3.2 + i * 1.28 - 0.2 + j * 0.1, FY + 1.1 + rnd() * 0.06, 3.22 + (rnd() - 0.5) * 0.1], s: 0.7 + rnd() * 0.6 });
      }
    }
    const bloomMesh = H.instanced(new THREE.SphereGeometry(0.04, 7, 5), M.get(0xef8fb2, { r: 0.85 }), blooms);
    bloomMesh.castShadow = false;
    bal.add(bloomMesh);
    g.add(bear(0.26, 2, 0.2, FY + 0.03, 2.8, 2.6));
    g.add(bal);
  }

  // ================= PHÒNG THAY ĐỒ (closet) =================
  {
    const cl = new THREE.Group();
    // khung tủ mở quanh tường
    cl.add(H.bbox(4.1, 2.5, 0.5, M.white, -3.65, FY, -7.5));   // tường sau
    cl.add(H.bbox(0.5, 2.5, 3.6, M.white, -5.5, FY, -5.6));    // tường trái
    // sào treo + váy instanced (nón dẹt pastel)
    cl.add(H.cyl(0.014, 0.014, 3.6, M.metal, -3.6, FY + 1.9, -7.42, 8)).rotation.z = PI / 2;
    const dressCols = [0xf4b8cc, 0xcfe0f4, 0xf7ecd0, 0xe0c8ec, 0xffffff, 0xf0a8c0];
    for (let i = 0; i < 8; i++){
      const dx = -5.2 + i * 0.42;
      const d = H.cone(0.14, 0.62, M.get(dressCols[i % 6], { r: 0.92 }), dx, FY + 1.2, -7.42, 10);
      d.scale.z = 0.55;
      cl.add(d);
      cl.add(H.cyl(0.012, 0.012, 0.1, M.metal, dx, FY + 1.82, -7.42, 6));
    }
    // sào trái
    cl.add(H.cyl(0.014, 0.014, 2.8, M.metal, -5.42, FY + 1.9, -5.5, 8)).rotation.x = PI / 2;
    for (let i = 0; i < 6; i++){
      const dz = -6.6 + i * 0.44;
      const d = H.cone(0.14, 0.58, M.get(dressCols[(i + 3) % 6], { r: 0.92 }), -5.42, FY + 1.22, dz, 10);
      d.scale.x = 0.55;
      cl.add(d);
    }
    // kệ giày: 8 đôi wedge nhỏ + 1 đôi vàng
    cl.add(H.bbox(1.2, 1.0, 0.3, M.white, -2.2, FY, -7.55));
    const shoes = [];
    for (let i = 0; i < 8; i++){
      shoes.push({ p: [-2.72 + (i % 4) * 0.34, FY + 0.32 + Math.floor(i / 4) * 0.42, -7.5], s: 1 });
    }
    const shoeMesh = H.instanced(new THREE.BoxGeometry(0.09, 0.07, 0.22), M.get(0xe0a8bc, { r: 0.7 }), shoes);
    cl.add(shoeMesh);
    cl.add(H.bbox(0.09, 0.07, 0.22, M.gold, -2.4, FY + 0.74, -7.5));
    // đảo tủ giữa + nắp kính + trang sức
    cl.add(H.bbox(1.1, 0.85, 0.65, M.get(0xf3eee6, { r: 0.8 }), -3.6, FY, -5.6));
    cl.add(H.bbox(1.12, 0.02, 0.67, M.glass, -3.6, FY + 0.86, -5.6));
    cl.add(H.torus(0.05, 0.012, M.gold, -3.75, FY + 0.9, -5.65, PI / 2));
    cl.add(H.sph(0.03, M.get(0xf0f4f8, { r: 0.1, m: 0.4, envi: 1.5 }), -3.5, FY + 0.91, -5.5, 8));
    // gương đứng khung vàng nghiêng
    const mirF = H.box(0.5, 1.7, 0.04, M.gold, -1.75, FY + 0.95, -6.9, -0.4);
    mirF.rotation.z = 0.08;
    cl.add(mirF);
    const mirG = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 1.6), mirrorM);
    mirG.position.set(-1.77, FY + 0.95, -6.87);
    mirG.rotation.y = -0.4; mirG.rotation.z = 0.08;
    cl.add(mirG);
    // đôn tròn + đèn thả pha lê nhỏ
    cl.add(H.cyl(0.22, 0.24, 0.4, velvet, -4.6, FY, -4.4, 14));
    cl.add(H.cyl(0.01, 0.01, 0.5, M.gold, -3.6, FY + 2.75, -5.6, 6));
    const cry = H.sph(0.1, M.glassPink, -3.6, FY + 2.45, -5.6, 10);
    cry.castShadow = false;
    cl.add(cry);
    const clRug = H.cyl(0.8, 0.8, 0.02, rugWhite, -3.6, FY + 0.001, -5.6, 20);
    cl.add(clRug);
    g.add(cl);
  }

  // ================= PHÒNG TẮM MASTER =================
  {
    const ba = new THREE.Group();
    // sàn đá hồng
    ba.add(H.bbox(4.4, 0.015, 4.2, M.marblePink, 0.75, FY + 0.002, -5.65));
    // bồn tắm oval trắng + vòi vàng
    const tub = H.lathe([[0.32, 0], [0.55, 0.04], [0.62, 0.3], [0.6, 0.52], [0.5, 0.55], [0.42, 0.32], [0.3, 0.12]], M.get(0xfbfaf7, { r: 0.25, envi: 1.1 }), 1.9, FY, -6.6, 22);
    tub.scale.z = 1.35;
    ba.add(tub);
    ba.add(H.cyl(0.022, 0.022, 0.9, M.gold, 1.15, FY, -6.6, 8));
    const spout = H.box(0.3, 0.03, 0.03, M.gold, 1.3, FY + 0.9, -6.6);
    ba.add(spout);
    // vanity đôi đá hồng + 2 gương tròn vàng
    ba.add(H.bbox(2.0, 0.82, 0.55, M.white, -0.4, FY, -7.45));
    ba.add(H.bbox(2.04, 0.04, 0.58, M.marblePink, -0.4, FY + 0.82, -7.45));
    for (const s of [-0.5, 0.5]){
      ba.add(H.lathe([[0.14, 0], [0.19, 0.02], [0.2, 0.1], [0.14, 0.13]], M.white, -0.4 + s, FY + 0.86, -7.45, 16));
      ba.add(H.cyl(0.012, 0.012, 0.22, M.gold, -0.4 + s, FY + 0.86, -7.62, 6));
      ba.add(H.torus(0.24, 0.02, M.gold, -0.4 + s, FY + 1.75, -7.72, 0));
      const mr = new THREE.Mesh(new THREE.CircleGeometry(0.22, 20), mirrorM);
      mr.position.set(-0.4 + s, FY + 1.75, -7.71);
      ba.add(mr);
    }
    // vách tắm kính góc + sen vàng
    ba.add(H.box(0.02, 2.1, 1.3, M.glass, 0.05, FY + 1.05, -4.3));
    ba.add(H.box(1.2, 2.1, 0.02, M.glass, 0.65, FY + 1.05, -4.95));
    ba.add(H.cyl(0.02, 0.02, 2.0, M.gold, 1.15, FY, -4.3, 8));
    ba.add(H.cyl(0.14, 0.14, 0.02, M.gold, 0.75, FY + 2.05, -4.4, 14));
    // thang khăn + khăn hồng cuộn
    for (let i = 0; i < 3; i++){
      ba.add(H.cyl(0.012, 0.012, 0.5, M.gold, 2.75, FY + 0.5 + i * 0.4, -5.0, 6)).rotation.x = PI / 2;
    }
    ba.add(H.bbox(0.44, 0.12, 0.16, M.pinkPastel, 2.75, FY + 0.86, -5.0));
    ba.add(H.bbox(0.44, 0.12, 0.16, M.white, 2.75, FY + 0.47, -5.0));
    // lan hồ điệp trắng trên mép bồn + nến
    ba.add(H.lathe([[0.001, 0], [0.05, 0.01], [0.06, 0.1], [0.045, 0.13]], M.get(0xe8e0d4, { r: 0.85 }), 2.5, FY + 0.55, -7.3, 10));
    ba.add(H.cyl(0.008, 0.008, 0.35, M.leafDark, 2.5, FY + 0.68, -7.3, 5));
    for (let i = 0; i < 4; i++){
      const orc = H.sph(0.028, M.get(0xf8f4f0, { r: 0.8 }), 2.5 + 0.04 + i * 0.035, FY + 0.85 + i * 0.05, -7.3 + (i % 2) * 0.03, 7);
      orc.scale.z = 0.5;
      ba.add(orc);
    }
    for (let i = 0; i < 3; i++){
      ba.add(H.cyl(0.03, 0.03, 0.06 + i * 0.03, M.cream, 2.75 + i * 0.09, FY + 0.55, -6.0, 8));
      const fl = H.sph(0.012, M.ember, 2.75 + i * 0.09, FY + 0.64 + i * 0.03, -6.0, 6);
      fl.castShadow = false;
      ba.add(fl);
    }
    g.add(ba);
  }

  // ================= VIEWPOINTS =================
  const rooms = [
    { id: 'f3-master', name: 'Phòng ngủ Master', icon: '👑', level: 2, pos: [2.3, FY + 2.0, 1.3], look: [-2.6, FY + 0.9, -1.7] },
    { id: 'f3-gau', name: 'Góc gấu bông', icon: '🧸', level: 2, pos: [-0.4, FY + 1.5, 0.9], look: [-4.4, FY + 0.8, -1.4] },
    { id: 'f3-closet', name: 'Phòng thay đồ', icon: '👗', level: 2, pos: [-2.0, FY + 1.7, -4.1], look: [-4.6, FY + 0.9, -6.6] },
    { id: 'f3-bath', name: 'Phòng tắm Master', icon: '🛁', level: 2, pos: [-0.8, FY + 1.7, -4.2], look: [1.6, FY + 0.7, -6.7] },
    { id: 'f3-bancong', name: 'Ban công hoa hồng', icon: '🌹', level: 2, pos: [1.4, FY + 1.5, 4.6], look: [-1.6, FY + 0.8, 2.4] },
  ];
  return { group: g, rooms };
});
