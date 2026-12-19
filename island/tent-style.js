/* ================= تخصيص الخيمة =================
   الأقمشة والإضافات اللي بتنفتح من كنوز الزينة (treasures.js). بتبيّن عند صاحب الموبايل بس، ومعها صورة للستوري. */
(window.JAZIRA_FEATURES = window.JAZIRA_FEATURES || []).push(function tentStyle(A){
const {THREE, scene, camera, H, rod, mergeGeo, el, E, loot} = A, V3 = THREE.Vector3; if (!loot) return;
const {box, save, btn, head, NAMES} = loot, CLOTHS = ['cloth_sunset', 'cloth_night', 'cloth_sea', 'cloth_desert', 'cloth_emerald'], ADDS = ['add_flag', 'add_lights', 'add_lantern', 'add_rug', 'add_royal'];
box.wear = {cloth:box.wear.cloth || null, add:Array.isArray(box.wear.add) ? box.wear.add : []};

/* ---------- رسم القماش ---------- */
const grad = (x, w, h, ...c) => { const g = x.createLinearGradient(0, 0, 0, h); c.forEach((k, i) => g.addColorStop(i/(c.length - 1), k)); x.fillStyle = g; x.fillRect(0, 0, w, h); };
const wavy = (x, w, y, a, n, c, lw) => { x.beginPath(); for (let i = 0; i <= w; i += 4) x.lineTo(i, y + Math.sin(i/w*Math.PI*2*n)*a); x.strokeStyle = c; x.lineWidth = lw; x.stroke(); };
const star = (x, X, Y, r) => { x.beginPath(); for (let i = 0; i < 8; i++){ const q = i%2 ? r*.38 : r, a = i*Math.PI/4; x.lineTo(X + Math.cos(a)*q, Y + Math.sin(a)*q); } x.closePath(); x.fill(); };
const DRAW = {
  none:(x, w, h) => grad(x, w, h, '#f7e8c8', '#e2c48c'),
  cloth_sunset:(x, w, h) => { grad(x, w, h, '#5b2a6e', '#c8425a', '#ff8a3c', '#ffc95e'); x.fillStyle = '#ffe9a8'; for (const X of [w*.25, w*.75]){ x.beginPath(); x.arc(X, h*.72, 44, Math.PI, 0); x.fill(); } for (const [y, c] of [[.74, '#b8324f'], [.82, '#8c2a62'], [.9, '#5b2a6e']]){ x.fillStyle = c; x.fillRect(0, h*y, w, 10); } },
  cloth_night:(x, w, h) => { grad(x, w, h, '#0d1440', '#26348c', '#5a4bb0'); x.fillStyle = '#fff4c4'; for (let i = 0; i < 34; i++) star(x, (i*83) % w, 12 + (i*47) % (h - 30), 4 + (i%4)*3); for (const X of [w*.3, w*.8]){ x.fillStyle = '#ffe9a8'; x.beginPath(); x.arc(X, h*.42, 26, 0, 7); x.fill(); x.fillStyle = '#1b2670'; x.beginPath(); x.arc(X + 13, h*.39, 23, 0, 7); x.fill(); } },
  cloth_sea:(x, w, h) => { grad(x, w, h, '#7ff0df', '#1fb5ad', '#0b6f86'); for (let i = 0; i < 6; i++) wavy(x, w, h*(.16 + i*.15), 8, 6, i%2 ? '#e6fffa' : '#0d8f94', i%2 ? 6 : 9); },
  cloth_desert:(x, w, h) => { grad(x, w, h, '#ffdf8a', '#e0a136', '#a8661f'); for (let i = 0; i < 5; i++) wavy(x, w, h*(.3 + i*.15), 14, 2 + i%2, i%2 ? '#8a5218' : '#fff0bd', 5); x.fillStyle = '#7d4f1d'; for (let i = 0; i < 12; i++){ x.save(); x.translate(i*w/12 + 20, 22); x.rotate(Math.PI/4); x.fillRect(-9, -9, 18, 18); x.restore(); } },
  cloth_emerald:(x, w, h) => { grad(x, w, h, '#36c878', '#128a50', '#07492f'); const s = 64; for (let r = 0; r*s*.5 < h; r++) for (let c = -1; c*s < w; c++){ const X = c*s + (r%2)*s/2, Y = r*s*.5; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + s/2, Y + s/2); x.lineTo(X, Y + s); x.closePath(); x.fillStyle = (r + c)%2 ? 'rgba(190,255,215,.28)' : 'rgba(0,40,24,.28)'; x.fill(); } }
};
function royal(x, w, h){
  x.fillStyle = x.strokeStyle = '#ffdc7a'; for (const y of [8, h - 22]) x.fillRect(0, y, w, 12); x.lineWidth = 5;
  for (let i = 0; i < 8; i++){ const X = (i + .5)*w/8, Y = h*.5; x.beginPath(); x.moveTo(X, Y - 46); x.lineTo(X + 26, Y); x.lineTo(X, Y + 46); x.lineTo(X - 26, Y); x.closePath(); x.stroke(); star(x, X, Y, 17); for (const k of [-1, 1]){ x.beginPath(); x.arc(X + k*w/16, Y, 7, 0, 7); x.fill(); } }
}
const paintCloth = (id, r) => (x, w, h) => { (DRAW[id] || DRAW.none)(x, w, h); if (r) royal(x, w, h); };

/* ---------- المجسّم ---------- */
// القماش فوق ألواح الخشب والحبال، عشان يبيّن حتى على الخيمة المحصّنة
const W = .98, TOP = 1.4, D = 1.02, LOW = .16;
function clothGeo(){
  const P = [], U = [], quad = (a, b, c, d, u) => { P.push(...a, ...b, ...c, ...a, ...c, ...d); U.push(...u[0], ...u[1], ...u[2], ...u[0], ...u[2], ...u[3]); };
  for (const s of [-1, 1]){ const a = [s*W, LOW, D*s], b = [s*W, LOW, -D*s], c = [0, TOP, -D*s], d = [0, TOP, D*s]; quad(a, b, c, d, [[0, 0], [1, 0], [1, 1], [0, 1]]); }
  for (const s of [-1, 1]) for (const k of [-1, 1]){      // شرايط القماش حوالين الباب
    const a = [k*W, LOW, D*s], d = [0, TOP, D*s], b = [k*W*.5, LOW, D*s], c = [0, TOP*.72, D*s]; quad(a, b, c, d, [[0, 0], [.14, 0], [.14, .7], [0, 1]]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.computeVertexNormals(); return g;
}
const CG = clothGeo(), solidM = new THREE.MeshStandardMaterial({vertexColors:true, flatShading:true, roughness:.85, emissive:0x5a3a18, emissiveIntensity:.3});
const add = (c, s, o) => new THREE.Sprite(new THREE.SpriteMaterial({map:A.GLOWW, color:c, transparent:true, opacity:o, blending:THREE.AdditiveBlending, depthWrite:false, fog:false}));
let now = null;
function strip(){ if (!now) return; scene.remove(now.g); now.g.traverse(o => { if (o.geometry && o.geometry !== CG && !o.isSprite) o.geometry.dispose(); if (o.material && o.material !== solidM){ if (o.material.map && o.material.map !== A.GLOWW) o.material.map.dispose(); o.material.dispose(); } }); now = null; }
const tentOf = n => n && A.T().items.find(it => A.uniq(it.t.name) === n);
function dress(){
  strip(); const it = tentOf(box.me), w = box.wear, on = k => w.add.includes(k) && loot.has(k), cloth = w.cloth && loot.has(w.cloth) ? w.cloth : null; if (!it || !cloth && !ADDS.some(on)) return;
  const g = new THREE.Group(), t = new THREE.Group(), N = {g, it, pos:it.p}; g.position.copy(it.p); g.rotation.y = it.rot; t.scale.setScalar(it.sc); g.add(t); now = N;
  const mesh = (geo, m = solidM) => { const q = new THREE.Mesh(geo, m); q.castShadow = true; return q; };
  if (cloth || on('add_royal')){ const tx = A.canTex(512, 256, paintCloth(cloth, on('add_royal'))), m = new THREE.MeshStandardMaterial({map:tx, emissiveMap:tx, emissive:0xffffff, emissiveIntensity:.42, side:THREE.DoubleSide, roughness:.9}); t.add(mesh(CG, m)); }
  if (on('add_flag')){
    t.add(mesh(mergeGeo([[rod([1.02, -.2, -.55], [1.02, 2.15, -.55], .035), '#6b4526'], [new THREE.IcosahedronGeometry(.07, 0).translate(1.02, 2.2, -.55), '#ffd45e']])));
    const fg = new THREE.PlaneGeometry(.74, .44, 8, 2).translate(.39, 0, 0), f = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({color:0xff5a3c, emissive:0xe8482f, emissiveIntensity:.45, side:THREE.DoubleSide, roughness:.9})); f.position.set(1.04, 1.88, -.55); t.add(f); N.flag = {f, b:fg.attributes.position.array.slice()};
  }
  if (on('add_lights')){
    const pts = [], line = []; for (const s of [-1, 1]){ const a = new V3(0, 1.46, 1.08), b = new V3(s*1.2, .72, 1.12); for (let i = 0; i <= 7; i++){ const u = i/7, p = a.clone().lerp(b, u); p.y -= Math.sin(u*Math.PI)*.2; line.push(p); if (i) pts.push(p); } if (s < 0) line.reverse(); }
    t.add(mesh(mergeGeo([-1, 1].map(s => [rod([s*1.2, -.2, 1.12], [s*1.2, .76, 1.12], .035), '#8a5a30'])))); t.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(line), new THREE.LineBasicMaterial({color:0x3a2a1a})));
    N.bulbs = pts.map((p, i) => { const c = [0xffd45e, 0xff7b54, 0x7fe0c3, 0xff9ad5][i%4], s = add(c, 0, .95), k = new THREE.Sprite(new THREE.SpriteMaterial({map:A.GLOWW, color:0xffffff, transparent:true, depthWrite:false, fog:false, blending:THREE.AdditiveBlending})); s.scale.setScalar(.34); k.scale.setScalar(.12); s.position.copy(p); k.position.copy(p); t.add(s, k); return s; });
  }
  if (on('add_lantern')){
    t.add(mesh(mergeGeo([[rod([-.98, -.2, 1.25], [-.98, 1.15, 1.25], .04), '#5f4329'], [rod([-.98, 1.12, 1.25], [-.68, 1.12, 1.25], .03), '#5f4329'], [new THREE.ConeGeometry(.13, .1, 6).translate(-.7, 1.02, 1.25), '#2c3946'], [new THREE.CylinderGeometry(.1, .12, .04, 6).translate(-.7, .74, 1.25), '#2c3946']])));
    const l = new THREE.Mesh(new THREE.CylinderGeometry(.085, .085, .22, 6).translate(-.7, .87, 1.25), new THREE.MeshBasicMaterial({color:0x8fd8ff, fog:false})), s = add(0x3fa8ff, 0, .8); s.position.set(-.7, .87, 1.3); s.scale.setScalar(1.5); t.add(l, s); N.lan = s;
  }
  if (on('add_rug')){
    const rg = new THREE.PlaneGeometry(.62, .95, 4, 10).rotateX(-Math.PI/2), P = rg.attributes.position, c = Math.cos(it.rot), s = Math.sin(it.rot);      // بتنفرش حسب ميلان الأرض
    for (let i = 0; i < P.count; i++){ const x = P.getX(i), z = P.getZ(i) + 1.12, X = it.p.x + x*c + z*s, Z = it.p.z - x*s + z*c, deck = it.deck && Math.abs(x) < .68 && z < .65; P.setXYZ(i, x, (deck ? 0 : Math.max(H(X, Z), H(X + .15, Z), H(X, Z + .15)) - it.p.y) + .05, z); }
    rg.computeVertexNormals(); const tx = A.canTex(128, 196, (x, w, h) => { x.fillStyle = '#a8283a'; x.fillRect(0, 0, w, h); x.strokeStyle = '#f2d27a'; x.lineWidth = 7; x.strokeRect(9, 9, w - 18, h - 18); x.lineWidth = 3; x.strokeRect(20, 20, w - 40, h - 40); x.fillStyle = '#f2d27a'; for (const y of [.25, .5, .75]){ x.save(); x.translate(w/2, h*y); x.rotate(Math.PI/4); x.fillRect(-15, -15, 30, 30); x.fillStyle = '#1d4e89'; x.fillRect(-8, -8, 16, 16); x.restore(); } });
    const r = new THREE.Mesh(rg, new THREE.MeshStandardMaterial({map:tx, emissiveMap:tx, emissive:0xffffff, emissiveIntensity:.35, side:THREE.DoubleSide, roughness:1})); r.receiveShadow = true; g.add(r);
  }
  scene.add(g); A.renderer.shadowMap.needsUpdate = true;
}
// أحسن زاوية للخيمة: ما في نخلة ولا خيمة قدامها
function angle(it, r, up){
  const a = new V3(), b = new V3(); let best = .42, bs = 9;
  for (const f of [.42, -.42, .62, -.62, .2, -.2, .85, -.85, 1.1, -1.1]){ a.set(it.p.x + Math.sin(it.rot + f)*r, 0, it.p.z + Math.cos(it.rot + f)*r); a.y = Math.max(it.p.y + up, H(a.x, a.z) + .9); let n = Math.abs(f)*.4; for (const [x, y] of [[0, .95], [-.4, .55], [.4, .55], [0, .4], [-.55, .25], [.55, .25]]){ b.set(it.p.x + Math.cos(it.rot)*x, it.p.y + y, it.p.z - Math.sin(it.rot)*x); if (loot.blocked(a, b, .95)) n++; } if (n < bs - .01){ bs = n; best = f; } }
  return best;
}
// النخل والرايات الطويلة اللي حوالين الخيمة بتختفي شوي وقت التخصيص والصورة
const tall = g => new THREE.Box3().setFromObject(g).getSize(new V3()).y > 2.8;
let cut = [];
function palmsOff(p){ for (const g of cut) g.visible = true; const T = A.T().group, near = (g, d) => g.visible && Math.hypot(g.position.x - p.x, g.position.z - p.z) < d; cut = p ? [...A.palms.map(q => q.g).filter(g => near(g, 4.5)), ...[...scene.children, ...T.children].filter(g => g.isGroup && g !== T && g !== A.halo && !(now && g === now.g) && near(g, 3.5) && tall(g))] : []; cut = [...new Set(cut)]; for (const g of cut) g.visible = false; }
let busy = false;      // التخصيص مفتوح: الهالة بتخفّ عشان تبيّن الألوان
A.hook('tick', (dt, wall) => {
  A.focus = busy; if (busy) A.halo.visible = false; if (!now) return; now.g.visible = camera.position.distanceTo(now.pos) < 90;
  if (now.flag){ const P = now.flag.f.geometry.attributes.position, b = now.flag.b; for (let i = 0; i < P.count; i++) P.setZ(i, Math.sin(b[i*3]*6 - wall*5)*.09*b[i*3]); P.needsUpdate = true; }
  if (now.bulbs) now.bulbs.forEach((s, i) => { s.material.opacity = .55 + .45*Math.sin(wall*2.6 + i*1.9); });
  if (now.lan) now.lan.scale.setScalar(1.45 + .12*Math.sin(wall*3.1));
});
A.hook('close', () => { busy = false; palmsOff(); });

