// SoyBalba 3D: escenarios low-poly (Three.js) + personajes 2D en billboards + capa 2D (subtítulos, tarjetas, efectos).
// Todo es función del tiempo t. Lo carga render3d.js como módulo.
import * as THREE from 'three';
export { THREE };
export const W = 1080, H = 1920;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, p) => a + (b - a) * p;
export const pr = (t, a, b) => clamp((t - a) / (b - a));
export const eOut = p => 1 - Math.pow(1 - p, 3);
export const eIn = p => p * p * p;
export const eIO = p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
export const eBack = p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
export const hash = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

const glc = document.getElementById('gl');
export const renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
renderer.outputColorSpace = THREE.SRGBColorSpace;
export const out = document.getElementById('c');
export const ctx = out.getContext('2d');

// ---------- materiales / primitivas ----------
const matCache = {};
export function mat(color, o = {}) {
  const k = color + JSON.stringify(o);
  if (!matCache[k]) matCache[k] = new THREE.MeshStandardMaterial({ color, roughness: o.r ?? .75, metalness: o.m ?? 0, emissive: o.e || 0x000000, emissiveIntensity: o.ei ?? 1, transparent: !!o.op, opacity: o.op ?? 1, map: o.map || null, flatShading: !!o.flat });
  return matCache[k];
}
function add(parent, mesh, x = 0, y = 0, z = 0) { mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh); return mesh; }
export const box = (p, w, h, d, c, x, y, z, o) => add(p, new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof c === 'object' ? c : mat(c, o)), x, y, z);
export const rbox = (p, w, h, d, c, x, y, z, o) => { // caja con bordes suaves (bisel)
  const s = new THREE.Shape(), r = Math.min(w, h) * .12, ww = w / 2 - r, hh = h / 2 - r;
  s.absarc(ww, hh, r, 0, Math.PI / 2); s.absarc(-ww, hh, r, Math.PI / 2, Math.PI); s.absarc(-ww, -hh, r, Math.PI, Math.PI * 1.5); s.absarc(ww, -hh, r, Math.PI * 1.5, Math.PI * 2);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - r * 2, bevelEnabled: true, bevelSize: r * .6, bevelThickness: r, bevelSegments: 3, curveSegments: 6 }); g.translate(0, 0, -(d - r * 2) / 2);
  return add(p, new THREE.Mesh(g, typeof c === 'object' ? c : mat(c, o)), x, y, z);
};
export const cyl = (p, rt, rb, h, c, x, y, z, o, seg = 24) => add(p, new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof c === 'object' ? c : mat(c, o)), x, y, z);
export const sph = (p, r, c, x, y, z, o) => add(p, new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), typeof c === 'object' ? c : mat(c, o)), x, y, z);
export const torus = (p, R, r, c, x, y, z, o) => add(p, new THREE.Mesh(new THREE.TorusGeometry(R, r, 10, 28), typeof c === 'object' ? c : mat(c, o)), x, y, z);
export const group = (p, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
export function plane(p, w, h, c, x, y, z, o) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), typeof c === 'object' ? c : mat(c, o)); m.position.set(x, y, z); m.receiveShadow = true; p.add(m); return m; }
export function ground(p, size, c, o) { const m = plane(p, size, size, c, 0, 0, 0, o); m.rotation.x = -Math.PI / 2; return m; }
export function canvasTex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
export const texMat = (tex, o = {}) => new THREE.MeshStandardMaterial({ map: tex, roughness: o.r ?? .8, metalness: o.m ?? 0, transparent: !!o.transparent, emissive: o.e || 0, emissiveMap: o.e ? tex : null, emissiveIntensity: o.ei ?? 1 });

