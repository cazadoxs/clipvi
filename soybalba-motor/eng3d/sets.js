// Decorados y objetos reutilizables (low-poly)
import { THREE, mat, box, rbox, cyl, sph, torus, group, plane, ground, canvasTex, texMat, newScene, cloudSprite, hash, INK } from './core.js';

export const tex = {
  checker: (a = '#e9e4da', b = '#c9c2b4', rep = 12) => canvasTex(128, 128, (g, w, h) => { g.fillStyle = a; g.fillRect(0, 0, w, h); g.fillStyle = b; g.fillRect(0, 0, w / 2, h / 2); g.fillRect(w / 2, h / 2, w / 2, h / 2); }, [rep, rep]),
  windows: (base = '#9fb3c8', glass = '#5d7fa8', cols = 4, rows = 8, rep = [1, 1], lit = 0) => canvasTex(256, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    const cw = w / cols, rh = h / rows;
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const on = lit && hash(i * 31 + j * 7) < lit;
      const gr = g.createLinearGradient(0, j * rh, 0, (j + 1) * rh); gr.addColorStop(0, on ? '#ffe9a8' : '#9cc3ea'); gr.addColorStop(1, on ? '#f5b94e' : glass);
      g.fillStyle = gr; g.fillRect(i * cw + cw * .15, j * rh + rh * .15, cw * .7, rh * .62);
      g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(i * cw + cw * .15, j * rh + rh * .15, cw * .18, rh * .62);
    }
  }, rep),
  sign: (text, bg = '#c8102e', fg = '#fff', w = 1024, h = 256, font = 150) => canvasTex(w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 14; g.strokeRect(14, 14, w - 28, h - 28); g.fillStyle = fg; g.font = `${font}px Lilita`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 8); }),
  road: () => canvasTex(256, 512, (g, w, h) => { g.fillStyle = '#4a4f5c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(0,0,0,${hash(i) * .12})`; g.fillRect(hash(i * 3) * w, hash(i * 5) * h, 3, 3); } g.fillStyle = '#f6c945'; for (let y = 0; y < h; y += 128) g.fillRect(w / 2 - 6, y + 20, 12, 70); g.fillStyle = '#e8e8e8'; g.fillRect(8, 0, 8, h); g.fillRect(w - 16, 0, 8, h); }, [1, 30]),
};

// ---------- objetos ----------
export function bike(p, x, y, z, rusty = true) {
  const g = group(p, x, y, z);
  const frame = rusty ? '#8a5a3a' : '#2a7de1', tyre = '#1c1c22';
  for (const dz of [-.55, .55]) { const w = torus(g, .33, .045, tyre, 0, .36, dz); w.rotation.y = Math.PI / 2; for (let k = 0; k < 4; k++) { const sp = cyl(g, .01, .01, .62, '#bbb', 0, .36, dz); sp.rotation.x = k * Math.PI / 4 + Math.PI / 2; } }
  const t1 = cyl(g, .035, .035, 1.15, frame, 0, .62, 0); t1.rotation.x = Math.PI / 2;
  const t2 = cyl(g, .035, .035, .55, frame, 0, .62, -.45); t2.rotation.x = .5;
  const t3 = cyl(g, .035, .035, .55, frame, 0, .62, .45); t3.rotation.x = -.3;
  box(g, .12, .05, .28, '#2a2a2a', 0, .92, .35); // sillín
  const hb = cyl(g, .03, .03, .55, '#999', 0, 1.0, -.55); hb.rotation.z = Math.PI / 2;
  if (rusty) { box(g, .4, .3, .35, '#a07b4f', 0, .85, .75); for (let i = 0; i < 6; i++) sph(g, .05, '#6e3b1f', (hash(i) - .5) * .05, .5 + hash(i * 3) * .3, (hash(i * 7) - .5) * 1); }
  g.userData.wheels = g.children.filter(c => c.geometry && c.geometry.type === 'TorusGeometry');
  return g;
}
export function moto(p, x, y, z, color = '#e0262f') {
  const g = group(p, x, y, z);
  for (const dz of [-.75, .75]) { const w = torus(g, .36, .12, '#17171c', 0, .42, dz); w.rotation.y = Math.PI / 2; cyl(g, .2, .2, .16, '#c9ced6', 0, .42, dz, { m: .8, r: .2 }).rotation.z = Math.PI / 2; }
  rbox(g, .55, .45, 1.2, color, 0, .85, -.05, { m: .3, r: .25 });
  rbox(g, .5, .25, .9, '#1d1d24', 0, 1.15, .25);
  rbox(g, .5, .5, .35, color, 0, 1.15, -.65, { m: .3, r: .25 });
  sph(g, .12, '#fff7c2', 0, 1.15, -.85, { e: '#fff3a0', ei: 1.5 });
  const hb = cyl(g, .03, .03, .8, '#999', 0, 1.45, -.6, { m: .7, r: .3 }); hb.rotation.z = Math.PI / 2;
  box(g, .5, .4, .5, '#ff9e1b', 0, 1.25, .75); // caja de reparto
  g.userData.wheels = g.children.filter(c => c.geometry && c.geometry.type === 'TorusGeometry');
  return g;
}
export function car(p, x, z, color, dir = 1) {
  const g = group(p, x, 0, z);
  rbox(g, 1.8, .7, 4, color, 0, .65, 0, { m: .2, r: .35 });
  rbox(g, 1.6, .6, 2.1, color, 0, 1.25, .2, { m: .2, r: .35 });
  box(g, 1.62, .45, 1.9, '#8fb8e0', 0, 1.27, .2, { m: .4, r: .1 });
  for (const [dx, dz] of [[-.9, -1.3], [.9, -1.3], [-.9, 1.3], [.9, 1.3]]) { const w = cyl(g, .35, .35, .25, '#17171c', dx, .35, dz); w.rotation.z = Math.PI / 2; }
  g.rotation.y = dir > 0 ? 0 : Math.PI;
  return g;
}
export function pizzaBox(p, x, y, z, s = 1) { const g = group(p, x, y, z); g.scale.setScalar(s); rbox(g, .45, .07, .45, '#e9c27d', 0, 0, 0); const l = plane(g, .3, .3, texMat(canvasTex(128, 128, (c) => { c.fillStyle = '#e9c27d'; c.fillRect(0, 0, 128, 128); c.fillStyle = '#c8102e'; c.beginPath(); c.arc(64, 64, 44, 0, Math.PI * 2); c.fill(); c.fillStyle = '#fff'; c.font = '60px Lilita'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('B', 64, 68); })), 0, .041, 0); l.rotation.x = -Math.PI / 2; return g; }
export function pizza(p, x, y, z, r = .3, slices = 8) {
  const g = group(p, x, y, z);
  cyl(g, r, r, .04, '#e8b25e', 0, 0, 0); cyl(g, r * .88, r * .88, .045, '#d9452b', 0, .005, 0);
  for (let i = 0; i < 7; i++) { const a = i * 2.4, d = r * .5 * hash(i + 1); cyl(g, r * .12, r * .12, .05, '#a3271c', Math.cos(a) * d, .01, Math.sin(a) * d); }
  return g;
}
export function plates(p, x, y, z, n = 30) { const g = group(p, x, y, z); for (let i = 0; i < n; i++) { const pl = cyl(g, .22, .18, .035, i % 3 ? '#f3f3f3' : '#e0e6ee', (hash(i) - .5) * .9, .02 + Math.floor(i / 3) * .05, (hash(i * 3) - .5) * .5); pl.rotation.z = (hash(i * 5) - .5) * .3; pl.rotation.x = (hash(i * 9) - .5) * .3; } return g; }
export function tree(p, x, z, s = 1) { const g = group(p, x, 0, z); g.scale.setScalar(s); cyl(g, .15, .2, 1.6, '#7a5232', 0, .8, 0); sph(g, .9, '#4f9a3a', 0, 2.1, 0, { flat: true }); sph(g, .7, '#5fb046', .4, 2.5, .2, { flat: true }); return g; }

// ---------- decorados ----------
export function pizzeriaSet() {
  const s = newScene({ skyTop: '#f3e3cf', skyBot: '#f3e3cf', clouds: false, fog: false, sun: 1.6, hemi: 1.8, sunPos: [6, 14, 10], shadowR: 12 });
  ground(s, 40, texMat(tex.checker('#efe7d6', '#c94a3d', 16)));
  const wall = plane(s, 22, 7, texMat(canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#f2d8b0'; g.fillRect(0, 0, w, h); g.fillStyle = '#e6c493'; for (let y = 0; y < h; y += 22) for (let x = (y / 22 % 2) * 30; x < w; x += 60) g.fillRect(x, y, 56, 18); g.fillStyle = '#7b3a2a'; g.fillRect(0, h * .78, w, h * .22); })), 0, 3.5, -5);
  const sign = plane(s, 6, 1.5, texMat(tex.sign('PIZZERÍA BALBA', '#c8102e'), { e: '#ffffff', ei: .25 }), 0, 5.2, -4.95);
  box(s, 7, 1.1, 1, '#a0412d', -1, .55, -3.2); box(s, 7.2, .12, 1.2, '#e8e2d4', -1, 1.16, -3.2);
  // horno
  const ov = sph(s, 1.4, '#b4583a', 4.6, .6, -3.9, { flat: true }); ov.scale.set(1, .9, .8);
  const mouth = plane(s, 1.1, .7, mat('#2a0f08', { e: '#ff6a1a', ei: .8 }), 4.6, .75, -2.75);
  box(s, 3.2, .6, 1.6, '#8c3f2a', 4.6, .3, -3.6);
  // estantería con cajas
  for (let i = 0; i < 5; i++) pizzaBox(s, -4.5 + (i % 2) * .05, 1.25 + i * .08, -3.3, 1);
  plates(s, -3, 1.25, -3.1, 12);
  // lámparas
  for (const x of [-3, 1]) { cyl(s, .02, .02, 1.5, '#333', x, 6.2, -1.5); const l = cyl(s, .1, .45, .35, '#2d3a2a', x, 5.35, -1.5); sph(s, .14, '#fff5d0', x, 5.15, -1.5, { e: '#fff1b8', ei: 2 }); }
  const lamp = new THREE.PointLight('#ffd9a0', 14, 14); lamp.position.set(0, 4.6, -1); s.add(lamp);
  return s;
}
export function streetSet(o = {}) {
  const s = newScene({ skyTop: '#3f86e0', skyBot: '#cfe6ff', fogNear: 40, fogFar: 230, sunPos: [30, 50, 20], shadowR: 40, ...o });
  ground(s, 600, '#7aa35a');
  const rd = plane(s, 10, 600, texMat(tex.road()), 0, .01, -150); rd.rotation.x = -Math.PI / 2;
  for (const sx of [-7, 7]) box(s, 4, .2, 600, '#c9c3b8', sx, .1, -150);
  const cols = ['#e7b36a', '#d97b62', '#9fb3c8', '#c9d3a0', '#e5d1b8', '#b7a6d6'];
  for (let i = 0; i < 22; i++) for (const side of [-1, 1]) {
    const h = 8 + hash(i * 3 + side) * 14, w = 8 + hash(i * 5) * 3, z = 20 - i * 12;
    if (z < -100 && z > -140 && side > 0) continue;
    const c = cols[(i + (side > 0 ? 3 : 0)) % cols.length];
    const b = box(s, w, h, 10, texMat(tex.windows(c, '#5d7fa8', 4, Math.round(h / 2.2), [1, 1])), side * (9 + w / 2), h / 2, z);
    box(s, w + .4, .4, 10.4, '#6f6a66', side * (9 + w / 2), h + .2, z);
  }
  for (let i = 0; i < 14; i++) for (const side of [-1, 1]) tree(s, side * 8.3, 14 - i * 17 + side * 4, .9);
  // la torre
  const T = group(s, 14, 0, -120); s.userData.tower = T;
  box(T, 16, 90, 16, texMat(tex.windows('#8aa0b8', '#4e6f96', 6, 40, [1, 1])), 0, 45, 0);
  box(T, 17, 1, 17, '#5b6470', 0, 90.5, 0);
  box(T, 4, 4, 4, '#5b6470', 0, 93, 0);
  box(T, 5, 3.2, .3, '#3c4652', -2, 1.6, 8.05); // puerta
  const ts = plane(T, 8, 1.6, texMat(tex.sign('TORRE 80', '#1d2b3a')), -2, 4.6, 8.1);
  // grúa de limpiacristales en la cara de atrás (x+)
  const G = group(T, 8.9, 1, 2); s.userData.gondola = G;
  box(G, 1.2, .15, 3.4, '#f2b705', 0, 0, 0); box(G, .05, .9, 3.4, '#f2b705', .58, .45, 0); box(G, .05, .9, 3.4, '#f2b705', -.58, .45, 0);
  box(G, 1.2, .9, .05, '#f2b705', 0, .45, 1.7); box(G, 1.2, .9, .05, '#f2b705', 0, .45, -1.7);
  for (const dz of [-1.5, 1.5]) { const c = cyl(G, .015, .015, 200, '#333', 0, 100, dz); c.castShadow = false; }
  box(T, 2.5, .5, 4, '#f2b705', 8.6, 90.8, 2);
  for (let i = 0; i < 25; i++) cloudSprite(s, (hash(i) - .5) * 300, 70 + hash(i * 3) * 50, -60 - hash(i * 7) * 200, 40 + hash(i * 9) * 30, .9);
  return s;
}
export function lobbySet() {
  const s = newScene({ skyTop: '#d6dde6', skyBot: '#d6dde6', clouds: false, fog: false, sun: .9, hemi: 1.5, sunPos: [3, 10, 8], shadowR: 10 });
  ground(s, 30, texMat(tex.checker('#d9dde3', '#b9c0c9', 10), { r: .3 }));
  plane(s, 14, 6, '#e8e4dc', 0, 3, -3);
  for (const x of [-1.6, 1.6]) { // dos ascensores
    box(s, 2.4, 3.4, .2, '#9aa3ad', x, 1.7, -2.9, { m: .7, r: .3 });
    box(s, .03, 3.2, .22, '#5a636e', x, 1.6, -2.85);
    box(s, .9, .3, .1, '#222', x, 3.7, -2.88);
  }
  // cartel AVERIADO + cinta
  const av = plane(s, 1.4, .8, texMat(canvasTex(256, 146, (g, w, h) => { g.fillStyle = '#fffbe8'; g.fillRect(0, 0, w, h); g.fillStyle = '#d0021b'; g.font = '50px Lilita'; g.textAlign = 'center'; g.fillText('AVERIADO', w / 2, 62); g.fillStyle = '#333'; g.font = '30px Baloo'; g.fillText('desde el lunes', w / 2, 110); })), -1.6, 1.9, -2.78);
  av.rotation.z = .06;
  const av2 = plane(s, 1.4, .8, av.material, 1.6, 1.9, -2.78); av2.rotation.z = -.05;
  const tape = canvasTex(256, 32, (g, w, h) => { for (let x = -h; x < w; x += 40) { g.fillStyle = '#ffd200'; g.fillRect(0, 0, w, h); } g.fillStyle = '#111'; for (let x = -h; x < w + h; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 20, 0); g.lineTo(x + 20 - h, h); g.lineTo(x - h, h); g.fill(); } });
  for (const x of [-1.6, 1.6]) for (const r of [.5, -.5]) { const tp = plane(s, 3, .22, texMat(tape), x, 1.5, -2.75); tp.rotation.z = r; }
  // puerta de escaleras
  box(s, 1.4, 2.6, .15, '#2e8b57', 5, 1.3, -2.9);
  plane(s, 1.4, .4, texMat(tex.sign('ESCALERAS', '#1c6b40', '#fff', 512, 128, 80)), 5, 2.9, -2.8);
  const fl = new THREE.PointLight('#e9f3ff', 6, 12); fl.position.set(0, 4.5, 0); s.add(fl); s.userData.flicker = fl;
  return s;
}
export function stairsSet() {
  const s = newScene({ skyTop: '#39414f', skyBot: '#39414f', clouds: false, fog: true, fogColor: '#2a303a', fogNear: 14, fogFar: 55, sun: 1.2, hemi: 1.5, hemiSky: '#dfe8ff', sunPos: [4, 80, 12], shadowR: 10 });
  const steps = 16, rise = .19, L = steps * rise;
  for (let f = 0; f < 40; f++) {
    const y0 = f * L, dir = f % 2 ? -1 : 1, z = f % 2 ? -.9 : 0;
    for (let i = 0; i < steps; i++) box(s, .27, .19, 1, i % 2 ? '#a9afb8' : '#9ca2ac', dir * (-2 + (i + .5) * 4 / steps), y0 + i * rise + .095, 0);
    box(s, .8, .2, 1.1, '#7d838d', dir * 2.4, y0 + L, 0); box(s, .8, .2, 1.1, '#7d838d', -dir * 2.4, y0, 0);
    const rail = cyl(s, .03, .03, 4.4, '#e6b800', 0, y0 + L / 2 + .9, .5); rail.rotation.z = Math.PI / 2 - dir * Math.atan2(L, 4) * -1; rail.rotation.z = Math.PI / 2 + dir * Math.atan2(L, 4);
    const sg = plane(s, .9, .55, texMat(tex.sign(String(f + 1), '#0d1b2a', '#ffd200', 256, 150, 110)), dir * 2.4, y0 + L + 1.3, -1.2);
    sph(s, .09, '#eaffd8', -dir * 2.4, y0 + 2.2, -1.1, { e: '#e8ffd0', ei: 2 });
  }
  plane(s, 7, 40 * L, '#5b616b', 0, 40 * L / 2, -1.3);
  s.userData.landing = L;
  return s;
}
export function officeSet() {
  const s = newScene({ skyTop: '#2f7fe0', skyBot: '#bfe1ff', clouds: true, fog: false, sun: 2, hemi: 1.6, sunPos: [10, 14, 6], shadowR: 10 });
  ground(s, 30, texMat(tex.checker('#e9e6df', '#dcd7cc', 6), { r: .5 }));
  // ventanal (sin cristal: marco) y ciudad abajo
  for (let i = -3; i <= 3; i++) box(s, .12, 4, .12, '#2e3440', i * 1.6, 2, -3);
  box(s, 11, .2, .2, '#2e3440', 0, 4, -3); box(s, 11, .2, .2, '#2e3440', 0, .1, -3);
  for (let i = 0; i < 40; i++) { const h = 10 + hash(i) * 40; box(s, 6, h, 6, texMat(tex.windows(['#c9d3e0', '#e3cfa8', '#b8c6a0'][i % 3], '#4e6f96', 3, 6)), (hash(i * 3) - .5) * 160, -85 + h / 2, -30 - hash(i * 7) * 120); }
  // pared lateral y puerta "PISO 80"
  plane(s, 12, 4.2, '#efe9dd', 5.5, 2.1, 0).rotation.y = -Math.PI / 2;
  box(s, .15, 2.6, 1.3, '#8a6a4a', 5.45, 1.3, 1.5);
  const p80 = plane(s, 1.2, .5, texMat(tex.sign('PISO 80', '#0d1b2a', '#ffd200', 512, 200, 120)), 5.4, 3, 1.5); p80.rotation.y = -Math.PI / 2;
  // mesa
  rbox(s, 2.4, .12, 1.1, '#8b5e3c', 0, .72, -1); for (const [x, z] of [[-1.1, -1.45], [1.1, -1.45], [-1.1, -.55], [1.1, -.55]]) box(s, .08, .7, .08, '#5b3d26', x, .35, z);
  // góndola fuera de la ventana
  const G = group(s, 0, .4, -4.2); s.userData.gondola = G;
  box(G, 5, .15, 1.1, '#f2b705', 0, 0, 0); box(G, 5, .08, .08, '#f2b705', 0, .95, -.5); box(G, 5, .08, .08, '#f2b705', 0, .95, .5);
  for (const x of [-2.4, 2.4]) { box(G, .08, .95, .08, '#f2b705', x, .48, .5); cyl(G, .015, .015, 30, '#333', x, 15, 0); }
  return s;
}
export function sinkSet() {
  const s = newScene({ skyTop: '#d9e4e8', skyBot: '#d9e4e8', clouds: false, fog: false, sun: 1.2, hemi: 1.6, sunPos: [4, 10, 8], shadowR: 8 });
  ground(s, 30, texMat(tex.checker('#e4e9ec', '#bcc6cc', 12)));
  plane(s, 14, 6, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#f3f6f7'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c9d2d8'; g.lineWidth = 3; for (let i = 0; i < w; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); } }, [4, 2])), 0, 3, -2.5);
  box(s, 4, 1, 1.2, '#b9c2c8', 0, .5, -1.8, { m: .6, r: .3 });
  box(s, 1.6, .2, .9, '#7e8a92', -.6, 1.0, -1.8, { m: .6, r: .2 });
  const tap = cyl(s, .05, .05, .6, '#c0c6cc', -.6, 1.35, -2.25, { m: .9, r: .2 });
  plates(s, .6, 1.0, -1.8, 60);
  s.userData.plates = plates(s, -.6, 1.05, -1.8, 30);
  return s;
}
