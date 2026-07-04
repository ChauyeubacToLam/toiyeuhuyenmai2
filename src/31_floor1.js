// ============================================================
// VILLA 3D — 31_floor1.js
// Tầng 1 (level 0): phòng khách, sảnh, góc piano, phòng ăn, bếp,
// WC, hành lang. Chỉ nội thất & trang trí (tường/cửa ở module khác).
// ============================================================

VILLA.register('floor1', function(ctx){
  const { THREE, H, M, C } = ctx;
  const g = new THREE.Group();
  g.userData.level = 0;

  const FY = C.FLOOR_Y[0];        // 0.2 — mặt sàn tầng 1
  const CEIL = FY + C.CLEAR;      // 3.5 — trần

  // ---------- vật liệu riêng ----------
  const sheer   = M.get(0xfff5e8, { transparent: true, opacity: 0.42, side: 'double', r: 0.9, depthWrite: false });
  const blush   = M.pinkPastel;
  const terra   = M.get(0xe0a18e, { r: 0.85 });
  const ceramic = M.get(0xf4f6f6, { r: 0.4 });

  // ---------- canvas textures ----------
  // TV: hoàng hôn hồng
  const tvTex = H.canvasTex(512, 288, (q, w, h) => {
    const sky = q.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, '#2b1b3f'); sky.addColorStop(0.55, '#b0568f'); sky.addColorStop(1, '#f2a878');
    q.fillStyle = sky; q.fillRect(0, 0, w, h * 0.62);
    q.fillStyle = '#ffe3c2'; q.beginPath(); q.arc(w * 0.62, h * 0.5, 34, 0, 6.283); q.fill();
    q.fillStyle = '#301a38';
    q.beginPath(); q.moveTo(0, h * 0.62); q.lineTo(w * 0.22, h * 0.34); q.lineTo(w * 0.45, h * 0.62); q.closePath(); q.fill();
    q.beginPath(); q.moveTo(w * 0.3, h * 0.62); q.lineTo(w * 0.55, h * 0.42); q.lineTo(w * 0.8, h * 0.62); q.closePath(); q.fill();
    const sea = q.createLinearGradient(0, h * 0.62, 0, h);
    sea.addColorStop(0, '#5a2e56'); sea.addColorStop(1, '#241230');
    q.fillStyle = sea; q.fillRect(0, h * 0.62, w, h * 0.38);
    q.strokeStyle = 'rgba(255,190,170,0.5)'; q.lineWidth = 2;
    for (let i = 0; i < 7; i++){ const y = h * 0.66 + i * 10; q.beginPath(); q.moveTo(w * 0.5 - 60 + i * 6, y); q.lineTo(w * 0.74 + 40 - i * 6, y); q.stroke(); }
  });
  const tvMat = new THREE.MeshStandardMaterial({ map: tvTex, emissive: 0xffffff, emissiveMap: tvTex, emissiveIntensity: 0.4, roughness: 0.4 });

  // Lục bình trắng xanh
  const vaseTex = H.canvasTex(256, 256, (q, w, h) => {
    q.fillStyle = '#f6f9f9'; q.fillRect(0, 0, w, h);
    q.fillStyle = '#2b5f9e'; q.fillRect(0, 8, w, 18); q.fillRect(0, h - 26, w, 18);
    q.strokeStyle = '#2b5f9e'; q.lineWidth = 3;
    const r = H.rng(9);
    for (let i = 0; i < 9; i++){
      const x = 14 + i * 27, y = 70 + (i % 3) * 52;
      q.beginPath(); q.arc(x, y, 11, 0, 6.283); q.stroke();
      q.beginPath(); q.moveTo(x, y + 11); q.quadraticCurveTo(x + 10, y + 30, x - 4 + r() * 8, y + 44); q.stroke();
    }
  });
  const vaseMat = new THREE.MeshStandardMaterial({ map: vaseTex, roughness: 0.35 });

  // Thảm kem viền hồng
  const rugTex = H.canvasTex(512, 360, (q, w, h) => {
    q.fillStyle = '#f6efe2'; q.fillRect(0, 0, w, h);
    q.strokeStyle = '#e78faf'; q.lineWidth = 26; q.strokeRect(22, 22, w - 44, h - 44);
    q.strokeStyle = '#cf6e93'; q.lineWidth = 4; q.strokeRect(50, 50, w - 100, h - 100);
    q.strokeStyle = '#e2a5bd'; q.lineWidth = 3;
    q.beginPath(); q.arc(w / 2, h / 2, 58, 0, 6.283); q.stroke();
    for (let i = 0; i < 8; i++){
      const a = i / 8 * 6.283;
      q.beginPath(); q.ellipse(w / 2 + Math.cos(a) * 82, h / 2 + Math.sin(a) * 82, 18, 9, a, 0, 6.283); q.stroke();
    }
  });
  const rugMat = new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.95 });

  // Tranh sơn mài sen vàng
  const lacTex = H.canvasTex(384, 512, (q, w, h) => {
    q.fillStyle = '#3a0d0d'; q.fillRect(0, 0, w, h);
    const vg = q.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, 300);
    vg.addColorStop(0, 'rgba(120,20,20,0.55)'); vg.addColorStop(1, 'rgba(0,0,0,0.5)');
    q.fillStyle = vg; q.fillRect(0, 0, w, h);
    q.fillStyle = '#f0e0b0'; q.beginPath(); q.arc(w * 0.7, h * 0.22, 42, 0, 6.283); q.fill();
    q.strokeStyle = '#d8b04a'; q.lineWidth = 5; q.lineCap = 'round';
    q.beginPath(); q.moveTo(w * 0.45, h * 0.92); q.quadraticCurveTo(w * 0.4, h * 0.6, w * 0.46, h * 0.48); q.stroke();
    q.beginPath(); q.moveTo(w * 0.62, h * 0.92); q.quadraticCurveTo(w * 0.68, h * 0.72, w * 0.6, h * 0.6); q.stroke();
    q.fillStyle = '#e6bd58';
    for (let i = 0; i < 7; i++){
      const a = Math.PI * (0.15 + i * 0.12);
      q.beginPath(); q.ellipse(w * 0.46, h * 0.44, 34, 12, -a, 0, 6.283); q.fill();
    }
    q.fillStyle = '#caa23e'; q.beginPath(); q.ellipse(w * 0.6, h * 0.58, 26, 9, 0.5, 0, 6.283); q.fill();
    q.strokeStyle = '#b98a2e'; q.lineWidth = 2;
    q.beginPath(); q.ellipse(w * 0.32, h * 0.7, 52, 16, 0.15, 0, 6.283); q.stroke();
  });
  const lacMat = new THREE.MeshStandardMaterial({ map: lacTex, roughness: 0.5, metalness: 0.15 });

  // Thư pháp Phúc
  const phucTex = H.canvasTex(256, 256, (q, w, h) => {
    q.fillStyle = '#8f1d1d'; q.fillRect(0, 0, w, h);
    q.strokeStyle = '#e9c46a'; q.lineWidth = 8; q.strokeRect(12, 12, w - 24, h - 24);
    q.fillStyle = '#e9c46a'; q.font = 'bold 104px Georgia, "Times New Roman", serif';
    q.textAlign = 'center'; q.textBaseline = 'middle';
    q.fillText('Phúc', w / 2, h / 2 + 6);
    q.font = '20px Georgia, serif'; q.fillText('An Khang Thịnh Vượng', w / 2, h - 34);
  });
  const phucMat = new THREE.MeshStandardMaterial({ map: phucTex, roughness: 0.6 });

  // Vịnh Hạ Long
  const halongTex = H.canvasTex(512, 320, (q, w, h) => {
    const sky = q.createLinearGradient(0, 0, 0, h * 0.55);
    sky.addColorStop(0, '#e8f2f0'); sky.addColorStop(1, '#bfe0da');
    q.fillStyle = sky; q.fillRect(0, 0, w, h * 0.55);
    const sea = q.createLinearGradient(0, h * 0.55, 0, h);
    sea.addColorStop(0, '#4aa89e'); sea.addColorStop(1, '#1e6e68');
    q.fillStyle = sea; q.fillRect(0, h * 0.55, w, h * 0.45);
    const karst = (x, kw, kh) => {
      q.fillStyle = '#2b4f47';
      q.beginPath(); q.moveTo(x - kw / 2, h * 0.55);
      q.quadraticCurveTo(x - kw * 0.4, h * 0.55 - kh, x, h * 0.55 - kh * 1.05);
      q.quadraticCurveTo(x + kw * 0.45, h * 0.55 - kh * 0.9, x + kw / 2, h * 0.55); q.closePath(); q.fill();
      q.fillStyle = 'rgba(43,79,71,0.35)';
      q.beginPath(); q.ellipse(x, h * 0.58, kw * 0.45, 8, 0, 0, 6.283); q.fill();
    };
    karst(w * 0.16, 90, 105); karst(w * 0.36, 60, 70); karst(w * 0.62, 110, 130); karst(w * 0.85, 70, 88);
    q.strokeStyle = 'rgba(255,255,255,0.35)'; q.lineWidth = 2;
    for (let i = 0; i < 6; i++){ const y = h * 0.62 + i * 14; q.beginPath(); q.moveTo(20 + i * 30, y); q.lineTo(w - 30 - i * 20, y); q.stroke(); }
    q.fillStyle = '#5a2f16'; q.fillRect(w * 0.44, h * 0.76, 40, 7);
    q.fillStyle = '#8a4520';
    q.beginPath(); q.moveTo(w * 0.46, h * 0.76); q.lineTo(w * 0.46, h * 0.62); q.lineTo(w * 0.52, h * 0.74); q.closePath(); q.fill();
  });
  const halongMat = new THREE.MeshStandardMaterial({ map: halongTex, roughness: 0.6 });

  // Ảnh gia đình (3 tấm gradient ấm)
  const photoMat = (c1, c2) => new THREE.MeshStandardMaterial({
    map: H.canvasTex(128, 160, (q, w, h) => {
      const gr = q.createLinearGradient(0, 0, 0, h);
      gr.addColorStop(0, c1); gr.addColorStop(1, c2);
      q.fillStyle = gr; q.fillRect(0, 0, w, h);
      q.fillStyle = 'rgba(90,50,30,0.55)';
      q.beginPath(); q.arc(w * 0.38, h * 0.42, 15, 0, 6.283); q.fill();
      q.beginPath(); q.arc(w * 0.62, h * 0.46, 12, 0, 6.283); q.fill();
      q.beginPath(); q.ellipse(w * 0.5, h * 0.85, 42, 32, 0, 0, 6.283); q.fill();
    }), roughness: 0.6 });

  // Đồng hồ bếp
  const clockTex = H.canvasTex(128, 128, (q, w, h) => {
    q.fillStyle = '#fdfdfb'; q.beginPath(); q.arc(64, 64, 60, 0, 6.283); q.fill();
    q.strokeStyle = '#c9a06c'; q.lineWidth = 6; q.beginPath(); q.arc(64, 64, 57, 0, 6.283); q.stroke();
    q.strokeStyle = '#333'; q.lineWidth = 3;
    for (let i = 0; i < 12; i++){
      const a = i / 12 * 6.283;
      q.beginPath(); q.moveTo(64 + Math.cos(a) * 44, 64 + Math.sin(a) * 44);
      q.lineTo(64 + Math.cos(a) * 50, 64 + Math.sin(a) * 50); q.stroke();
    }
    q.lineWidth = 4; q.beginPath(); q.moveTo(64, 64); q.lineTo(64 + 22, 64 - 14); q.stroke();
    q.beginPath(); q.moveTo(64, 64); q.lineTo(64 - 10, 64 - 34); q.stroke();
    q.strokeStyle = '#c0392b'; q.lineWidth = 2; q.beginPath(); q.moveTo(64, 64); q.lineTo(64 + 6, 64 + 38); q.stroke();
  });
  const clockMat = new THREE.MeshStandardMaterial({ map: clockTex, roughness: 0.5 });

  // Phím piano
  const keysTex = H.canvasTex(256, 64, (q, w, h) => {
    q.fillStyle = '#fbfbf8'; q.fillRect(0, 0, w, h);
    q.strokeStyle = '#999'; q.lineWidth = 1;
    for (let i = 0; i <= 14; i++){ q.beginPath(); q.moveTo(i * 18, 0); q.lineTo(i * 18, h); q.stroke(); }
    q.fillStyle = '#1c1c1e';
    for (let i = 0; i < 14; i++){ if (i % 7 !== 2 && i % 7 !== 6) q.fillRect(i * 18 + 13, 0, 10, 36); }
  });
  const keysMat = new THREE.MeshStandardMaterial({ map: keysTex, roughness: 0.4 });

  // Thảm chào
  const matTex = H.canvasTex(256, 128, (q, w, h) => {
    q.fillStyle = '#e78faf'; q.fillRect(0, 0, w, h);
    q.strokeStyle = '#f6efe2'; q.lineWidth = 6; q.strokeRect(10, 10, w - 20, h - 20);
    q.fillStyle = '#fdf6ec'; q.font = 'bold 40px Georgia, serif';
    q.textAlign = 'center'; q.textBaseline = 'middle';
    q.fillText('Hồng Ngọc', w / 2, h / 2);
  });
  const matMat = new THREE.MeshStandardMaterial({ map: matTex, roughness: 0.95 });

  // ---------- helper nội thất ----------
  function diningChair(x, z, ry){
    const c = new THREE.Group();
    c.add(H.bbox(0.44, 0.05, 0.44, M.wood, 0, 0.40, 0));
    c.add(H.bbox(0.40, 0.05, 0.40, M.fabricCream, 0, 0.45, 0));
    c.add(H.bbox(0.44, 0.55, 0.05, M.wood, 0, 0.45, -0.195));
    c.add(H.bbox(0.05, 0.40, 0.40, M.wood, -0.195, 0, 0));
    c.add(H.bbox(0.05, 0.40, 0.40, M.wood, 0.195, 0, 0));
    c.position.set(x, FY, z); c.rotation.y = ry;
    return c;
  }
  function armchair(x, z, ry){
    const c = new THREE.Group();
    c.add(H.bbox(0.72, 0.34, 0.68, blush, 0, 0.06, 0));
    c.add(H.bbox(0.72, 0.5, 0.18, blush, 0, 0.34, -0.25));
    c.add(H.bbox(0.15, 0.44, 0.62, blush, -0.435, 0.06, 0));
    c.add(H.bbox(0.15, 0.44, 0.62, blush, 0.435, 0.06, 0));
    c.add(H.bbox(0.55, 0.1, 0.5, M.pink, 0, 0.4, 0.03));
    c.position.set(x, FY, z); c.rotation.y = ry;
    return c;
  }
  function plant(x, z, hgt, nLeaf, seed){
    const p = new THREE.Group();
    p.add(H.cyl(0.17, 0.14, 0.3, terra, 0, 0, 0));
    p.add(H.cyl(0.145, 0.145, 0.02, M.soil, 0, 0.28, 0));
    p.add(H.cyl(0.02, 0.026, hgt, M.trunk, 0, 0.3, 0, 10));
    const r = H.rng(seed);
    for (let i = 0; i < nLeaf; i++){
      const a = r() * 6.283, d = 0.12 + r() * 0.14;
      const lf = H.sph(0.16 + r() * 0.05, i % 2 ? M.leaf : M.leafDark,
        Math.cos(a) * d, 0.3 + hgt * (0.55 + r() * 0.45), Math.sin(a) * d, 10);
      lf.scale.set(1, 0.3 + r() * 0.15, 0.65); lf.rotation.y = a;
      p.add(lf);
    }
    p.position.set(x, FY, z);
    return p;
  }
  function pendant(x, z){
    const p = new THREE.Group();
    p.add(H.cyl(0.008, 0.008, 0.3, M.metalDark, x, 3.4, z, 8));
    p.add(H.cone(0.16, 0.2, M.metalDark, x, 3.2, z, 16));
    p.add(H.sph(0.045, M.lampWarm, x, 3.17, z, 10));
    return p;
  }
  function framedArt(w, h, mat, frameMat, x, y, z, ry){
    const f = new THREE.Group();
    f.add(H.box(w + 0.08, h + 0.08, 0.035, frameMat, 0, 0, -0.01));
    const pl = H.plane(w, h, mat, 0, 0, 0.012); pl.castShadow = false;
    f.add(pl);
    f.position.set(x, y, z); f.rotation.y = ry;
    return f;
  }

  // ============================================================
  // A) PHÒNG KHÁCH  (x -5.8..3.0, z -2.0..1.8)
  // ============================================================
  // Thảm
  const rug = H.plane(3.4, 2.4, rugMat, -3.3, FY + 0.005, -0.1, -Math.PI / 2);
  g.add(rug);

  // Kệ TV + TV
  g.add(H.bbox(0.45, 0.42, 2.4, M.woodDark, -5.55, FY, -0.1));
  g.add(H.bbox(0.47, 0.03, 2.44, M.white, -5.55, FY + 0.42, -0.1));
  g.add(H.box(0.08, 0.07, 1.1, M.metalDark, -5.42, FY + 0.49, -0.1)); // soundbar
  g.add(H.box(0.05, 0.9, 1.5, M.black, -5.75, FY + 1.53, -0.1));      // khung TV
  const scr = H.plane(1.42, 0.82, tvMat, -5.72, FY + 1.53, -0.1, 0, Math.PI / 2);
  g.add(scr);
  // Đôi lục bình
  const vasePts = [[0.02, 0], [0.1, 0.01], [0.14, 0.1], [0.1, 0.3], [0.17, 0.6], [0.12, 0.88], [0.065, 0.98], [0.085, 1.08], [0.08, 1.12]];
  g.add(H.lathe(vasePts, vaseMat, -5.35, FY, -1.5, 20));
  g.add(H.lathe(vasePts, vaseMat, -5.35, FY, 1.3, 20));

  // Sofa kem 3 chỗ (quay mặt về -x)
  const sofa = new THREE.Group();
  sofa.add(H.bbox(2.1, 0.36, 0.8, M.fabricCream, 0, 0.06, 0));
  sofa.add(H.bbox(2.1, 0.52, 0.22, M.fabricCream, 0, 0.4, -0.29));
  sofa.add(H.bbox(0.22, 0.56, 0.8, M.fabricCream, -0.94, 0.06, 0));
  sofa.add(H.bbox(0.22, 0.56, 0.8, M.fabricCream, 0.94, 0.06, 0));
  for (let i = -1; i <= 1; i++){
    sofa.add(H.bbox(0.5, 0.13, 0.55, M.cream, i * 0.55, 0.42, 0.06));
    sofa.add(H.bbox(0.48, 0.34, 0.13, i === 0 ? blush : M.cream, i * 0.55, 0.55, -0.2));
  }
  const pil1 = H.bbox(0.32, 0.32, 0.1, M.pink, -0.78, 0.48, -0.14, 0.4);
  const pil2 = H.bbox(0.32, 0.32, 0.1, blush, 0.78, 0.48, -0.14, -0.4);
  sofa.add(pil1, pil2);
  sofa.position.set(-1.55, FY, -0.1); sofa.rotation.y = -Math.PI / 2;
  g.add(sofa);

  // 2 ghế bành hồng phấn
  g.add(armchair(-3.15, 1.25, Math.PI + 0.4));
  g.add(armchair(-3.15, -1.45, -0.4));

  // Bàn trà tròn + bộ ấm trà Việt
  g.add(H.cyl(0.05, 0.08, 0.36, M.woodDarkFlat, -3.1, FY, -0.1, 14));
  g.add(H.cyl(0.45, 0.45, 0.05, M.wood, -3.1, FY + 0.36, -0.1));
  g.add(H.cyl(0.26, 0.26, 0.025, M.woodDarkFlat, -3.1, FY + 0.41, -0.1, 20));
  g.add(H.lathe([[0.02, 0], [0.075, 0.01], [0.09, 0.06], [0.055, 0.12], [0.025, 0.13], [0.035, 0.16]], ceramic, -3.1, FY + 0.435, -0.1, 16));
  const spout = H.cyl(0.01, 0.016, 0.09, ceramic, -3.19, FY + 0.47, -0.1, 8);
  spout.rotation.z = 0.9; g.add(spout);
  g.add(H.instanced(new THREE.CylinderGeometry(0.024, 0.018, 0.035, 10), ceramic, [
    { p: [-3.26, FY + 0.452, -0.24] }, { p: [-2.94, FY + 0.452, -0.22] },
    { p: [-3.28, FY + 0.452, 0.05] }, { p: [-2.92, FY + 0.452, 0.06] },
  ]));

  // Đèn cây
  g.add(H.cyl(0.14, 0.16, 0.02, M.metalDark, -0.75, FY, -1.6));
  g.add(H.cyl(0.018, 0.018, 1.45, M.metalDark, -0.75, FY + 0.02, -1.6, 10));
  g.add(H.cyl(0.16, 0.21, 0.3, M.lampWarm, -0.75, FY + 1.42, -1.6, 18));

  // Cây monstera góc trước-trái
  g.add(plant(-5.3, 1.35, 0.75, 7, 11));

  // Tranh sơn mài trên mảng tường trước
  g.add(framedArt(0.85, 1.15, lacMat, M.gold, -5.25, FY + 1.7, 1.76, Math.PI));

  // Rèm voan cửa sổ trước + thanh treo
  g.add(H.box(3.9, 0.03, 0.03, M.gold, -3.0, FY + 2.68, 1.7));
  const cur1 = H.curtain(1.5, 2.45, sheer, 5); cur1.position.set(-4.15, FY + 2.66, 1.66);
  const cur2 = H.curtain(1.5, 2.45, sheer, 5); cur2.position.set(-1.85, FY + 2.66, 1.66);
  g.add(cur1, cur2);

  // Đèn chùm vòng vàng
  g.add(H.cyl(0.012, 0.012, 0.4, M.metalDark, -1.6, 3.1, 0, 8));
  g.add(H.torus(0.42, 0.035, M.gold, -1.6, 3.1, 0, Math.PI / 2));
  g.add(H.torus(0.33, 0.02, M.lampWarm, -1.6, 3.08, 0, Math.PI / 2));

  // ============================================================
  // B) SẢNH  (x 0..3, z 0.4..1.8) — chừa lối cửa x -1.2..1.2
  // ============================================================
  g.add(H.plane(1.1, 0.55, matMat, 0, FY + 0.006, 0.55, -Math.PI / 2)); // thảm chào

  // Console + gương oval
  g.add(H.bbox(0.8, 0.8, 0.28, M.woodDark, 2.5, FY, 1.62));
  g.add(H.bbox(0.84, 0.03, 0.32, M.white, 2.5, FY + 0.8, 1.62));
  const mir = H.cyl(0.27, 0.27, 0.025, M.chrome, 0, 0, 0, 24);
  mir.rotation.x = Math.PI / 2; mir.scale.set(0.8, 1, 1.35);
  mir.position.set(2.5, FY + 1.6, 1.74); g.add(mir);
  const mirRim = H.torus(0.28, 0.02, M.gold, 2.5, FY + 1.6, 1.75, 0);
  mirRim.scale.set(0.8, 1.35, 1); g.add(mirRim);
  g.add(H.lathe([[0.015, 0], [0.05, 0.02], [0.035, 0.12], [0.05, 0.2], [0.03, 0.23]], blush, 2.3, FY + 0.83, 1.62, 14));
  g.add(H.sph(0.05, M.pinkHot, 2.3, FY + 1.1, 1.62, 8));

  // Tủ giày thấp + thư pháp Phúc
  g.add(H.bbox(0.8, 0.45, 0.3, M.woodLight, 1.65, FY, 1.62));
  g.add(H.bbox(0.84, 0.03, 0.33, M.white, 1.65, FY + 0.45, 1.62));
  g.add(framedArt(0.55, 0.55, phucMat, M.woodDarkFlat, 1.65, FY + 1.65, 1.76, Math.PI));

  // Cây quất cạnh cửa
  const kq = new THREE.Group();
  kq.add(H.cyl(0.19, 0.155, 0.32, ceramic, 0, 0, 0));
  kq.add(H.cyl(0.16, 0.16, 0.02, M.soil, 0, 0.3, 0));
  kq.add(H.cyl(0.025, 0.032, 0.5, M.trunk, 0, 0.32, 0, 10));
  kq.add(H.sph(0.3, M.leafDark, 0, 0.98, 0, 12));
  kq.add(H.sph(0.22, M.leaf, 0.14, 1.16, 0.1, 10));
  kq.add(H.sph(0.2, M.leaf, -0.16, 1.1, -0.08, 10));
  const rf = H.rng(41), fruits = [];
  for (let i = 0; i < 20; i++){
    const th = rf() * 6.283, ph = Math.acos(2 * rf() - 1), rr = 0.26 + rf() * 0.06;
    fruits.push({ p: [Math.sin(ph) * Math.cos(th) * rr, 0.98 + Math.cos(ph) * rr * 0.85, Math.sin(ph) * Math.sin(th) * rr], s: 0.8 + rf() * 0.5 });
  }
  kq.add(H.instanced(new THREE.SphereGeometry(0.028, 8, 6), M.orange, fruits));
  kq.position.set(1.5, FY, 1.4); g.add(kq);

  // ============================================================
  // C) GÓC PIANO  (x 0.5..2.9, z -4.4..-2.2)
  // ============================================================
  const piano = new THREE.Group();
  piano.add(H.bbox(1.25, 0.1, 1.3, M.white, 0, 0.44, -0.12));           // thân dưới vát
  piano.add(H.bbox(1.35, 0.3, 1.4, M.white, 0, 0.5, -0.12));            // thân chính
  piano.add(H.bbox(1.15, 0.12, 0.28, M.white, 0, 0.52, 0.7));           // hộp phím
  const keys = H.plane(1.05, 0.22, keysMat, 0, 0.645, 0.7, -Math.PI / 2);
  piano.add(keys);
  const lid = H.box(1.3, 0.025, 1.35, M.white, 0, 1.06, -0.16);
  lid.rotation.x = 0.42; piano.add(lid);
  const prop = H.cyl(0.012, 0.012, 0.55, M.gold, 0.45, 0.8, -0.5, 8);
  prop.rotation.x = -0.35; piano.add(prop);
  piano.add(H.cyl(0.045, 0.055, 0.5, M.white, -0.55, 0, 0.38, 12));
  piano.add(H.cyl(0.045, 0.055, 0.5, M.white, 0.55, 0, 0.38, 12));
  piano.add(H.cyl(0.045, 0.055, 0.5, M.white, 0, 0, -0.66, 12));
  piano.add(H.bbox(0.26, 0.09, 0.14, M.gold, 0, 0, 0.52));              // hộp pedal
  piano.add(H.bbox(0.85, 0.05, 0.36, M.white, 0, 0.42, 1.15));          // ghế
  piano.add(H.bbox(0.06, 0.42, 0.3, M.white, -0.36, 0, 1.15));
  piano.add(H.bbox(0.06, 0.42, 0.3, M.white, 0.36, 0, 1.15));
  piano.add(H.bbox(0.78, 0.06, 0.3, blush, 0, 0.47, 1.15));             // nệm hồng
  piano.position.set(1.7, FY, -3.35); piano.rotation.y = -Math.PI / 6;
  g.add(piano);

  // Giá nhạc vàng
  g.add(H.cyl(0.09, 0.11, 0.02, M.gold, 2.55, FY, -4.05, 14));
  g.add(H.cyl(0.012, 0.012, 1.05, M.gold, 2.55, FY + 0.02, -4.05, 8));
  const desk = H.box(0.36, 0.26, 0.015, M.gold, 2.55, FY + 1.15, -4.02);
  desk.rotation.x = -0.4; g.add(desk);
  const sheet = H.box(0.28, 0.2, 0.012, M.white, 2.55, FY + 1.16, -4.005);
  sheet.rotation.x = -0.4; g.add(sheet);

  // ============================================================
  // D) PHÒNG ĂN  (x -5.8..0, z -5.0..-2.0)
  // ============================================================
  // Bàn gỗ 2.1x1.0
  g.add(H.bbox(2.1, 0.06, 1.0, M.woodDark, -2.7, FY + 0.72, -3.5));
  g.add(H.bbox(0.08, 0.72, 0.08, M.woodDarkFlat, -3.65, FY, -3.08));
  g.add(H.bbox(0.08, 0.72, 0.08, M.woodDarkFlat, -3.65, FY, -3.92));
  g.add(H.bbox(0.08, 0.72, 0.08, M.woodDarkFlat, -1.75, FY, -3.08));
  g.add(H.bbox(0.08, 0.72, 0.08, M.woodDarkFlat, -1.75, FY, -3.92));
  g.add(H.bbox(1.9, 0.012, 0.36, M.white, -2.7, FY + 0.78, -3.5)); // khăn trải
  // Bình sen hồng
  g.add(H.lathe([[0.02, 0], [0.07, 0.02], [0.05, 0.14], [0.065, 0.3], [0.04, 0.35]], ceramic, -3.05, FY + 0.79, -3.5, 16));
  const st1 = H.cyl(0.006, 0.006, 0.3, M.leafDark, -3.05, FY + 1.05, -3.5, 6); st1.rotation.z = 0.18;
  const st2 = H.cyl(0.006, 0.006, 0.26, M.leafDark, -3.08, FY + 1.05, -3.46, 6); st2.rotation.z = -0.15;
  const st3 = H.cyl(0.006, 0.006, 0.24, M.leafDark, -3.0, FY + 1.05, -3.55, 6); st3.rotation.x = 0.2;
  g.add(st1, st2, st3);
  const lot1 = H.sph(0.055, M.pinkHot, -3.0, FY + 1.36, -3.5, 10); lot1.scale.y = 0.8;
  const lot2 = H.sph(0.045, M.pink, -3.12, FY + 1.32, -3.44, 10); lot2.scale.y = 0.8;
  g.add(lot1, lot2);
  g.add(H.cone(0.03, 0.08, M.pinkDeep, -3.04, FY + 1.26, -3.58, 8));
  // Đĩa trái cây
  g.add(H.cyl(0.15, 0.11, 0.035, ceramic, -2.2, FY + 0.78, -3.35, 18));
  g.add(H.instanced(new THREE.SphereGeometry(0.048, 10, 8), M.orange, [
    { p: [-2.25, FY + 0.85, -3.38] }, { p: [-2.15, FY + 0.85, -3.3] }, { p: [-2.2, FY + 0.92, -3.35] },
  ]));
  const mango = H.sph(0.05, M.leaf, -2.13, FY + 0.85, -3.42, 10); mango.scale.set(1.3, 0.75, 0.8); g.add(mango);
  // 6 ghế
  g.add(diningChair(-3.4, -2.85, Math.PI));
  g.add(diningChair(-2.7, -2.85, Math.PI));
  g.add(diningChair(-2.0, -2.85, Math.PI));
  g.add(diningChair(-3.4, -4.15, 0));
  g.add(diningChair(-2.7, -4.15, 0));
  g.add(diningChair(-2.0, -4.15, 0));
  // Đèn thả đôi
  g.add(pendant(-3.15, -3.5));
  g.add(pendant(-2.25, -3.5));
  // Tủ buffet tường trái + ảnh gia đình + bình trà
  g.add(H.bbox(0.42, 0.8, 1.6, M.woodLight, -5.57, FY, -3.5));
  g.add(H.bbox(0.46, 0.04, 1.66, M.woodDarkFlat, -5.57, FY + 0.8, -3.5));
  g.add(framedArt(0.4, 0.5, photoMat('#f2c58f', '#d98a6a'), M.gold, -5.76, FY + 1.6, -2.95, Math.PI / 2));
  g.add(framedArt(0.46, 0.56, photoMat('#f4d3a2', '#c97b5a'), M.gold, -5.76, FY + 1.68, -3.5, Math.PI / 2));
  g.add(framedArt(0.4, 0.5, photoMat('#efc79a', '#b96a4e'), M.gold, -5.76, FY + 1.6, -4.05, Math.PI / 2));
  g.add(H.cyl(0.06, 0.065, 0.24, M.steel, -5.55, FY + 0.84, -4.0, 14));
  g.add(H.cyl(0.03, 0.03, 0.04, M.black, -5.55, FY + 1.08, -4.0, 10));
  g.add(H.cyl(0.035, 0.028, 0.05, ceramic, -5.5, FY + 0.84, -3.78, 10));

  // ============================================================
  // E) BẾP  (x -5.8..0, z -7.8..-5.0)
  // ============================================================
  const CT = FY + 0.9; // mặt bàn bếp
  // Tủ bếp dưới chữ L
  g.add(H.bbox(0.62, 0.9, 2.7, M.woodLight, -5.49, FY, -6.45));
  g.add(H.bbox(0.66, 0.04, 2.74, M.white, -5.5, CT, -6.45));
  g.add(H.bbox(4.18, 0.9, 0.62, M.woodLight, -3.09, FY, -7.49));
  g.add(H.bbox(4.22, 0.04, 0.66, M.white, -3.09, CT, -7.48));
  // Ốp lưng
  g.add(H.box(0.03, 0.45, 2.7, M.marblePink, -5.77, CT + 0.26, -6.45));
  g.add(H.box(4.2, 0.45, 0.03, M.marblePink, -3.09, CT + 0.26, -7.77));
  // Chậu rửa inox + vòi cổ ngỗng (dưới cửa sổ sau)
  g.add(H.bbox(0.56, 0.03, 0.42, M.steel, -3.0, CT + 0.02, -7.45));
  g.add(H.bbox(0.46, 0.02, 0.32, M.metalDark, -3.0, CT + 0.032, -7.45));
  g.add(H.cyl(0.018, 0.022, 0.3, M.chrome, -3.0, CT + 0.02, -7.68, 10));
  g.add(H.torus(0.1, 0.014, M.chrome, -3.0, CT + 0.32, -7.58, 0, Math.PI));
  g.add(H.cyl(0.01, 0.01, 0.07, M.chrome, -3.0, CT + 0.26, -7.48, 8));
  // Bếp từ + máy hút mùi
  g.add(H.bbox(0.55, 0.02, 0.5, M.black, -5.45, CT + 0.02, -6.0));
  g.add(H.cyl(0.09, 0.09, 0.008, M.metalDark, -5.52, CT + 0.042, -6.12, 16));
  g.add(H.cyl(0.09, 0.09, 0.008, M.metalDark, -5.38, CT + 0.042, -5.88, 16));
  g.add(H.bbox(0.5, 0.28, 0.55, M.steel, -5.52, FY + 1.55, -6.0));
  g.add(H.bbox(0.22, 0.57, 0.22, M.steel, -5.65, FY + 1.83, -6.0));
  // Tủ bếp trên (tường trái, hai bên máy hút)
  g.add(H.bbox(0.35, 0.7, 1.2, M.cream, -5.62, FY + 1.5, -6.95));
  g.add(H.bbox(0.35, 0.7, 0.5, M.cream, -5.62, FY + 1.5, -5.4));
  // Tủ lạnh inox 2 cánh
  g.add(H.bbox(0.9, 1.9, 0.7, M.steel, -0.5, FY, -7.3));
  g.add(H.box(0.02, 1.7, 0.02, M.metalDark, -0.5, FY + 1.0, -6.94));
  g.add(H.box(0.03, 0.5, 0.04, M.metalDark, -0.3, FY + 1.1, -6.93));
  g.add(H.box(0.03, 0.5, 0.04, M.metalDark, -0.7, FY + 1.1, -6.93));
  // Đảo bếp + 2 ghế + đĩa trái cây
  g.add(H.bbox(1.5, 0.86, 0.8, M.cream, -2.9, FY, -6.1));
  g.add(H.bbox(1.62, 0.06, 0.92, M.white, -2.9, FY + 0.86, -6.1));
  g.add(H.cyl(0.13, 0.09, 0.06, blush, -2.9, FY + 0.92, -6.1, 16));
  g.add(H.instanced(new THREE.SphereGeometry(0.045, 10, 8), M.orange, [
    { p: [-2.94, FY + 0.98, -6.13] }, { p: [-2.86, FY + 0.98, -6.07] },
  ]));
  const apple = H.sph(0.042, M.red, -2.9, FY + 1.03, -6.1, 10); g.add(apple);
  for (const sx of [-3.25, -2.55]){
    g.add(H.cyl(0.03, 0.04, 0.62, M.metalDark, sx, FY, -5.45, 12));
    g.add(H.cyl(0.16, 0.16, 0.015, M.metalDark, sx, FY, -5.45, 16));
    g.add(H.cyl(0.17, 0.17, 0.05, M.wood, sx, FY + 0.62, -5.45, 16));
  }
  // Nồi cơm điện + ấm đun + ống đũa
  g.add(H.cyl(0.14, 0.15, 0.17, M.white, -5.45, CT + 0.02, -5.4, 16));
  const rcLid = H.sph(0.135, M.white, -5.45, CT + 0.2, -5.4, 12); rcLid.scale.y = 0.45; g.add(rcLid);
  g.add(H.box(0.05, 0.03, 0.09, M.black, -5.45, CT + 0.25, -5.4));
  const ket = H.sph(0.1, M.steel, -1.7, CT + 0.11, -7.42, 12); ket.scale.y = 0.95; g.add(ket);
  g.add(H.cyl(0.016, 0.02, 0.08, M.steel, -1.6, CT + 0.12, -7.42, 8));
  g.add(H.torus(0.055, 0.012, M.black, -1.7, CT + 0.22, -7.42, 0, Math.PI));
  g.add(H.cyl(0.045, 0.04, 0.12, blush, -2.3, CT + 0.02, -7.45, 12));
  g.add(H.instanced(new THREE.CylinderGeometry(0.005, 0.005, 0.2, 6), M.woodDarkFlat, [
    { p: [-2.315, CT + 0.06, -7.46] }, { p: [-2.29, CT + 0.065, -7.44] }, { p: [-2.3, CT + 0.06, -7.47] },
    { p: [-2.28, CT + 0.058, -7.455] }, { p: [-2.32, CT + 0.062, -7.435] }, { p: [-2.305, CT + 0.068, -7.45] },
  ]));
  // Đồng hồ treo tường sau
  const clk = H.cyl(0.19, 0.19, 0.03, M.white, 0, 0, 0, 20);
  clk.rotation.x = Math.PI / 2; clk.position.set(-0.5, FY + 2.5, -7.76); g.add(clk);
  const clkFace = H.plane(0.34, 0.34, clockMat, -0.5, FY + 2.5, -7.74); clkFace.castShadow = false; g.add(clkFace);

  // ============================================================
  // F) WC  (x 3.0..5.8, z -4.6..-2.6)
  // ============================================================
  g.add(H.box(0.15, 0.55, 0.5, M.white, 5.68, FY + 0.68, -3.2));  // két nước
  g.add(H.bbox(0.5, 0.4, 0.42, M.white, 5.38, FY, -3.2));         // bệ
  const seat = H.cyl(0.19, 0.19, 0.05, M.white, 5.28, FY + 0.4, -3.2, 18); seat.scale.x = 1.2; g.add(seat);
  g.add(H.bbox(0.6, 0.75, 0.42, M.woodLight, 4.4, FY, -4.35));    // tủ chậu
  g.add(H.bbox(0.66, 0.04, 0.46, M.white, 4.4, FY + 0.75, -4.35));
  g.add(H.cyl(0.16, 0.13, 0.12, ceramic, 4.4, FY + 0.79, -4.35, 18));
  g.add(H.cyl(0.014, 0.016, 0.22, M.chrome, 4.4, FY + 0.79, -4.52, 8));
  const wcMir = H.cyl(0.22, 0.22, 0.02, M.chrome, 0, 0, 0, 20);
  wcMir.rotation.x = Math.PI / 2; wcMir.position.set(4.4, FY + 1.55, -4.56); g.add(wcMir);
  g.add(H.box(0.5, 0.02, 0.02, M.chrome, 4.4, FY + 1.15, -2.68)); // thanh khăn
  g.add(H.box(0.4, 0.35, 0.02, blush, 4.4, FY + 0.97, -2.7));     // khăn hồng
  g.add(H.plane(0.6, 0.4, M.get(0xf3d8e0, { r: 0.95 }), 4.9, FY + 0.006, -3.2, -Math.PI / 2)); // thảm chân

  // ============================================================
  // G) HÀNH LANG  (x 0..3, z -7.8..-4.4)
  // ============================================================
  g.add(H.plane(0.9, 2.6, M.get(0xe9cdd6, { r: 0.95 }), 1.5, FY + 0.005, -6.1, -Math.PI / 2));
  g.add(H.bbox(0.32, 0.75, 1.0, M.woodDark, 2.8, FY, -6.2));
  g.add(H.lathe([[0.02, 0], [0.06, 0.02], [0.04, 0.16], [0.055, 0.3], [0.03, 0.34]], vaseMat, 2.8, FY + 0.75, -6.0, 16));
  g.add(plant(2.6, -7.35, 1.25, 6, 23));
  g.add(framedArt(1.4, 0.9, halongMat, M.woodDarkFlat, 2.96, FY + 1.75, -6.2, -Math.PI / 2));

  // ---------- viewpoints ----------
  const rooms = [
    { id: 'f1-khach', name: 'Phòng khách', icon: '🛋️', level: 0, pos: [2.2, 2.0, 1.2], look: [-2.8, 1.1, -0.4] },
    { id: 'f1-an-bep', name: 'Bếp & phòng ăn', icon: '🍳', level: 0, pos: [-0.6, 2.1, -2.6], look: [-4.2, 1.0, -6.2] },
    { id: 'f1-piano', name: 'Góc piano & sảnh', icon: '🎹', level: 0, pos: [-0.8, 1.9, -0.6], look: [1.9, 1.2, -3.2] },
  ];

  return { group: g, rooms };
});