// ---------- escena ----------
export function newScene(o = {}) {
  const s = new THREE.Scene();
  s.background = skyTex(o.skyTop || '#4f8fe0', o.skyBot || '#cfe6ff', o.clouds ?? true);
  if (o.fog !== false) s.fog = new THREE.Fog(o.fogColor || o.skyBot || '#cfe6ff', o.fogNear ?? 30, o.fogFar ?? 140);
  const hemi = new THREE.HemisphereLight(o.hemiSky || '#dfeeff', o.hemiGround || '#8a8070', o.hemi ?? 1.5); s.add(hemi);
  const sun = new THREE.DirectionalLight(o.sunColor || '#fff4e0', o.sun ?? 2.4);
  sun.position.set(...(o.sunPos || [18, 30, 14])); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); const sc = sun.shadow.camera; const R = o.shadowR || 25;
  sc.left = -R; sc.right = R; sc.top = R; sc.bottom = -R; sc.near = 1; sc.far = 120; sun.shadow.bias = -.0005; sun.shadow.normalBias = .03; sun.shadow.radius = 4;
  s.add(sun); s.add(sun.target);
  if (o.sunTarget) sun.target.position.set(...o.sunTarget);
  s.userData.sun = sun; s.userData.hemi = hemi;
  s.userData.actors = [];
  return s;
}
function skyTex(top, bot, clouds) {
  return canvasTex(512, 1024, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(.75, bot); gr.addColorStop(1, bot);
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    if (clouds) {
      let s = 3; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
      for (let i = 0; i < 26; i++) {
        const x = r() * w, y = 80 + r() * h * .55, rw = 40 + r() * 90;
        for (let k = 0; k < 6; k++) { g.fillStyle = `rgba(255,255,255,${.35 + r() * .4})`; g.beginPath(); g.ellipse(x + (r() - .5) * rw * 1.4, y + (r() - .5) * rw * .3, rw * (.4 + r() * .5), rw * (.18 + r() * .15), 0, 0, Math.PI * 2); g.fill(); }
      }
    }
  });
}
// nubes 3D "pintadas" (billboards) para planos aéreos
export function cloudSprite(p, x, y, z, s = 10, alpha = .95) {
  const tex = canvasTex(256, 128, (g, w, h) => {
    for (let k = 0; k < 9; k++) { const cx = 40 + k * 22 + Math.sin(k * 3) * 10, cy = 70 + Math.cos(k * 2.3) * 14, r = 30 + (k % 3) * 10; const gr = g.createRadialGradient(cx, cy - 8, 4, cx, cy, r); gr.addColorStop(0, '#ffffff'); gr.addColorStop(1, 'rgba(225,235,250,0)'); g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill(); }
  });
  const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: alpha, depthWrite: false, fog: false }));
  m.position.set(x, y, z); m.scale.set(s, s / 2, 1); p.add(m); return m;
}

// ---------- personajes (billboard) ----------
export class Actor {
  constructor(scene, style = {}, height = 1.75) {
    this.style = style; this.h = height;
    this.cv = document.createElement('canvas'); this.cv.width = 512; this.cv.height = 1024; this.g = this.cv.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace;
    const w = height * .5;
    const geo = new THREE.PlaneGeometry(w, height); geo.translate(0, height / 2 - height * 30 / 1024, 0);
    this.mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, alphaTest: .5, side: THREE.DoubleSide, fog: false }));
    this.mesh.renderOrder = 2;
    // sombra en el suelo (disco)
    const sg = new THREE.CircleGeometry(height * .2, 24); sg.rotateX(-Math.PI / 2);
    this.shadow = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: .28, depthWrite: false }));
    this.shadow.scale.set(1.3, 1, .6);
    this.root = new THREE.Group(); this.root.add(this.mesh); this.root.add(this.shadow);
    this.shadow.position.y = .02;
    scene.add(this.root); scene.userData.actors.push(this);
    this.flip = false; this._vis = true; this.groundY = 0;
  }
  get visible() { return this._vis; }
  set visible(v) { this._vis = v; this.root.visible = v; }
  at(x, y, z) { this.root.position.set(x, y, z); return this; }
  pose(o) { // dibuja con el estilo + pose
    if (!this._vis) return this;
    const g = this.g; g.save();
    if (this.flip) { g.translate(512, 0); g.scale(-1, 1); }
    drawBean(g, Object.assign({}, this.style, o));
    g.restore(); this.tex.needsUpdate = true; return this;
  }
  face(camera) { // solo gira en Y hacia la cámara
    const p = this.root.position, c = camera.position;
    this.mesh.rotation.y = Math.atan2(c.x - p.x, c.z - p.z);
    this.shadow.position.y = (this.groundY - p.y) + .02;
  }
}

