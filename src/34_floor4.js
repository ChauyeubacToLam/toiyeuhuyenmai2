// ============================================================
// VILLA 3D — 34_floor4.js
// TẦNG 4 — phòng bé gái (giường khung nhà, lều tepee, bập bênh),
// phòng khách ngủ (tranh phố cổ), phòng giải trí (karaoke, neon,
// bi lắc, disco). Level 3, sàn y = 10.7.
// ============================================================

VILLA.register('floor4', function(ctx){
  const { THREE, H, M, C } = ctx;
  const g = new THREE.Group();
  g.userData.level = 3;
  const FY = C.FLOOR_Y[3]; // 10.7
  const PI = Math.PI;
  const rnd = H.rng(404);

  const mint = M.get(0xbfe0d0, { r: 0.9 });
  const navy = M.get(0x3e5470, { r: 0.95 });

  // ================= PHÒNG BÉ (trái trước) =================
  {
    // giường khung nhà (house frame trắng)
    const bed = new THREE.Group();
    const BX = -4.9, BZ = 0.2;
    bed.add(H.bbox(1.05, 0.3, 2.0, M.white, BX, FY, BZ));
    bed.add(H.bbox(0.95, 0.16, 1.85, mint, BX, FY + 0.3, BZ));
    bed.add(H.bbox(0.98, 0.09, 0.9, M.pinkPastel, BX, FY + 0.44, BZ + 0.4));
    // khung nhà: 4 cột + 2 vì kèo tam giác + đòn nóc
    for (const [dx, dz] of [[-0.5, -0.95], [0.5, -0.95], [-0.5, 0.95], [0.5, 0.95]]){
      bed.add(H.bbox(0.05, 1.5, 0.05, M.white, BX + dx, FY, BZ + dz));
    }
    for (const dz of [-0.95, 0.95]){
      const r1 = H.bbox(0.05, 0.75, 0.05, M.white, BX - 0.28, FY + 1.48, BZ + dz);
      r1.rotation.z = -0.72;
      const r2 = H.bbox(0.05, 0.75, 0.05, M.white, BX + 0.28, FY + 1.48, BZ + dz);
      r2.rotation.z = 0.72;
      bed.add(r1, r2);
    }
    bed.add(H.bbox(0.05, 0.05, 2.0, M.white, BX, FY + 2.05, BZ));
    // gối sao + gấu
    const star = H.sph(0.14, M.get(0xf0d060, { r: 0.9 }), BX - 0.25, FY + 0.52, BZ - 0.6, 8);
    star.scale.set(1, 0.5, 1);
    bed.add(star);
    const p2 = H.sph(0.16, M.white, BX + 0.2, FY + 0.52, BZ - 0.65, 10);
    p2.scale.set(1, 0.45, 0.6);
    bed.add(p2);
    g.add(bed);
    g.add(H.at(H.teddy(0.3, 0xf3b8cc), BX + 0.15, FY + 0.46, BZ + 0.1, -0.5));
    // lều TEPEE góc
    const tp = new THREE.Group();
    const TX = -1.5, TZ = 1.0;
    for (let i = 0; i < 5; i++){
      const a = (i / 5) * PI * 2 + 0.3;
      const pole = H.cyl(0.02, 0.02, 1.75, M.wood, 0, 0, 0, 6);
      pole.position.set(TX + Math.cos(a) * 0.42, FY + 0.82, TZ + Math.sin(a) * 0.42);
      pole.lookAt(TX, FY + 2.1, TZ);
      pole.rotateX(PI / 2);
      tp.add(pole);
    }
    const tent = H.cone(0.62, 1.45, M.get(0xf3e8dc, { r: 0.95, side: 'double' }), TX, FY, TZ, 12);
    tp.add(tent);
    const tentDoor = H.cone(0.2, 0.7, M.get(0xe8b8c8, { r: 0.95 }), TX, FY, TZ + 0.47, 4);
    tp.add(tentDoor);
    g.add(tp);
    g.add(H.at(H.teddy(0.34, 0xd9a066), TX - 0.15, FY, TZ + 0.42, 0.6));
    // kệ đồ chơi + khối gỗ màu instanced
    g.add(H.bbox(1.2, 0.9, 0.32, M.white, -2.6, FY, -2.3));
    const blocks = [];
    for (let i = 0; i < 24; i++){
      blocks.push({
        p: [-3.12 + (i % 8) * 0.145, FY + 0.14 + Math.floor(i / 8) * 0.3, -2.3 + (rnd() - 0.5) * 0.1],
        ry: rnd() * 0.6, s: 0.7 + rnd() * 0.6,
      });
    }
    const blockMat = M.get(0xe89ab8, { r: 0.8 });
    g.add(H.instanced(new THREE.BoxGeometry(0.09, 0.09, 0.09), blockMat, blocks.slice(0, 12)));
    g.add(H.instanced(new THREE.BoxGeometry(0.09, 0.09, 0.09), mint, blocks.slice(12)));
    // bàn học nhỏ + ghế + bút màu
    g.add(H.bbox(0.7, 0.05, 0.45, mint, -3.9, FY + 0.48, -1.9));
    for (const [dx, dz] of [[-0.3, -0.18], [0.3, -0.18], [-0.3, 0.18], [0.3, 0.18]])
      g.add(H.bbox(0.05, 0.48, 0.05, M.white, -3.9 + dx, FY, -1.9 + dz));
    g.add(H.cyl(0.12, 0.12, 0.26, M.pinkPastel, -3.3, FY, -1.6, 10));
    g.add(H.cyl(0.03, 0.03, 0.08, M.white, -3.85, FY + 0.53, -1.9, 8));
    // ngựa gỗ bập bênh
    const horse = new THREE.Group();
    horse.add(H.bbox(0.5, 0.18, 0.16, M.wood, 0, 0.32, 0));
    horse.add(H.bbox(0.14, 0.3, 0.12, M.wood, 0.24, 0.44, 0, 0.4));
    horse.add(H.bbox(0.16, 0.14, 0.1, M.wood, 0.36, 0.68, 0));
    horse.add(H.cone(0.03, 0.09, M.wood, 0.42, 0.78, 0, 6));
    for (const s of [-0.06, 0.06]){
      const arc = H.torus(0.32, 0.022, M.woodDarkFlat, 0, 0.1, s, 0, PI);
      arc.rotation.y = 0; arc.rotation.z = PI;
      horse.add(arc);
      horse.add(H.bbox(0.04, 0.25, 0.04, M.wood, -0.16, 0.06, s));
      horse.add(H.bbox(0.04, 0.25, 0.04, M.wood, 0.16, 0.06, s));
    }
    horse.position.set(-2.0, FY + 0.02, -0.6);
    horse.rotation.y = 0.7;
    g.add(horse);
    g.add(H.at(H.teddy(0.24, 0xc8a2c8), -2.7, FY, -0.9, 1.2));
    // thảm mây + đèn trăng + dây cờ
    const cloud = new THREE.Group();
    for (const [dx, dz, r] of [[0, 0, 0.55], [-0.45, 0.1, 0.38], [0.45, 0.08, 0.4], [0, 0.42, 0.35], [0, -0.38, 0.36]]){
      cloud.add(H.cyl(r, r, 0.02, M.get(0xf6f4f0, { r: 1 }), -3.6 + dx, FY + 0.001, 0.2 + dz, 18));
    }
    g.add(cloud);
    const moon = H.sph(0.09, M.get(0xfff4d8, { e: 0xffe8b0, ei: 1.22, r: 0.6 }), -0.85, FY + 0.62, -2.1, 10);
    moon.castShadow = false;
    g.add(moon);
    g.add(H.bbox(0.3, 0.5, 0.3, M.white, -0.9, FY, -2.15));
    const penn = [0xf4b8cc, 0xbfe0d0, 0xf7e3b0, 0xcfd8f0];
    for (let i = 0; i < 7; i++){
      const tri = H.cone(0.06, 0.14, M.get(penn[i % 4], { r: 0.9 }), -5.3 + i * 0.55, FY + 2.5 - Math.sin((i / 6) * PI) * 0.18, 1.74, 4);
      tri.rotation.z = PI;
      g.add(tri);
    }
    // tranh bảng chữ cái + cầu vồng
    const abcTex = H.canvasTex(260, 200, (c, w, h) => {
      c.fillStyle = '#fdf6ec'; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 5; i++){
        c.strokeStyle = ['#e87a9a', '#e8a75a', '#e8d05a', '#7ab87a', '#7a9ae8'][i];
        c.lineWidth = 13;
        c.beginPath(); c.arc(w / 2, h + 25, 118 - i * 15, PI * 1.08, PI * 1.92); c.stroke();
      }
      c.fillStyle = '#5a4a6a'; c.font = 'bold 34px Segoe UI';
      c.textAlign = 'center';
      c.fillText('A B C', w / 2, 52);
    });
    const abc = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 0.58), new THREE.MeshStandardMaterial({ map: abcTex, roughness: 0.9 }));
    abc.position.set(-4.4, FY + 1.9, -2.44);
    g.add(abc);
    g.add(H.box(0.82, 0.65, 0.03, M.white, -4.4, FY + 1.9, -2.46));
    // rèm hồng nhạt cửa sổ trước
    for (const s of [-0.85, 0.85]){
      const cur = H.curtain(0.55, 2.3, M.get(0xf2ccd8, { r: 0.92, side: 'double' }), 4);
      cur.position.set(-3.2 + s, FY + 2.5, 1.62);
      g.add(cur);
    }
  }

  // ================= PHÒNG KHÁCH NGỦ (trái sau) =================
  {
    const bed = new THREE.Group();
    const BX = -3.2, BZ = -6.6;
    bed.add(H.bbox(1.7, 0.35, 2.1, M.get(0x8a7860, { r: 0.85 }), BX, FY, BZ));
    bed.add(H.bbox(1.7, 0.9, 0.12, navy, BX, FY, BZ - 1.0));
    bed.add(H.bbox(1.62, 0.18, 1.9, M.white, BX, FY + 0.35, BZ + 0.05));
    bed.add(H.bbox(1.64, 0.1, 1.15, navy, BX, FY + 0.52, BZ + 0.4));
    bed.add(H.bbox(1.64, 0.08, 0.35, M.get(0xc8b898, { r: 0.95 }), BX, FY + 0.56, BZ + 0.85));
    for (const s of [-0.42, 0.42]){
      const p = H.sph(0.2, M.white, BX + s, FY + 0.64, BZ - 0.72, 10);
      p.scale.set(1, 0.45, 0.6);
      bed.add(p);
    }
    g.add(bed);
    for (const s of [-1.05, 1.05]){
      g.add(H.bbox(0.4, 0.45, 0.4, M.wood, BX + s, FY, -7.45));
      const lp = H.sph(0.055, M.lampWarm, BX + s, FY + 0.58, -7.45, 8);
      lp.castShadow = false;
      g.add(lp);
      g.add(H.cyl(0.025, 0.04, 0.13, M.metalDark, BX + s, FY + 0.45, -7.45, 8));
    }
    // tủ + bàn nhỏ + giá hành lý + vali
    g.add(H.bbox(0.55, 2.1, 1.4, M.get(0x8a7860, { r: 0.85 }), -0.85, FY, -5.6));
    g.add(H.bbox(0.8, 0.72, 0.45, M.wood, -5.5, FY, -4.6, PI / 2));
    const lug = new THREE.Group();
    lug.add(H.bbox(0.55, 0.04, 0.4, M.wood, 0, 0.32, 0));
    for (const [dx, dz] of [[-0.22, -0.15], [0.22, 0.15]]){
      const leg = H.bbox(0.04, 0.36, 0.04, M.wood, dx, 0, dz, 0.3);
      lug.add(leg);
    }
    lug.add(H.bbox(0.5, 0.18, 0.32, M.get(0x7a4a3a, { r: 0.7 }), 0, 0.36, 0));
    lug.position.set(-1.5, FY, -3.3);
    lug.rotation.y = 0.4;
    g.add(lug);
    // tranh PHỐ CỔ HÀ NỘI
    const hnTex = H.canvasTex(380, 240, (c, w, h) => {
      const grd = c.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, '#f3d9a0'); grd.addColorStop(1, '#e0b070');
      c.fillStyle = grd; c.fillRect(0, 0, w, h);
      const cols = ['#c8a050', '#b8874a', '#d8b068', '#a87840', '#c89858'];
      let x = 10;
      let i = 0;
      while (x < w - 10){
        const bw = 48 + (i % 3) * 16, bh = 95 + ((i * 37) % 60);
        c.fillStyle = cols[i % 5];
        c.fillRect(x, h - 30 - bh, bw, bh);
        c.fillStyle = '#6a4a2a';
        c.fillRect(x - 3, h - 30 - bh - 12, bw + 6, 14);
        c.fillStyle = 'rgba(60,40,20,0.65)';
        for (let wy = 0; wy < 2; wy++)
          for (let wx = 0; wx < 2; wx++)
            c.fillRect(x + 8 + wx * (bw / 2 - 6), h - 12 - bh + wy * 34, 12, 20);
        c.fillStyle = '#9a2a1a';
        c.fillRect(x + 4, h - 30 - bh + 4, 8, 18);
        x += bw + 7; i++;
      }
      c.fillStyle = '#6a5a4a'; c.fillRect(0, h - 30, w, 30);
      c.fillStyle = '#3a3a44';
      c.beginPath(); c.ellipse(120, h - 18, 16, 5, 0, 0, PI * 2); c.fill();
      c.beginPath(); c.ellipse(260, h - 14, 20, 6, 0, 0, PI * 2); c.fill();
    });
    const hn = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.75), new THREE.MeshStandardMaterial({ map: hnTex, roughness: 0.9 }));
    hn.position.set(-3.2, FY + 1.95, -7.72);
    g.add(hn);
    g.add(H.box(1.28, 0.83, 0.03, M.woodDarkFlat, -3.2, FY + 1.95, -7.74));
    g.add(H.bbox(1.5, 0.018, 1.0, M.get(0xb0a890, { r: 1 }), -3.2, FY + 0.001, -4.9));
    // đèn thả
    g.add(H.cyl(0.008, 0.008, 0.6, M.metalDark, -3.2, FY + 2.7, -5.6, 6));
    const pend = H.cone(0.16, 0.14, M.metalDark, -3.2, FY + 2.56, -5.6, 14);
    g.add(pend);
    const pb = H.sph(0.045, M.lampWarm, -3.2, FY + 2.56, -5.6, 8);
    pb.castShadow = false;
    g.add(pb);
  }

  // ================= PHÒNG GIẢI TRÍ (phải, dài) =================
  {
    // TV lớn + console sát vách x=-0.5 nhìn sang +x
    g.add(H.bbox(0.4, 0.45, 2.0, M.woodDarkFlat, -0.28, FY, -0.4));
    g.add(H.box(0.05, 1.05, 1.85, M.black, -0.36, FY + 1.55, -0.4));
    const tvG = H.box(0.01, 0.97, 1.75, M.get(0x101522, { e: 0x35244e, ei: 0.7, r: 0.4 }), -0.33, FY + 1.55, -0.4);
    tvG.castShadow = false;
    g.add(tvG);
    // sofa bệt + 3 beanbag
    g.add(H.bbox(1.6, 0.24, 0.9, M.get(0x9a8ab8, { r: 0.95 }), 1.6, FY, -0.3));
    g.add(H.bbox(1.6, 0.5, 0.2, M.get(0x9a8ab8, { r: 0.95 }), 2.4, FY, -0.3, PI / 2));
    const bbCols = [0xe86a9e, 0x5ab8c8, 0xf0c060];
    for (let i = 0; i < 3; i++){
      const bb = H.sph(0.32, M.get(bbCols[i], { r: 0.98 }), 1.0 + (i % 2) * 1.1, FY + 0.2, 1.05 - (i > 1 ? 1.9 : 0), 12);
      bb.scale.y = 0.62;
      g.add(bb);
    }
    // NEON hồng: trái tim + zigzag trên vách x=-0.5
    {
      const neon = M.get(0xff6eb4, { e: 0xff2d95, ei: 2.2, r: 0.4 });
      const heart = new THREE.Group();
      const hx = -0.42, hy = FY + 2.35, hz = 1.0;
      const c1 = H.torus(0.12, 0.018, neon, hx, hy + 0.08, hz - 0.09, 0);
      c1.rotation.y = PI / 2;
      const c2 = H.torus(0.12, 0.018, neon, hx, hy + 0.08, hz + 0.09, 0);
      c2.rotation.y = PI / 2;
      const v1 = H.box(0.018, 0.34, 0.018, neon, hx, hy - 0.14, hz - 0.12);
      v1.rotation.x = 0.5;
      const v2 = H.box(0.018, 0.34, 0.018, neon, hx, hy - 0.14, hz + 0.12);
      v2.rotation.x = -0.5;
      heart.add(c1, c2, v1, v2);
      for (const el of heart.children) el.castShadow = false;
      g.add(heart);
      const zig = new THREE.Group();
      for (let i = 0; i < 5; i++){
        const seg = H.box(0.016, 0.4, 0.016, neon, -0.42, FY + 2.3, -2.2 + i * 0.24);
        seg.rotation.x = (i % 2 ? 1 : -1) * 0.85;
        seg.castShadow = false;
        zig.add(seg);
      }
      g.add(zig);
    }
    // KARAOKE: 2 loa cây + 2 mic + mixer
    for (const dz of [-6.9, -5.3]){
      const sp = new THREE.Group();
      sp.add(H.bbox(0.42, 1.25, 0.4, M.get(0x1e2024, { r: 0.7 }), 2.4, FY, dz));
      for (let i = 0; i < 2; i++){
        const drv = H.cyl(0.11 - i * 0.045, 0.11 - i * 0.045, 0.03, M.get(0x8a9098, { m: 0.7, r: 0.35 }), 2.4, FY + 0.28 + i * 0.55, dz + 0.21, 14);
        drv.rotation.x = PI / 2;
        sp.add(drv);
      }
      g.add(sp);
    }
    g.add(H.bbox(0.55, 0.75, 0.45, M.woodDarkFlat, 1.3, FY, -6.6));
    g.add(H.bbox(0.42, 0.08, 0.3, M.get(0x2e3038, { r: 0.6 }), 1.3, FY + 0.75, -6.6, 0.2));
    for (const s of [-0.1, 0.14]){
      const mic = new THREE.Group();
      mic.add(H.cyl(0.012, 0.018, 0.22, M.metalDark, 0, 0, 0, 8));
      mic.add(H.sph(0.035, M.get(0x9aa0a8, { m: 0.8, r: 0.4 }), 0, 0.25, 0, 10));
      mic.position.set(1.2 + s, FY + 0.83, -6.5 + s * 0.5);
      mic.rotation.z = 0.4 + s;
      g.add(mic);
    }
    // disco ball xoay
    {
      const holder = new THREE.Group();
      g.add(H.cyl(0.008, 0.008, 0.4, M.metalDark, 1.4, FY + 2.85, -4.4, 6));
      const ball = H.sph(0.16, M.get(0xe8ecf0, { r: 0.08, m: 1.0, envi: 1.8, flat: true }), 0, 0, 0, 10);
      ball.castShadow = false;
      holder.add(ball);
      holder.position.set(1.4, FY + 2.68, -4.4);
      holder.userData.tick = (t) => { holder.rotation.y = t * 0.8; };
      g.add(holder);
    }
    // bàn BI LẮC
    {
      const fb = new THREE.Group();
      fb.add(H.bbox(1.3, 0.22, 0.75, M.get(0x2e6a3a, { r: 0.9 }), 0, 0.62, 0));
      fb.add(H.bbox(1.34, 0.3, 0.08, M.wood, 0, 0.56, 0.4));
      fb.add(H.bbox(1.34, 0.3, 0.08, M.wood, 0, 0.56, -0.4));
      for (const [dx, dz] of [[-0.55, -0.3], [0.55, -0.3], [-0.55, 0.3], [0.55, 0.3]])
        fb.add(H.bbox(0.08, 0.6, 0.08, M.metalDark, dx, 0, dz));
      for (let i = 0; i < 4; i++){
        const rod = H.cyl(0.012, 0.012, 0.95, M.steel, -0.45 + i * 0.3, 0.78, 0, 6);
        rod.rotation.x = PI / 2;
        fb.add(rod);
      }
      const men = [];
      for (let i = 0; i < 10; i++) men.push({ p: [-0.45 + (i % 4) * 0.3, 0.74, -0.24 + Math.floor(i / 4) * 0.22] });
      fb.add(H.instanced(new THREE.BoxGeometry(0.04, 0.1, 0.03), [M.red, M.fabricBlue][0], men.slice(0, 5)));
      fb.add(H.instanced(new THREE.BoxGeometry(0.04, 0.1, 0.03), M.fabricBlue, men.slice(5)));
      fb.position.set(1.5, FY, -2.8);
      fb.rotation.y = PI / 2;
      g.add(fb);
    }
    // poster phim + kệ board game
    const posterTex = H.canvasTex(200, 290, (c, w, h) => {
      const grd = c.createLinearGradient(0, 0, 0, h);
      grd.addColorStop(0, '#f3c0d8'); grd.addColorStop(1, '#8a4a9a');
      c.fillStyle = grd; c.fillRect(0, 0, w, h);
      c.fillStyle = '#ffffff';
      c.beginPath(); c.moveTo(100, 60); c.lineTo(114, 100); c.lineTo(156, 100); c.lineTo(122, 126); c.lineTo(134, 168); c.lineTo(100, 142); c.lineTo(66, 168); c.lineTo(78, 126); c.lineTo(44, 100); c.lineTo(86, 100); c.fill();
      c.font = 'bold 26px Georgia'; c.textAlign = 'center';
      c.fillStyle = '#fff';
      c.fillText('CÔNG CHÚA', w / 2, 220);
      c.font = '16px Georgia';
      c.fillText('HỒNG NGỌC', w / 2, 248);
    });
    const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.9), new THREE.MeshStandardMaterial({ map: posterTex, roughness: 0.9 }));
    poster.position.set(-0.42, FY + 1.9, -3.6);
    poster.rotation.y = PI / 2;
    g.add(poster);
    g.add(H.box(0.03, 0.98, 0.7, M.black, -0.44, FY + 1.9, -3.6));
    const poster2Tex = H.canvasTex(200, 290, (c, w, h) => {
      c.fillStyle = '#101828'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff';
      for (let i = 0; i < 60; i++) c.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
      c.fillStyle = '#d8a050';
      c.beginPath(); c.arc(100, 110, 40, 0, PI * 2); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.25)';
      c.beginPath(); c.ellipse(100, 110, 58, 12, -0.4, 0, PI * 2); c.fill();
      c.font = 'bold 22px Segoe UI'; c.textAlign = 'center'; c.fillStyle = '#cfe0f0';
      c.fillText('VŨ TRỤ', 100, 230);
    });
    const poster2 = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.9), new THREE.MeshStandardMaterial({ map: poster2Tex, roughness: 0.9 }));
    poster2.position.set(2.3, FY + 1.9, 1.72);
    poster2.rotation.y = PI;
    g.add(poster2);
    g.add(H.box(0.7, 0.98, 0.03, M.black, 2.3, FY + 1.9, 1.74));
    // kệ board game + chồng hộp
    g.add(H.bbox(0.9, 1.1, 0.32, M.wood, 4.6, FY, -1.4, 0));
    const games = [];
    for (let i = 0; i < 8; i++) games.push({ p: [4.35 + (i % 2) * 0.45, FY + 0.22 + Math.floor(i / 2) * 0.13, -1.4], ry: (rnd() - 0.5) * 0.2 });
    g.add(H.instanced(new THREE.BoxGeometry(0.34, 0.06, 0.24), M.get(0xc86a4a, { r: 0.85 }), games));
    // thảm lớn
    g.add(H.bbox(2.6, 0.02, 2.2, M.get(0x8a82a0, { r: 1 }), 1.4, FY + 0.001, -0.2));
    // máy console + 2 tay cầm
    g.add(H.bbox(0.34, 0.05, 0.24, M.get(0xf0f0f4, { r: 0.5 }), 0.0, FY + 0.45, -0.2, 0.2));
    g.add(H.bbox(0.12, 0.04, 0.09, M.get(0xe86a9e, { r: 0.6 }), 0.9, FY + 0.24, 0.5, 0.5));
    g.add(H.bbox(0.12, 0.04, 0.09, M.get(0x5ab8c8, { r: 0.6 }), 1.15, FY + 0.24, 0.42, -0.3));
  }

  // ================= WC =================
  {
    g.add(H.bbox(0.4, 0.42, 0.55, M.white, 5.3, FY, -3.6));
    g.add(H.bbox(0.42, 0.5, 0.16, M.white, 5.3, FY + 0.42, -3.85));
    g.add(H.bbox(0.5, 0.75, 0.4, M.white, 3.5, FY, -4.3));
    g.add(H.lathe([[0.1, 0], [0.15, 0.02], [0.16, 0.1], [0.11, 0.13]], M.white, 3.5, FY + 0.75, -4.3, 14));
    g.add(H.box(0.02, 0.5, 0.4, M.get(0xcfe0ea, { r: 0.05, m: 1, envi: 1.4 }), 3.06, FY + 1.5, -4.3));
    g.add(H.bbox(0.36, 0.1, 0.06, M.pinkPastel, 4.4, FY + 1.1, -4.55));
    g.add(H.bbox(0.36, 0.1, 0.06, M.pink, 4.4, FY + 0.9, -4.55));
  }

  const rooms = [
    { id: 'f4-be', name: 'Phòng bé', icon: '🧸', level: 3, pos: [-1.1, FY + 2.1, -1.7], look: [-4.3, FY + 0.6, 0.9] },
    { id: 'f4-khachngu', name: 'Phòng khách ngủ', icon: '🛏️', level: 3, pos: [-1.2, FY + 1.9, -3.0], look: [-3.8, FY + 0.8, -6.4] },
    { id: 'f4-giaitri', name: 'Phòng giải trí', icon: '🎤', level: 3, pos: [0.4, FY + 2.0, 1.2], look: [1.8, FY + 0.7, -3.6] },
  ];
  return { group: g, rooms };
});
