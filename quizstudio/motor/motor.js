// Vista previa 3D de Quiz Video Studio: el mismo motor de los vídeos (rondas.js), con las opciones del cliente.
// Shorts por rondas con tarjeta 3D (three.js) — MyTeacherQuiz / MonProfesseur, 2 dic 2026
// Lee job.json (tiempos ya calculados por rondas.py). render: window.renderAt(t) -> jpeg dataURL.
// Formatos: kind 'stages' (silueta → borroso → zoom… y revelado) y kind 'options' (foto + 3 opciones A/B/C).
import * as THREE from 'three';
import {I18N, ORDER, FONT} from './i18n.js?v=20261217c';
const P = JSON.parse(decodeURIComponent(location.hash.slice(1) || '{}'));   // opciones elegidas en la página
const QL = I18N[P.lang] ? P.lang : 'en', FMT = ORDER.includes(P.f) ? P.f : 'tf';
const FR = ['abc', 'anagram', 'anime', 'bag', 'craft', 'flags', 'football', 'ladder', 'phone', 'tf'];   // tipos con tarjeta real en francés
const J = await (await fetch(`./f/${FMT}_${QL === 'fr' && FR.includes(FMT) ? 'fr' : 'en'}.json`)).json();
{ const r = J.rounds[0], secs = P.secs || 5; Object.assign(r, {t0: 0, tBar0: 1.2, tReveal: 1.2 + secs, tEnd: 1.2 + secs + 2.4, stages: []});
  r.img = 'f/' + r.img; if (r.rev) r.rev = 'f/' + r.rev; J.end = {t0: 1e9}; J.total = r.tEnd;
  const D = I18N[QL], OPT = {tf: 'tf', abc: 'ab', ladder: 'la', flags: 'fl', phone: 'ph', firstlast: 'fi', craft: 'cr', bag: 'ba', more: 'mo', fake: 'fk'};
  J.title = D.t[ORDER.indexOf(FMT)];
  if (OPT[FMT]) r.options = D[OPT[FMT]].slice();
  if (FMT === 'abc') r.ok = 2;
  var OWN = ['football', 'anime', 'movie'].includes(FMT), MODE = OWN ? (['clues', 'blur', 'options'].includes(P.om) ? P.om : 'clues') : null, BLUR = OWN && MODE !== 'options';   // pistas o imagen borrosa, sin opciones
  var WORD = FMT === 'football' ? D.pl : FMT === 'movie' ? D.mv : D.ch;
  if (OWN) r.options = [1, 2, 3].map(n => WORD + ' ' + n);
  r.name = BLUR ? WORD.toLocaleUpperCase(QL) + ' ?' : FMT === 'anagram' ? D.an : FMT === 'distance' ? r.name : r.options[r.ok].toLocaleUpperCase(QL);
  J.pal = P.pal || ['#1d4ed8', '#1e3a8a']; J.fondo = P.fondo || 'waves'; J.brand = P.brand || '@YOURCHANNEL'; J.wide = false; }
