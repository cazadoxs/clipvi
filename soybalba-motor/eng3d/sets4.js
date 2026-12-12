// Decorados de la tanda 12-dic: aeropuerto, Parlament/Ciutadella, pueblo, fondo del mar, laboratorio, sorteo de Navidad.
// Regla de consistencia: cada objeto (avión, medusa, bombo, décimo, billetes) se construye con UNA función y se reutiliza.
import { THREE, mat, box, rbox, cyl, sph, torus, group, plane, ground, canvasTex, texMat, newScene, cloudSprite, hash, INK } from './core.js';
import { tex, tree } from './sets.js';
import { planta, reloj, estanteria, juntaSet } from './sets3.js';

// ---------- objetos ----------
export function avion(p, x, y, z, s = 1, livery = '#2f5fa8') {
  const g = group(p, x, y, z); g.scale.setScalar(s);
  const f = cyl(g, .55, .55, 6, '#f4f4f6', 0, 0, 0); f.rotation.z = Math.PI / 2;
  const n = sph(g, .55, '#f4f4f6', 3, 0, 0); n.scale.set(1.4, 1, 1);
  const tl = cyl(g, .55, .15, 1.6, '#f4f4f6', -3.8, .15, 0); tl.rotation.z = Math.PI / 2;
  box(g, 1.4, .08, 7.5, '#dfe3ea', .2, -.15, 0); box(g, .7, .06, 2.4, '#dfe3ea', -4.2, .3, 0);
  const fin = box(g, 1.1, 1.4, .1, livery, -4.1, .95, 0); fin.rotation.z = -.35;
  box(g, 5.6, .14, 1.12, livery, 0, -.05, 0);
  for (let i = 0; i < 12; i++) { box(g, .14, .16, 1.13, '#27303f', -2.4 + i * .42, .2, 0); }
  box(g, .3, .25, 1.13, '#27303f', 3.45, .2, 0);
  for (const zz of [-1.7, 1.7]) { const e = cyl(g, .28, .28, .9, '#c9ced8', .4, -.45, zz); e.rotation.z = Math.PI / 2; }
  for (const [xx, zz] of [[2.4, 0], [-.2, -.9], [-.2, .9]]) { cyl(g, .03, .03, .5, '#444', xx, -.75, zz); const w = cyl(g, .16, .16, .14, '#222', xx, -1.0, zz); w.rotation.x = Math.PI / 2; }
  return g;
}
export function maleta(p, x, y, z, c = '#c8102e', s = 1) { const g = group(p, x, y, z); g.scale.setScalar(s); rbox(g, .5, .7, .25, c, 0, .4, 0); box(g, .03, .25, .03, '#333', -.12, .87, 0); box(g, .03, .25, .03, '#333', .12, .87, 0); box(g, .27, .03, .03, '#333', 0, 1.0, 0); for (const dx of [-.18, .18]) sph(g, .04, '#222', dx, .04, 0); return g; }
function camara(p, x, z, rot = 0) { const g = group(p, x, 0, z); g.rotation.y = rot; for (let i = 0; i < 3; i++) { const l = cyl(g, .02, .02, 1.5, '#222', Math.cos(i * 2.1) * .25, .7, Math.sin(i * 2.1) * .25); l.rotation.z = Math.cos(i * 2.1) * .17; l.rotation.x = -Math.sin(i * 2.1) * .17; } rbox(g, .3, .3, .55, '#2b2b33', 0, 1.55, 0); const lens = cyl(g, .1, .12, .2, '#111', 0, 1.55, .35); lens.rotation.x = Math.PI / 2; sph(g, .04, '#e0141b', .1, 1.72, 0, { e: '#ff2020', ei: 1 }); return g; }
function farola(p, x, z) { cyl(p, .06, .08, 3, '#2b2f38', x, 1.5, z); sph(p, .2, '#fff3c0', x, 3.1, z, { e: '#ffe08a', ei: .8 }); }
export function bancoParque(p, x, z, rot = 0) { const g = group(p, x, 0, z); g.rotation.y = rot; for (let i = 0; i < 3; i++) box(g, 1.6, .05, .12, '#8b5e3c', 0, .45, -.15 + i * .15); for (let i = 0; i < 2; i++) box(g, 1.6, .12, .04, '#8b5e3c', 0, .7 + i * .16, -.27); for (const dx of [-.7, .7]) box(g, .06, .45, .45, '#2b2f38', dx, .22, 0); return g; }

