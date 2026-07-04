// ============================================================
// VILLA 3D — 90_main.js
// Engine archviz: renderer + EffectComposer (GTAO, Bloom),
// ánh sáng hoàng hôn, đèn thực tế, cây nền, UI, camera tour,
// chế độ mặt cắt từng tầng, animation loop.
// ============================================================

(function main(){
  const canvasHost = document.getElementById('app');

  // ---------- Renderer ----------
  const renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
  const PR = Math.min(window.devicePixelRatio, 1.75);
  renderer.setPixelRatio(PR);
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  canvasHost.appendChild(renderer.domElement);

  // ---------- Scene / camera ----------
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x46557a, 85, 240);

  const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 500);
  camera.position.set(20, 13, 24);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.minDistance = 1.2;
  controls.maxDistance = 90;
  controls.target.set(0, 5, -2);

  // ---------- Bầu trời hoàng hôn + môi trường PMREM từ chính bầu trời ----------
  function skyCanvas(){
    const cv = document.createElement('canvas'); cv.width = 64; cv.height = 512;
    const g = cv.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 512);
    gr.addColorStop(0.0, '#1d2b4f');
    gr.addColorStop(0.38, '#3d5178');
    gr.addColorStop(0.62, '#7d87a6');
    gr.addColorStop(0.78, '#c98d6b');
    gr.addColorStop(0.88, '#f2b877');
    gr.addColorStop(1.0, '#f7cf9a');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 512);
    return cv;
  }
  {
    const tex = new THREE.CanvasTexture(skyCanvas());
    tex.colorSpace = THREE.SRGBColorSpace;
    const sky = new THREE.Mesh(
      new THREE.SphereGeometry(230, 32, 20),
      new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false })
    );
    sky.rotation.y = 0.6;
    scene.add(sky);
    // mây tối nhẹ blue-hour
    const cloudTex = H.canvasTex(256, 128, (c) => {
      c.clearRect(0, 0, 256, 128);
      const rnd = H.rng(5);
      for (let i = 0; i < 12; i++){
        const x = 30 + rnd() * 196, y = 45 + rnd() * 40, r = 16 + rnd() * 28;
        const grd = c.createRadialGradient(x, y, r * 0.2, x, y, r);
        grd.addColorStop(0, 'rgba(122,132,160,0.75)');
        grd.addColorStop(1, 'rgba(122,132,160,0)');
        c.fillStyle = grd;
        c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
      }
    });
    const cloudMat = new THREE.MeshBasicMaterial({ map: cloudTex, transparent: true, opacity: 0.75, depthWrite: false, fog: false });
    const rnd = H.rng(11);
    for (let i = 0; i < 9; i++){
      const cl = new THREE.Mesh(new THREE.PlaneGeometry(30 + rnd() * 26, 12 + rnd() * 9), cloudMat);
      const ang = rnd() * Math.PI * 2, dist = 130 + rnd() * 60;
      cl.position.set(Math.cos(ang) * dist, 38 + rnd() * 42, Math.sin(ang) * dist);
      cl.lookAt(0, cl.position.y, 0);
      scene.add(cl);
    }
    // môi trường phản xạ: PMREM từ scene trời nhỏ
    const envScene = new THREE.Scene();
    const envSky = new THREE.Mesh(
      new THREE.SphereGeometry(60, 24, 16),
      new THREE.MeshBasicMaterial({ map: tex.clone(), side: THREE.BackSide })
    );
    envScene.add(envSky);
    const sunBall = new THREE.Mesh(
      new THREE.SphereGeometry(4, 12, 8),
      new THREE.MeshBasicMaterial({ color: 0xffdcae })
    );
    sunBall.position.set(-30, 9, 38);
    envScene.add(sunBall);
    const envGround = new THREE.Mesh(
      new THREE.CircleGeometry(60, 24),
      new THREE.MeshBasicMaterial({ color: 0x2c3322 })
    );
    envGround.rotation.x = -Math.PI / 2; envGround.position.y = -0.5;
    envScene.add(envGround);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(envScene, 0.08).texture;
    scene.environmentIntensity = 0.62;
  }

  // ---------- Đất nền + đường phố ----------
  {
    const ground = new THREE.Mesh(new THREE.CircleGeometry(220, 48), M.grassFar);
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; ground.receiveShadow = true;
    scene.add(ground);
    const road = H.box(90, 0.08, 5.4, M.asphalt, 0, -0.01, 13.8);
    road.castShadow = false;
    const sidewalk = H.box(90, 0.1, 1.6, M.get(0x6e685c, { r: 0.95 }), 0, 0, 11.3);
    sidewalk.castShadow = false;
    const sidewalk2 = H.box(90, 0.1, 1.4, M.get(0x6e685c, { r: 0.95 }), 0, 0, 16.4);
    sidewalk2.castShadow = false;
    const dashes = [];
    for (let x = -42; x <= 42; x += 4) dashes.push({ p: [x, 0.045, 13.8] });
    const dashMesh = H.instanced(new THREE.BoxGeometry(1.6, 0.02, 0.14), M.get(0xb9b2a2, { r: 0.9 }), dashes);
    dashMesh.castShadow = false;
    scene.add(road, sidewalk, sidewalk2, dashMesh);
  }

  // ---------- Cây nền quanh khu đất (lấp chân trời như ảnh render) ----------
  {
    const rnd = H.rng(77);
    const leafMats = [M.get(0x2c4a20, { r: 0.95, flat: true }), M.get(0x3a5c28, { r: 0.95, flat: true }), M.get(0x24401c, { r: 0.95, flat: true })];
    function bigTree(x, z, s){
      const g = new THREE.Group();
      const trunk = H.cyl(0.12 * s, 0.2 * s, 2.6 * s, M.trunk, 0, 0, 0, 8);
      trunk.castShadow = false;
      g.add(trunk);
      const n = 4 + (rnd() * 3 | 0);
      for (let i = 0; i < n; i++){
        const r = (1.0 + rnd() * 1.4) * s;
        const b = H.sph(r, leafMats[(rnd() * 3) | 0],
          (rnd() - 0.5) * 1.8 * s, 2.4 * s + rnd() * 1.6 * s, (rnd() - 0.5) * 1.8 * s, 7);
        b.castShadow = false;
        b.scale.y = 0.8 + rnd() * 0.25;
        g.add(b);
      }
      g.position.set(x, 0, z);
      return g;
    }
    function palmTree(x, z, s){
      const g = new THREE.Group();
      const trunk = H.cyl(0.07 * s, 0.12 * s, 5.6 * s, M.get(0x6b5940, { r: 0.95 }), 0, 0, 0, 7);
      trunk.castShadow = false;
      g.add(trunk);
      const frondMat = M.get(0x33562a, { r: 0.9, side: 'double' });
      const frondGeo = new THREE.PlaneGeometry(0.3 * s, 2.4 * s, 1, 5);
      frondGeo.translate(0, -1.2 * s, 0); // neo gốc lá ở ngọn cây
      const fp = frondGeo.attributes.position;
      for (let v = 0; v < fp.count; v++){
        const yy = fp.getY(v);
        const k = -yy / (2.4 * s); // 0 gốc -> 1 chóp
        fp.setZ(v, k * k * 1.3 * s); // cong rủ xuống (sau khi xoay)
        fp.setX(v, fp.getX(v) * (1 - k * 0.75)); // thuôn nhọn về chóp
      }
      frondGeo.computeVertexNormals();
      for (let i = 0; i < 11; i++){
        const a = (i / 11) * Math.PI * 2 + rnd() * 0.25;
        const f = new THREE.Mesh(frondGeo, frondMat);
        f.castShadow = false;
        f.rotation.order = 'YXZ';
        f.rotation.y = a;
        f.rotation.x = Math.PI / 2 + 0.28 + rnd() * 0.22; // vươn ngang hơi chếch lên
        f.position.set(0, 5.6 * s, 0);
        g.add(f);
      }
      // chùm dừa
      for (let i = 0; i < 3; i++){
        const cs = H.sph(0.09 * s, M.get(0x6a5230, { r: 0.9 }), (rnd() - 0.5) * 0.2 * s, 5.45 * s, (rnd() - 0.5) * 0.2 * s, 8);
        cs.castShadow = false;
        g.add(cs);
      }
      g.position.set(x, 0, z);
      return g;
    }
    // vòng cây quanh khu (chừa mặt tiền đường phía +z)
    const spots = [
      [-17, -14, 1.4], [-22, -4, 1.7], [-19, 4, 1.2], [-16, -22, 1.1],
      [16, -15, 1.5], [21, -5, 1.3], [18, 3, 1.1], [24, -14, 1.6],
      [-6, -19, 1.5], [4, -21, 1.3], [11, -19, 1.2], [-12, -17, 1.1],
      [-26, -12, 1.8], [27, -9, 1.7],
    ];
    for (const [x, z, s] of spots) scene.add(bigTree(x, z, s));
    scene.add(palmTree(-15.5, 7.5, 1.05), palmTree(17.5, 8.5, 0.95), palmTree(-24, -18, 1.4), palmTree(23, -2, 1.0));
    // thêm cây phía bên kia đường cho có chiều sâu
    scene.add(bigTree(-28, 24, 1.6), bigTree(28, 26, 1.8), bigTree(-40, 10, 1.9), bigTree(42, 6, 1.7), bigTree(8, 28, 1.4), bigTree(-10, 30, 1.6));
  }

  // ---------- Ánh sáng hoàng hôn ----------
  const hemi = new THREE.HemisphereLight(0x5f7099, 0x2e2a22, 0.55);
  scene.add(hemi);
  const amb = new THREE.AmbientLight(0xffdcae, 0.28); // nâng nhẹ nội thất
  scene.add(amb);
  const sun = new THREE.DirectionalLight(0xff9d5c, 2.4);
  sun.position.set(-26, 12, 30);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.camera.left = -22; sun.shadow.camera.right = 22;
  sun.shadow.camera.top = 26; sun.shadow.camera.bottom = -14;
  sun.shadow.camera.near = 5; sun.shadow.camera.far = 110;
  sun.shadow.bias = -0.00035;
  sun.shadow.normalBias = 0.04;
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0x8ea6d8, 0.5);
  fill.position.set(20, 18, -16);
  scene.add(fill);

  // Đèn thực tế (không đổ bóng — rẻ)
  function P(x, y, z, color, intensity, dist){
    const l = new THREE.PointLight(color, intensity, dist, 2);
    l.position.set(x, y, z);
    scene.add(l);
    return l;
  }
  P(0, 2.6, 2.9, 0xffc37a, 8, 7);        // hiên nhà
  P(-2.3, 3.05, 10.4, 0xffc37a, 7, 6);   // đèn lồng trụ cổng trái
  P(2.3, 3.05, 10.4, 0xffc37a, 7, 6);    // đèn lồng trụ cổng phải
  P(-3.6, 16.9, 0.3, 0xffc99a, 9, 9);    // pergola sân thượng
  P(1.0, 16.4, -4.6, 0xffd9a4, 6, 7);    // phòng thờ ấm
  P(-1.6, 3.15, 0, 0xffd8a8, 5, 7);      // phòng khách
  // Đèn rọi mặt tiền + rọi cờ
  function spot(px, py, pz, tx, ty, tz, color, intensity, angle){
    const s = new THREE.SpotLight(color, intensity, 30, angle, 0.55, 1.6);
    s.position.set(px, py, pz);
    s.target.position.set(tx, ty, tz);
    scene.add(s, s.target);
    return s;
  }
  spot(-4.5, 0.4, 6.5, -3.8, 5.0, 2.0, 0xffc890, 42, 0.44);
  spot(4.5, 0.4, 6.5, 3.8, 5.0, 2.0, 0xffc890, 42, 0.44);
  spot(0, 0.4, 6.0, 0, 4.5, 2.0, 0xffd3a0, 26, 0.5);
  spot(0, 1.2, 14.2, 0, 4.0, 10.3, 0xfff0d8, 60, 0.55);  // rọi 2 lá cờ trên cổng
  spot(-9.5, 0.3, 8.5, -8.5, 1.2, 5.5, 0xffcf9a, 28, 0.55); // rọi hồ sen

  // ---------- Build tất cả module ----------
  const ctx = { THREE, H, M, C };
  const allRooms = [];
  const errors = [];
  for (const b of VILLA.builders){
    try {
      const res = b.fn(ctx) || {};
      if (res.group) scene.add(res.group);
      if (Array.isArray(res.rooms)) allRooms.push(...res.rooms);
    } catch (err){
      errors.push(b.name + ': ' + (err && err.message));
      console.error('[VILLA] lỗi module', b.name, err);
    }
  }
  if (errors.length) showError('Lỗi dựng mô hình:\n' + errors.join('\n'));

  // ---------- Gom object theo tầng (cutaway) + tick + nightGlow ----------
  const levelObjects = [];
  for (let i = 0; i <= 5; i++) levelObjects.push([]);
  const ticks = [];
  const nightGlows = [];
  scene.traverse(o => {
    if (o.userData){
      if (o.userData.level !== undefined && o.userData.level !== null){
        const l = o.userData.level | 0;
        if (l >= 0 && l <= 5) levelObjects[l].push(o);
      }
      if (typeof o.userData.tick === 'function') ticks.push(o.userData.tick);
      if (o.userData.nightGlow) nightGlows.push(o);
    }
  });

  let currentLevel = null;
  function setLevel(level){
    currentLevel = level;
    for (let l = 0; l <= 5; l++){
      const visible = (level === null) ? true : (l <= level);
      for (const o of levelObjects[l]) o.visible = visible;
    }
    // tấm sáng cửa sổ chỉ bật ở chế độ toàn cảnh (tránh chói khi xem nội thất)
    for (const o of nightGlows) o.visible = (level === null);
  }

  // ---------- Danh sách góc nhìn ----------
  const F = C.FLOOR_Y;
  const views = [
    { id: 'overview', name: 'Toàn cảnh', icon: '🏡', pos: [17.5, 10.5, 21.5], look: [0, 5, -1], level: null },
    { id: 'front',    name: 'Mặt tiền',  icon: '🏠', pos: [-7.5, 4.6, 20.5],  look: [0.5, 6.2, 0],  level: null },
  ];
  for (let l = 0; l < 5; l++){
    views.push({
      id: 'lv' + l, name: LEVEL_NAMES[l], icon: ['1️⃣','2️⃣','3️⃣','4️⃣','🛕'][l],
      pos: [10, F[l] + 10.5, 9.5], look: [0, F[l] + 0.6, -3], level: l, isLevel: true,
    });
  }
  for (const r of allRooms){
    views.push({
      id: r.id, name: r.name, icon: r.icon || '📍',
      pos: r.pos, look: r.look,
      level: (r.level === undefined ? null : r.level),
      parent: (r.level === undefined || r.level === null) ? 'ngoai' : 'lv' + r.level,
    });
  }

  // ---------- Camera tween ----------
  const tween = { active: false, t: 0, dur: 1.4, fromP: new THREE.Vector3(), toP: new THREE.Vector3(), fromT: new THREE.Vector3(), toT: new THREE.Vector3() };
  function easeInOutCubic(x){ return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function goTo(view, instant){
    setLevel(view.level === undefined ? null : view.level);
    setCaption(view);
    controls.autoRotate = (view.id === 'overview') && !new URLSearchParams(location.search).has('shot');
    if (instant){
      camera.position.set(view.pos[0], view.pos[1], view.pos[2]);
      controls.target.set(view.look[0], view.look[1], view.look[2]);
      controls.update();
      return;
    }
    tween.active = true; tween.t = 0;
    tween.fromP.copy(camera.position);
    tween.toP.set(view.pos[0], view.pos[1], view.pos[2]);
    tween.fromT.copy(controls.target);
    tween.toT.set(view.look[0], view.look[1], view.look[2]);
  }

  // ---------- UI ----------
  const panel = document.getElementById('rooms');
  const caption = document.getElementById('caption');
  const buttons = new Map();

  function setCaption(view){
    const lvlTxt = (view.level === null || view.level === undefined) ? 'Biệt thự 4 tầng + tum' : LEVEL_NAMES[view.level];
    caption.innerHTML = '<b>' + view.icon + ' ' + view.name + '</b><span>' + lvlTxt + '</span>';
    for (const [id, btn] of buttons) btn.classList.toggle('active', id === view.id);
  }

  function makeBtn(view, cls){
    const b = document.createElement('button');
    b.className = 'room-btn ' + (cls || '');
    b.innerHTML = '<span class="ic">' + view.icon + '</span>' + view.name;
    b.onclick = () => goTo(view, false);
    buttons.set(view.id, b);
    return b;
  }

  function buildUI(){
    const groups = [
      { title: '✨ Tổng quan', ids: v => !v.isLevel && (v.parent === undefined) && v.level === null },
      { title: '🌷 Sân vườn & ngoại thất', ids: v => v.parent === 'ngoai' },
    ];
    for (const g of groups){
      const wrap = document.createElement('div'); wrap.className = 'group';
      const h = document.createElement('div'); h.className = 'group-title'; h.textContent = g.title;
      wrap.appendChild(h);
      for (const v of views) if (g.ids(v)) wrap.appendChild(makeBtn(v));
      if (wrap.children.length > 1) panel.appendChild(wrap);
    }
    for (let l = 0; l < 5; l++){
      const wrap = document.createElement('div'); wrap.className = 'group';
      const lvlView = views.find(v => v.id === 'lv' + l);
      const h = makeBtn(lvlView, 'lvl-btn');
      wrap.appendChild(h);
      const sub = document.createElement('div'); sub.className = 'sub';
      for (const v of views) if (v.parent === 'lv' + l) sub.appendChild(makeBtn(v, 'sub-btn'));
      wrap.appendChild(sub);
      panel.appendChild(wrap);
    }
  }
  buildUI();

  document.getElementById('btn-help').onclick = () => {
    document.getElementById('help').classList.toggle('show');
  };
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') goTo(views[0], false);
  });

  // ---------- Lỗi runtime ----------
  function showError(msg){
    const el = document.getElementById('err');
    el.textContent = msg;
    el.style.display = 'block';
  }
  window.addEventListener('error', e => showError('Lỗi: ' + e.message));

  // ---------- Hậu xử lý: GTAO + Bloom ----------
  const rtParams = { samples: 4, type: THREE.HalfFloatType };
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(
    window.innerWidth * PR, window.innerHeight * PR, rtParams));
  composer.setPixelRatio(PR);
  composer.setSize(window.innerWidth, window.innerHeight);
  composer.addPass(new RenderPass(scene, camera));
  const gtao = new GTAOPass(scene, camera, window.innerWidth, window.innerHeight);
  gtao.output = GTAOPass.OUTPUT.Default;
  gtao.updateGtaoMaterial({ radius: 0.32, distanceExponent: 1.2, thickness: 1.0, scale: 1.4, samples: 12, distanceFallOff: 1.0, screenSpaceRadius: false });
  composer.addPass(gtao);
  const bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight), 0.32, 0.5, 0.85);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // ---------- Khởi động theo tham số URL ----------
  const params = new URLSearchParams(location.search);
  const startId = params.get('cam') || 'overview';
  const startView = views.find(v => v.id === startId) || views[0];
  goTo(startView, true);

  // ---------- Vòng lặp ----------
  const clock = new THREE.Clock();
  let firstFrame = true;
  renderer.setAnimationLoop(() => {
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    if (tween.active){
      tween.t += dt / tween.dur;
      const k = easeInOutCubic(Math.min(tween.t, 1));
      camera.position.lerpVectors(tween.fromP, tween.toP, k);
      controls.target.lerpVectors(tween.fromT, tween.toT, k);
      if (tween.t >= 1) tween.active = false;
    }
    controls.autoRotateSpeed = 0.6;
    controls.update();
    for (const fn of ticks){ try { fn(t, dt); } catch (e) { /* bỏ qua */ } }
    composer.render();
    if (firstFrame){
      firstFrame = false;
      const lo = document.getElementById('loading');
      lo.classList.add('done');
      setTimeout(() => lo.remove(), 700);
    }
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
  });
})();
