// ============================================================
// VILLA 3D — 10_shell.js
// Kết cấu ngôi nhà: sàn, tường bao + cửa sổ, vách ngăn, cửa,
// cầu thang, ban công, lan can mái, tum. Không có nội thất.
// ============================================================

VILLA.register('shell', function(ctx){
  const { THREE, H, M, C } = ctx;
  const g = new THREE.Group();
  const FY = C.FLOOR_Y;
  const PI = Math.PI;
  const RISE = 3.5 / 18; // 1 bậc thang

  // ---------- nhóm theo tầng (cutaway) ----------
  const LV = [];
  for (let i = 0; i <= 5; i++){
    const gr = new THREE.Group();
    gr.userData.level = i;
    LV.push(gr);
    g.add(gr);
  }

  // ---------- bộ đệm instance: 1 InstancedMesh / (tầng, vật liệu) ----------
  const UNIT = new THREE.BoxGeometry(1, 1, 1);
  const IBUF = LV.map(() => new Map());
  // box neo TÂM, kích thước (w,h,d), xoay ry quanh Y
  function ib(lv, mat, w, h, d, x, y, z, ry){
    let arr = IBUF[lv].get(mat);
    if (!arr){ arr = []; IBUF[lv].set(mat, arr); }
    arr.push({ p: [x, y, z], ry: ry || 0, s: [w, h, d] });
  }
  // box neo ĐÁY
  function ibb(lv, mat, w, h, d, x, yb, z, ry){
    ib(lv, mat, w, h, d, x, yb + h / 2, z, ry);
  }

  // vật liệu riêng
  const WGLOW = H.rng(913); // cửa nào sáng đèn
  const frost    = M.get(0xe8f0f2, { transparent: true, opacity: 0.55, r: 0.3, side: 'double' });
  const roofFin  = M.get(0xcfc6b8, { r: 0.9 });
  const slatBack = M.get(0x4a4038, { r: 0.9 });

  // ---------- tường có lỗ mở (2-4 box / lỗ) ----------
  // axis 'x': chạy theo X tại z=cFix ; axis 'z': chạy theo Z tại x=cFix
  // ops: [{a0,a1,y0,y1}] — y tương đối so với yb
  function wallRun(lv, mat, axis, cFix, a0, a1, yb, hgt, th, ops){
    const list = (ops || []).slice().sort((p, q) => p.a0 - q.a0);
    function seg(s0, s1, y0, y1){
      if (s1 - s0 < 0.012 || y1 - y0 < 0.012) return;
      const len = s1 - s0, mid = (s0 + s1) / 2, cy = yb + (y0 + y1) / 2, hh = y1 - y0;
      if (axis === 'x') ib(lv, mat, len, hh, th, mid, cy, cFix);
      else ib(lv, mat, th, hh, len, cFix, cy, mid);
    }
    let prev = a0;
    for (const o of list){
      seg(prev, o.a0, 0, hgt);
      if (o.y0 > 0) seg(o.a0, o.a1, 0, o.y0);
      if (o.y1 < hgt) seg(o.a0, o.a1, o.y1, hgt);
      prev = o.a1;
    }
    seg(prev, a1, 0, hgt);
  }

  // ---------- cửa sổ: khung metalDark + kính + bậu trắng ----------
  // ry=0: nằm trong mặt XY (tường trước/sau); ry=PI/2: tường trái/phải
  // sillSign: hướng bậu (theo trục pháp tuyến cục bộ), 0 = không bậu
  function win(lv, w, h, cx, cy, cz, ry, sillSign, glassMat){
    const gm = glassMat || M.glass;
    const fx = Math.cos(ry), fz = -Math.sin(ry); // trục ngang cục bộ
    const nx = Math.sin(ry), nz = Math.cos(ry);  // pháp tuyến cục bộ
    const P = (lx, lz) => [cx + fx * lx + nx * lz, cz + fz * lx + nz * lz];
    let p = P(0, 0);
    ib(lv, M.metalDark, w, 0.06, 0.10, p[0], cy + h / 2 - 0.03, p[1], ry);
    ib(lv, M.metalDark, w, 0.06, 0.10, p[0], cy - h / 2 + 0.03, p[1], ry);
    p = P(w / 2 - 0.03, 0);
    ib(lv, M.metalDark, 0.06, h - 0.12, 0.10, p[0], cy, p[1], ry);
    p = P(-w / 2 + 0.03, 0);
    ib(lv, M.metalDark, 0.06, h - 0.12, 0.10, p[0], cy, p[1], ry);
    if (w > 1.55){
      p = P(0, 0);
      ib(lv, M.metalDark, 0.05, h - 0.12, 0.08, p[0], cy, p[1], ry);
    }
    p = P(0, 0);
    ib(lv, gm, w - 0.08, h - 0.08, 0.02, p[0], cy, p[1], ry);
    // tấm sáng đèn vàng ấm phía trong kính (hiện ở chế độ toàn cảnh — hồn archviz hoàng hôn)
    if (WGLOW() < 0.78){
      const q0 = P(0, 0.08), q1 = P(0, -0.08);
      const d0 = q0[0] * q0[0] + (q0[1] + 3) * (q0[1] + 3);
      const d1 = q1[0] * q1[0] + (q1[1] + 3) * (q1[1] + 3);
      const q = d0 < d1 ? q0 : q1;
      const gw = H.box(w - 0.16, h - 0.16, 0.01, M.glowWindow, q[0], cy, q[1], ry);
      gw.castShadow = false; gw.receiveShadow = false;
      gw.userData.nightGlow = true;
      LV[lv].add(gw);
    }
    if (sillSign){
      p = P(0, sillSign * 0.14);
      ib(lv, M.white, w + 0.16, 0.05, 0.16, p[0], cy - h / 2 - 0.025, p[1], ry);
    }
  }

  // ---------- cánh cửa quay quanh bản lề ----------
  // hinge (hx,hz), ry: hướng cánh (0 = mở dọc +x), trả về tâm cánh
  function doorLeaf(lv, mat, w, h, th, hx, hz, ry, yb){
    const cx = hx + (w / 2) * Math.cos(ry);
    const cz = hz - (w / 2) * Math.sin(ry);
    ib(lv, mat, w, h, th, cx, yb + h / 2, cz, ry);
    return [cx, cz];
  }

  // ---------- box nghiêng trong mặt YZ (tay vịn / limon thang) ----------
  function slant(lv, mat, w, t, x, y1, z1, y2, z2){
    const len = Math.hypot(y2 - y1, z2 - z1);
    const m = H.box(w, t, len, mat, x, (y1 + y2) / 2, (z1 + z2) / 2);
    m.rotation.x = -Math.atan2(y2 - y1, z2 - z1);
    LV[lv].add(m);
    return m;
  }

  // ============================================================
  // 1) SÀN
  // ============================================================
  // sàn trệt + lớp phủ gạch men
  ib(0, M.concrete, 12.4, 0.2, 10.4, 0, 0.1, -3.0);
  ib(0, M.floorTile, 11.6, 0.02, 9.6, 0, 0.21, -3.0);
  // hiên trước + 2 bậc xuống sân
  ib(0, M.stone, 4.4, 0.2, 1.6, 0, 0.1, 2.8);
  ib(0, M.stone, 3.4, 0.10, 0.35, 0, 0.05, 3.775);
  ib(0, M.stone, 3.4, 0.05, 0.35, 0, 0.025, 4.125);

  // sàn lầu (trừ lỗ thang) — tag = tầng phía trên
  function midSlab(lv, y0, y1, x0, x1, z0, z1, mat){
    const t = y1 - y0, cy = (y0 + y1) / 2;
    const HO = C.STAIRHOLE;
    ib(lv, mat, HO.x0 - x0, t, z1 - z0, (x0 + HO.x0) / 2, cy, (z0 + z1) / 2);              // khối tây
    ib(lv, mat, x1 - HO.x0, t, z1 - HO.z1, (HO.x0 + x1) / 2, cy, (HO.z1 + z1) / 2);        // khối trước lỗ
    ib(lv, mat, x1 - HO.x0, t, HO.z0 - z0, (HO.x0 + x1) / 2, cy, (z0 + HO.z0) / 2);        // dải sau lỗ
    ib(lv, mat, x1 - HO.x1, t, HO.z1 - HO.z0, (HO.x1 + x1) / 2, cy, (HO.z0 + HO.z1) / 2);  // dải đông lỗ
  }
  for (let L = 1; L <= 3; L++){
    midSlab(L, FY[L] - 0.2, FY[L], -6.2, 6.2, -8.2, 2.2, M.concrete);
    // lớp phủ sàn gỗ (tránh lỗ thang)
    ib(L, M.floorWood, 8.95, 0.02, 9.6, -1.325, FY[L] + 0.01, -3.0);
    ib(L, M.floorWood, 2.65, 0.02, 6.55, 4.475, FY[L] + 0.01, -1.475);
    ib(L, M.floorWood, 0.15, 0.02, 3.05, 5.725, FY[L] + 0.01, -6.275);
  }
  // sàn mái (sân thượng)
  midSlab(4, 14.0, 14.2, -6.3, 6.3, -8.3, 2.3, M.concrete);
  ib(4, roofFin, 9.15, 0.02, 10.0, -1.425, 14.21, -3.0);
  ib(4, roofFin, 2.85, 0.02, 6.75, 4.575, 14.21, -1.375);
  ib(4, roofFin, 0.35, 0.02, 3.05, 5.825, 14.21, -6.275);

  // ============================================================
  // 2) TƯỜNG BAO + CỬA SỔ (4 tầng)
  // ============================================================
  const frontOps = [
    [{ a0: -4.7, a1: -1.5, y0: 0.45, y1: 2.6 }, { a0: -0.9, a1: 0.9, y0: 0, y1: 2.4 }, { a0: 1.7, a1: 4.9, y0: 0.45, y1: 2.6 }],
    [{ a0: -4.8, a1: -2.0, y0: 0.5, y1: 2.5 }, { a0: -1.2, a1: 1.2, y0: 0, y1: 2.3 }, { a0: 2.0, a1: 4.8, y0: 0.5, y1: 2.5 }],
    [{ a0: -2.3, a1: 0.3, y0: 0, y1: 2.3 }, { a0: 1.0, a1: 2.6, y0: 0.5, y1: 2.5 }, { a0: 3.4, a1: 5.2, y0: 0.5, y1: 2.5 }],
    [{ a0: -4.8, a1: -1.6, y0: 0.5, y1: 2.4 }, { a0: 0.2, a1: 2.6, y0: 0.5, y1: 2.4 }, { a0: 3.4, a1: 5.2, y0: 0.5, y1: 2.4 }],
  ];
  const rearOps = [
    [{ a0: -4.8, a1: -1.2, y0: 0.95, y1: 2.4 }],
    [{ a0: -4.6, a1: -1.6, y0: 0.9, y1: 2.4 }],
    [{ a0: -0.6, a1: 1.4, y0: 1.2, y1: 2.4 }],
    [{ a0: -4.6, a1: -2.0, y0: 0.9, y1: 2.4 }],
  ];
  const sideOpsL = [{ a0: -6.5, a1: -4.5, y0: 0.9, y1: 2.4 }, { a0: -1.5, a1: 0.5, y0: 0.9, y1: 2.4 }];
  const sideOpsR = [{ a0: -6.6, a1: -5.6, y0: 1.1, y1: 2.9 }, { a0: -1.8, a1: 0.2, y0: 0.9, y1: 2.4 }];

  for (let L = 0; L <= 3; L++){
    const y = FY[L];
    wallRun(L, M.wall, 'x', 1.9, -6, 6, y, 3.3, 0.2, frontOps[L]);
    wallRun(L, M.wall, 'x', -7.9, -6, 6, y, 3.3, 0.2, rearOps[L]);
    wallRun(L, M.wall, 'z', -5.9, -7.8, 1.8, y, 3.3, 0.2, sideOpsL);
    wallRun(L, M.wall, 'z', 5.9, -7.8, 1.8, y, 3.3, 0.2, sideOpsR);
    // cửa sổ hai bên hông
    win(L, 2.0, 1.5, -5.9, y + 1.65, -5.5, PI / 2, -1);
    win(L, 2.0, 1.5, -5.9, y + 1.65, -0.5, PI / 2, -1);
    win(L, 1.0, 1.8, 5.9, y + 2.0, -6.1, PI / 2, 1);   // lấy sáng cầu thang
    win(L, 2.0, 1.5, 5.9, y + 1.65, -0.8, PI / 2, 1);
  }
  // cửa sổ mặt trước
  win(0, 3.2, 2.15, -3.1, FY[0] + 1.525, 1.9, 0, 1);
  win(0, 3.2, 2.15, 3.3, FY[0] + 1.525, 1.9, 0, 1);
  win(1, 2.8, 2.0, -3.4, FY[1] + 1.5, 1.9, 0, 1);
  win(1, 2.8, 2.0, 3.4, FY[1] + 1.5, 1.9, 0, 1);
  win(1, 2.4, 2.3, 0, FY[1] + 1.15, 1.9, 0, 0);        // cửa kính ra ban công
  win(2, 2.6, 2.3, -1.0, FY[2] + 1.15, 1.9, 0, 0);     // cửa kính ra ban công
  win(2, 1.6, 2.0, 1.8, FY[2] + 1.5, 1.9, 0, 1);
  win(2, 1.8, 2.0, 4.3, FY[2] + 1.5, 1.9, 0, 1);
  win(3, 3.2, 1.9, -3.2, FY[3] + 1.45, 1.9, 0, 1);
  win(3, 2.4, 1.9, 1.4, FY[3] + 1.45, 1.9, 0, 1);
  win(3, 1.8, 1.9, 4.3, FY[3] + 1.45, 1.9, 0, 1);
  // cửa sổ mặt sau
  win(0, 3.6, 1.45, -3.0, FY[0] + 1.675, -7.9, 0, -1);
  win(1, 3.0, 1.5, -3.1, FY[1] + 1.65, -7.9, 0, -1);
  win(2, 2.0, 1.2, 0.4, FY[2] + 1.8, -7.9, 0, -1, frost); // kính mờ phòng tắm
  win(3, 2.6, 1.5, -3.3, FY[3] + 1.65, -7.9, 0, -1);

  // ---------- cửa chính gỗ sẫm 2 cánh, hé mở 8° ----------
  ib(0, M.woodDarkFlat, 0.09, 2.42, 0.24, -0.945, 0.2 + 1.21, 1.9);
  ib(0, M.woodDarkFlat, 0.09, 2.42, 0.24, 0.945, 0.2 + 1.21, 1.9);
  ib(0, M.woodDarkFlat, 1.98, 0.09, 0.24, 0, 0.2 + 2.445, 1.9);
  const ryL = 0.14, ryR = PI - 0.14;
  doorLeaf(0, M.woodDarkFlat, 0.85, 2.36, 0.07, -0.9, 1.9, ryL, 0.22);
  doorLeaf(0, M.woodDarkFlat, 0.85, 2.36, 0.07, 0.9, 1.9, ryR, 0.22);
  // tay nắm vàng
  function handleAt(hx, hz, ry, dist, y){
    ib(0, M.gold, 0.045, 0.22, 0.11, hx + dist * Math.cos(ry), y, hz - dist * Math.sin(ry), ry);
  }
  handleAt(-0.9, 1.9, ryL, 0.74, 1.3);
  handleAt(0.9, 1.9, ryR, 0.74, 1.3);

  // ---------- mái đón sảnh + 2 thanh treo ----------
  ib(0, M.white, 3.4, 0.12, 1.6, 0, 2.94, 2.8);
  function rod(x, y1, z1, y2, z2){
    const dir = new THREE.Vector3(0, y2 - y1, z2 - z1);
    const len = dir.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, len, 8), M.steel);
    m.position.set(x, (y1 + y2) / 2, (z1 + z2) / 2);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    m.castShadow = true;
    LV[0].add(m);
  }
  rod(-1.45, 2.99, 3.45, 3.5, 2.02);
  rod(1.45, 2.99, 3.45, 3.5, 2.02);

  // ---------- biển số nhà mạ vàng ----------
  const plaqueTex = H.canvasTex(256, 128, (cg, w, h) => {
    const grd = cg.createLinearGradient(0, 0, w, h);
    grd.addColorStop(0, '#caa14e'); grd.addColorStop(0.5, '#e9cf8a'); grd.addColorStop(1, '#b8903f');
    cg.fillStyle = grd; cg.fillRect(0, 0, w, h);
    cg.strokeStyle = '#6b5220'; cg.lineWidth = 6; cg.strokeRect(6, 6, w - 12, h - 12);
    cg.fillStyle = '#4a3712'; cg.textAlign = 'center';
    cg.font = 'bold 44px serif';
    cg.fillText('05', w / 2, 52);
    cg.font = 'bold 21px serif';
    cg.fillText('BIỆT THỰ HỒNG NGỌC', w / 2, 96);
  });
  const plaqueMat = new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.35, metalness: 0.45 });
  LV[0].add(H.box(0.55, 0.28, 0.03, plaqueMat, 1.32, 1.75, 2.02));

  // ============================================================
  // 3) MẶT ĐỨNG: đá chân tường, chỉ trắng, lam gỗ
  // ============================================================
  // đá ốp chân tầng trệt (nhô 0.04)
  ib(0, M.stone, 1.42, 1.1, 0.12, -5.41, 0.55, 2.0);
  ib(0, M.stone, 0.6, 1.1, 0.12, -1.2, 0.55, 2.0);
  ib(0, M.stone, 0.8, 1.1, 0.12, 1.3, 0.55, 2.0);
  ib(0, M.stone, 1.22, 1.1, 0.12, 5.51, 0.55, 2.0);
  ib(0, M.stone, 3.2, 0.45, 0.12, -3.1, 0.225, 2.0);   // dưới bậu cửa sổ
  ib(0, M.stone, 3.2, 0.45, 0.12, 3.3, 0.225, 2.0);
  ib(0, M.stone, 3.6, 1.1, 0.12, -3.6, 0.55, -8.0);
  ib(0, M.stone, 7.05, 1.1, 0.12, 2.475, 0.55, -8.0);
  ib(0, M.stone, 0.12, 1.1, 9.88, -6.0, 0.55, -3.0);
  ib(0, M.stone, 0.12, 1.1, 9.88, 6.0, 0.55, -3.0);
  // chỉ trắng ngang tại mép sàn mỗi tầng
  for (let L = 1; L <= 4; L++){
    const y = FY[L] - 0.1;
    ib(L, M.white, 12.24, 0.15, 0.12, 0, y, 2.0);
    ib(L, M.white, 12.24, 0.15, 0.12, 0, y, -8.0);
    ib(L, M.white, 0.12, 0.15, 9.88, -6.0, y, -3.0);
    ib(L, M.white, 0.12, 0.15, 9.88, 6.0, y, -3.0);
  }
  // lam gỗ đứng mặt trước (tầng 3-4, giữa hai cửa sổ)
  for (const L of [2, 3]){
    ib(L, slatBack, 0.72, 3.3, 0.06, 3.0, FY[L] + 1.65, 2.02);
    for (let k = 0; k < 7; k++){
      ib(L, M.wood, 0.07, 3.3, 0.10, 2.73 + k * 0.09, FY[L] + 1.65, 2.04);
    }
  }

  // ============================================================
  // 4) BAN CÔNG trước (tầng 2 & 3)
  // ============================================================
  for (const L of [1, 2]){
    const y = FY[L];
    ib(L, M.white, 8.0, 0.18, 1.3, 0, y - 0.06, 2.65);            // bản sàn
    for (let i = 0; i < 9; i++){
      ib(L, M.metalDark, 0.05, 0.95, 0.05, -3.9 + i * 0.975, y + 0.505, 3.24);
    }
    ib(L, M.glass, 7.7, 0.78, 0.02, 0, y + 0.52, 3.24);           // kính lan can
    ib(L, M.wood, 8.05, 0.06, 0.14, 0, y + 1.0, 3.24);            // tay vịn gỗ
    ib(L, M.wall, 0.08, 0.92, 1.28, -3.96, y + 0.49, 2.64);       // hông kín
    ib(L, M.wall, 0.08, 0.92, 1.28, 3.96, y + 0.49, 2.64);
    ib(L, M.wood, 0.14, 0.06, 1.32, -3.96, y + 1.0, 2.64);
    ib(L, M.wood, 0.14, 0.06, 1.32, 3.96, y + 1.0, 2.64);
  }

  // ============================================================
  // 5) VÁCH NGĂN TRONG NHÀ (dày 0.1, cao 3.3) + cửa
  // ============================================================
  const DOOR_H = 2.15;
  // lồng thang + WC: tầng 1,2,3,4 (L0..L3)
  for (let L = 0; L <= 3; L++){
    const y = FY[L];
    wallRun(L, M.wall, 'z', 3.0, -7.8, -2.6, y, 3.3, 0.1, [
      { a0: -5.7, a1: -4.6, y0: 0, y1: DOOR_H },   // cửa vào thang (không cánh)
      { a0: -4.0, a1: -3.2, y0: 0, y1: DOOR_H },   // cửa WC / kho
    ]);
    wallRun(L, M.wall, 'x', -2.6, 3.0, 5.8, y, 3.3, 0.1, []);
    wallRun(L, M.wall, 'x', -4.6, 3.0, 5.8, y, 3.3, 0.1, []);
    doorLeaf(L, M.woodLight, 0.78, 2.1, 0.05, 3.0, -4.0, -PI / 2 + 0.26, y);
  }
  // L1 (tầng 2)
  wallRun(1, M.wall, 'x', -1.5, -5.8, 3.0, FY[1], 3.3, 0.1, [
    { a0: -3.45, a1: -2.55, y0: 0, y1: DOOR_H },
    { a0: 1.15, a1: 2.05, y0: 0, y1: DOOR_H },
  ]);
  doorLeaf(1, M.woodLight, 0.86, 2.1, 0.05, -3.45, -1.5, 0.26, FY[1]);
  doorLeaf(1, M.woodLight, 0.86, 2.1, 0.05, 1.15, -1.5, 0.26, FY[1]);
  wallRun(1, M.wall, 'z', -0.5, -7.8, -1.5, FY[1], 3.3, 0.1, []);
  // L2 (tầng 3)
  wallRun(2, M.wall, 'x', -3.5, -5.8, 3.0, FY[2], 3.3, 0.1, [
    { a0: -4.05, a1: -3.15, y0: 0, y1: DOOR_H },
    { a0: 0.25, a1: 1.15, y0: 0, y1: DOOR_H },
  ]);
  doorLeaf(2, M.woodLight, 0.86, 2.1, 0.05, -4.05, -3.5, 0.26, FY[2]);
  doorLeaf(2, M.woodLight, 0.86, 2.1, 0.05, 0.25, -3.5, 0.26, FY[2]);
  wallRun(2, M.wall, 'z', -1.5, -7.8, -3.5, FY[2], 3.3, 0.1, []);
  // L3 (tầng 4)
  wallRun(3, M.wall, 'z', -0.5, -7.8, 1.8, FY[3], 3.3, 0.1, [
    { a0: -3.65, a1: -2.75, y0: 0, y1: DOOR_H },
    { a0: -0.55, a1: 0.35, y0: 0, y1: DOOR_H },
  ]);
  doorLeaf(3, M.woodLight, 0.86, 2.1, 0.05, -0.5, -3.65, -PI / 2 + 0.26, FY[3]);
  doorLeaf(3, M.woodLight, 0.86, 2.1, 0.05, -0.5, -0.55, -PI / 2 + 0.26, FY[3]);
  wallRun(3, M.wall, 'x', -2.5, -5.8, -0.5, FY[3], 3.3, 0.1, []);

  // ============================================================
  // 6) CẦU THANG chữ U (4 vế: T1-T2, T2-T3, T3-T4, T4-Tum)
  // ============================================================
  for (let s = 0; s <= 3; s++){
    const y = FY[s];
    // vế A: x~5.2, đi lên về -z, 8 bậc
    for (let i = 1; i <= 8; i++){
      ib(s, M.woodDark, 1.15, 0.07, 0.26, 5.2, y + i * RISE - 0.035, -4.75 - (i - 0.5) * 0.26);
    }
    // chiếu nghỉ (cao FY+1.75)
    ib(s, M.woodDark, 2.72, 0.16, 1.18, 4.425, y + 1.75 - 0.08, -7.16);
    // vế B: x~3.65, đi lên về +z, 8 bậc (bậc 18 = mặt sàn trên)
    for (let j = 1; j <= 8; j++){
      ib(s, M.woodDark, 1.15, 0.07, 0.2275, 3.65, y + (9 + j) * RISE - 0.035, -6.57 + (j - 0.5) * 0.2275);
    }
    // limon
    slant(s, M.woodDarkFlat, 1.02, 0.09, 5.2, y + 0.03, -4.7, y + 1.42, -6.7);
    slant(s, M.woodDarkFlat, 1.02, 0.09, 3.65, y + 1.83, -6.48, y + 3.2, -4.85);
    // tay vịn gỗ mép trong + trụ
    slant(s, M.wood, 0.08, 0.07, 4.66, y + RISE + 0.88, -4.68, y + 8 * RISE + 0.88, -6.72);
    slant(s, M.wood, 0.08, 0.07, 4.19, y + 10 * RISE + 0.88, -6.5, y + 17 * RISE + 0.88, -4.82);
    for (const i of [1, 4, 7]){
      ib(s, M.metalDark, 0.04, 0.86, 0.04, 4.66, y + i * RISE + 0.43, -4.75 - (i - 0.5) * 0.26);
    }
    for (const j of [2, 5, 8]){
      ib(s, M.metalDark, 0.04, 0.86, 0.04, 4.19, y + (9 + j) * RISE + 0.43, -6.57 + (j - 0.5) * 0.2275);
    }
    ib(s, M.metalDark, 0.04, 0.86, 0.04, 4.42, y + 1.75 + 0.43, -7.0);
    ib(s, M.wood, 0.55, 0.07, 0.08, 4.42, y + 1.75 + 0.9, -7.0, PI / 2);
  }

  // lan can bảo vệ quanh lỗ thang (tầng 2..tum)
  for (let L = 1; L <= 4; L++){
    const y = FY[L];
    // dọc mép x=3.1
    ib(L, M.glass, 0.02, 0.78, 3.0, 3.1, y + 0.52, -6.275);
    ib(L, M.wood, 0.10, 0.05, 3.06, 3.1, y + 0.94, -6.275);
    ib(L, M.metalDark, 0.04, 0.92, 0.04, 3.1, y + 0.46, -7.76);
    ib(L, M.metalDark, 0.04, 0.92, 0.04, 3.1, y + 0.46, -4.82);
    // đoạn chắn ngắn tại mép z=-4.7
    const x0 = 4.26, x1 = (L === 4) ? 5.7 : 4.62;
    ib(L, M.glass, x1 - x0 - 0.04, 0.78, 0.02, (x0 + x1) / 2, y + 0.52, -4.7);
    ib(L, M.wood, x1 - x0 + 0.04, 0.05, 0.10, (x0 + x1) / 2, y + 0.94, -4.7);
    ib(L, M.metalDark, 0.04, 0.92, 0.04, x1 - 0.03, y + 0.46, -4.7);
  }

  // ============================================================
  // 7) SÂN THƯỢNG: lan can mái + TUM
  // ============================================================
  // lan can mái (chừa chỗ tum: x -1..6, z -8..-1.5)
  ib(4, M.wall, 12.3, 1.0, 0.15, 0, 14.7, 2.075);                   // trước
  ib(4, M.white, 12.42, 0.06, 0.24, 0, 15.23, 2.075);
  ib(4, M.wall, 0.15, 1.0, 10.15, -6.075, 14.7, -3.075);            // trái
  ib(4, M.white, 0.24, 0.06, 10.27, -6.075, 15.23, -3.075);
  ib(4, M.wall, 5.15, 1.0, 0.15, -3.575, 14.7, -8.075);             // sau (tới tum)
  ib(4, M.white, 5.27, 0.06, 0.24, -3.575, 15.23, -8.075);
  ib(4, M.wall, 0.15, 1.0, 3.65, 6.075, 14.7, 0.325);               // phải (tới tum)
  ib(4, M.white, 0.24, 0.06, 3.77, 6.075, 15.23, 0.325);

  // tường tum (cao 3.0, dày 0.15) — tag 4
  const TY = FY[4];
  wallRun(4, M.wall, 'x', -1.5, -1.0, 6.0, TY, C.TUM_H, 0.15, [
    { a0: -0.5, a1: 0.5, y0: 0.9, y1: 2.3 },
    { a0: 0.9, a1: 1.8, y0: 0, y1: 2.2 },
  ]);
  win(4, 1.0, 1.4, 0, TY + 1.6, -1.5, 0, 1);
  win(4, 0.9, 2.2, 1.35, TY + 1.1, -1.5, 0, 0);        // cửa kính tum
  ib(4, M.gold, 0.03, 0.24, 0.08, 1.66, TY + 1.05, -1.5);
  wallRun(4, M.wall, 'z', -1.0, -8.0, -1.5, TY, C.TUM_H, 0.15, [
    { a0: -6.0, a1: -3.0, y0: 0.9, y1: 2.3 },
  ]);
  win(4, 3.0, 1.4, -1.0, TY + 1.6, -4.5, PI / 2, -1);
  wallRun(4, M.wall, 'x', -8.0, -1.0, 6.0, TY, C.TUM_H, 0.15, [
    { a0: 3.8, a1: 5.0, y0: 1.2, y1: 2.3 },
  ]);
  win(4, 1.2, 1.1, 4.4, TY + 1.75, -8.0, 0, -1);       // lấy sáng đầu thang
  wallRun(4, M.wall, 'z', 6.0, -8.0, -1.5, TY, C.TUM_H, 0.15, []);
  // vách chia trong tum
  wallRun(4, M.wall, 'z', 3.0, -7.8, -1.6, TY, C.TUM_H, 0.1, [
    { a0: -2.8, a1: -1.8, y0: 0, y1: DOOR_H },
  ]);

  // mái tum (tag 5) — đua 0.35 mỗi phía
  ib(5, M.white, 7.7, 0.25, 7.2, 2.5, 17.325, -4.75);
  ib(5, roofFin, 7.5, 0.03, 7.0, 2.5, 17.465, -4.75);
  ib(5, M.white, 7.8, 0.3, 0.1, 2.5, 17.32, -1.12);    // diềm trắng
  ib(5, M.white, 7.8, 0.3, 0.1, 2.5, 17.32, -8.38);
  ib(5, M.white, 0.1, 0.3, 7.3, -1.38, 17.32, -4.75);
  ib(5, M.white, 0.1, 0.3, 7.3, 6.38, 17.32, -4.75);

  // ============================================================
  // 8) đổ bộ đệm instance -> InstancedMesh (1 mesh / tầng / vật liệu)
  // ============================================================
  for (let lv = 0; lv <= 5; lv++){
    for (const [mat, list] of IBUF[lv]){
      const im = H.instanced(UNIT, mat, list);
      if (mat.transparent) im.castShadow = false;
      LV[lv].add(im);
    }
  }

  return { group: g, rooms: [] };
});