// ---------- aeropuerto (llegadas) ----------
const boardTex = () => canvasTex(768, 512, (g, w, h) => {
  g.fillStyle = '#11151f'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd21f'; g.font = '56px Lilita'; g.textBaseline = 'middle'; g.fillText('LLEGADAS · ARRIBADES', 30, 50);
  const rows = [['10:05', 'BRUSELAS', 'ATERRIZADO', '#4cd964'], ['10:20', 'PARÍS', 'EN HORA', '#fff'], ['10:35', 'LONDRES', 'RETRASADO', '#ff9f0a'], ['10:50', 'ROMA', 'EN HORA', '#fff'], ['11:10', 'ÁMSTERDAM', 'EN HORA', '#fff']];
  rows.forEach(([hh, c, st, col], i) => { const y = 135 + i * 78; g.fillStyle = i ? '#1d2433' : '#24324a'; g.fillRect(16, y - 32, w - 32, 66); g.font = '40px Lilita'; g.fillStyle = '#fff'; g.fillText(hh, 30, y); g.fillText(c, 160, y); g.fillStyle = col; g.fillText(st, 470, y); });
});
export function aeropuertoSet() {
  const s = newScene({ skyTop: '#5f9ee6', skyBot: '#dcecff', clouds: true, fog: false, sun: 2.0, hemi: 1.8, sunPos: [6, 14, 10], shadowR: 12 });
  ground(s, 200, '#8a8f98');
  const fl = plane(s, 18, 12, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#e6e2da'; g.fillRect(0, 0, w, h); g.strokeStyle = '#cfc9bd'; g.lineWidth = 4; for (let i = 0; i <= w; i += 64) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [6, 4])), 0, .01, 1); fl.rotation.x = -Math.PI / 2;
  // pista con línea amarilla detrás del cristal
  const rw = plane(s, 120, 10, texMat(canvasTex(512, 64, (g, w, h) => { g.fillStyle = '#4a4f5c'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd21f'; for (let x = 0; x < w; x += 48) g.fillRect(x, h / 2 - 3, 28, 6); })), 0, .02, -16); rw.rotation.x = -Math.PI / 2;
  // pared trasera con gran ventanal (hueco entre x=-3.5 y 5.5)
  const WC = '#f1ede4'; box(s, 4.5, 5, .3, WC, -5.75, 2.5, -5); box(s, 2.5, 5, .3, WC, 6.75, 2.5, -5); box(s, 9, .6, .3, WC, 1, .3, -5); box(s, 9, 1.4, .3, WC, 1, 4.3, -5);
  for (let i = 0; i <= 6; i++) box(s, .08, 3, .08, '#8a93a3', -3.5 + i * 1.5, 2.1, -5);
  const glass = plane(s, 9, 3, new THREE.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: .12, roughness: .05 }), 1, 2.1, -4.98);
  plane(s, 3.4, 2.2, texMat(boardTex(), { e: '#ffffff', ei: .55 }), -5.7, 2.6, -4.83); rbox(s, 3.6, 2.4, .1, '#2b2f38', -5.7, 2.6, -4.9);
  plane(s, 3.0, .6, texMat(tex.sign('LLEGADAS ✈', '#1d4f91', '#fff', 1024, 200, 110), { e: '#ffffff', ei: .3 }), 1, 4.1, -4.83);
  // barrera con cinta y público/prensa
  for (let i = 0; i < 7; i++) { cyl(s, .05, .05, .95, '#c9ced8', -4.5 + i * 1.5, .48, -.4); cyl(s, .15, .18, .05, '#555', -4.5 + i * 1.5, .03, -.4); if (i < 6) box(s, 1.45, .06, .02, '#c8102e', -3.75 + i * 1.5, .9, -.4); }
  camara(s, -3.6, .6, -.4); camara(s, -5.2, 1.2, .3); camara(s, 6.4, 2.6, -.5);
  maleta(s, 4.8, 0, -2.6, '#2f5fa8'); maleta(s, -4.7, 0, -2.4, '#e2a82b', .9);
  for (const x of [-7, 7.5]) planta(s, x, 0, -4.2, 1.3);
  for (let i = 0; i < 3; i++) { rbox(s, 1.6, .1, .5, '#3d4a5e', -6 + i * 0, .45, 1.6 + i * .9); }
  s.userData.avion = avion(s, 2, 1.0, -16, 1.05);
  s.userData.glass = glass;
  return s;
}

// ---------- Parlament en el parque de la Ciutadella ----------
export function parlamentSet() {
  const s = newScene({ skyTop: '#4f8fe0', skyBot: '#d7ebff', clouds: true, fog: true, fogNear: 40, fogFar: 120, sun: 2.4, hemi: 1.6, sunPos: [10, 20, 14], shadowR: 18 });
  ground(s, 200, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#6bb04f'; g.fillRect(0, 0, w, h); for (let i = 0; i < 500; i++) { g.fillStyle = hash(i) > .5 ? '#5fa045' : '#78bd5b'; g.fillRect(hash(i * 3) * w, hash(i * 7) * h, 4, 8); } }, [30, 30])));
  const path = plane(s, 7, 30, '#e3d2ad', 0, .015, 4); path.rotation.x = -Math.PI / 2;
  // edificio neoclásico
  const B = group(s, 0, 0, -9); const C = '#efe2c6';
  box(B, 18, 7, 4, C, 0, 3.5, -1); box(B, 18.4, .5, 4.4, '#e0d0ae', 0, 7.1, -1);
  for (let i = 0; i < 4; i++) box(B, 9 - i * .6, .3, 1.6 - i * .2, '#d8c8a6', 0, .15 + i * .3, 1.9 - i * .2);
  box(B, 10, .8, 2.4, C, 0, 6.6, 1.2);
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 10.4, 3), mat(C)); ped.rotation.z = Math.PI / 2; ped.rotation.x = Math.PI / 2; ped.scale.set(1, 1, .45); ped.position.set(0, 7.5, 1.2); ped.castShadow = true; B.add(ped);
  for (let i = 0; i < 6; i++) { cyl(B, .32, .36, 5.2, '#f6ecd6', -4 + i * 1.6, 3.8, 2.1); box(B, .8, .2, .8, '#e0d0ae', -4 + i * 1.6, 6.45, 2.1); }
  for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const x = (i < 3 ? -8 + i * 1.4 : 5.2 + (i - 3) * 1.4); rbox(B, .8, 1.5, .1, '#7fa6c9', x, 2.2 + r * 2.6, 1.02); }
  rbox(B, 2.2, 3.4, .15, '#5a3b26', 0, 2.0, 1.0);
  plane(B, 5, .7, texMat(tex.sign('PARLAMENT', '#efe2c6', '#5a3b26', 1024, 140, 100)), 0, 6.6, 2.42);
  // alfombra roja hasta la puerta
  const rug = plane(s, 2, 12, '#b3121d', 0, .03, -1.5); rug.rotation.x = -Math.PI / 2; s.userData.rug = rug;
  for (let i = 0; i < 5; i++) { for (const sx of [-1.4, 1.4]) { cyl(s, .05, .05, .95, '#d4af37', sx, .48, -5.5 + i * 2.4, { m: .6, r: .3 }); } }
  // árboles y farolas del parque
  for (let i = 0; i < 12; i++) { const side = i % 2 ? 1 : -1; tree(s, side * (8 + hash(i) * 6), -4 + Math.floor(i / 2) * 3.5, 1.2 + hash(i * 3) * .4); }
  for (let i = 0; i < 4; i++) { farola(s, -3.8, -2 + i * 4); if (i < 2) farola(s, 3.8, -2 + i * 4); }
  // fuente
  const F = group(s, -9, 0, 6); cyl(F, 2.2, 2.4, .5, '#d8c8a6', 0, .25, 0); const wtr = cyl(F, 2.0, 2.0, .05, '#5fb6e6', 0, .48, 0, { e: '#2a8acc', ei: .25 }); cyl(F, .3, .4, 1.6, '#d8c8a6', 0, .8, 0); cyl(F, .9, .4, .3, '#d8c8a6', 0, 1.6, 0);
  s.userData.jets = []; for (let i = 0; i < 6; i++) { const j = sph(F, .12, '#bfe6ff', 0, 1.9, 0, { op: .7 }); s.userData.jets.push(j); }
  // escenario del acto
  const ST = group(s, 6.5, 0, 3); rbox(ST, 4, .6, 2.4, '#2b2f38', 0, .3, 0); box(ST, 4, 2.4, .1, '#1d4f91', 0, 1.8, -1.15);
  rbox(ST, .5, .8, .35, "#5a3b26", -.6, 1.0, .3); cyl(ST, .015, .015, .35, "#222", -.6, 1.55, .35); sph(ST, .05, "#222", -.6, 1.74, .38);
  s.userData.stage = ST;
  for (let i = 0; i < 4; i++) cloudSprite(s, -30 + i * 20, 22 + hash(i) * 6, -60, 22, .9);
  s.userData.life = (t) => s.userData.jets.forEach((j, i) => { const a = i / 6 * Math.PI * 2, q = (t * .8 + i / 6) % 1; j.position.set(Math.cos(a) * q * 1.2, 1.9 + Math.sin(q * Math.PI) * .9, Math.sin(a) * q * 1.2); });
  return s;
}

// ---------- pueblo (Amer) ----------
export function puebloSet() {
  const s = newScene({ skyTop: '#ffb36b', skyBot: '#ffe2b8', clouds: true, fog: true, fogColor: '#ffe2b8', fogNear: 30, fogFar: 90, sun: 2.2, sunColor: '#ffd9a0', hemi: 1.5, sunPos: [-14, 10, 12], shadowR: 16 });
  ground(s, 200, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c9b48a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(90,60,30,${hash(i) * .15})`; g.fillRect(hash(i * 3) * w, hash(i * 7) * h, 10, 6); } }, [30, 30])));
  const cols = ['#f2d9b0', '#e9c49a', '#f5e6c8', '#ddb88d', '#efd2a8'];
  const casa = (x, z, w, h, rot) => { const g = group(s, x, 0, z); g.rotation.y = rot; box(g, w, h, 3, cols[Math.floor(hash(x * 7 + z) * 5)], 0, h / 2, 0); const r = new THREE.Mesh(new THREE.CylinderGeometry(.01, w * .72, 1.4, 4), mat('#b5532e', { flat: true })); r.rotation.y = Math.PI / 4; r.scale.z = .75; r.position.y = h + .7; r.castShadow = true; g.add(r); for (let i = 0; i < Math.floor(w / 1.4); i++) { box(g, .6, .8, .05, '#3a5f7a', -w / 2 + .9 + i * 1.4, h * .62, 1.52); box(g, .74, .06, .2, '#7a4a2a', -w / 2 + .9 + i * 1.4, h * .62 - .45, 1.55); } rbox(g, .9, 1.8, .06, '#6b3f22', w / 2 - .9, .9, 1.52); };
  [[-7, -6, 4.2, 5, .1], [-2.5, -8, 4, 6, 0], [2.5, -7.5, 4.4, 5.2, -.05], [7.5, -6, 4, 4.6, -.15], [-9, 1, 4, 5, Math.PI / 2], [9.5, 1, 4.4, 5.4, -Math.PI / 2]].forEach(a => casa(...a));
  const ch = group(s, 0, 0, -13); box(ch, 3, 11, 3, '#d9c39a', 0, 5.5, 0); const sp = new THREE.Mesh(new THREE.ConeGeometry(2.2, 3, 4), mat('#8a3a22', { flat: true })); sp.position.y = 12.5; sp.rotation.y = Math.PI / 4; ch.add(sp); const bell = cyl(ch, .5, .5, .2, '#ffffff', 0, 8.5, 1.52); bell.rotation.x = Math.PI / 2; box(ch, .9, 1.4, .1, '#3a2a1a', 0, 9.8, 1.52);
  plane(s, 3, .8, texMat(tex.sign('AMER', '#1c6b40', '#fff', 512, 140, 100)), -4.6, 2.2, -1.5).rotation.y = .5; cyl(s, .05, .05, 2, '#555', -4.6, 1, -1.55);
  for (let i = 0; i < 6; i++) { const h = new THREE.Mesh(new THREE.SphereGeometry(18, 16, 8), mat(i % 2 ? '#7aa05a' : '#6a9450', { flat: true })); h.scale.y = .35; h.position.set(-60 + i * 24, -2, -60); s.add(h); }
  planta(s, 3, 0, -1, 1.2); planta(s, -2, 0, -2, 1); bancoParque(s, 5.5, -2.5, -.3);
  return s;
}

// ---------- sala de tribunal (reutiliza la sala de la Junta: misma mesa, mazo y estanterías) ----------
export function tribunalSet(name) { const s = juntaSet(name); s.userData.urna.visible = false; s.userData.pile.visible = false; return s; }

// ---------- fondo del mar ----------
export function medusa(p, x, y, z, s = 1) {
  const g = group(p, x, y, z); g.scale.setScalar(s);
  const bellM = new THREE.MeshStandardMaterial({ color: '#ffd6df', transparent: true, opacity: .55, roughness: .2, emissive: '#ff8fb0', emissiveIntensity: .35, side: THREE.DoubleSide, depthWrite: false });
  const bell = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI * .55), bellM); g.add(bell);
  const gut = sph(g, .38, '#e0262f', 0, .25, 0, { e: '#c8102e', ei: .5 }); gut.scale.set(1, 1.2, 1);
  const rim = torus(g, .95, .05, '#ffb3c6', 0, .17, 0, { e: '#ff8fb0', ei: .6 }); rim.rotation.x = Math.PI / 2;
  const tents = []; for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; const tg = group(g, Math.cos(a) * .9, .15, Math.sin(a) * .9); const segs = []; let par = tg; for (let k = 0; k < 4; k++) { const sg = group(par, 0, k ? -.38 : 0, 0); cyl(sg, .018, .014, .38, '#fff1f5', 0, -.19, 0, { e: '#ffd6e2', ei: .5 }); segs.push(sg); par = sg; } tents.push({ segs, a }); }
  g.userData.anim = (t) => { const q = Math.sin(t * 3.2); bell.scale.set(1 + q * .08, 1 - q * .12, 1 + q * .08); gut.position.y = .25 - q * .04; tents.forEach(({ segs, a }, i) => segs.forEach((sg, k) => { sg.rotation.x = Math.sin(t * 2.6 - k * .9 + i) * .18 + (k ? .05 : 0); sg.rotation.z = Math.cos(a) * .1 * (1 + q); })); };
  return g;
}
export function polipos(p, x, y, z, n = 7, s = 1) {
  const g = group(p, x, y, z); g.scale.setScalar(s); const list = [];
  for (let i = 0; i < n; i++) { const pg = group(g, (hash(i) - .5) * 1.2, 0, (hash(i * 3) - .5) * .8); const h = .5 + hash(i * 5) * .4; cyl(pg, .035, .05, h, '#f0c7a0', 0, h / 2, 0); const hd = sph(pg, .1, '#ff9e8a', 0, h + .05, 0, { e: '#ff6a5a', ei: .3 }); hd.scale.y = 1.3; for (let k = 0; k < 8; k++) { const tt = cyl(pg, .008, .008, .18, '#fff1f5', Math.cos(k * .8) * .09, h + .16, Math.sin(k * .8) * .09); tt.rotation.z = Math.cos(k * .8) * .7; tt.rotation.x = -Math.sin(k * .8) * .7; } list.push(pg); }
  g.userData.list = list; return g;
}
export function marSet() {
  const s = newScene({ skyTop: '#06294f', skyBot: '#1c86c0', clouds: false, fog: true, fogColor: '#13689c', fogNear: 4, fogFar: 32, sun: 1.8, sunColor: '#cfefff', hemi: 1.4, hemiSky: '#9fe0ff', hemiGround: '#2a5a6a', sunPos: [2, 20, 4], shadowR: 10 });
  ground(s, 200, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d6c08a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 700; i++) { g.fillStyle = hash(i) > .5 ? '#c8b07a' : '#e4d29e'; g.fillRect(hash(i * 3) * w, hash(i * 7) * h, 3, 3); } }, [40, 40])));
  for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(.6 + hash(i) * 1.6), mat(i % 3 ? '#6d7f86' : '#5a6b72', { flat: true })); r.position.set((hash(i * 3) - .5) * 26, .2, -4 - hash(i * 5) * 14); r.scale.y = .6; r.castShadow = true; s.add(r); }
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.1), mat('#7a8a8f', { flat: true })); rock.position.set(1.8, .2, -1.2); rock.scale.set(1.3, .55, 1); rock.castShadow = true; rock.receiveShadow = true; s.add(rock);
  s.userData.polyps = polipos(s, 1.8, .75, -1.2, 7, 1);
  s.userData.weeds = []; for (let i = 0; i < 22; i++) { const wg = group(s, (hash(i * 11) - .5) * 18, 0, -1 - hash(i * 13) * 10); const segs = []; let par = wg; const n = 4 + Math.floor(hash(i) * 4); for (let k = 0; k < n; k++) { const sg = group(par, 0, k ? .45 : 0, 0); const c = cyl(sg, .04, .07, .5, i % 2 ? '#2f9a5a' : '#46b36a', 0, .25, 0); segs.push(sg); par = sg; } s.userData.weeds.push(segs); }
  for (let i = 0; i < 8; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.25, .6, 6), mat(['#ff7a5a', '#ffb347', '#d46bd4'][i % 3], { flat: true })); c.position.set(-4 + hash(i * 17) * 8, .3, -1.5 - hash(i * 19) * 4); c.castShadow = true; s.add(c); }
  const rayM = new THREE.MeshBasicMaterial({ color: '#dff6ff', transparent: true, opacity: .09, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
  s.userData.rays = []; for (let i = 0; i < 7; i++) { const r = new THREE.Mesh(new THREE.PlaneGeometry(1.2 + hash(i) * 1.5, 22), rayM); r.position.set(-8 + i * 2.8, 9, -6 - hash(i * 3) * 4); r.rotation.z = .25; s.add(r); s.userData.rays.push(r); }
  s.userData.bubbles = []; for (let i = 0; i < 40; i++) { const b = sph(s, .04 + hash(i) * .06, '#e8faff', 0, 0, 0, { op: .55, e: '#bfefff', ei: .4 }); b.userData.o = [(hash(i * 3) - .5) * 10, hash(i * 7) * 8, -1 - hash(i * 9) * 8]; s.userData.bubbles.push(b); }
  s.userData.jelly = medusa(s, 0, 2.2, 0, .6);
  s.userData.life = (t) => {
    s.userData.weeds.forEach((segs, i) => segs.forEach((sg, k) => { sg.rotation.z = Math.sin(t * 1.4 + i + k * .6) * .16; sg.rotation.x = Math.cos(t * 1.1 + i * 2 + k * .5) * .08; }));
    s.userData.bubbles.forEach((b) => { const [x, y, z] = b.userData.o; b.position.set(x + Math.sin(t * 2 + y) * .15, (y + t * .9) % 9, z); });
    s.userData.rays.forEach((r, i) => { r.material.opacity = .07 + Math.sin(t * .8 + i) * .03; });
    s.userData.polyps.userData.list.forEach((pg, i) => { pg.rotation.z = Math.sin(t * 1.6 + i) * .12; });
  };
  return s;
}

// ---------- laboratorio ----------
const cellsTex = () => canvasTex(640, 400, (g, w, h) => {
  g.fillStyle = '#0d1f2d'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26; i++) { const x = 30 + hash(i) * 260, y = 30 + hash(i * 3) * 330, r = 16 + hash(i * 5) * 10; g.fillStyle = '#4fd1c5'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = '#1b6f6a'; g.beginPath(); g.arc(x + 3, y - 2, r * .4, 0, 7); g.fill(); }
  for (let i = 0; i < 26; i++) { const x = 350 + hash(i * 9) * 260, y = 30 + hash(i * 11) * 330, r = 14 + hash(i * 13) * 10; g.fillStyle = '#ff7eb6'; g.beginPath(); g.ellipse(x, y, r * 1.3, r * .8, hash(i) * 3, 0, 7); g.fill(); g.fillStyle = '#a3285f'; g.beginPath(); g.arc(x, y, r * .35, 0, 7); g.fill(); }
  g.fillStyle = '#ffd21f'; g.font = '90px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('→', w / 2, h / 2);
});
export function frasco(p, x, y, z, c, s = 1) { const g = group(p, x, y, z); g.scale.setScalar(s); const gl = new THREE.MeshStandardMaterial({ color: '#eaf6ff', transparent: true, opacity: .3, roughness: .05, depthWrite: false }); const b = new THREE.Mesh(new THREE.ConeGeometry(.22, .35, 20, 1, true), gl); b.position.y = .175; g.add(b); cyl(g, .055, .055, .18, gl, 0, .43, 0); const liq = new THREE.Mesh(new THREE.ConeGeometry(.19, .2, 20), mat(c, { e: c, ei: .5, op: .85 })); liq.position.y = .1; g.add(liq); return g; }
export function labSet() {
  const s = newScene({ skyTop: '#e8f4f6', skyBot: '#e8f4f6', clouds: false, fog: false, sun: 1.6, hemi: 1.9, sunPos: [-3, 12, 10], shadowR: 8 });
  ground(s, 40, texMat(tex.checker('#e9eef0', '#d4dde1', 20), {}));
  plane(s, 20, 8, '#d6ecef', 0, 4, -3); plane(s, 20, 1.2, '#2a9d8f', 0, .6, -2.98);
  plane(s, 3.2, .6, texMat(tex.sign('LABORATORIO', '#264653', '#fff', 1024, 190, 110)), -2.2, 3.6, -2.95);
  // mesa de trabajo
  rbox(s, 6, .1, 1.3, '#f4f7f8', 0, .95, -1.6); box(s, 6, .9, 1.2, '#2a9d8f', 0, .45, -1.6);
  // microscopio
  const M = group(s, -1.4, 1.0, -1.5); rbox(M, .45, .07, .5, '#3a3f4a', 0, .035, 0); const arm = rbox(M, .1, .6, .14, '#e8eaef', 0, .35, -.18); arm.rotation.x = .2; rbox(M, .32, .04, .3, '#2b2f38', 0, .3, .02); const tb = cyl(M, .06, .05, .42, '#e8eaef', 0, .62, -.05); tb.rotation.x = .35; cyl(M, .035, .035, .14, '#2b2f38', 0, .86, -.14); s.userData.scope = M;
  // placa de Petri con la medusa diminuta
  const P = group(s, -.4, 1.0, -1.35); cyl(P, .28, .28, .05, new THREE.MeshStandardMaterial({ color: '#dff6ff', transparent: true, opacity: .45, roughness: .05 }), 0, .03, 0); cyl(P, .26, .26, .02, '#a8e2f5', 0, .02, 0, { op: .8 }); s.userData.dish = P;
  s.userData.miniJelly = medusa(P, 0, .07, 0, .07);
  // frascos de colores y bote del fármaco
  [['#ff4f7b', .5], ['#4fd1c5', .9], ['#ffd21f', 1.3], ['#8a5cc2', 1.7]].forEach(([c, x], i) => frasco(s, x, 1.0, -1.7 + (i % 2) * .25, c, 1 + (i % 2) * .2));
  const BT = group(s, 2.3, 1.0, -1.35); cyl(BT, .16, .16, .4, '#ffffff', 0, .2, 0); cyl(BT, .17, .17, .1, '#e0141b', 0, .45, 0); const lb = plane(BT, .3, .18, texMat(tex.sign('FÁRMACO', '#ffffff', '#e0141b', 256, 150, 46)), 0, .2, .165); s.userData.bottle = BT;
  // monitor con células cambiando de tipo
  const MO = group(s, 1.0, 1.0, -2.1); rbox(MO, 1.5, 1.0, .08, '#1d2128', 0, .75, 0); box(MO, .1, .3, .1, '#1d2128', 0, .15, 0); s.userData.screen = plane(MO, 1.38, .86, texMat(cellsTex(), { e: '#ffffff', ei: .6 }), 0, .75, .045);
  estanteria(s, -4.2, 0, -2.75); estanteria(s, 4.4, 0, -2.75); planta(s, 3.2, 0, -2.4, .9);
  s.userData.reloj = reloj(s, 2.5, 3.4, -2.95, .3);
  return s;
}

// ---------- sorteo de Navidad ----------
export function bombo(p, x, y, z, R = 1.4, nBalls = 60) {
  const g = group(p, x, y, z); const gold = mat('#d4af37', { m: .7, r: .3 });
  for (const sx of [-1, 1]) { const l = cyl(g, .07, .1, R * 1.4, gold, sx * (R + .25), -R * .35, 0); box(g, .2, .2, R * 1.6, gold, sx * (R + .25), -R * 1.05, 0); }
  const cage = group(g, 0, 0, 0); g.userData.cage = cage;
  for (let i = 0; i < 9; i++) { const r = torus(cage, R, .025, gold, 0, 0, 0); r.material = gold; r.rotation.y = i / 9 * Math.PI; }
  for (let i = 1; i < 6; i++) { const rr = Math.sin(i / 6 * Math.PI) * R; const r = torus(cage, rr, .02, gold, 0, Math.cos(i / 6 * Math.PI) * R, 0); r.rotation.x = Math.PI / 2; }
  const ax = cyl(cage, .06, .06, R * 2.5, gold, 0, 0, 0); ax.rotation.z = Math.PI / 2;
  const balls = []; for (let i = 0; i < nBalls; i++) { const b = sph(g, .09, '#e9c98a', 0, 0, 0); balls.push(b); }
  g.userData.anim = (t, speed = 1) => { cage.rotation.x = t * 1.6 * speed; balls.forEach((b, i) => { const a = t * 1.6 * speed + hash(i) * 6.28, rr = R * (.35 + hash(i * 3) * .5); b.position.set((hash(i * 5) - .5) * R * 1.3, -R * .45 + Math.abs(Math.sin(a)) * rr * .9 - .2, Math.cos(a) * rr * .8); }); };
  return g;
}
export function sorteoSet() {
  const s = newScene({ skyTop: '#2a0a12', skyBot: '#4a0f1e', clouds: false, fog: false, sun: 1.8, hemi: 1.3, hemiSky: '#ffd9b0', sunPos: [0, 14, 10], shadowR: 10 });
  ground(s, 60, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#7a4a2a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5e3820'; g.lineWidth = 4; for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }, [10, 10])));
  for (let i = 0; i < 26; i++) { const c = cyl(s, .32, .32, 9, i % 2 ? '#9e1022' : '#b5152a', -10 + i * .8, 4.5, -5 + Math.sin(i) * .1); }
  plane(s, 9, 1.1, texMat(tex.sign('SORTEO DE NAVIDAD · 22 DIC', '#d4af37', '#5a0a14', 1024, 140, 74)), 0, 6.2, -4.6);
  // panel de números premiados
  rbox(s, 5, 2.2, .15, '#16141c', 0, 3.9, -4.5);
  s.userData.panel = plane(s, 4.7, 1.9, texMat(canvasTex(800, 320, (g, w, h) => { g.fillStyle = '#0e1220'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd21f'; g.font = '70px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('EL GORDO', w / 2, 70); g.font = '150px Lilita'; g.fillStyle = '#fff'; g.fillText('? ? ? ? ?', w / 2, 210); }), { e: '#ffffff', ei: .5 }), 0, 3.9, -4.4);
  // mesa con los alambres
  rbox(s, 7, .1, 1.2, '#5a0a14', 0, .9, -1.0); box(s, 7, .85, .05, '#5a0a14', 0, .45, -.42);
  for (let i = 0; i < 4; i++) { box(s, .05, .5, .05, '#c9ced8', -2.6 + i * 1.7, 1.2, -1.1); box(s, 1.0, .03, .03, '#c9ced8', -2.6 + i * 1.7 + .5, 1.42, -1.1); for (let k = 0; k < 8; k++) sph(s, .06, '#e9c98a', -2.5 + i * 1.7 + k * .11, 1.44, -1.1); }
  s.userData.bombo = bombo(s, -3.6, 1.9, -3.0, 1.4, 70); s.userData.bomboP = bombo(s, 3.8, 1.5, -3.0, .9, 30);
  // focos
  const coneM = new THREE.MeshBasicMaterial({ color: '#fff1c4', transparent: true, opacity: .1, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  for (const x of [-3.6, 0, 3.8]) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.6, 7, 24, 1, true), coneM); c.position.set(x, 4.6, -2.2); s.add(c); }
  return s;
}
// décimo de lotería (mismo dibujo en mano y en pantalla)
export function drawDecimo(g, w = 300, h = 150, num = '07219') {
  g.save(); g.fillStyle = '#fbf3df'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 10); g.fill(); g.stroke();
  g.fillStyle = '#2f6b45'; g.fillRect(-w / 2 + 6, -h / 2 + 6, w * .3, h - 12);
  g.fillStyle = '#c8102e'; g.font = `${h * .32}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(num, w * .12, -h * .1);
  g.fillStyle = INK; g.font = `${h * .14}px Lilita`; g.fillText('20 EUROS · 22-DIC', w * .12, h * .25); g.restore();
}
export function billetes(p, x, y, z, n = 12) { const g = group(p, x, y, z); const list = []; for (let i = 0; i < n; i++) { const b = group(g, (i % 4) * .34 - .5, Math.floor(i / 4) * .09, 0); rbox(b, .3, .08, .16, '#6dbf6a', 0, .04, 0); box(b, .06, .085, .165, '#f4f1e6', 0, .04, 0); list.push(b); } g.userData.list = list; return g; }
export function haciendaSet() { const s = tribunalSet('AGENCIA TRIBUTARIA'); s.userData.recursos.visible = false; s.userData.money = billetes(s, -.4, .9, -1.4, 16); return s; }
