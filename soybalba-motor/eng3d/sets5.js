// Decorados de los canales de ligar (SoyBalba / Vera): dormitorio de noche, bar con amigas, móvil.
// Regla de consistencia: cada objeto (móvil, cama, copa) se construye con UNA función y se reutiliza.
import { THREE, mat, box, rbox, cyl, sph, torus, group, plane, ground, canvasTex, texMat, newScene, hash, INK } from './core.js';
import { tex } from './sets.js';
import { planta, estanteria } from './sets3.js';

// móvil 3D (pantalla emisiva que se puede iluminar)
export function movil3d(p, x, y, z, s = 1) {
  const g = group(p, x, y, z); g.scale.setScalar(s);
  rbox(g, .36, .72, .05, '#1b1b22', 0, 0, 0);
  g.userData.screen = plane(g, .32, .64, mat('#bfe3ff', { e: '#9fd2ff', ei: .9 }), 0, 0, .028);
  return g;
}
export function copa(p, x, y, z, c = '#ff6fa3') {
  const g = group(p, x, y, z);
  const gl = new THREE.MeshStandardMaterial({ color: '#eaf6ff', transparent: true, opacity: .35, roughness: .05, depthWrite: false });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(.07, .05, .18, 16, 1, true), gl); b.position.y = .09; g.add(b);
  cyl(g, .062, .045, .12, mat(c, { e: c, ei: .35, op: .9 }), 0, .065, 0);
  const st = cyl(g, .008, .008, .22, '#ffffff', .03, .16, 0); st.rotation.z = -.25;
  sph(g, .02, '#9be05a', -.04, .15, .03);
  return g;
}
function wallTex(base, line, step = 64, vertical = false) {
  return texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.fillStyle = line; for (let i = 0; i < w; i += step) { if (vertical) g.fillRect(i, 0, step / 2, h); else g.fillRect(0, i, w, 3); } }, [4, 2]));
}
// ---------- dormitorio de noche (o = { wall, bed, duvet, accent, poster }) ----------
export function dormitorioSet(o = {}) {
  const s = newScene({ skyTop: '#141a3a', skyBot: '#141a3a', clouds: false, fog: false, sun: .55, hemi: .9, hemiSky: '#b8c4ff', hemiGround: '#3a2f3a', sunColor: '#9fb4ff', sunPos: [-6, 9, 6], shadowR: 7 });
  ground(s, 30, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#9a6b44'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7f5634'; g.lineWidth = 4; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, [6, 6])));
  plane(s, 12, 5, wallTex(o.wall || '#5b6fb5', o.wallLine || '#5266aa', 40, true), 0, 2.5, -2.5);
  const side = plane(s, 8, 5, wallTex(o.wall || '#5b6fb5', o.wallLine || '#5266aa', 40, true), -4.2, 2.5, 1); side.rotation.y = Math.PI / 2;
  // ventana con luna y ciudad
  const win = plane(s, 1.5, 1.3, texMat(canvasTex(256, 220, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b1030'); gr.addColorStop(1, '#2a2f6a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#fff6cf'; g.beginPath(); g.arc(70, 60, 26, 0, 7); g.fill(); g.fillStyle = '#0b1030'; g.beginPath(); g.arc(82, 52, 24, 0, 7); g.fill(); for (let i = 0; i < 24; i++) { g.fillStyle = '#1a1f45'; const bw = 18 + hash(i) * 20, bh = 40 + hash(i * 3) * 90; g.fillRect(i * 12, h - bh, bw, bh); } for (let i = 0; i < 40; i++) { g.fillStyle = '#ffd78a'; g.fillRect(hash(i * 5) * w, h * .55 + hash(i * 7) * h * .45, 5, 6); } g.strokeStyle = '#f4f1ea'; g.lineWidth = 14; g.strokeRect(0, 0, w, h); g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke(); }), { e: '#ffffff', ei: .6 }), 1.9, 2.4, -2.48);
  // cama (siempre en el mismo sitio)
  const bed = group(s, -1.6, 0, -1.4); s.userData.bed = bed;
  rbox(bed, 2.2, .35, 1.5, '#6b4a2f', 0, .2, 0); rbox(bed, 2.1, .22, 1.4, '#f4f1ea', 0, .48, 0);
  rbox(bed, 1.5, .18, 1.42, o.duvet || '#e2a82b', .3, .6, 0); rbox(bed, .45, .2, .9, '#ffffff', -.75, .66, 0);
  rbox(bed, .12, 1.0, 1.5, '#6b4a2f', -1.1, .55, 0);
  // mesita + lámpara (luz cálida)
  rbox(s, .55, .5, .45, '#8b5e3c', .05, .25, -2.0); cyl(s, .08, .1, .05, '#333', .05, .53, -2.0); cyl(s, .02, .02, .3, '#333', .05, .7, -2.0);
  s.userData.bulb = sph(s, .08, '#fff3b0', .05, .86, -2.0, { e: '#ffe27a', ei: 1 }); cyl(s, .08, .2, .2, '#f6e3c0', .05, .92, -2.0, { op: .85 });
  s.userData.lamp = new THREE.PointLight('#ffc77a', 5, 5); s.userData.lamp.position.set(.05, 1.0, -1.7); s.add(s.userData.lamp);
  // pósters y estantería
  for (const [x, y, c, t] of [[-2.6, 2.6, o.accent || '#ff6fa3', o.poster || 'NO PIENSO\nESCRIBIR'], [-.6, 2.8, '#2ecc71', '♥']]) { rbox(s, .9, 1.1, .04, '#222', x, y, -2.47); plane(s, .8, 1.0, texMat(tex.sign(t.split('\n')[0], c, '#fff', 256, 320, t.length > 3 ? 40 : 160)), x, y, -2.44); }
  estanteria(s, 3.6, 0, -2.25).scale.setScalar(.8);
  const rug = new THREE.Mesh(new THREE.CircleGeometry(1.2, 32), mat(o.accent || '#ff6fa3', { r: 1 })); rug.rotation.x = -Math.PI / 2; rug.position.set(.6, .005, -.3); rug.scale.set(1.4, 1, .8); rug.receiveShadow = true; s.add(rug);
  planta(s, 2.9, 0, -2.0, 1.1);
  // guirnalda de lucecitas
  s.userData.fairy = []; for (let i = 0; i < 18; i++) s.userData.fairy.push(sph(s, .04, '#ffe27a', -3.5 + i * .42, 3.7 - Math.sin(i / 17 * Math.PI) * .35, -2.45, { e: '#ffd04a', ei: 1.2 }));
  return s;
}
// ---------- bar de noche con amigas ----------
export function barSet() {
  const s = newScene({ skyTop: '#1a0f2e', skyBot: '#1a0f2e', clouds: false, fog: false, sun: .5, hemi: 1.0, hemiSky: '#ffb0d8', hemiGround: '#2a1a3a', sunColor: '#ffd0f0', sunPos: [4, 10, 8], shadowR: 8 });
  ground(s, 30, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#2b2233'; g.fillRect(0, 0, w, h); g.fillStyle = '#342a3e'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) g.fillRect(i * 32, j * 32, 32, 32); }, [8, 8])));
  plane(s, 14, 5, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#7a3b2e'; g.fillRect(0, 0, w, h); g.strokeStyle = '#5e2c22'; g.lineWidth = 3; for (let y = 0; y < h; y += 16) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); for (let x = (y / 16) % 2 * 16; x < w; x += 32) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 16); g.stroke(); } } }, [5, 2])), 0, 2.5, -3);
  s.userData.neon = plane(s, 2.6, .9, texMat(canvasTex(512, 180, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.font = 'bold 120px Lilita'; g.textAlign = 'center'; g.shadowColor = '#ff3ea5'; g.shadowBlur = 30; g.fillStyle = '#ff7ac4'; g.fillText('LA NOCHE', w / 2, 130); }), { e: '#ffffff', ei: 1.3 }), 0, 3.4, -2.95);
  const neonL = new THREE.PointLight('#ff4fb0', 6, 7); neonL.position.set(0, 3.2, -2.3); s.add(neonL);
  // barra al fondo
  rbox(s, 5, 1.1, .6, '#4a2f22', -1.5, .55, -2.4); rbox(s, 5.2, .08, .75, '#b88a5a', -1.5, 1.12, -2.4);
  for (let i = 0; i < 9; i++) cyl(s, .06, .06, .3, ['#3f8f3a', '#c8102e', '#e2a82b', '#2f5fa8'][i % 4], -3.6 + i * .5, 1.8, -2.85, { op: .9 });
  box(s, 4.8, .05, .3, '#6b4a2f', -1.5, 1.62, -2.85);
  // mesa redonda con copas (las amigas)
  const T = group(s, .6, 0, -.6); s.userData.table = T;
  cyl(T, .7, .7, .06, '#b88a5a', 0, .75, 0, {}, 32); cyl(T, .06, .06, .75, '#222', 0, .37, 0); cyl(T, .35, .35, .04, '#222', 0, .02, 0);
  for (const [dx, dz, c] of [[-.35, .1, '#ff6fa3'], [.3, -.2, '#ffd21f'], [.05, .35, '#7fd3ff'], [.4, .25, '#ff6fa3']]) copa(T, dx, .78, dz, c);
  // guirnalda
  s.userData.fairy = []; for (let i = 0; i < 22; i++) s.userData.fairy.push(sph(s, .05, ['#ffe27a', '#ff7ac4', '#7fd3ff'][i % 3], -4.5 + i * .43, 4.2 - Math.sin(i / 21 * Math.PI) * .5, -2.9, { e: ['#ffd04a', '#ff4fb0', '#4fc0ff'][i % 3], ei: 1.3 }));
  planta(s, 3.6, 0, -2.4, 1.3);
  return s;
}
// las lucecitas parpadean
export function twinkle(sc, t) { (sc.userData.fairy || []).forEach((b, i) => { b.material = b.material; b.scale.setScalar(.8 + .4 * Math.abs(Math.sin(t * 3 + i))); }); if (sc.userData.neon) sc.userData.neon.material.emissiveIntensity = 1.1 + .3 * Math.sin(t * 17) * (Math.sin(t * 2.3) > .7 ? 1 : 0); }
// ---------- primera cita: restaurante con mesa para dos (vela, platos, la cuenta) ----------
// Mesa en (0,0,-.5): Balba a la izquierda (x=-.75), Vera a la derecha (x=.75). La cuenta (userData.bill) aparece en el centro.
export function citaSet() {
  const s = newScene({ skyTop: '#2a1420', skyBot: '#2a1420', clouds: false, fog: false, sun: .5, hemi: .95, hemiSky: '#ffd6b0', hemiGround: '#3a2420', sunColor: '#ffe0c0', sunPos: [3, 9, 7], shadowR: 7 });
  ground(s, 30, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#5a3a2a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#4a2e20'; g.lineWidth = 4; for (let x = 0; x < w; x += 40) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }, [6, 6])));
  plane(s, 14, 5, wallTex('#8c2f39', '#7f2832', 48, true), 0, 2.5, -2.8);
  // ventana con la ciudad de noche
  plane(s, 2.4, 1.4, texMat(canvasTex(320, 200, (g, w, h) => { g.fillStyle = '#0b1030'; g.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { const bx = i * 24, bh = 50 + hash(i) * 110; g.fillStyle = '#1a1f4a'; g.fillRect(bx, h - bh, 22, bh); g.fillStyle = '#ffd77a'; for (let j = 0; j < 10; j++) if (hash(i * 9 + j) > .55) g.fillRect(bx + 4 + (j % 2) * 9, h - bh + 8 + (j >> 1) * 16, 6, 8); } }), { e: '#ffffff', ei: .5 }), -2.3, 2.4, -2.77);
  rbox(s, 2.6, .12, .2, '#3a2418', -2.3, 1.65, -2.7);
  // cuadro y plantas
  rbox(s, 1.1, .8, .05, '#d9b26a', 2.2, 2.6, -2.75); plane(s, .95, .65, texMat(tex.sign('♥', '#ff6fa3', '#fff', 256, 180, 120)), 2.2, 2.6, -2.72);
  planta(s, 3.4, 0, -2.3, 1.2); planta(s, -3.6, 0, -2.3, 1.0);
  // mesa para dos
  const T = group(s, 0, 0, -.5); s.userData.table = T;
  rbox(T, 1.5, .06, .9, '#f4efe6', 0, .76, 0); rbox(T, 1.56, .3, .96, '#f4efe6', 0, .62, 0, { op: .95 });
  cyl(T, .06, .06, .75, '#222', 0, .37, 0); cyl(T, .35, .35, .04, '#222', 0, .02, 0);
  // vela (luz cálida)
  cyl(T, .05, .05, .16, '#fff8e8', 0, .87, 0); s.userData.flame = sph(T, .03, '#ffd04a', 0, .98, 0, { e: '#ffb020', ei: 2 });
  const cl = new THREE.PointLight('#ffb35a', 3.5, 4); cl.position.set(0, 1.2, -.3); s.add(cl); s.userData.candle = cl;
  // platos y copas
  for (const sx of [-1, 1]) { cyl(T, .2, .18, .03, '#ffffff', sx * .45, .8, .05, {}, 24); copa(T, sx * .55, .79, -.25, sx < 0 ? '#ffd21f' : '#ff6fa3'); }
  s.userData.nachos = group(T, .3, .8, -.02); cyl(s.userData.nachos, .16, .12, .05, '#c8102e', 0, .02, 0, {}, 20); for (let i = 0; i < 7; i++) { const n = cyl(s.userData.nachos, .05, .05, .01, '#f2c14e', Math.cos(i) * .07, .06 + i * .004, Math.sin(i) * .07, {}, 3); n.rotation.x = .4; }
  s.userData.dessert = group(T, -.28, .8, -.02); cyl(s.userData.dessert, .09, .09, .07, '#6b3a1e', 0, .04, 0, {}, 16); sph(s.userData.dessert, .03, '#c8102e', 0, .1, 0); s.userData.dessert.visible = false;
  // la cuenta: bandejita con ticket, justo en el medio
  const B = group(T, 0, .8, .3); B.scale.setScalar(1.6); s.userData.bill = B; rbox(B, .22, .02, .32, '#1b1b22', 0, 0, 0); rbox(B, .16, .01, .24, '#ffffff', 0, .015, 0); B.visible = false;
  // camarero al fondo: barra
  rbox(s, 3.2, 1.1, .6, '#4a2f22', 2.2, .55, -2.3); rbox(s, 3.4, .08, .75, '#b88a5a', 2.2, 1.12, -2.3);
  s.userData.fairy = []; for (let i = 0; i < 20; i++) s.userData.fairy.push(sph(s, .045, '#ffe27a', -4.2 + i * .44, 4.1 - Math.sin(i / 19 * Math.PI) * .45, -2.7, { e: '#ffd04a', ei: 1.2 }));
  return s;
}
export function candle(sc, t) { if (sc.userData.flame) { sc.userData.flame.scale.set(1, 1 + .25 * Math.sin(t * 23) + .1 * Math.sin(t * 7), 1); sc.userData.candle.intensity = 3.2 + .5 * Math.sin(t * 19); } }