// ---------- cámara ----------
export const camera = new THREE.PerspectiveCamera(40, W / H, .1, 600);
export function camLook(pos, target, fov = 40, roll = 0) {
  camera.position.copy(pos); camera.fov = fov; camera.updateProjectionMatrix(); camera.lookAt(target);
  if (roll) camera.rotateZ(roll);
}
// interpolación de cámara entre dos poses
export function camMove(p, a, b, ease = eIO) {
  const q = ease(clamp(p));
  const pos = a.pos.clone().lerp(b.pos, q), tg = a.look.clone().lerp(b.look, q);
  camLook(pos, tg, lerp(a.fov ?? 40, b.fov ?? 40, q), lerp(a.roll || 0, b.roll || 0, q));
}
export function shake(amount, t, f = 23) {
  camera.position.x += Math.sin(t * f) * amount; camera.position.y += Math.sin(t * f * 1.3 + 1) * amount * .7;
}
export function project(v) { const p = v.clone().project(camera); return [(p.x + 1) / 2 * W, (1 - p.y) / 2 * H, p.z]; }

// ---------- capa 2D ----------
export const INK = '#16141c';
export function txt(s, x, y, size, o = {}) {
  ctx.save(); ctx.font = `${o.weight || 800} ${size}px ${o.font || 'Baloo'}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  if (o.shadow !== false) { ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowOffsetY = size * .06; ctx.shadowBlur = size * .12; }
  if (o.stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = o.stroke; ctx.strokeStyle = o.strokeColor || INK; ctx.strokeText(s, x, y); ctx.shadowColor = 'transparent'; }
  ctx.fillStyle = o.color || '#fff'; ctx.fillText(s, x, y); ctx.restore();
}
// subtítulos: 2-3 palabras, blancos con borde fino, como el vídeo de referencia
export function buildChunks(words, maxW = 3, maxC = 17) {
  const out = []; let cur = [];
  const flush = () => { if (cur.length) out.push({ text: cur.map(w => w.text).join(' '), s: cur[0].start, e: cur[cur.length - 1].end }); cur = []; };
  for (const w of words) {
    const len = cur.map(x => x.text).join(' ').length + w.text.length + 1;
    if (cur.length >= maxW || len > maxC) flush();
    cur.push(w);
    if (/[.,:;!?…"]$/.test(w.text)) flush();
  }
  flush();
  for (let i = 0; i < out.length; i++) out[i].e2 = i + 1 < out.length ? Math.min(out[i + 1].s, out[i].e + .5) : out[i].e + .6;
  return out;
}
export function drawSubs(chunks, t, y = 1430) {
  const c = chunks.find(c => t >= c.s - .04 && t < c.e2); if (!c) return;
  const p = eBack(pr(t, c.s - .04, c.s + .1));
  ctx.save(); ctx.translate(W / 2, y); ctx.scale(.85 + .15 * p, .85 + .15 * p);
  txt(c.text, 0, 0, 66, { stroke: 12, strokeColor: '#1a1a22' });
  ctx.restore();
}
// mascota de Ni Rojo Ni Azul: cabeza redonda mitad roja / mitad azul (centro x,y; radio r)
export function nrnaHead(x, y, r, smile = 1) {
  const k = r / 190; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 190, 0, Math.PI * 2); ctx.clip(); ctx.fillStyle = '#E8262E'; ctx.fillRect(-200, -200, 200, 400); ctx.fillStyle = '#2F6BFF'; ctx.fillRect(0, -200, 200, 400); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(-6, -200, 12, 400); ctx.restore();
  ctx.lineWidth = 12; ctx.strokeStyle = '#141414'; ctx.beginPath(); ctx.arc(0, 0, 190, 0, Math.PI * 2); ctx.stroke();
  for (const sx of [-1, 1]) { ctx.fillStyle = '#fff'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(sx * 62, -25, 40, 50, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#141414'; ctx.beginPath(); ctx.arc(sx * 62 + 10, -16, 20, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(sx * 62 + 17, -25, 7, 0, Math.PI * 2); ctx.fill(); }
  ctx.lineCap = 'round'; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(-108, -92); ctx.lineTo(-28, -80); ctx.moveTo(28, -80); ctx.lineTo(108, -98); ctx.stroke();
  ctx.fillStyle = '#6e1410'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-55, 60); ctx.bezierCurveTo(-25, 60 + 48 * smile, 35, 60 + 48 * smile, 62, 55); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
export function watermark(t) {
  if (S.brand === '') return;
  ctx.save(); ctx.globalAlpha = .7;
  const x = S.mascot ? W - 135 : W - 70, y = 420;
  if (S.mascot) nrnaHead(x, y, 30); else {
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(x - 26, y - 26, 52, 52, 14); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + 15, y - 15, 4, 0, Math.PI * 2); ctx.fill(); }
  txt(S.brand || '@SOYBALBA', x, y + 50, 24, { weight: 800, shadow: true });
  ctx.restore();
}
// nube de polvo (aparición/derrape) en coordenadas de pantalla
export function puff(x, y, t, t0, size = 1, color = '#f1e6cf') {
  const p = pr(t, t0, t0 + .55); if (p <= 0 || p >= 1) return;
  ctx.save(); ctx.globalAlpha = (1 - p) * .95;
  for (let k = 0; k < 9; k++) {
    const a = k / 9 * Math.PI * 2 + hash(k + t0) , d = eOut(p) * 90 * size, r = (36 + 26 * hash(k * 7 + t0)) * size * (1 - p * .4);
    const g = ctx.createRadialGradient(x + Math.cos(a) * d, y + Math.sin(a) * d * .55, 2, x + Math.cos(a) * d, y + Math.sin(a) * d * .55, r);
    g.addColorStop(0, color); g.addColorStop(1, 'rgba(241,230,207,0)'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * .55, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
// flecha roja que apunta (como las del vídeo de referencia)
export function arrowDown(x, y, s, t, t0) {
  const p = eBack(pr(t, t0, t0 + .3)); if (p <= 0) return;
  const bob = Math.sin((t - t0) * 9) * 12;
  ctx.save(); ctx.translate(x, y + bob - (1 - p) * 80); ctx.scale(s * p, s * p);
  ctx.fillStyle = '#ff2a1f'; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-18, -120); ctx.lineTo(18, -120); ctx.lineTo(18, -10); ctx.lineTo(48, -10); ctx.lineTo(0, 50); ctx.lineTo(-48, -10); ctx.lineTo(-18, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// tarjeta-póster (mapa, indicador…) que entra con rebote
export function card(t, t0, t1, x, y, w, h, title, drawInner) {
  const pin = eBack(pr(t, t0, t0 + .4)), pout = pr(t, t1 - .25, t1); if (pin <= 0 || pout >= 1) return;
  const s = pin * (1 - eIn(pout));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(-.02);
  ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
  ctx.fillStyle = '#f4efe2'; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.strokeRect(-w / 2, -h / 2, w, h);
  if (title) txt(title, 0, -h / 2 + 55, 54, { color: INK, shadow: false });
  ctx.save(); ctx.beginPath(); ctx.rect(-w / 2 + 24, -h / 2 + (title ? 100 : 24), w - 48, h - (title ? 124 : 48)); ctx.clip();
  drawInner(-w / 2 + 24, -h / 2 + (title ? 100 : 24), w - 48, h - (title ? 124 : 48), t - t0);
  ctx.restore(); ctx.restore();
}
// globo de pensamiento con contenido
export function thought(t, t0, t1, x, y, r, drawInner) {
  const pin = eBack(pr(t, t0, t0 + .4)), pout = pr(t, t1 - .2, t1); if (pin <= 0 || pout >= 1) return;
  const s = pin * (1 - pout);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [dx, dy, rr] of [[-r * .55, r * 1.25, 34], [-r * .75, r * 1.55, 22], [-r * .9, r * 1.8, 14]]) { ctx.beginPath(); ctx.arc(dx, dy, rr, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * 1.1, 0, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.save(); ctx.clip(); drawInner(-r, -r * 1.1, r * 2, r * 2.2, t - t0); ctx.restore();
  ctx.lineWidth = 9; ctx.strokeStyle = INK; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 1.1, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
}
export function vignette(a = .35) {
  const g = ctx.createRadialGradient(W / 2, H / 2, H * .3, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
export function flash(t, t0, d = .18, color = '255,255,255') { const p = pr(t, t0, t0 + d); if (p <= 0 || p >= 1) return; ctx.fillStyle = `rgba(${color},${(1 - p) * .85})`; ctx.fillRect(0, 0, W, H); }
export function speedLines(t, a = .6, cx = W / 2, cy = H / 2) {
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#fff';
  for (let i = 0; i < 40; i++) {
    const ang = hash(i) * Math.PI * 2, ph = (t * 3 + hash(i * 3)) % 1, r0 = 500 + ph * 700, len = 120 + hash(i * 5) * 260;
    ctx.lineWidth = 3 + hash(i * 7) * 5; ctx.beginPath(); ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0); ctx.lineTo(cx + Math.cos(ang) * (r0 + len), cy + Math.sin(ang) * (r0 + len)); ctx.stroke();
  }
  ctx.restore();
}
export function endCard(t, t0) {
  const p = pr(t, t0, t0 + .5); if (p <= 0) return;
  ctx.fillStyle = `rgba(8,10,20,${.72 * p})`; ctx.fillRect(0, 0, W, H);
  const s = eBack(pr(t, t0 + .1, t0 + .5)); const pulse = 1 + Math.sin((t - t0) * 6) * .04;
  if (S.mascot) { ctx.save(); ctx.translate(W / 2, H / 2 - 80); ctx.scale(s * pulse, s * pulse); nrnaHead(0, 0, 120); ctx.restore(); }
  else { ctx.save(); ctx.translate(W / 2, H / 2 - 60); ctx.scale(s * pulse, s * pulse);
  const g = ctx.createLinearGradient(-90, 90, 90, -90); g.addColorStop(0, '#ffb000'); g.addColorStop(.5, '#ff2a6d'); g.addColorStop(1, '#8a3cff');
  ctx.lineWidth = 18; ctx.strokeStyle = g; ctx.beginPath(); ctx.roundRect(-90, -90, 180, 180, 50); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.stroke(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(52, -52, 11, 0, Math.PI * 2); ctx.fill();
  ctx.restore(); }
  ctx.globalAlpha = p; if (S.brand !== '') txt(S.brand || '@SOYBALBA', W / 2, H / 2 + 110, 64); txt(S.endText || 'SÍGUEME PARA MÁS', W / 2, H / 2 + 190, 40, { color: '#ffd21f' }); ctx.globalAlpha = 1;
}

// ---------- bucle ----------
export const S = { shots: [], chunks: [], dur: 0, words: [] };
export function wordT(re, n = 0) { // tiempo de inicio de la n-ésima palabra que encaja
  let k = 0; for (const w of S.words) if (re.test(w.text)) { if (k === n) return w.start; k++; }
  throw new Error('palabra no encontrada ' + re);
}
export function renderFrame(t) {
  let shot = S.shots[0];
  for (const s of S.shots) if (t >= s.t0) shot = s;
  const lt = t - shot.t0, dur = shot.t1 - shot.t0;
  const sub = shot.blur || 1;
  for (let k = 0; k < sub; k++) {
    const tt = t - (sub > 1 ? k / sub * (1 / 30) * .9 : 0);
    shot.update(tt - shot.t0, (tt - shot.t0) / dur, tt);
    for (const a of shot.scene.userData.actors) a.face(camera);
    renderer.render(shot.scene, camera);
    ctx.globalAlpha = k === 0 ? 1 : 1 / (k + 1);
    ctx.drawImage(glc, 0, 0);
  }
  ctx.globalAlpha = 1;
  if (shot.overlay) shot.overlay(lt, lt / dur, t);
  vignette(.28);
  // transición: pequeño "whip" al entrar en cada plano
  if (shot.whip !== false && lt < .12 && shot !== S.shots[0]) { ctx.fillStyle = `rgba(255,255,255,${(1 - lt / .12) * .25})`; ctx.fillRect(0, 0, W, H); }
  if (S.fx) proFx(t, shot, lt);
  if (S.post) S.post(t);
  watermark(t);
  if (S.fx) { progressBar(t); drawSubsPro(S.words, t); } else drawSubs(S.chunks, t);
}
// ---------- edición "pro" (S.fx = true): punch-in en cada corte, transiciones variadas, golpes de cámara, barra de progreso ----------
const tmpC = document.createElement('canvas'); tmpC.width = W; tmpC.height = H; const tmp = tmpC.getContext('2d');
function proFx(t, shot, lt) {
  const i = S.shots.indexOf(shot);
  let z = 1 + .14 * (1 - eOut(pr(lt, 0, .22)));                 // punch-in al entrar
  z += .035 * pr(lt, 0, 3);                                      // zoom lento continuo
  let sx = 0, sy = 0, rot = 0;
  for (const [ht, k] of (S.hits || [])) { const q = t - ht; if (q >= 0 && q < .35) { const a = (1 - q / .35) * k; sx += Math.sin(q * 90) * 26 * a; sy += Math.cos(q * 77) * 20 * a; z += .06 * a * (1 - q / .35); rot += Math.sin(q * 60) * .015 * a; } }
  const kind = i % 3; const tr = i > 0 && lt < .16 ? 1 - lt / .16 : 0;
  if (kind === 0 && tr) sx += tr * 160;                          // whip lateral
  if (z === 1 && !sx && !sy && !rot && !tr) return;
  tmp.clearRect(0, 0, W, H); tmp.drawImage(out, 0, 0);
  ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.translate(W / 2 + sx, H / 2 + sy); ctx.rotate(rot); ctx.scale(z, z);
  if (kind === 0 && tr) { for (let k = 3; k >= 1; k--) { ctx.globalAlpha = .25; ctx.drawImage(tmpC, -W / 2 - k * 40 * tr, -H / 2); } ctx.globalAlpha = 1; }
  ctx.drawImage(tmpC, -W / 2, -H / 2); ctx.restore();
  if (kind === 1 && tr) { ctx.fillStyle = `rgba(255,255,255,${tr * .6})`; ctx.fillRect(0, 0, W, H); }
  if (kind === 2 && tr) { tmp.clearRect(0, 0, W, H); tmp.drawImage(out, 0, 0); for (let b = 0; b < 14; b++) { const y0 = hash(b + i * 13) * H, hh = 20 + hash(b * 7 + i) * 90, dx = (hash(b * 3 + i) - .5) * 180 * tr; ctx.drawImage(tmpC, 0, y0, W, hh, dx, y0, W, hh); }
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = .35 * tr; ctx.drawImage(tmpC, 12 * tr, 0); ctx.restore(); }
}
function progressBar(t) { ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.fillRect(0, 0, W, 12); ctx.fillStyle = '#ffd21f'; ctx.fillRect(0, 0, W * clamp(t / S.dur), 12); }
// subtítulos palabra a palabra: grandes, la palabra que suena en amarillo y con rebote; palabras clave en su color
export function drawSubsPro(words, t, y = 1420) {
  let i = words.findIndex(w => t >= w.start - .03 && t < w.end + .25); if (i < 0) return;
  // grupo de hasta 2 palabras que empieza en par
  const grp = []; let s = i; while (s > 0 && i - s < 1 && !/[.,:;!?…]$/.test(words[s - 1].text) && (i - s + 1) % 2 === 0) s--;
  grp.push(words[s]); if (s + 1 < words.length && !/[.,:;!?…]$/.test(words[s].text) && words[s + 1].start - words[s].end < .3) grp.push(words[s + 1]);
  if (!grp.includes(words[i])) { grp.length = 0; grp.push(words[i]); }
  const clean = w => w.text.replace(/[¡!¿?.,:;…"]/g, '').toUpperCase();
  const size = 104; ctx.save(); ctx.font = `900 ${size}px Baloo`;
  const parts = grp.map(clean), widths = parts.map(p => ctx.measureText(p).width), gap = 26, tot = widths.reduce((a, b) => a + b, 0) + gap * (parts.length - 1);
  let x = W / 2 - tot / 2;
  grp.forEach((w, k) => {
    const on = w === words[i], p = eBack(pr(t, w.start - .03, w.start + .09));
    const kc = (S.keyColor && S.keyColor(parts[k])) || null;
    const col = on ? (kc || '#ffd21f') : (t < w.start ? 'rgba(255,255,255,.0)' : '#ffffff');
    const sc = on ? .7 + .3 * p : 1;
    ctx.save(); ctx.translate(x + widths[k] / 2, y); ctx.scale(sc, sc); ctx.rotate(on ? (hash(words.indexOf(w)) - .5) * .08 : 0);
    if (t >= w.start - .03) txt(parts[k], 0, 0, size, { stroke: 18, strokeColor: '#111', color: col, weight: 900 });
    ctx.restore(); x += widths[k] + gap;
  });
  ctx.restore();
}
// emoji que salta en pantalla
export function emojiPop(t, t0, e, x, y, size = 150, d = 1.1) { size *= 1.5;
  const q = t - t0; if (q < 0 || q > d) return; const p = eBack(pr(q, 0, .25)), o = 1 - pr(q, d - .2, d);
  ctx.save(); ctx.globalAlpha = o; ctx.translate(x, y - q * 40); ctx.rotate(Math.sin(q * 8) * .12); ctx.scale(p, p); ctx.font = `${size}px "Noto Color Emoji"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(e, 0, 0); ctx.restore();
}
// lista de SFX a partir de los planos
export function sfxList() { const l = []; if (S.fx) S.shots.forEach((s, i) => { if (i && !s.noWhoosh) l.push({ n: 'whoosh', t: s.t0 - .05, v: .3 }); }); for (const [ht, k] of (S.hits || [])) l.push({ n: 'thud', t: ht, v: .45 * k }); for (const s of S.shots) { if (s.sfx) for (const e of s.sfx) l.push({ n: e[1], t: s.t0 + e[0], v: e[2] ?? 1 }); } return l; }
window.renderFrame = renderFrame; window.sfxList = sfxList;

// ---------- helpers de movimiento ----------
export const walkPhase = (t, speed = 1.6) => t * speed;
export const talkMouth = (t, on = true) => on ? clamp(.5 + .5 * Math.sin(t * 22) * Math.sin(t * 9.7)) : 0;
export const blinkAt = (t, seed = 0) => { const ph = (t + seed * 1.7) % 3.1; return ph < .12 ? Math.sin(ph / .12 * Math.PI) : 0; };