const WIDE = !!J.wide; const W = WIDE ? 1920 : 1080, H = WIDE ? 1080 : 1920;   // wide = vídeo largo horizontal
const renderer = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true});
renderer.setPixelRatio(1); renderer.setSize(Math.round(W * (P.q || .5)), Math.round(H * (P.q || .5)), false); renderer.domElement.style.cssText = 'width:100vw;height:100vh;display:block'; renderer.toneMapping = THREE.NoToneMapping; document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(40, W / H, .1, 200); cam.position.set(0, 0, 24);
scene.add(new THREE.AmbientLight('#ffffff', 1.6)); const key = new THREE.DirectionalLight('#ffffff', 1.5); key.position.set(4, 6, 10); scene.add(key);
const ff = new FontFace('Lilita One', 'url(./LilitaOne-400.woff)'); await ff.load(); document.fonts.add(ff);
const FAM = FONT[QL] || null;
if (FAM) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?family=${FAM.replace(/ /g, '+')}:wght@900&display=swap`; document.head.appendChild(l);
  await new Promise(r => { l.onload = r; l.onerror = r; setTimeout(r, 4000); }); try { await document.fonts.load(`900 60px "${FAM}"`, I18N[QL].t.join('') + I18N[QL].st); } catch (e) {} }
// letras latinas que Lilita One no tiene (ć, ł, ő…): se toman de Noto Sans solo para esas letras
const EXTRA = !FAM && ['pl', 'tr', 'nl', 'de', 'it', 'pt', 'es', 'fr', 'id'].includes(QL);
if (EXTRA) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans:wght@800&display=swap'; document.head.appendChild(l);
  await new Promise(r => { l.onload = r; l.onerror = r; setTimeout(r, 4000); }); try { await document.fonts.load('60px "Noto Sans"', 'ćłńśźżąęőűı'); } catch (e) {} }
const F = n => FAM ? `900 ${n}px "${FAM}", "Lilita One"` : EXTRA ? `${n}px "Lilita One", "Noto Sans"` : `${n}px "Lilita One"`;
const loadImg = url => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = url; });
const DRAWN = ['tf', 'abc', 'ladder', 'firstlast', 'anagram', 'more', 'fake', 'football', 'anime'];
if (DRAWN.includes(FMT) && (FMT === 'abc' || QL !== 'en' && !(QL === 'fr' && FR.includes(FMT)))) {
  const D = I18N[QL], r = J.rounds[0], CW = 1200, CHh = 900, EM = {};
  for (const c of ['1f419', '1f30a', '1f30d', '1f577', '1f41c', '1f980', '1f50d', '1f43e', '1f43c']) EM[c] = await loadImg(`./f/e/${c}.png`);
  const seg = w => [...new Intl.Segmenter(QL, {granularity: 'grapheme'}).segment(w)].map(x => x.segment);
  const mk = draw => { const c = document.createElement('canvas'); c.width = CW; c.height = CHh; const g = c.getContext('2d'); g.direction = QL === 'ar' ? 'rtl' : 'ltr'; draw(g); return c.toDataURL('image/png'); };
  const ct = (g, x, y, t, s, col, mw) => { g.font = F(s); while (g.measureText(t).width > mw && s > 20) { s -= 4; g.font = F(s); } g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); };
  const wrapT = (g, t, s, mw) => { g.font = F(s); const words = /\s/.test(t) ? t.split(' ') : seg(t); const sep = /\s/.test(t) ? ' ' : ''; const out = []; let cur = '';
    for (const w of words) { const nx = cur ? cur + sep + w : w; if (g.measureText(nx).width <= mw || !cur) cur = nx; else { out.push(cur); cur = w; } } out.push(cur); return out; };
  const para = (g, t, y, s, col) => { let L = wrapT(g, t, s, 1040); while (L.length > 3 && s > 50) { s -= 8; L = wrapT(g, t, s, 1040); } L.forEach((l, i) => ct(g, CW / 2, y + (i - (L.length - 1) / 2) * s * 1.18, l, s, col, 1080)); };
  const rrp = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  const em = (g, c, x, y, s) => EM[c] && g.drawImage(EM[c], x, y, s, s);
  const paper = (g, bg, lines) => { g.fillStyle = bg; g.fillRect(0, 0, CW, CHh); if (lines) { g.fillStyle = lines; for (let y = 60; y < CHh; y += 64) g.fillRect(0, y, CW, 4); } };
  const tiles = (g, arr, y, col, mode) => { const n = arr.length, gap = 14, sz = Math.min(n <= 4 ? 230 : 170, (CW - 80 - (n - 1) * gap) / n), x0 = (CW - (n * sz + (n - 1) * gap)) / 2;
    arr.forEach((ch, i) => { const x = x0 + i * (sz + gap), yy = y + (mode === 'jump' ? (i % 2 ? -50 : 0) : 0), vis = mode !== 'ends' || i === 0 || i === n - 1;
      g.fillStyle = 'rgba(0,0,0,.18)'; rrp(g, x + 6, yy + 12, sz, sz, 26); g.fill();
      g.fillStyle = mode === 'ends' ? (vis ? '#ea580c' : '#fed7aa') : col; rrp(g, x, yy, sz, sz, 26); g.fill(); g.lineWidth = 8; g.strokeStyle = '#fff'; g.stroke();
      ct(g, x + sz / 2, yy + sz / 2 + 4, vis ? ch : '?', sz * .6, '#fff', sz * .9); }); };
  let A = null, B = null;
  if (FMT === 'tf' || FMT === 'abc') A = mk(g => { paper(g, '#fdf6ec', '#f3e6d3'); em(g, FMT === 'tf' ? '1f419' : '1f30a', 485, 40, 230); para(g, FMT === 'tf' ? D.st : D.aq, 560, 110, '#1f2937'); });
  if (FMT === 'ladder') A = mk(g => { paper(g, '#fdf6ec', '#f3e6d3'); ct(g, CW / 2, 130, D.lv, 80, '#c2410c', 1000); para(g, D.lq, 500, 110, '#1f2937'); });
  if (FMT === 'firstlast') { const w = seg(D.fw); const head = g => { paper(g, '#fff7ed'); em(g, '1f30d', 380, 120, 110); ct(g, 660, 178, D.co, 90, '#9a3412', 520); };
    A = mk(g => { head(g); tiles(g, w, 430, '#ea580c', 'ends'); }); B = mk(g => { head(g); tiles(g, w, 430, '#16a34a', 'all'); }); }
  if (FMT === 'anagram') { const w = seg(D.an), sc = [...w.filter((_, i) => i % 2), ...w.filter((_, i) => !(i % 2))].reverse();
    A = mk(g => { paper(g, '#f5f3ff'); tiles(g, sc, 400, '#7c3aed', 'jump'); }); B = mk(g => { paper(g, '#f5f3ff'); tiles(g, w, 380, '#16a34a', 'all'); }); }
  if (FMT === 'more') { const box = (g, nums) => { paper(g, '#f0fdf4'); ct(g, CW / 2, 120, D.mq, 100, '#166534', 1000);
      ['1f577', '1f41c', '1f980'].forEach((c, k) => { const cx = 220 + k * 380, win = nums && k === 2; g.fillStyle = win ? '#22c55e' : '#fff'; rrp(g, cx - 160, 230, 320, 560, 50); g.fill(); g.lineWidth = 8; g.strokeStyle = '#16a34a'; g.stroke();
        em(g, c, cx - 115, 290, 230); ct(g, cx, 610, 'ABC'[k], 90, win ? '#fff' : '#166534', 200); ct(g, cx, 715, nums ? String(nums[k]) : '?', 90, win ? '#fff' : '#86efac', 200); }); };
    A = mk(g => box(g, null)); B = mk(g => box(g, [8, 6, 10])); }
  if (FMT === 'fake') { A = mk(g => { paper(g, '#faf5ff'); em(g, '1f50d', 300, 110, 260); em(g, '1f43e', 640, 110, 260); ct(g, CW / 2, 560, D.kc, 120, '#6b21a8', 1000); ct(g, CW / 2, 710, D.ks, 80, '#a855f7', 1000); });
    B = mk(g => { paper(g, '#faf5ff'); em(g, '1f43c', 435, 170, 330); ct(g, CW / 2, 640, D.fk[1].toLocaleUpperCase(QL), 130, '#6b21a8', 1000);
      g.fillStyle = '#dc2626'; g.beginPath(); g.arc(140, 140, 90, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 26; g.lineCap = 'round'; g.beginPath(); g.moveTo(100, 100); g.lineTo(180, 180); g.moveTo(180, 100); g.lineTo(100, 180); g.stroke(); }); }
  if (FMT === 'football') A = mk(g => { paper(g, '#e5e7eb'); g.fillStyle = '#9ca3af'; g.beginPath(); g.arc(600, 240, 120, 0, 7); g.fill(); rrp(g, 360, 400, 480, 360, 200); g.fill();
    if (FMT === 'football') ct(g, 600, 580, '10', 150, '#fff', 300); ct(g, CW / 2, 820, D.yp, 80, '#374151', 1100); });
  if (A) { r.img = A; r.rev = B; }
}
function tex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; if (draw) draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.canvas = c; return t; }
const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eo = x => 1 - Math.pow(1 - clamp(x), 3);
const eb = x => { x = clamp(x); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const seg = (t, a, b) => clamp((t - a) / (b - a));

// ---------- fondo (color y dibujo distintos en cada short) ----------
const [C1, C2] = J.pal; const BGIMG = J.fondo === 'image' && P.bgImg ? await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = P.bgImg; }) : null;
const bgT = tex(2048, 2048, (g, w, h) => {
  if (J.fondo === 'solid') { g.fillStyle = C1; g.fillRect(0, 0, w, h); } else { const gr = g.createRadialGradient(w / 2, h / 2, 60, w / 2, h / 2, w * .72); gr.addColorStop(0, C1); gr.addColorStop(1, C2); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  if (BGIMG) { const s = Math.max(w / BGIMG.width, h / BGIMG.height) * .62; g.drawImage(BGIMG, w / 2 - BGIMG.width * s / 2, h / 2 - BGIMG.height * s / 2, BGIMG.width * s, BGIMG.height * s); }
  g.fillStyle = 'rgba(255,255,255,.09)'; g.strokeStyle = 'rgba(255,255,255,.09)';
  const f = J.fondo;
  if (f === 'rays') { g.save(); g.translate(w / 2, h / 2); for (let i = 0; i < 28; i++) { g.rotate(Math.PI * 2 / 28); if (i % 2) continue; g.beginPath(); g.moveTo(0, 0); g.lineTo(1500, -95); g.lineTo(1500, 95); g.fill(); } g.restore(); }
  if (f === 'stripes') { g.save(); g.translate(w / 2, h / 2); g.rotate(-.5); for (let x = -1600; x < 1600; x += 160) g.fillRect(x, -1600, 80, 3200); g.restore(); }
  if (f === 'circles') { g.lineWidth = 46; for (let r = 80; r < 1500; r += 150) { g.beginPath(); g.arc(w / 2, h / 2, r, 0, 7); g.stroke(); } }
  if (f === 'checker') { const s = 128; for (let y = 0; y < h; y += s) for (let x = 0; x < w; x += s) if ((x / s + y / s) % 2 === 0) g.fillRect(x, y, s, s); }
  if (f === 'dots') { for (let y = 40; y < h; y += 110) for (let x = (y / 110 % 2) * 55 + 40; x < w; x += 110) { g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); } }
  if (f === 'notebook') { for (let y = 60; y < h; y += 90) g.fillRect(0, y, w, 10); }
  if (f === 'grid') { for (let x = 0; x < w; x += 96) g.fillRect(x, 0, 6, h); for (let y = 0; y < h; y += 96) g.fillRect(0, y, w, 6); }
  if (f === 'chalk') { g.fillStyle = C2; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.07)'; g.lineWidth = 5; for (let i = 0; i < 260; i++) { const x = (i * 397) % w, y = (i * 211) % h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 160, y + 30); g.stroke(); } }
  if (f === 'zigzag') { g.lineWidth = 34; for (let y = 0; y < h + 100; y += 150) { g.beginPath(); for (let x = 0, k = 0; x <= w + 80; x += 80, k++) g.lineTo(x, y + (k % 2 ? 45 : -45)); g.stroke(); } }
  if (f === 'bubbles') { for (let i = 0; i < 90; i++) { const x = (i * 433) % w, y = (i * 271) % h, r = 18 + (i * 37) % 70; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } }
  if (f === 'hex') { g.lineWidth = 12; const R = 80; for (let y = 0, row = 0; y < h + R; y += R * 1.5, row++) for (let x = (row % 2) * R * .866; x < w + R; x += R * 1.732) { g.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 3 * k + Math.PI / 6; g.lineTo(x + R * .8 * Math.cos(a), y + R * .8 * Math.sin(a)); } g.closePath(); g.stroke(); } }
  if (f === 'diamonds') { for (let y = 0, row = 0; y < h + 120; y += 120, row++) for (let x = (row % 2) * 90; x < w + 120; x += 180) { g.beginPath(); g.moveTo(x, y - 50); g.lineTo(x + 40, y); g.lineTo(x, y + 50); g.lineTo(x - 40, y); g.closePath(); g.fill(); } }
  if (f === 'waves') { g.lineWidth = 40; for (let y = -100; y < h + 100; y += 140) { g.beginPath(); for (let x = 0; x <= w; x += 20) g.lineTo(x, y + 45 * Math.sin(x / 120)); g.stroke(); } }
});
const bg = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshBasicMaterial({map: bgT})); bg.position.z = -30; scene.add(bg);

// ---------- tarjeta 3D: borde blanco con canto, interior de color con puntos ----------
function rshape(w, h, r) { const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s; }
function fixUV(geo, w, h) { const uv = geo.attributes.uv, p = geo.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, (p.getX(i) + w / 2) / w, (p.getY(i) + h / 2) / h); uv.needsUpdate = true; }
const backT = tex(512, 512, (g, w, h) => { g.fillStyle = '#1e1b4b'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = F(330); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', w / 2, h / 2 + 20); });
const SHAPE = J.cardWH || (WIDE ? [8.0, 6.04] : {portrait: [6.6, 8.8], landscape: [8.2, 6.2], square: [7.0, 7.0]}[J.card || 'portrait']);
const SAFE = !!J.safe; const LY = SAFE ? {title: 6.25, counter: 4.8, bar: -4.85, brand: -5.6} : {title: 7.35, counter: 5.85, bar: -7.55, brand: -8.35};
const CS = J.cardScale || 1; const STY = J.cardStyle || 'card';
const CX = WIDE ? -4.6 : 0; const CZ = J.camZ || (WIDE ? 16 : 24);
const [CW, CH] = SHAPE; const PXW = Math.round(CW * 128), PXH = Math.round(CH * 128);
function makeCard() {
  const g = new THREE.Group(); const cr = Math.min(CW, CH) * (STY === 'phone' ? .16 : STY === 'craft' ? .04 : .1), b = Math.min(CW, CH) * (STY === 'phone' ? .07 : STY === 'craft' ? .06 : .045);
  const DEP = STY === 'phone' ? .45 : STY === 'craft' ? 1.6 : .3; const OCOL = STY === 'phone' ? '#111827' : STY === 'craft' ? '#8a5a2b' : (P.frame || '#ffffff');
  const outer = new THREE.Mesh(new THREE.ExtrudeGeometry(rshape(CW, CH, cr), {depth: DEP, bevelEnabled: true, bevelThickness: .05, bevelSize: .05, bevelSegments: 3}), new THREE.MeshStandardMaterial({color: OCOL, roughness: STY === 'phone' ? .2 : .55, metalness: STY === 'phone' ? .3 : 0}));
  outer.position.z = -DEP + .15;
  if (STY === 'phone') { const cam_ = new THREE.Mesh(new THREE.CapsuleGeometry(.09, .6, 4, 8), new THREE.MeshBasicMaterial({color: '#000'})); cam_.rotation.z = Math.PI / 2; cam_.position.set(0, CH / 2 - b * .5, .22); g.add(cam_); } g.add(outer);
  const ig = new THREE.ShapeGeometry(rshape(CW - 2 * b, CH - 2 * b, cr * .8)); fixUV(ig, CW - 2 * b, CH - 2 * b);
  const pic = tex(PXW, PXH); const face = new THREE.Mesh(ig, new THREE.MeshBasicMaterial({map: pic})); face.position.z = .21; g.add(face);
  const bk = new THREE.Mesh(ig.clone(), new THREE.MeshBasicMaterial({map: backT})); bk.position.z = -DEP + .09; bk.rotation.y = Math.PI; g.add(bk);
  g.userData = {pic}; return g;
}
const card = makeCard(); card.position.set(J.cardX ?? CX, J.cardY ?? .7, 0); scene.add(card);
const cardShadow = new THREE.Mesh(new THREE.PlaneGeometry(CW * 1.02, CH * 1.02), new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: .18}));
cardShadow.position.set((J.cardX ?? CX) + .35, card.position.y - .35, -1.2); scene.add(cardShadow);

// ---------- placas de texto ----------
function plateTex(text, col, w = 1600, h = 420, fs = 190, bgc = '#fff', sty = 'white') { return tex(w, h, (g) => {
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  if (sty !== 'none') { const fill = sty === 'color' ? (P.pal || ['#1d4ed8', '#1e3a8a'])[1] : sty === 'dark' ? '#1c1c1f' : bgc;
    rr(g, 20, 20, w - 40, h - 40, 120); g.fillStyle = fill; g.fill(); g.lineWidth = 16; g.strokeStyle = sty === 'white' ? '#111' : '#fff'; g.stroke(); }
  let s = fs; g.font = F(s); while (g.measureText(text).width > w - 160) { s -= 8; g.font = F(s); }
  g.lineWidth = 26; g.strokeStyle = '#111'; g.strokeText(text, w / 2, h / 2 + 8); g.fillStyle = col; g.fillText(text, w / 2, h / 2 + 8); }); }
const planeOf = (t, pw, ph) => new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), new THREE.MeshBasicMaterial({map: t, transparent: true}));
const title = planeOf(plateTex(J.title, P.tc || J.titleCol || '#f43f5e', 1600, 420, 190, '#fff', P.ts || 'white'), 7.6, 2.0); title.position.set(0, WIDE ? 4.15 : LY.title, 2); if (WIDE) title.scale.setScalar(.8); scene.add(title);
const counterC = tex(600, 150); const counter = planeOf(counterC, 2.4, .6); if (WIDE) counter.position.set(4.3, card.position.y + 3.2, 2.1); else counter.position.set(0, LY.counter, 2.1); scene.add(counter);
function drawCounter(txt) { const g = counterC.canvas.getContext('2d'); g.clearRect(0, 0, 600, 150); rr(g, 10, 10, 580, 130, 65); g.fillStyle = 'rgba(0,0,0,.5)'; g.fill();
  g.fillStyle = '#fff'; g.font = F(90); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 300, 80); counterC.needsUpdate = true; }
const stageC = tex(1000, 200); const stageM = planeOf(stageC, 4.2, .84); stageM.position.set(0, card.position.y - CH * CS / 2 - .75, 2.2); scene.add(stageM);
function drawStage(txt, col) { const g = stageC.canvas.getContext('2d'); g.clearRect(0, 0, 1000, 200); rr(g, 14, 14, 972, 172, 86); g.fillStyle = col; g.fill(); g.lineWidth = 12; g.strokeStyle = '#fff'; g.stroke();
  g.fillStyle = '#fff'; g.font = F(110); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 500, 108); stageC.needsUpdate = true; }
const NAMES = J.rounds.map(r => planeOf(plateTex(r.name, '#22c55e'), 7.2, 1.89));
NAMES.forEach(n => { n.position.set(0, card.position.y - CH * CS / 2 - 1.05, 2.4); n.visible = false; scene.add(n); });
// opciones A/B/C
function optTex(letter, text, state) { return tex(1400, 260, (g, w, h) => {
  rr(g, 12, 12, w - 24, h - 24, 120); g.fillStyle = state === 1 ? '#22c55e' : state === 2 ? '#d4d4d8' : '#fff'; g.fill(); g.lineWidth = 14; g.strokeStyle = '#111'; g.stroke();
  let s = 120; g.font = F(s); while (g.measureText(letter + '   ' + text).width > w - 180) { s -= 6; g.font = F(s); }
  g.textBaseline = 'middle'; g.fillStyle = state === 1 ? '#fff' : '#111'; g.fillText(letter + '   ' + text, 100, h / 2 + 6); }); }
const OPTS = J.kind === 'options' ? J.rounds.map(r => r.options.map((t, i) => { const tx = [optTex('ABC'[i], t, 0), optTex('ABC'[i], t, i === r.ok ? 1 : 2)];
  const OL = J.optLayout; const m = planeOf(tx[0], OL ? OL.w : 7.4, OL ? OL.w * 1.37 / 7.4 : 1.37); m.userData.tx = tx; m.userData.x = OL ? OL.x : WIDE ? 4.3 : 0; if (OL) m.position.set(OL.x, OL.y0 - i * OL.gap, 2.3); else if (WIDE) m.position.set(4.3, card.position.y + 1.75 - i * 1.75, 2.3); else m.position.set(0, card.position.y - CH / 2 - 1.15 - i * 1.6, 2.3); m.visible = false; scene.add(m); return m; })) : [];

// ---------- barra de tiempo ----------
const barC = tex(1400, 120); const bar = planeOf(barC, 7.6, .65); if (WIDE) bar.position.set(4.3, card.position.y - 3.35, 2); else bar.position.set(0, LY.bar, 2); scene.add(bar);
function drawBar(p) { const g = barC.canvas.getContext('2d'); g.clearRect(0, 0, 1400, 120);
  rr(g, 8, 8, 1384, 104, 52); g.fillStyle = 'rgba(0,0,0,.45)'; g.fill(); g.lineWidth = 10; g.strokeStyle = '#fff'; g.stroke();
  const w = 1352 * clamp(1 - p); if (w > 40) { rr(g, 24, 24, w, 72, 36); g.fillStyle = p > .75 ? '#ef4444' : J.barCol || '#facc15'; g.fill(); } barC.needsUpdate = true; }
const brandM = planeOf(tex(700, 100, (g, w, h) => { rr(g, 0, 0, w, h, 50); g.fillStyle = 'rgba(0,0,0,.4)'; g.fill(); g.fillStyle = '#fff'; g.font = F(56); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(J.brand, w / 2, h / 2 + 3); }), 3.5, .5);
if (WIDE) brandM.position.set(6.6, -4.6, 2); else brandM.position.set(0, LY.brand, 2); scene.add(brandM);
const endA = planeOf(plateTex(J.end1, '#facc15'), 7.6, 2.0), endB = planeOf(plateTex(J.end2, '#fff', 1600, 300, 130, '#ef4444'), 7.0, 1.31);
endA.position.set(0, 1.4, 3); endB.position.set(0, -.8, 3); if (WIDE) { endA.position.y = 1.0; endB.position.y = -1.0; } scene.add(endA, endB);

// ---------- imágenes y modos (silueta, borroso, zoom, píxeles, completo) ----------
function bgMove(t) { const f = J.fondo; bg.rotation.z = 0; bg.position.x = 0; bg.position.y = 0; bg.scale.setScalar(1);
  if (['stripes', 'zigzag', 'waves'].includes(f)) bg.position.x = -t * .55;
  else if (f === 'bubbles') bg.position.y = t * .4;
  else if (['notebook', 'grid'].includes(f)) bg.position.y = -t * .38;
  else if (['dots', 'checker', 'diamonds', 'hex'].includes(f)) { bg.position.x = t * .32; bg.position.y = -t * .32; }
  else if (f === 'rays') bg.rotation.z = t * .08;
  else if (f === 'circles') bg.scale.setScalar(1 + .07 * Math.sin(t * 1.3));
  else bg.scale.setScalar(1 + .035 * Math.sin(t * .7)); }
const IMGS = await Promise.all(J.rounds.map(r => loadImg(r.img.startsWith('data:') ? r.img : './' + r.img)));
const REVS = await Promise.all(J.rounds.map(r => r.rev ? loadImg(r.rev.startsWith('data:') ? r.rev : './' + r.rev) : null));
const INNER = J.inner;
function base(g, r, img, inner) { const w = PXW, h = PXH;
  if (r.src === 'photo') { // foto real: llena la tarjeta (cover) centrada en el foco
    const s = Math.max(w / img.width, h / img.height) * (r.fit || 1); const [fx, fy] = r.focus || [.5, .4];
    let x = w / 2 - fx * img.width * s, y = h / 2 - fy * img.height * s; x = Math.min(0, Math.max(w - img.width * s, x)); y = Math.min(0, Math.max(h - img.height * s, y));
    g.drawImage(img, x, y, img.width * s, img.height * s); return; }
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, inner[0]); gr.addColorStop(1, inner[1]); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  if (r.src === 'cut') { g.fillStyle = 'rgba(255,255,255,.35)'; for (let y = 30; y < h; y += 70) for (let x = (y / 70 % 2) * 35 + 30; x < w; x += 70) { g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill(); } }
  const pad = r.src === 'logo' ? .16 : .05; let s = Math.min(w * (1 - 2 * pad) / img.width, h * (1 - 2 * pad) / img.height);
  if (r.flat) s = Math.min(w / img.width, h * .97 / img.height);   // busto: ocupa el ancho y se apoya en el borde de abajo
  const dw = img.width * s, dh = img.height * s; const y = r.flat ? h - dh : r.src === 'cut' ? h - dh - h * .02 : (h - dh) / 2;
  g.drawImage(img, (w - dw) / 2, y, dw, dh); }
const work = document.createElement('canvas'); work.width = PXW; work.height = PXH; const wg = work.getContext('2d');
const tmp = document.createElement('canvas'); tmp.width = PXW; tmp.height = PXH; const tg = tmp.getContext('2d');
const small = document.createElement('canvas'); const sg = small.getContext('2d');
function renderMode(dst, r, img, inner, mode) {
  const w = PXW, h = PXH; dst.save(); dst.clearRect(0, 0, w, h);
  if (mode === 'sil') { // silueta oscura sobre el fondo de la tarjeta
    const gr = dst.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, inner[0]); gr.addColorStop(1, inner[1]); dst.fillStyle = gr; dst.fillRect(0, 0, w, h);
    tg.clearRect(0, 0, w, h); const s = r.flat ? Math.min(w / img.width, h * .97 / img.height) : Math.min(w * .9 / img.width, h * .9 / img.height), dw = img.width * s, dh = img.height * s;
    const y = r.flat ? h - dh : r.src === 'cut' ? h - dh - h * .02 : (h - dh) / 2; tg.globalCompositeOperation = 'source-over'; tg.drawImage(img, (w - dw) / 2, y, dw, dh);
    tg.globalCompositeOperation = 'source-in'; tg.fillStyle = '#1e1b4b'; tg.fillRect(0, 0, w, h); tg.globalCompositeOperation = 'source-over';
    dst.drawImage(tmp, 0, 0); dst.restore(); return; }
  tg.clearRect(0, 0, w, h); base(tg, r, img, inner);
  if (mode === 'blur') { dst.filter = `blur(${r.blur || 26}px)`; dst.drawImage(tmp, -40, -40, w + 80, h + 80); dst.filter = 'none'; }
  else if (mode === 'zoom') { const z = r.zoom || 3; const [fx, fy] = r.zf || [.5, .3]; let x = w / 2 - fx * w * z, y = h / 2 - fy * h * z; x = Math.min(0, Math.max(w - w * z, x)); y = Math.min(0, Math.max(h - h * z, y)); dst.drawImage(tmp, x, y, w * z, h * z); }
  else if (mode === 'pix' || mode === 'pix2') { const n = mode === 'pix' ? (r.pix || 12) : (r.pix2 || 24); small.width = n; small.height = Math.round(n * h / w);
    sg.drawImage(tmp, 0, 0, small.width, small.height); dst.imageSmoothingEnabled = false; dst.drawImage(small, 0, 0, w, h); dst.imageSmoothingEnabled = true; }
  else dst.drawImage(tmp, 0, 0);
  dst.restore(); }
const cache = {};
function modeCanvas(ri, mode) { const k = ri + ':' + mode; if (!cache[k]) { const c = document.createElement('canvas'); c.width = PXW; c.height = PXH;
  if (mode === 'rev') renderMode(c.getContext('2d'), {...J.rounds[ri], src: 'photo', focus: [.5, .5], fit: 1}, REVS[ri], INNER[ri % INNER.length], 'full'); else renderMode(c.getContext('2d'), J.rounds[ri], IMGS[ri], INNER[ri % INNER.length], mode); cache[k] = c; } return cache[k]; }
let lastKey = '';
// fútbol: pistas inventadas (escudo de club ficticio, bandera, dorsal) que salen una a una
const CLUE = {}, CEM = {}; const CLUES = FMT === 'movie' ? ['1f680', '1f315', '1f47d'] : ['1f30a', '26a1', '1f5e1'];
if (OWN && FMT !== 'football') for (const c of CLUES) CEM[c] = await loadImg(`./f/e/${c}.png`);
function clueCanvas(n) { if (CLUE[n]) return CLUE[n]; const c = document.createElement('canvas'); c.width = PXW; c.height = PXH; const g = c.getContext('2d'); const w = PXW, h = PXH;
  g.fillStyle = '#eef2f7'; g.fillRect(0, 0, w, h); const tw = w * .29, th = h * .62, y0 = h * .19, gap = (w - 3 * tw) / 4;
  for (let i = 0; i < 3; i++) { const x = gap + i * (tw + gap); g.save(); rr(g, x, y0, tw, th, 22); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#cbd5e1'; g.stroke(); g.clip();
    const cx = x + tw / 2, cy = y0 + th / 2;
    if (i < n && FMT !== 'football') { const es = Math.min(tw, th) * .7; g.drawImage(CEM[CLUES[i]], cx - es / 2, cy - es / 2, es, es); }
    else if (i >= n) { g.fillStyle = '#94a3b8'; g.font = F(Math.round(tw * .55)); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('?', cx, cy + 6); }
    else if (i === 0) { const sw = tw * .62, sh = th * .62, sx = cx - sw / 2, sy = cy - sh / 2;   // escudo inventado
      g.beginPath(); g.moveTo(sx, sy + 10); g.quadraticCurveTo(sx, sy, sx + 10, sy); g.lineTo(sx + sw - 10, sy); g.quadraticCurveTo(sx + sw, sy, sx + sw, sy + 10); g.lineTo(sx + sw, sy + sh * .55);
      g.quadraticCurveTo(sx + sw, sy + sh * .85, cx, sy + sh); g.quadraticCurveTo(sx, sy + sh * .85, sx, sy + sh * .55); g.closePath(); g.save(); g.clip();
      g.fillStyle = '#7c2d12'; g.fillRect(sx, sy, sw, sh); g.fillStyle = '#fbbf24'; for (let k = 1; k < 5; k += 2) g.fillRect(sx + k * sw / 5, sy, sw / 5, sh); g.restore();
      g.lineWidth = 6; g.strokeStyle = '#1f2937'; g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(cx, sy + sh * .4, sw * .2, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = '#1f2937'; g.font = F(Math.round(sw * .2)); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('FC', cx, sy + sh * .41); }
    else if (i === 1) { const fw = tw * .74, fh = fw * .66, fx = cx - fw / 2, fy = cy - fh / 2;   // bandera
      g.save(); rr(g, fx, fy, fw, fh, 10); g.clip(); ['#16a34a', '#ffffff', '#dc2626'].forEach((col, k) => { g.fillStyle = col; g.fillRect(fx + k * fw / 3, fy, fw / 3 + 1, fh); }); g.restore();
      rr(g, fx, fy, fw, fh, 10); g.lineWidth = 4; g.strokeStyle = '#1f2937'; g.stroke(); }
    else { g.fillStyle = '#1d4ed8'; const jw = tw * .7, jh = th * .5, jx = cx - jw / 2, jy = cy - jh / 2;   // camiseta con dorsal
      g.beginPath(); g.moveTo(jx + jw * .3, jy); g.lineTo(jx, jy + jh * .2); g.lineTo(jx + jw * .12, jy + jh * .42); g.lineTo(jx + jw * .2, jy + jh * .36); g.lineTo(jx + jw * .2, jy + jh);
      g.lineTo(jx + jw * .8, jy + jh); g.lineTo(jx + jw * .8, jy + jh * .36); g.lineTo(jx + jw * .88, jy + jh * .42); g.lineTo(jx + jw, jy + jh * .2); g.lineTo(jx + jw * .7, jy); g.closePath();
      g.save(); g.clip(); g.fillStyle = '#7c2d12'; g.fillRect(jx, jy, jw, jh); g.fillStyle = '#fbbf24'; for (let k = 1; k < 7; k += 2) g.fillRect(jx + k * jw / 7, jy, jw / 7, jh); g.restore();
      g.lineWidth = 5; g.strokeStyle = '#1f2937'; g.stroke(); g.font = F(Math.round(jw * .42)); g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 10; g.strokeStyle = '#1f2937'; g.strokeText('10', cx, jy + jh * .62); g.fillStyle = '#fff'; g.fillText('10', cx, jy + jh * .62); }
    g.restore(); }
  return CLUE[n] = c; }
function showClues(n) { const key = 'clue' + n; if (key === lastKey) return; lastKey = key; const g = card.userData.pic.canvas.getContext('2d'); g.clearRect(0, 0, PXW, PXH); g.drawImage(clueCanvas(n), 0, 0); card.userData.pic.needsUpdate = true; }

function showPic(ri, modeA, modeB, k) { const key = ri + modeA + modeB + Math.round(k * 20); if (key === lastKey) return; lastKey = key;
  const g = card.userData.pic.canvas.getContext('2d'); g.globalAlpha = 1; g.clearRect(0, 0, PXW, PXH); g.drawImage(modeCanvas(ri, modeA), 0, 0);
  if (modeB && k > 0) { g.globalAlpha = k; g.drawImage(modeCanvas(ri, modeB), 0, 0); g.globalAlpha = 1; } card.userData.pic.needsUpdate = true; }

// ---------- objetos pixel art en 3D (voxels) ----------
const VOX = J.rounds.map(r => (r.vox || []).map(it => { const n = it.px.length; const cs = it.size / 24;
  const im = new THREE.InstancedMesh(new THREE.BoxGeometry(cs * .98, cs * .98, cs * .45), new THREE.MeshStandardMaterial({roughness: .6}), n);
  const m4 = new THREE.Matrix4(), col = new THREE.Color();
  it.px.forEach(([i, j, c], k) => { m4.makeTranslation((i - 11.5) * cs, (11.5 - j) * cs, 0); im.setMatrixAt(k, m4); im.setColorAt(k, col.set(c)); });
  const g = new THREE.Group(); g.add(im); g.position.set((it.u - .5) * CW, (.5 - it.v) * CH, .24 + cs * .23); g.visible = false; card.add(g); g.userData = it; return g; }));

// ---------- línea de tiempo ----------
function apply(t) {
  bgMove(t); let barP = null;
  const R = J.rounds; let ri = R.findIndex((r, i) => t >= r.t0 && (i === R.length - 1 || t < R[i + 1].t0));
  const inEnd = t >= J.end.t0;
  title.scale.setScalar((WIDE ? .8 : ['top', 'tl', 'tr'].includes(LP) || LM === 'corners' ? .85 : 1) * eb(t / .45) * (inEnd ? 1 - eo((t - J.end.t0) / .3) : 1) + 1e-4); title.rotation.z = .02 * Math.sin(t * 1.3);
  NAMES.forEach(n => n.visible = false); OPTS.flat().forEach(m => m.visible = false); stageM.visible = false; counter.visible = false;
  endA.visible = endB.visible = inEnd;
  if (inEnd) { const u = t - J.end.t0; endA.scale.setScalar(eb(u / .45) + 1e-4); endB.scale.setScalar(eb((u - .3) / .45) + 1e-4); endA.rotation.z = .03 * Math.sin(t * 2);
    card.visible = cardShadow.visible = false; bar.visible = false; return; }
  if (ri < 0) ri = 0; const r = R[ri], u = t - r.t0;
  // entrada de la tarjeta: gira desde el dorso
  const tin = seg(t, r.t0, r.t0 + .55); const tout = r.tEnd - t < .35 ? eo((.35 - (r.tEnd - t)) / .35) : 0;
  card.visible = cardShadow.visible = true; const sc = (ri === 0 ? eb(tin) : 1) * (1 - .12 * tout);
  card.scale.setScalar(sc * CS + 1e-4); cardShadow.scale.setScalar(sc * CS + 1e-4);
  let ry = (1 - eo(tin)) * Math.PI; if (ri > 0) ry = (1 - eo(tin)) * -Math.PI;
  const rv = t - r.tReveal; if (rv >= 0) ry = Math.PI * 2 * eo(rv / .8);
  card.rotation.y = ry + .12 * Math.sin(t * 1.2); card.rotation.x = (J.tiltX || 0) + .05 * Math.sin(t * .9); card.position.y = (J.cardY ?? .7) + .12 * Math.sin(t * 1.6);
  counter.visible = true; drawCounter(`${ri + 1} / ${P.nq || R.length}`);
  // imagen según la etapa
  if (J.kind === 'stages') {
    const S = r.stages; let si = S.findIndex((s, i) => t >= s.t && (i === S.length - 1 || t < S[i + 1].t)); if (si < 0) si = 0;
    if (rv >= 0) showPic(ri, rv < .4 ? S[S.length - 1].mode : 'full', null, 0);
    else { const nx = S[si + 1]; const k = nx ? 0 : 0; const fadeK = si > 0 ? seg(t, S[si].t, S[si].t + .3) : 1;
      showPic(ri, si > 0 && fadeK < 1 ? S[si - 1].mode : S[si].mode, si > 0 && fadeK < 1 ? S[si].mode : null, fadeK); }
    if (rv < 0 && r.level) { stageM.visible = true; const k = seg(t, r.t0, r.t0 + .3); stageM.scale.setScalar(.6 + .4 * eb(k) + 1e-4); drawStage(r.level, r.levelCol || '#7c3aed'); }
    else if (rv < 0 && !J.noStage) { stageM.visible = true; const st = S[si]; const k = seg(t, st.t, st.t + .3); stageM.scale.setScalar(.6 + .4 * eb(k) + 1e-4); drawStage(J.stageNames[st.mode] + `  ${si + 1}/${S.length}`, ['#7c3aed', '#0284c7', '#ea580c', '#db2777'][si % 4]); }
    if (t >= r.tBar0 && t < r.tReveal) barP = (t - r.tBar0) / (r.tReveal - r.tBar0);
    const n = NAMES[ri]; n.visible = rv > .35; n.scale.setScalar(eb((rv - .35) / .45) + 1e-4); n.rotation.z = .03 * Math.sin(t * 2);
  } else {
    if (BLUR) { const k = rv >= 0 ? 1 : 0;
      if (MODE === 'clues' && rv < 0) showClues(t < r.tBar0 ? 1 : 1 + Math.min(2, Math.floor(3 * (t - r.tBar0) / (r.tReveal - r.tBar0)))); else
      showPic(ri, 'blur', 'full', k); if (t >= r.tBar0 && t < r.tReveal) barP = (t - r.tBar0) / (r.tReveal - r.tBar0);
      const n = NAMES[ri]; n.visible = rv > .35; n.scale.setScalar(eb((rv - .35) / .45) + 1e-4); n.rotation.z = .03 * Math.sin(t * 2);
    } else {
    showPic(ri, rv >= 0.4 && r.rev ? 'rev' : rv >= 0 || !r.blurFirst ? 'full' : (t < r.tBar0 + (r.tReveal - r.tBar0) * .4 ? 'blur' : 'full'), null, 0);
    OPTS[ri].forEach((m, i) => { m.visible = true; const a = r.t0 + .35 + i * .12; m.scale.setScalar(eb((t - a) / .4) * (1 - .12 * tout) + 1e-4);
      m.material.map = m.userData.tx[rv >= 0 ? 1 : 0]; m.rotation.x = rv >= 0 && i === r.ok ? .35 * Math.sin(seg(rv, 0, .5) * Math.PI) : 0;
      m.position.x = m.userData.x; });
    if (t >= r.tBar0 && t < r.tReveal) barP = (t - r.tBar0) / (r.tReveal - r.tBar0); }
  }
  VOX.forEach((L, k) => L.forEach(g => { const it = g.userData; const at = it.res ? R[k].tReveal + .45 : R[k].t0 + .45 + it.at;
    const on = k === ri && t >= at; g.visible = on; if (on) { const p = eb((t - at) / .35); g.scale.setScalar(p + 1e-4);  } }));
  bar.visible = barP != null; if (barP != null) drawBar(barP);
}
// ---------- logo del cliente y nombre en vertical ----------
const LOGO = P.logo ? await loadImg(P.logo) : null; const LP = P.lp || 'tr', LM = P.lm || 'still';
const VERT = ['left', 'right', 'sides'].includes(LP); const NAME = (P.brand || '@YOURCHANNEL').replace(/^@/, '');
const LS = P.ls === 'circle' ? 'circle' : 'rounded';   // forma del logo: original, cuadrado redondeado o redondo
function logoTex() { return tex(400, 400, (g, w, h) => {
  const shape = (p) => { g.beginPath(); if (LS === 'circle') g.arc(w / 2, h / 2, w / 2 - p, 0, Math.PI * 2); else g.roundRect(p, p, w - 2 * p, h - 2 * p, LS === 'rounded' ? 80 : 70); };
  if (LOGO) { if (LS === 'original') { const s = Math.min(w / LOGO.width, h / LOGO.height); g.drawImage(LOGO, (w - LOGO.width * s) / 2, (h - LOGO.height * s) / 2, LOGO.width * s, LOGO.height * s); return; }
    const s = Math.max(w / LOGO.width, h / LOGO.height); g.save(); shape(6); g.clip(); g.fillStyle = '#fff'; g.fill(); g.drawImage(LOGO, (w - LOGO.width * s) / 2, (h - LOGO.height * s) / 2, LOGO.width * s, LOGO.height * s); g.restore();
    shape(6); g.lineWidth = 12; g.strokeStyle = 'rgba(255,255,255,.9)'; g.stroke(); return; }
  shape(14); g.fillStyle = 'rgba(0,0,0,.25)'; g.fill(); g.setLineDash([28, 20]); g.lineWidth = 14; g.strokeStyle = 'rgba(255,255,255,.8)'; g.stroke();
  g.fillStyle = '#fff'; g.font = F(78); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(P.logoTxt || 'LOGO', w / 2, h / 2 + 4); }); }
const CORNERS = {tl: [-3.52, 6.86], tr: [3.52, 6.86], bl: [-3.3, -6.65], br: [3.3, -6.65], top: [0, 6.92], bottom: [0, -6.65]};
if (LP === 'top' && !WIDE) { title.position.y -= .35; }
const logoM = planeOf(logoTex(), .95, .95); logoM.position.z = 4; scene.add(logoM); logoM.visible = !VERT;
const sideT = tex(1800, 220, (g, w, h) => { g.fillStyle = 'rgba(255,255,255,.62)'; let s = 150; g.font = F(s); while (g.measureText(NAME).width > w - 40) { s -= 8; g.font = F(s); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(NAME.toUpperCase(), w / 2, h / 2 + 6); });
const SIDES = [];
if (['left', 'sides'].includes(LP)) { const m = planeOf(sideT, 7.0, .85); m.rotation.z = Math.PI / 2; m.position.set(-3.62, .4, 4); SIDES.push(m); }
if (['right', 'sides'].includes(LP)) { const m = planeOf(sideT, 7.0, .85); m.rotation.z = -Math.PI / 2; m.position.set(3.62, .4, 4); SIDES.push(m); }
SIDES.forEach(m => scene.add(m));
if (VERT) OPTS.flat().forEach(m => m.scale.x = .9);
function moveLogo(t) {
  if (LP === 'top') logoM.scale.setScalar(.72); else if (['tl', 'tr'].includes(LP) || LM === 'corners') logoM.scale.setScalar(.8);
  if (SIDES.length) { card.scale.x *= .86; if (typeof cardShadow !== 'undefined') cardShadow.scale.x *= .86; }   // deja sitio al nombre en vertical
  const fade = (k) => { logoM.material.opacity = k; SIDES.forEach(m => m.material.opacity = k); };
  let [x, y] = CORNERS[LP] || [0, 0]; let k = 1, dx = 0, dy = 0;
  if (LM === 'bounce') dy = .22 * Math.abs(Math.sin(t * 3));
  if (LM === 'slide') { const u = (t % 5) / 5; dx = (u < .15 ? 1 - u / .15 : u > .85 ? (u - .85) / .15 : 0) * (x < 0 ? -3 : 3); }
  if (LM === 'fade') k = .5 + .5 * Math.sin(t * 1.6);
  if (LM === 'corners') { const order = ['tl', 'br', 'tr', 'bl'], per = 2.2, i = Math.floor(t / per) % 4, u = (t % per) / per;
    [x, y] = CORNERS[order[i]]; k = u < .2 ? u / .2 : u > .8 ? (1 - u) / .2 : 1; }
  logoM.position.x = x + dx; logoM.position.y = y + dy; fade(Math.max(0, Math.min(1, k)));
  SIDES.forEach(m => { m.position.y = .4 + dy; }); }
window.END = J.total;
window.renderAt = t => { apply(t); cam.position.set(.5 * Math.sin(t * .4), .3, CZ); cam.lookAt(0, 0, 0); renderer.render(scene, cam); return renderer.domElement.toDataURL('image/jpeg', .92); };
window.setT = t => { apply(t); cam.position.set(.5 * Math.sin(t * .4), .3, CZ); cam.lookAt(0, 0, 0); renderer.render(scene, cam); return 1; };
window.ready = true;
const T0 = performance.now();
// efectos de sonido: la página los toca si el cliente activa el sonido (igual que en los vídeos: soplido, pop, tic-tac; sin música)
const SND = parent !== window && P.freeze == null; let prevT = -1, tickOn = false;
const send = m => { try { parent.postMessage(m, location.origin); } catch (e) {} };
function sounds(t) { if (!SND) return; const r = J.rounds[0]; const hit = a => prevT <= t ? (prevT < a && t >= a) : (prevT < a || t >= a);
  if (prevT < 0) { prevT = t; return; }
  if (hit(.05)) send({sfx: 'whoosh', g: .12});
  if (J.kind === 'stages') (r.stages || []).forEach((s, i) => { if (i > 0 && hit(s.t)) send({sfx: 'pop', g: .1}); });
  else if (!BLUR) (OPTS[0] || []).forEach((_, i) => { if (hit(r.t0 + .35 + i * .12)) send({sfx: 'pop', g: .08}); });
  if (hit(r.tReveal)) send({sfx: 'pop', g: .3});
  const on = t >= r.tBar0 && t < r.tReveal; if (on !== tickOn) { tickOn = on; send({sfx: 'tick', on}); }
  prevT = t; }
(function loop() { const t = P.freeze != null ? P.freeze : ((performance.now() - T0) / 1000) % J.total; apply(t); sounds(t); moveLogo(t); cam.position.set(.5 * Math.sin(t * .4), .3, CZ); cam.lookAt(0, 0, 0); renderer.render(scene, cam); requestAnimationFrame(loop); })();
