// Decorados del vídeo de los mosquitos
import { THREE, mat, box, rbox, cyl, sph, torus, group, plane, ground, canvasTex, texMat, newScene, cloudSprite, hash, INK } from './core.js';
import { tex } from './sets.js';

export function bedroomSet(night = true) {
  const s = newScene({ skyTop: night ? '#1d2440' : '#bcd4ff', skyBot: night ? '#1d2440' : '#bcd4ff', clouds: false, fog: false, sun: night ? .5 : 1.6, sunColor: night ? '#9fb6ff' : '#fff4e0', hemi: night ? .8 : 1.6, hemiSky: night ? '#6f80c0' : '#dfeeff', sunPos: [-6, 10, 8], shadowR: 8 });
  ground(s, 30, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#b98a5e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#9c714a'; g.lineWidth = 4; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, [6, 6])));
  plane(s, 14, 6, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#7d9cc9'; g.fillRect(0, 0, w, h); g.fillStyle = '#8eabd4'; for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 14, h); })), 0, 3, -2.2);
  // cama
  rbox(s, 2.2, .5, 3, '#6b4a33', 0, .35, -.4); rbox(s, 2.1, .25, 2.9, '#f4f1ea', 0, .7, -.4);
  rbox(s, 2.1, .3, 1.9, '#e2574c', 0, .8, .1); rbox(s, 1, .25, .5, '#ffffff', 0, .92, -1.45); box(s, 2.3, 1.2, .15, '#6b4a33', 0, .9, -1.95);
  // mesilla + lámpara
  rbox(s, .7, .6, .6, '#8b5e3c', 1.6, .3, -1.5); cyl(s, .06, .1, .4, '#ddd', 1.6, .8, -1.5); const lamp = cyl(s, .15, .28, .3, '#ffe28a', 1.6, 1.1, -1.5, { e: '#ffdb70', ei: night ? .9 : .2 });
  const pl = new THREE.PointLight('#ffd58a', night ? 5 : 1, 7); pl.position.set(1.6, 1.4, -1.2); s.add(pl);
  // ventana con luna
  const win = plane(s, 1.6, 1.4, texMat(canvasTex(256, 224, (g, w, h) => { g.fillStyle = night ? '#0d1330' : '#9cd3ff'; g.fillRect(0, 0, w, h); if (night) { g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(170, 70, 34, 0, 7); g.fill(); g.fillStyle = '#0d1330'; g.beginPath(); g.arc(185, 60, 30, 0, 7); g.fill(); for (let i = 0; i < 30; i++) { g.fillStyle = '#fff'; g.fillRect(hash(i) * w, hash(i * 3) * h, 2, 2); } } g.strokeStyle = '#f4f1ea'; g.lineWidth = 14; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); }), { e: night ? '#ffffff' : 0, ei: .35 }), -2.2, 2.4, -2.15);
  return s;
}
export function jungleSet() {
  const s = newScene({ skyTop: '#7cc6e8', skyBot: '#d8f1d0', fogColor: '#cfe8c4', fogNear: 8, fogFar: 40, sun: 1.8, hemi: 1.8, hemiGround: '#4c6b33', sunPos: [6, 16, 8], shadowR: 10 });
  ground(s, 120, '#5c8a3a');
  for (let i = 0; i < 70; i++) { const x = (hash(i) - .5) * 40, z = -4 - hash(i * 3) * 30; const g = group(s, x, 0, z); const h = 3 + hash(i * 5) * 5; cyl(g, .2, .3, h, '#6b4a2f', 0, h / 2, 0); sph(g, 1.6 + hash(i * 7) * 1.2, ['#3f7d2c', '#4f9a3a', '#2f6b25'][i % 3], 0, h + .6, 0, { flat: true }); }
  for (let i = 0; i < 50; i++) { const l = sph(s, .5 + hash(i * 9) * .5, '#5fa83f', (hash(i * 11) - .5) * 16, .2, -1 - hash(i * 13) * 10, { flat: true }); l.scale.y = .5; }
  // árbol del cacao (mazorcas pegadas al tronco)
  const T = group(s, 0, 0, -1.5); s.userData.cacao = T;
  cyl(T, .28, .38, 4.5, '#7a5232', 0, 2.25, 0, { flat: true });
  for (const [x, y, z, r] of [[-1, 4.4, 0, 1.6], [1, 4.8, .3, 1.5], [0, 5.3, -.4, 1.7]]) sph(T, r, '#3e8a2e', x, y, z, { flat: true });
  const pods = []; const pc = ['#f0b429', '#e2761b', '#c0392b', '#f0b429'];
  for (let i = 0; i < 9; i++) { const a = i * 2.3, y = .9 + (i % 5) * .55; const p = sph(T, .2, pc[i % 4], Math.cos(a) * .4, y, Math.sin(a) * .4 + .05, { r: .5 }); p.scale.set(.9, 1.7, .9); p.rotation.z = Math.cos(a) * .4; pods.push(p); }
  const flowers = []; for (let i = 0; i < 14; i++) { const a = i * 1.7, y = .7 + hash(i) * 2.4; flowers.push(sph(T, .04, '#fff7ef', Math.cos(a) * .3, y, Math.sin(a) * .3 + .08, { e: '#ffeedd', ei: .2 })); }
  T.userData.pods = pods; T.userData.flowers = flowers;
  // flor gigante (para el plano macro)
  const F = group(s, 0, 50, 0); s.userData.flower = F;
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const p = sph(F, .9, '#fbf3ea', Math.cos(a) * 1.1, 0, Math.sin(a) * 1.1); p.scale.set(1, .18, .5); p.rotation.y = -a; }
  for (let i = 0; i < 5; i++) { const a = (i + .5) / 5 * Math.PI * 2; const p = sph(F, .45, '#e9a6b7', Math.cos(a) * .45, .35, Math.sin(a) * .45); p.scale.set(.6, 1.1, .6); }
  sph(F, .3, '#f7e36a', 0, .25, 0);
  return s;
}
export function kitchenSet() {
  const s = newScene({ skyTop: '#ffe6c7', skyBot: '#ffe6c7', clouds: false, fog: false, sun: 1.6, hemi: 1.8, sunPos: [5, 12, 9], shadowR: 8 });
  ground(s, 30, texMat(tex.checker('#f4ead8', '#e2cfae', 10)));
  plane(s, 14, 6, '#f6d59a', 0, 3, -2.5);
  rbox(s, 4, .15, 1.8, '#a86b3c', 0, .8, -.6); for (const [x, z] of [[-1.8, -1.3], [1.8, -1.3], [-1.8, .1], [1.8, .1]]) box(s, .1, .8, .1, '#7a4a28', x, .4, z);
  const choc = group(s, -1.1, .9, -.4); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) rbox(choc, .22, .08, .22, '#5a2f1b', (i - 1) * .24, 0, (j - 1.5) * .24, { r: .35 });
  rbox(choc, .78, .04, 1.02, '#c8102e', 0, -.06, 0);
  const bomb = group(s, .1, .88, -.5); rbox(bomb, .9, .08, .7, '#d4af37', 0, 0, 0, { m: .5, r: .3 }); for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) sph(bomb, .1, j ? '#3b1f12' : '#6b3a22', (i - 1) * .27, .1, (j - .5) * .3);
  const mer = group(s, 1.2, .88, -.4); rbox(mer, .7, .14, .4, '#e8b25e', 0, 0, 0, { r: .9 }); rbox(mer, .62, .05, .34, '#5a2f1b', 0, .09, 0); rbox(mer, .7, .14, .4, '#e8b25e', 0, .16, 0, { r: .9 });
  s.userData.items = [choc, bomb, mer];
  return s;
}
export function arcticSet() {
  const s = newScene({ skyTop: '#6fa6dc', skyBot: '#e7f1f6', fogColor: '#e2edf2', fogNear: 30, fogFar: 260, sun: 2.2, sunColor: '#fff1d6', hemi: 1.7, hemiGround: '#7d8a5a', sunPos: [-40, 35, -20], shadowR: 40 });
  ground(s, 800, texMat(canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#8d9a5c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { g.fillStyle = ['#7a8a4c', '#a3a86a', '#6d7b46', '#b38b5a'][i % 4]; g.beginPath(); g.arc(hash(i) * w, hash(i * 3) * h, 6 + hash(i * 5) * 20, 0, 7); g.fill(); } }, [20, 20])));
  for (let i = 0; i < 40; i++) { const l = new THREE.Mesh(new THREE.CircleGeometry(3 + hash(i) * 9, 18), mat('#4f86c6', { r: .15, m: .1 })); l.rotation.x = -Math.PI / 2; l.position.set((hash(i * 7) - .5) * 300, .03, -20 - hash(i * 3) * 250); l.scale.y = .6; s.add(l); }
  for (let i = 0; i < 18; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(30 + hash(i) * 30, 30 + hash(i * 3) * 40, 5), mat(i % 2 ? '#8a94a6' : '#9aa5b6', { flat: true })); m.position.set((i - 9) * 45 + hash(i) * 20, 10, -280 - hash(i * 5) * 60); s.add(m); const c = new THREE.Mesh(new THREE.ConeGeometry(12, 12, 5), mat('#ffffff', { flat: true })); c.position.set(m.position.x, m.position.y + 18 + hash(i * 3) * 18, m.position.z); s.add(c); }
  for (let i = 0; i < 12; i++) cloudSprite(s, (hash(i) - .5) * 400, 60 + hash(i * 3) * 30, -150 - hash(i * 7) * 150, 60, .8);
  // enjambre: muchos puntos
  const N = 9000, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { const r = Math.pow(hash(i * 1.3), .6) * 30; const a = hash(i * 2.1) * Math.PI * 2; pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 1] = 2 + hash(i * 3.7) * 22 * (1 - r / 40); pos[i * 3 + 2] = Math.sin(a) * r; }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dot = canvasTex(32, 32, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(16, 16, 14, 0, 7); g.fill(); });
  const sw = new THREE.Points(geo, new THREE.PointsMaterial({ color: '#1a1a20', size: .12, map: dot, alphaTest: .4, transparent: true, opacity: .85, depthWrite: false }));
  sw.position.set(0, 0, -40); s.add(sw); s.userData.swarm = sw;
  // nido con polluelos
  const N2 = group(s, 6, 0, 10); s.userData.nest = N2;
  const ring = torus(N2, .55, .22, '#8a6a42', 0, .2, 0, { flat: true }); ring.rotation.x = Math.PI / 2; cyl(N2, .5, .45, .2, '#6e5232', 0, .1, 0);
  const chicks = []; for (let i = 0; i < 3; i++) { const c = group(N2, (i - 1) * .32, .35, (i % 2) * .1); sph(c, .17, '#c9b38a', 0, 0, 0); const b1 = new THREE.Mesh(new THREE.ConeGeometry(.06, .16, 8), mat('#f2a33a')); b1.position.set(0, .08, .17); b1.rotation.x = Math.PI / 2 - .5; c.add(b1); const b2 = b1.clone(); b2.rotation.x = Math.PI / 2 + .5; b2.position.y = .02; c.add(b2); c.userData.b1 = b1; c.userData.b2 = b2; for (const d of [-1, 1]) sph(c, .035, '#111', d * .07, .07, .14); chicks.push(c); }
  N2.userData.chicks = chicks;
  return s;
}
export function makeBird(p, color = '#f4f1ea') {
  const g = group(p, 0, 0, 0);
  const body = sph(g, .25, color, 0, 0, 0); body.scale.set(.8, .7, 1.4);
  sph(g, .14, color, 0, .1, .35); const bk = new THREE.Mesh(new THREE.ConeGeometry(.05, .14, 8), mat('#f2a33a')); bk.position.set(0, .08, .52); bk.rotation.x = Math.PI / 2; g.add(bk);
  const wings = []; for (const d of [-1, 1]) { const w = group(g, d * .15, .05, 0); const m = box(w, .7, .03, .32, '#3a3a44', d * .35, 0, 0); wings.push(w); }
  g.userData.wings = wings; return g;
}
export function waterSet() {
  const s = newScene({ skyTop: '#0d5d86', skyBot: '#1f8fb3', clouds: false, fogColor: '#1b7ea3', fogNear: 2, fogFar: 26, sun: 1.4, sunColor: '#bdf3ff', hemi: 1.4, hemiSky: '#9be7ff', hemiGround: '#2c5a3a', sunPos: [2, 20, 4], shadowR: 10 });
  ground(s, 80, '#c2b280');
  for (let i = 0; i < 60; i++) { const h = 1 + hash(i) * 3; const w = cyl(s, .04, .06, h, '#3e8a3a', (hash(i * 3) - .5) * 20, h / 2, -2 - hash(i * 5) * 16); w.rotation.z = (hash(i * 7) - .5) * .4; }
  for (let i = 0; i < 25; i++) { const r = sph(s, .3 + hash(i * 9) * .6, '#7d7f76', (hash(i * 11) - .5) * 18, .1, -1 - hash(i * 13) * 14, { flat: true }); r.scale.y = .6; }
  const fish = []; const fc = ['#f28a1e', '#f2c14e', '#5fa8d3', '#e76f51'];
  for (let i = 0; i < 9; i++) { const g = group(s, 0, 0, 0); const b = sph(g, .35, fc[i % 4], 0, 0, 0, { r: .4 }); b.scale.set(.5, .8, 1.3); const t = new THREE.Mesh(new THREE.ConeGeometry(.3, .5, 4), mat(fc[i % 4])); t.rotation.x = -Math.PI / 2; t.position.z = -.6; g.add(t); for (const d of [-1, 1]) { sph(g, .07, '#fff', d * .15, .1, .3); sph(g, .04, '#111', d * .18, .1, .33); } g.userData.tail = t; fish.push(g); }
  s.userData.fish = fish;
  const larvae = []; for (let i = 0; i < 40; i++) { const l = cyl(s, .02, .02, .18, '#2b2b2b', (hash(i * 3) - .5) * 6, 1 + hash(i * 5) * 3, -1 - hash(i * 7) * 5); larvae.push(l); } s.userData.larvae = larvae;
  return s;
}
export function jengaSet() {
  const s = newScene({ skyTop: '#2b2f45', skyBot: '#2b2f45', clouds: false, fog: false, sun: 2, hemi: 1.3, sunPos: [5, 12, 8], shadowR: 8 });
  ground(s, 40, '#3a3f58');
  const T = group(s, 0, 0, 0); s.userData.tower = T;
  const labels = [['🐟', '#5fa8d3'], ['🐦', '#e9c46a'], ['🍫', '#8b5a3c'], ['🌳', '#6a994e'], ['🐸', '#90be6d'], ['🦇', '#9b5de5'], ['🐟', '#5fa8d3'], ['🐦', '#e9c46a'], ['🍫', '#8b5a3c']];
  const pieces = [];
  for (let lv = 0; lv < 9; lv++) for (let k = 0; k < 3; k++) {
    const [ico, col] = labels[(lv + k) % labels.length];
    const t = canvasTex(256, 96, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); g.font = '70px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ico, w / 2, h / 2 + 4); });
    const m = new THREE.MeshStandardMaterial({ map: t, roughness: .7 });
    const b = new THREE.Mesh(new THREE.BoxGeometry(1.5, .3, .48), m); b.castShadow = b.receiveShadow = true;
    const y = .15 + lv * .31;
    if (lv % 2) { b.rotation.y = Math.PI / 2; b.position.set((k - 1) * .5, y, 0); } else b.position.set(0, y, (k - 1) * .5);
    T.add(b); pieces.push(b);
  }
  // la pieza pequeñita (mosquito) abajo
  const mt = canvasTex(256, 96, (g, w, h) => { g.fillStyle = '#ff3b30'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '56px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('MOSQUITO', w / 2, h / 2 + 4); });
  const small = new THREE.Mesh(new THREE.BoxGeometry(1.5, .3, .48), new THREE.MeshStandardMaterial({ map: mt })); small.castShadow = true;
  pieces[1].visible = false; small.position.copy(pieces[1].position); T.add(small);
  s.userData.small = small; s.userData.pieces = pieces;
  return s;
}