/* ---------- الواجهة ---------- */
const LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7a5 5 0 0 1 10 0v3h1.500v11h-13V10zm2.500 0h5V7a2.500 2.500 0 0 0-5 0z" fill="currentColor"/></svg>', HUNT = 'ابحث بالجزيرة لتفتحه!';
const GLYPH = {add_flag:'<path d="M6 3v18M7 4h11l-3 4 3 4H7" />', add_lights:'<path d="M2 6c5 7 15 7 20 0"/><circle cx="7" cy="13" r="2"/><circle cx="12" cy="15" r="2"/><circle cx="17" cy="13" r="2"/>', add_lantern:'<path d="M12 2v3M8 8l4-3 4 3zM8 8h8v9H8zM7 20h10"/>', add_rug:'<rect x="6" y="3" width="12" height="18"/><path d="m12 8 3 4-3 4-3-4z"/>', add_royal:'<path d="m3 18 1-11 5 5 3-8 3 8 5-5 1 11z"/>'};
const swatch = id => { const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d'); x.scale(.5, .5); DRAW[id](x, 256, 256); return c.toDataURL('image/jpeg', .8); };
function tiles(L, pickOne){
  const r = el('div', 'tiles');
  for (const id of L.filter(loot.has)){
    const on = pickOne ? box.wear.cloth === id : box.wear.add.includes(id), b = btn('tile', '', () => { if (pickOne) box.wear.cloth = on ? null : id; else box.wear.add = on ? box.wear.add.filter(q => q !== id) : [...box.wear.add, id]; save(); dress(); studio(1); });
    const i = el('i'); if (pickOne) i.style.backgroundImage = `url(${swatch(id)})`; else i.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${GLYPH[id]}</svg>`; b.append(i, el('span', '', NAMES[id].replace(/^(قماش|صبغة) /, '').replace(/ (فوق|قدام) الخيمة$/, ''))); b.setAttribute('aria-pressed', on); r.append(b);
  }
  const n = L.filter(id => !loot.has(id)).length; if (n){ const b = btn('tile lock', '', () => A.say(HUNT, 3)), i = el('i'); i.innerHTML = LOCK + `<b>${n}</b>`; b.append(i, el('span', '', HUNT)); r.append(b); } return r;
}
function studio(keep){
  const it = tentOf(box.me); if (!it) return; const top = E('sheet').scrollTop; if (!keep){ A.select(it); const v = A.nearTent(it); palmsOff(it.p); v.r *= .82; v.pol = .92; v.az = it.rot + angle(it, v.r*.8, v.r*.6); A.go(v); }
  const h = head('تخصيص خيمتي'), any = loot.decor().some(d => loot.has(d.id));
  A.sheet(h, el('h3', '', 'القماش'), tiles(CLOTHS, true), el('h3', '', 'الإضافات'), tiles(ADDS), btn('cta', 'صورة لخيمتي عالستوري', story), el('p', 'sm', any ? 'التخصيص بيبيّن على موبايلك إنت. ورجي الناس بالستوري!' : 'لسا ما لقيت ولا كنز. لفّ الجزيرة ودوّر!'), btn('link', `مش خيمتك؟ غيّر ${it.t.name}`, () => { box.me = null; save(); dress(); A.closeSheet(); A.say('ابحث عن يوزرك واضغط «تخصيص خيمتي»', 5); }));
  busy = true; if (keep) E('sheet').scrollTop = top;
}
const own = it => { box.me = A.uniq(it.t.name); save(); dress(); studio(); };
A.hook('card', it => { const me = A.uniq(it.t.name) === box.me; return !box.me || me ? btn('ghost', 'تخصيص خيمتي', () => own(it)) : btn('link', 'هاي خيمتي أنا', () => own(it)); });
loot.style = {offer:id => {
  if (tentOf(box.me)) return [btn('cta', id ? 'جرّبه على خيمتي' : 'تخصيص خيمتي', () => { if (id){ if (CLOTHS.includes(id)) box.wear.cloth = id; else if (!box.wear.add.includes(id)) box.wear.add = [...box.wear.add, id]; save(); dress(); } studio(); })];
  return id || box.decor.length ? [el('p', 'sm', 'ابحث عن يوزرك فوق، وبعدين اضغط «تخصيص خيمتي».'), btn('cta', 'ابحث عن خيمتي', () => { A.closeSheet(); E('q').focus(); })] : [];
}};

/* ---------- صورة الستوري (1080×1920) ---------- */
function shot(it){
  palmsOff(it.p);
  const cam = new THREE.PerspectiveCamera(43, 1080/1920, .1, 4000), f = angle(it, 5, 4), d = new V3(Math.sin(it.rot + f), 0, Math.cos(it.rot + f)), p = it.p.clone(), R = A.renderer, hide = [...A.T().labels, ...A.badged.map(i => i.badge.s), A.goldSign, A.halo].map(o => [o, o.visible]);
  cam.position.copy(p).addScaledVector(d, 5); cam.position.y = Math.max(p.y + 4, H(cam.position.x, cam.position.z) + .9); cam.lookAt(p.x, p.y + .5, p.z); cam.updateMatrixWorld();
  for (const [o] of hide) o.visible = false; if (now) now.g.visible = true; const sk = A.sky.position.clone(); A.sky.position.copy(cam.position);
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; const x = c.getContext('2d');
  try { R.setPixelRatio(1); R.setSize(1080, 1920, false); R.render(scene, cam); x.drawImage(R.domElement, 0, 0, 1080, 1920); } finally { for (const [o, v] of hide) o.visible = v; A.sky.position.copy(sk); A.resize(); }
  return [c, x];
}
function card(it){
  const [c, x] = shot(it), F = (w, s) => `${w} ${s}px "Readex Pro", "Segoe UI", sans-serif`; let g = x.createLinearGradient(0, 0, 0, 620); g.addColorStop(0, 'rgba(8,13,38,.88)'); g.addColorStop(1, 'rgba(8,13,38,0)'); x.fillStyle = g; x.fillRect(0, 0, 1080, 620); g = x.createLinearGradient(0, 1300, 0, 1920); g.addColorStop(0, 'rgba(8,13,38,0)'); g.addColorStop(1, 'rgba(8,13,38,.92)'); x.fillStyle = g; x.fillRect(0, 1300, 1080, 620);
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl'; x.fillStyle = '#ffc95e'; x.font = '700 84px "El Messiri", serif'; x.fillText('جزيرة الـ 1000 مسافر', 540, 270); x.fillStyle = '#f4f1ea'; x.font = F(600, 46); x.fillText(it.beach ? 'هاي خيمتي عالشط' : 'هاي خيمتي فوق الجبل', 540, 372);
  x.direction = 'ltr'; x.font = F(700, 62); const n = '\u2066' + it.t.name + '\u2069', k = Math.min(1, 820/x.measureText(n).width), w = x.measureText(n).width*k + 76; A.rr(x, 540 - w/2, 440, w, 112, 20); x.fillStyle = '#fff'; x.fill(); x.lineWidth = 6; x.strokeStyle = '#111'; x.stroke(); x.save(); x.translate(540, 499); x.scale(k, 1); x.fillStyle = '#111'; x.fillText(n, 0, 0); x.restore();
  x.direction = 'rtl'; x.fillStyle = '#f4f1ea'; x.font = F(600, 46); const s = loot.sealOf(it); x.fillText(s ? 'محصّن بختم صمود!' : `كنوز الزينة: ${loot.decor().filter(d => loot.has(d.id)).length} من ${loot.decor().length}`, 540, 1590); x.fillStyle = '#ffc95e'; x.font = F(700, 50); x.fillText('ودوّر على خيمتك: الرابط بالبايو', 540, 1670); x.direction = 'ltr'; x.fillStyle = '#b9c0d6'; x.font = F(400, 40); x.fillText('@lamma.world', 540, 1742); return c;
}
function story(){
  const it = tentOf(box.me); let c; try { c = card(it); } catch(e){ console.error(e); return A.say('ما زبطت الصورة، جرّب كمان مرة'); }
  const url = c.toDataURL('image/jpeg', .9), bin = atob(url.split(',')[1]), u8 = Uint8Array.from(bin, q => q.charCodeAt(0)), file = new File([u8], 'lamma-tent.jpg', {type:'image/jpeg'}), img = el('img', 'shot'); img.src = url; img.alt = 'صورة خيمتك للستوري';
  const kids = [head('صورتك جاهزة'), img], can = navigator.canShare && navigator.canShare({files:[file]}); if (can) kids.push(btn('cta', 'شارك الصورة', () => navigator.share({files:[file]}).catch(() => {})));
  const a = el('a', can ? 'ghost' : 'cta', 'احفظ الصورة'); a.href = url; a.download = 'lamma-tent.jpg'; kids.push(a);
  if (navigator.clipboard && window.ClipboardItem) kids.push(btn('ghost', 'انسخ الصورة', async e => { const b = e.currentTarget; try { await navigator.clipboard.write([new ClipboardItem({'image/png':new Promise(r => c.toBlob(r, 'image/png'))})]); b.textContent = 'انتسخت الصورة'; } catch(_){ b.textContent = 'اضغط مطوّل عالصورة لتنسخها'; } }));
  kids.push(el('p', 'sm', 'إذا ما اشتغل الزر، اضغط مطوّل عالصورة واحفظها.'), btn('link', 'رجوع للتخصيص', () => studio(1))); A.sheet(...kids); busy = true;
}
dress(); Object.assign(loot, {studio, own, dress, card, story});
});
