// ============================================================
// VILLA 3D — 32_floor2.js
// TẦNG 2 — tầng gia đình: phòng sinh hoạt chung (cờ tướng, tủ chè,
// ghế mây), phòng làm việc (tường sách, guitar, tranh Hạ Long),
// phòng ông bà (thư pháp, quạt giấy). Level 1, sàn y = 3.7.
// ============================================================

VILLA.register('floor2', function(ctx){
  const { THREE, H, M, C } = ctx;
  const g = new THREE.Group();
  g.userData.level = 1;
  const FY = C.FLOOR_Y[1]; // 3.7
  const PI = Math.PI;
  const rnd = H.rng(202);

  const rattan = M.get(0xc4995c, { r: 0.9 });
  const denim  = M.get(0x7d95a8, { r: 0.95 });

  // ================= PHÒNG SINH HOẠT CHUNG (trước) =================
  {
    // thảm tròn lớn
    const rug = H.cyl(1.5, 1.5, 0.022, M.get(0xd8cfc0, { r: 1 }), -1.6, FY + 0.001, 0.1, 28);
    g.add(rug);
    // sofa chữ L xám xanh quay về TV (TV ở vách z=-1.5)
    const sofa = new THREE.Group();
    sofa.add(H.bbox(2.4, 0.4, 0.85, denim, -1.7, FY + 0.06, 1.15));
    sofa.add(H.bbox(2.4, 0.55, 0.22, denim, -1.7, FY + 0.42, 1.5));
    sofa.add(H.bbox(0.85, 0.4, 1.5, denim, -3.15, FY + 0.06, 0.7));
    sofa.add(H.bbox(0.22, 0.55, 1.5, denim, -3.47, FY + 0.42, 0.7));
    sofa.add(H.bbox(0.24, 0.35, 0.7, denim, -0.55, FY + 0.44, 1.2));
    // gối tựa
    for (let i = 0; i < 3; i++){
      const p = H.sph(0.16, [M.cream, M.get(0xc8a068, { r: 0.95 }), M.white][i], -2.4 + i * 0.7, FY + 0.62, 1.42, 10);
      p.scale.set(1, 0.62, 0.42);
      sofa.add(p);
    }
    g.add(sofa);
    // TV + console gỗ ở vách ngăn z=-1.5
    g.add(H.bbox(2.0, 0.42, 0.4, M.wood, -1.6, FY, -1.28));
    g.add(H.box(1.5, 0.85, 0.04, M.black, -1.6, FY + 1.5, -1.42));
    const tvG = H.box(1.42, 0.78, 0.01, M.get(0x141824, { e: 0x2c3a58, ei: 0.6, r: 0.5 }), -1.6, FY + 1.5, -1.39);
    tvG.castShadow = false;
    g.add(tvG);
    // bàn trà + BÀN CỜ TƯỚNG đang chơi dở
    g.add(H.bbox(1.1, 0.36, 0.6, M.woodLight, -1.6, FY, 0.25));
    const boardTex = H.canvasTex(256, 232, (c, w, h) => {
      c.fillStyle = '#e8cf9a'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#5a3a1a'; c.lineWidth = 2;
      for (let i = 0; i < 9; i++){ c.beginPath(); c.moveTo(20 + i * 27, 16); c.lineTo(20 + i * 27, h - 16); c.stroke(); }
      for (let j = 0; j < 10; j++){ c.beginPath(); c.moveTo(20, 16 + j * 22.2); c.lineTo(w - 20, 16 + j * 22.2); c.stroke(); }
      c.fillStyle = '#e8cf9a'; c.fillRect(22, 104, w - 44, 26); // sông
      c.font = 'bold 15px Georgia'; c.fillStyle = '#8a5a20';
      c.fillText('SÔNG', 100, 122);
    });
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.02, 0.47), new THREE.MeshStandardMaterial({ map: boardTex, roughness: 0.8 }));
    board.position.set(-1.6, FY + 0.38, 0.25);
    g.add(board);
    const pieces = [];
    for (let i = 0; i < 14; i++){
      pieces.push({ p: [-1.83 + (i % 7) * 0.075, FY + 0.4, 0.08 + Math.floor(i / 7) * 0.3 + rnd() * 0.04] });
    }
    const pcMesh = H.instanced(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 12), M.get(0xf3e3c0, { r: 0.6 }), pieces);
    g.add(pcMesh);
    const pieces2 = [];
    for (let i = 0; i < 6; i++) pieces2.push({ p: [-1.5 + (i % 3) * 0.08, FY + 0.4, 0.18 + Math.floor(i / 3) * 0.14] });
    g.add(H.instanced(new THREE.CylinderGeometry(0.028, 0.028, 0.016, 12), M.get(0xb43a2a, { r: 0.6 }), pieces2));
    // đôn gỗ 2 bên + ấm chè
    g.add(H.cyl(0.17, 0.19, 0.35, M.wood, -0.6, FY, -0.5, 12));
    g.add(H.cyl(0.17, 0.19, 0.35, M.wood, -2.6, FY, -0.5, 12));
    g.add(H.lathe([[0.02, 0], [0.07, 0.01], [0.08, 0.07], [0.03, 0.1], [0.035, 0.11]], M.get(0x8a5a3a, { r: 0.5 }), -1.35, FY + 0.39, 0.02, 14));
    // kệ sách thấp + cây kim tiền
    g.add(H.bbox(1.2, 0.75, 0.3, M.wood, -4.9, FY, 1.35, 0));
    const books = [];
    for (let i = 0; i < 16; i++) books.push({ p: [-5.4 + i * 0.065, FY + 0.32, 1.35], s: [1, 0.75 + rnd() * 0.5, 1] });
    g.add(H.instanced(new THREE.BoxGeometry(0.04, 0.24, 0.18), M.get(0x9a7a5a, { r: 0.85 }), books));
    const plant = new THREE.Group();
    plant.add(H.lathe([[0.1, 0], [0.16, 0.02], [0.18, 0.22], [0.14, 0.28]], M.get(0xb0592e, { r: 0.85 }), -5.35, FY, -0.9, 14));
    for (let i = 0; i < 7; i++){
      const lf = H.sph(0.1, M.leaf, -5.35 + (rnd() - 0.5) * 0.3, FY + 0.45 + rnd() * 0.4, -0.9 + (rnd() - 0.5) * 0.3, 8);
      lf.scale.set(0.5, 1.4, 0.5);
      lf.rotation.z = (rnd() - 0.5) * 0.8;
      plant.add(lf);
    }
    g.add(plant);
    // đèn thả mây đan
    g.add(H.cyl(0.008, 0.008, 0.5, M.metalDark, -1.6, FY + 2.85, 0.2, 6));
    const shade = H.lathe([[0.05, 0], [0.22, 0.02], [0.3, 0.18], [0.2, 0.32], [0.06, 0.35]], rattan, -1.6, FY + 2.5, 0.2, 16);
    g.add(shade);
    const bulb = H.sph(0.05, M.lampWarm, -1.6, FY + 2.6, 0.2, 8);
    bulb.castShadow = false;
    g.add(bulb);
  }

  // ---- Góc uống trà cạnh cầu thang: TỦ CHÈ + đôi ghế mây ----
  {
    // tủ chè gỗ kính
    const tc = new THREE.Group();
    tc.add(H.bbox(1.5, 0.5, 0.45, M.woodDarkFlat, 4.4, FY, 0.9, 0));
    tc.add(H.bbox(1.5, 1.35, 0.42, M.woodDarkFlat, 4.4, FY + 0.5, 0.91));
    tc.add(H.box(1.36, 1.2, 0.02, M.glass, 4.4, FY + 1.17, 0.7));
    tc.add(H.box(1.42, 0.03, 0.36, M.wood, 4.4, FY + 1.15, 0.9));
    tc.add(H.box(1.42, 0.03, 0.36, M.wood, 4.4, FY + 0.82, 0.9));
    // đồ gốm bên trong
    for (let i = 0; i < 4; i++){
      tc.add(H.lathe([[0.02, 0], [0.05, 0.01], [0.06, 0.1], [0.02, 0.16], [0.03, 0.2]], M.get([0x4a6a8a, 0xc0d8e8, 0xd8b478, 0xf0e8d8][i], { r: 0.35, envi: 1.1 }), 3.9 + i * 0.34, FY + 1.18, 0.9, 12));
      tc.add(H.lathe([[0.02, 0], [0.06, 0.01], [0.05, 0.06], [0.055, 0.08]], M.get(0xe8ddc8, { r: 0.4 }), 3.95 + i * 0.32, FY + 0.85, 0.9, 10));
    }
    g.add(tc);
    // đôi ghế mây + bàn tròn nhỏ
    function rattanChair(x, z, ry){
      const ch = new THREE.Group();
      ch.add(H.cyl(0.3, 0.32, 0.1, rattan, 0, 0.32, 0, 14));
      const back = H.torus(0.32, 0.035, rattan, 0, 0.62, -0.22, 0, PI);
      back.rotation.x = -0.25;
      ch.add(back);
      ch.add(H.cyl(0.035, 0.035, 0.34, rattan, -0.2, 0, -0.15, 8));
      ch.add(H.cyl(0.035, 0.035, 0.34, rattan, 0.2, 0, -0.15, 8));
      ch.add(H.cyl(0.035, 0.035, 0.34, rattan, -0.2, 0, 0.18, 8));
      ch.add(H.cyl(0.035, 0.035, 0.34, rattan, 0.2, 0, 0.18, 8));
      ch.add(H.cyl(0.27, 0.27, 0.06, M.get(0xd8687c, { r: 0.95 }), 0, 0.42, 0, 14));
      ch.position.set(x, FY, z); ch.rotation.y = ry;
      return ch;
    }
    g.add(rattanChair(3.8, -0.6, 0.5), rattanChair(5.1, -0.6, -0.5));
    g.add(H.cyl(0.24, 0.26, 0.45, M.wood, 4.45, FY, -1.1, 14));
    g.add(H.lathe([[0.015, 0], [0.05, 0.01], [0.06, 0.06], [0.025, 0.09], [0.03, 0.1]], M.get(0x6a4a2a, { r: 0.5 }), 4.38, FY + 0.45, -1.1, 12));
    for (let i = 0; i < 3; i++) g.add(H.cyl(0.022, 0.018, 0.03, M.get(0xf0e8d8, { r: 0.5 }), 4.52 + (i - 1) * 0.07, FY + 0.45, -1.02, 8));
  }

  // ================= PHÒNG LÀM VIỆC (trái sau) =================
  {
    // tường sách cao kín tường trái
    g.add(H.bbox(0.35, 2.6, 4.6, M.woodDarkFlat, -5.6, FY, -4.6));
    const books = [];
    for (let s = 0; s < 5; s++){
      let bz = -6.7;
      while (bz < -2.6){
        books.push({ p: [-5.52, FY + 0.35 + s * 0.5, bz], s: [1, 0.7 + rnd() * 0.55, 1], ry: PI / 2 });
        bz += 0.052 + rnd() * 0.02;
      }
    }
    const bookCols = M.get(0xa08868, { r: 0.85 });
    const bm = H.instanced(new THREE.BoxGeometry(0.038, 0.26, 0.2), bookCols, books);
    bm.castShadow = false;
    g.add(bm);
    for (let s = 0; s < 5; s++) g.add(H.box(0.36, 0.03, 4.6, M.wood, -5.6, FY + 0.3 + s * 0.5 - 0.015 + 0.3, -4.6));
    // bàn làm việc lớn + màn hình + đèn + ghế
    const desk = new THREE.Group();
    desk.add(H.bbox(1.7, 0.06, 0.8, M.wood, -3.4, FY + 0.7, -5.4));
    desk.add(H.bbox(0.06, 0.7, 0.7, M.metalDark, -4.2, FY, -5.4));
    desk.add(H.bbox(0.06, 0.7, 0.7, M.metalDark, -2.6, FY, -5.4));
    desk.add(H.box(0.62, 0.38, 0.03, M.black, -3.5, FY + 1.1, -5.6));
    const scr = H.box(0.58, 0.34, 0.01, M.get(0x18202e, { e: 0x3a5a7a, ei: 0.7, r: 0.4 }), -3.5, FY + 1.1, -5.58);
    scr.castShadow = false;
    desk.add(scr);
    desk.add(H.bbox(0.4, 0.02, 0.14, M.get(0xe8e4dc, { r: 0.6 }), -3.5, FY + 0.76, -5.15));
    desk.add(H.cyl(0.015, 0.015, 0.35, M.metalDark, -2.8, FY + 0.76, -5.6, 6));
    const dlamp = H.sph(0.04, M.lampWarm, -2.8, FY + 1.12, -5.55, 8);
    dlamp.castShadow = false;
    desk.add(dlamp);
    // quả địa cầu
    desk.add(H.cyl(0.03, 0.06, 0.12, M.wood, -4.0, FY + 0.76, -5.55, 8));
    desk.add(H.sph(0.09, M.get(0x4a7a9a, { r: 0.5 }), -4.0, FY + 0.98, -5.55, 12));
    g.add(desk);
    // ghế xoay
    const chair = new THREE.Group();
    chair.add(H.cyl(0.05, 0.05, 0.3, M.metalDark, -3.4, FY + 0.05, -4.6, 8));
    chair.add(H.cyl(0.28, 0.28, 0.05, M.metalDark, -3.4, FY, -4.6, 10));
    chair.add(H.bbox(0.5, 0.1, 0.5, M.black, -3.4, FY + 0.4, -4.6));
    chair.add(H.bbox(0.5, 0.62, 0.1, M.black, -3.4, FY + 0.52, -4.38));
    g.add(chair);
    // ghế đọc + đèn cây cạnh cửa sổ sau
    g.add(H.bbox(0.66, 0.36, 0.62, M.fabricCream, -4.7, FY + 0.06, -7.0));
    g.add(H.bbox(0.66, 0.5, 0.16, M.fabricCream, -4.7, FY + 0.4, -7.32));
    g.add(H.cyl(0.014, 0.014, 1.6, M.metalDark, -4.0, FY, -7.3, 6));
    const flamp = H.cone(0.14, 0.16, M.get(0xf3e8d0, { e: 0xffdf9e, ei: 0.9, r: 0.6 }), -4.0, FY + 1.6, -7.3, 12);
    flamp.castShadow = false;
    g.add(flamp);
    // GUITAR acoustic trên giá góc
    const gt = new THREE.Group();
    const body1 = H.cyl(0.19, 0.19, 0.08, M.get(0xc08840, { r: 0.5 }), 0, 0.22, 0, 16);
    body1.rotation.x = PI / 2;
    const body2 = H.cyl(0.15, 0.15, 0.08, M.get(0xc08840, { r: 0.5 }), 0, 0.5, 0, 16);
    body2.rotation.x = PI / 2;
    const hole = H.cyl(0.055, 0.055, 0.005, M.black, 0, 0.4, 0.045, 12);
    hole.rotation.x = PI / 2;
    const neck = H.bbox(0.05, 0.62, 0.03, M.woodDarkFlat, 0, 0.58, 0.01);
    const head = H.bbox(0.07, 0.14, 0.03, M.black, 0, 1.2, 0.01);
    gt.add(body1, body2, hole, neck, head);
    gt.add(H.cyl(0.02, 0.025, 0.35, M.metalDark, -0.12, 0, -0.08, 6));
    gt.add(H.cyl(0.02, 0.025, 0.35, M.metalDark, 0.12, 0, -0.08, 6));
    gt.position.set(-1.1, FY, -7.35);
    gt.rotation.y = 0.5; gt.rotation.x = -0.12;
    g.add(gt);
    // tranh Vịnh Hạ Long
    const hlTex = H.canvasTex(400, 240, (c, w, h) => {
      const grd = c.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, '#cfe3e8'); grd.addColorStop(0.6, '#8fc0c8'); grd.addColorStop(1, '#3d7a86');
      c.fillStyle = grd; c.fillRect(0, 0, w, h);
      const isl = [[60, 0.9], [130, 1.2], [210, 0.8], [280, 1.35], [345, 0.95]];
      isl.forEach(([ix, s], k) => {
        c.fillStyle = k % 2 ? '#2a4a44' : '#3a5c52';
        c.beginPath();
        c.moveTo(ix - 34 * s, 168);
        c.bezierCurveTo(ix - 30 * s, 168 - 85 * s, ix - 8 * s, 168 - 100 * s, ix, 168 - 96 * s);
        c.bezierCurveTo(ix + 14 * s, 168 - 90 * s, ix + 26 * s, 168 - 40 * s, ix + 32 * s, 168);
        c.fill();
        c.fillStyle = 'rgba(42,74,68,0.35)';
        c.fillRect(ix - 34 * s, 168, 66 * s, 26);
      });
      c.fillStyle = '#5a3a20';
      c.beginPath(); c.moveTo(180, 196); c.lineTo(230, 196); c.lineTo(222, 206); c.lineTo(188, 206); c.fill();
      c.fillStyle = '#a8522e';
      c.beginPath(); c.moveTo(205, 196); c.lineTo(205, 168); c.lineTo(228, 190); c.fill();
    });
    const hl = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 0.8), new THREE.MeshStandardMaterial({ map: hlTex, roughness: 0.85 }));
    hl.position.set(-2.8, FY + 1.9, -7.72);
    g.add(hl);
    g.add(H.box(1.43, 0.88, 0.03, M.woodDarkFlat, -2.8, FY + 1.9, -7.74));
    // thảm
    g.add(H.bbox(1.8, 0.02, 1.2, M.get(0xb8ab98, { r: 1 }), -3.4, FY + 0.001, -4.7));
  }

  // ================= PHÒNG ÔNG BÀ (phải sau) =================
  {
    // giường gỗ ấm, đầu giường sát tường sau z=-7.8
    const bed = new THREE.Group();
    bed.add(H.bbox(1.7, 0.35, 2.1, M.wood, 1.25, FY, -6.6));
    bed.add(H.bbox(1.7, 0.85, 0.1, M.wood, 1.25, FY, -7.6));
    bed.add(H.bbox(1.62, 0.18, 1.95, M.white, 1.25, FY + 0.35, -6.58));
    bed.add(H.bbox(1.64, 0.1, 1.2, M.get(0x9a4a38, { r: 0.95 }), 1.25, FY + 0.52, -6.25));
    for (const s of [-0.4, 0.4]){
      const p = H.sph(0.2, M.white, 1.25 + s, FY + 0.62, -7.3, 10);
      p.scale.set(1, 0.45, 0.6);
      bed.add(p);
    }
    g.add(bed);
    // 2 tủ đầu giường + đèn ấm
    for (const s of [-1.05, 1.05]){
      g.add(H.bbox(0.4, 0.45, 0.4, M.woodDarkFlat, 1.25 + s, FY, -7.5));
      g.add(H.cyl(0.03, 0.05, 0.12, M.woodDarkFlat, 1.25 + s, FY + 0.45, -7.5, 8));
      const lp = H.sph(0.06, M.lampWarm, 1.25 + s, FY + 0.62, -7.5, 8);
      lp.scale.y = 1.3; lp.castShadow = false;
      g.add(lp);
    }
    // tủ quần áo gỗ đậm sát vách x=-0.5
    g.add(H.bbox(0.55, 2.2, 1.6, M.woodDarkFlat, -0.2, FY, -6.4));
    g.add(H.cyl(0.012, 0.012, 0.16, M.gold, 0.08, FY + 1.15, -6.15, 6));
    g.add(H.cyl(0.012, 0.012, 0.16, M.gold, 0.08, FY + 1.15, -6.65, 6));
    // ghế mây bập bênh (cung tròn)
    const rock = new THREE.Group();
    rock.add(H.cyl(0.26, 0.28, 0.09, rattan, 0, 0.35, 0, 14));
    const rback = H.torus(0.3, 0.03, rattan, 0, 0.68, -0.18, 0, PI);
    rback.rotation.x = -0.35;
    rock.add(rback);
    for (const s of [-0.2, 0.2]){
      const arc = H.torus(0.3, 0.025, M.wood, s, 0.06, 0, 0, PI);
      arc.rotation.y = PI / 2;
      arc.rotation.z = PI;
      rock.add(arc);
      rock.add(H.cyl(0.03, 0.03, 0.3, rattan, s, 0.05, -0.12, 6));
      rock.add(H.cyl(0.03, 0.03, 0.3, rattan, s, 0.05, 0.14, 6));
    }
    rock.position.set(2.3, FY + 0.05, -3.4);
    rock.rotation.y = -2.2;
    g.add(rock);
    // thư pháp chữ AN + quạt giấy
    const anTex = H.canvasTex(220, 300, (c, w, h) => {
      c.fillStyle = '#8e1f14'; c.fillRect(0, 0, w, h);
      c.strokeStyle = '#e8c85a'; c.lineWidth = 5; c.strokeRect(10, 10, w - 20, h - 20);
      c.fillStyle = '#e8c85a';
      c.font = 'bold 120px Georgia';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('An', w / 2, h / 2 - 14);
      c.font = '22px Georgia';
      c.fillText('Tâm an vạn sự an', w / 2, h - 46);
    });
    const an = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.75), new THREE.MeshStandardMaterial({ map: anTex, roughness: 0.85 }));
    an.position.set(-0.42, FY + 1.9, -5.0);
    an.rotation.y = PI / 2;
    g.add(an);
    g.add(H.box(0.03, 0.83, 0.63, M.woodDarkFlat, -0.44, FY + 1.9, -5.0));
    // quạt giấy bán nguyệt trên tường sau
    const fanTex = H.canvasTex(320, 170, (c, w, h) => {
      c.clearRect(0, 0, w, h);
      c.fillStyle = '#f3e3c0';
      c.beginPath(); c.moveTo(w / 2, h - 8);
      c.arc(w / 2, h - 8, 145, PI, 0, false);
      c.fill();
      c.strokeStyle = '#8a5a2a'; c.lineWidth = 2;
      for (let i = 0; i <= 10; i++){
        const a = PI + (i / 10) * PI;
        c.beginPath(); c.moveTo(w / 2, h - 8);
        c.lineTo(w / 2 + Math.cos(a) * 145, h - 8 + Math.sin(a) * 145);
        c.stroke();
      }
      c.fillStyle = '#c05a7a';
      for (const [fx, fy] of [[95, 70], [160, 45], [225, 70]]){
        for (let pp = 0; pp < 5; pp++){
          const a = (pp / 5) * PI * 2;
          c.beginPath(); c.ellipse(fx + Math.cos(a) * 11, fy + Math.sin(a) * 11, 8, 5, a, 0, PI * 2); c.fill();
        }
        c.fillStyle = '#e8c85a'; c.beginPath(); c.arc(fx, fy, 4, 0, PI * 2); c.fill();
        c.fillStyle = '#c05a7a';
      }
    });
    const fan = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.48), new THREE.MeshStandardMaterial({ map: fanTex, roughness: 0.9, transparent: true }));
    fan.position.set(2.4, FY + 2.15, -7.72);
    g.add(fan);
    // chiếu cói + phích nước + khay trà
    g.add(H.bbox(1.5, 0.012, 1.0, M.get(0xd8c294, { r: 1 }), 1.4, FY + 0.001, -4.6));
    g.add(H.cyl(0.09, 0.11, 0.32, M.get(0xd84a3a, { r: 0.6 }), -0.15, FY + 0.45, -3.2, 10));
    g.add(H.bbox(0.4, 0.45, 0.4, M.wood, -0.1, FY, -3.2));
    // gậy ba toong
    const cane = H.cyl(0.014, 0.014, 0.9, M.woodDarkFlat, 2.15, FY, -7.4, 6);
    cane.rotation.z = 0.12;
    g.add(cane);
  }

  // ================= WC + BAN CÔNG =================
  {
    // WC
    g.add(H.bbox(0.4, 0.42, 0.55, M.white, 5.3, FY, -3.6));
    g.add(H.bbox(0.42, 0.5, 0.16, M.white, 5.3, FY + 0.42, -3.85));
    g.add(H.bbox(0.5, 0.75, 0.4, M.woodLight, 3.5, FY, -4.3, 0));
    g.add(H.lathe([[0.1, 0], [0.15, 0.02], [0.16, 0.1], [0.11, 0.13]], M.white, 3.5, FY + 0.75, -4.3, 14));
    g.add(H.box(0.02, 0.5, 0.4, M.get(0xcfe0ea, { r: 0.05, m: 1, envi: 1.4 }), 3.06, FY + 1.5, -4.3));
    g.add(H.bbox(0.3, 0.02, 0.5, M.get(0x88b8c8, { r: 1 }), 4.3, FY + 0.002, -3.6));
    // ban công: 2 ghế thư giãn + chậu hoa
    for (const s of [-1.0, 0.2]){
      const ch = new THREE.Group();
      ch.add(H.bbox(0.5, 0.08, 1.1, M.wood, 0, 0.25, 0));
      ch.add(H.bbox(0.5, 0.5, 0.08, M.wood, 0, 0.3, -0.52, 0));
      ch.add(H.bbox(0.06, 0.25, 0.06, M.wood, -0.2, 0, -0.45));
      ch.add(H.bbox(0.06, 0.25, 0.06, M.wood, 0.2, 0, -0.45));
      ch.add(H.bbox(0.06, 0.25, 0.06, M.wood, -0.2, 0, 0.45));
      ch.add(H.bbox(0.06, 0.25, 0.06, M.wood, 0.2, 0, 0.45));
      ch.add(H.bbox(0.46, 0.05, 1.0, M.get(0xd8687c, { r: 0.95 }), 0, 0.33, 0));
      ch.position.set(-2.2 + s * 1.4, FY + 0.03, 2.6);
      ch.rotation.y = 0.3 - s * 0.3;
      g.add(ch);
    }
    g.add(H.cyl(0.16, 0.2, 0.35, M.white, 0.8, FY + 0.03, 2.7, 12));
    const bl = [];
    for (let i = 0; i < 8; i++) bl.push({ p: [0.8 + (rnd() - 0.5) * 0.24, FY + 0.5 + rnd() * 0.12, 2.7 + (rnd() - 0.5) * 0.24], s: 0.7 + rnd() * 0.6 });
    const bm2 = H.instanced(new THREE.SphereGeometry(0.045, 7, 5), M.get(0xe8eef4, { r: 0.85 }), bl);
    bm2.castShadow = false;
    g.add(bm2);
    for (let i = 0; i < 3; i++){
      g.add(H.cyl(0.1, 0.13, 0.22, M.get(0xb0592e, { r: 0.85 }), 2.6 + i * 0.5, FY + 0.03, 3.05, 10));
      const fl = H.sph(0.09, [M.pink, M.get(0xe8eef4, { r: 0.85 }), M.pinkHot][i], 2.6 + i * 0.5, FY + 0.34, 3.05, 8);
      fl.castShadow = false;
      g.add(fl);
    }
  }

  const rooms = [
    { id: 'f2-sinhhoat', name: 'Phòng sinh hoạt', icon: '🛋️', level: 1, pos: [2.4, FY + 1.9, 1.4], look: [-2.2, FY + 0.8, -0.2] },
    { id: 'f2-lamviec', name: 'Phòng làm việc', icon: '📚', level: 1, pos: [-1.3, FY + 1.9, -2.4], look: [-4.4, FY + 0.9, -5.8] },
    { id: 'f2-ongba', name: 'Phòng ông bà', icon: '🍵', level: 1, pos: [0.3, FY + 1.9, -2.6], look: [1.7, FY + 0.7, -6.6] },
  ];
  return { group: g, rooms };
});
