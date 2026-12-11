// Decorados del vídeo de política (v3). Regla: cada objeto se construye UNA vez con la misma función
// (urna, sobre, calendario) y aparece igual en todos los decorados donde sale.
import { THREE, mat, box, rbox, cyl, sph, group, plane, ground, canvasTex, texMat, newScene, hash, INK } from './core.js';
import { tex } from './sets.js';

// ---------- partidos (resultados provisionales 29N, orden izquierda→derecha del hemiciclo) ----------
export const OTRO = '#b9b3c9';
export const PARTIES = [
  ['FA', 10, OTRO], ['ERC', 11, OTRO], ['BILDU', 7, OTRO], ['ADELANTE', 4, OTRO], ['COMPROMÍS', 3, OTRO], ['BNG', 2, OTRO],
  ['PSOE', 117, '#d9262c'], ['PNV', 3, OTRO], ['CC', 2, OTRO], ['JUNTS', 5, OTRO], ['PP', 132, '#1e63c6'], ['UPN', 2, OTRO], ['VOX', 52, '#55a630'],
];
export const COL = { PP: '#1e63c6', PSOE: '#d9262c', VOX: '#55a630', OTRO };

// ---------- objetos compartidos ----------
export function sobre(p, x, y, z, s = 1) { // sobre de voto: blanco con solapa gris
  const g = group(p, x, y, z); g.scale.setScalar(s);
  rbox(g, .34, .014, .24, '#fbfaf6', 0, 0, 0, { r: .9 });
  const f = new THREE.Mesh(new THREE.CircleGeometry(.17, 3), mat('#e3e0d6')); f.rotation.x = -Math.PI / 2; f.rotation.z = Math.PI / 2; f.scale.set(.75, 1, 1); f.position.set(0, .009, -.06); g.add(f);
  return g;
}
export function urna(p, x, y, z, s = 1) { // urna transparente con tapa azul y ranura
  const g = group(p, x, y, z); g.scale.setScalar(s);
  const glass = new THREE.MeshStandardMaterial({ color: '#dff1ff', transparent: true, opacity: .32, roughness: .1, metalness: .1, depthWrite: false });
  const b = new THREE.Mesh(new THREE.BoxGeometry(.7, .55, .5), glass); b.position.y = .275; g.add(b);
  for (const [dx, dz] of [[-.35, -.25], [.35, -.25], [-.35, .25], [.35, .25]]) box(g, .03, .55, .03, '#2f5fa8', dx, .275, dz);
  rbox(g, .76, .07, .56, '#2f5fa8', 0, .585, 0, { r: .5 }); box(g, .32, .075, .04, '#111', 0, .6, 0);
  rbox(g, .76, .04, .56, '#2f5fa8', 0, .02, 0);
  for (let i = 0; i < 5; i++) { const e = sobre(g, (hash(i) - .5) * .4, .06 + i * .018, (hash(i * 3) - .5) * .25); e.rotation.y = hash(i * 7) * 3; }
  return g;
}
// calendario de diciembre 2026 con el 15, el 23 y el 31 marcados (siempre igual en todos los decorados)
const MARKS = { 15: 'JUNTA', 23: 'CORTES', 31: 'AYUDAS' };
let calTex = null;
function calendarTex() {
  if (calTex) return calTex;
  calTex = canvasTex(512, 600, (g, w, h) => {
    g.fillStyle = '#fbf7ee'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#c8102e'; g.fillRect(0, 0, w, 110);
    g.fillStyle = '#fff'; g.font = '64px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('DICIEMBRE', w / 2, 58);
    g.fillStyle = '#16141c'; g.font = '26px Lilita'; ['L', 'M', 'X', 'J', 'V', 'S', 'D'].forEach((d, i) => g.fillText(d, 36 + i * 73, 140));
    const first = (new Date(2026, 11, 1).getDay() + 6) % 7; // lunes = 0
    for (let d = 1; d <= 31; d++) {
      const k = first + d - 1, cx = 36 + (k % 7) * 73, cy = 200 + Math.floor(k / 7) * 80;
      g.fillStyle = '#16141c'; g.font = '40px Lilita'; g.fillText(String(d), cx, cy);
      if (MARKS[d]) { g.strokeStyle = '#e0141b'; g.lineWidth = 7; g.beginPath(); g.ellipse(cx, cy, 33, 29, -.1, 0, 7); g.stroke(); g.fillStyle = '#e0141b'; g.font = '15px Lilita'; g.fillText(MARKS[d], cx, cy + 33); }
    }
  });
  return calTex;
}
// devuelve el plano; userData.day(d) → posición en el mundo del número d
export function calendario(p, x, y, z, s = 1, rotY = 0) {
  const g = group(p, x, y, z); g.rotation.y = rotY;
  rbox(g, 1.06 * s, 1.24 * s, .04, '#5a3b26', 0, 0, -.03);
  const m = plane(g, 1.0 * s, 1.17 * s, texMat(calendarTex()), 0, 0, 0);
  const first = (new Date(2026, 11, 1).getDay() + 6) % 7;
  g.userData.day = (d) => { const k = first + d - 1, cx = 36 + (k % 7) * 73, cy = 200 + Math.floor(k / 7) * 80; const v = new THREE.Vector3((cx / 512 - .5) * 1.0 * s, (.5 - cy / 600) * 1.17 * s, .01); g.updateMatrixWorld(true); return v.applyMatrix4(g.matrixWorld); };
  return g;
}

// ---------- hemiciclo ----------
export function congresoSet() {
  const s = newScene({ skyTop: '#3b2a24', skyBot: '#3b2a24', clouds: false, fog: false, sun: 1.7, sunColor: '#fff0d8', hemi: 1.5, hemiSky: '#ffe9cc', hemiGround: '#5a3020', sunPos: [4, 18, 12], shadowR: 14 });
  ground(s, 70, '#7a2b2b');
  plane(s, 40, 14, '#8a5a35', 0, 7, -11);                       // pared del fondo (madera)
  for (let i = -4; i <= 4; i++) box(s, .25, 14, .2, '#6e4426', i * 4.2, 7, -10.85);
  plane(s, 40, 1.2, '#c9a54a', 0, 11.4, -10.8);                  // friso dorado
  const C = new THREE.Vector3(0, 0, 1.5); s.userData.center = C;
  // tribuna
  rbox(s, 2.4, 1.0, .9, '#6e4426', 0, .5, C.z + .2); rbox(s, .8, .25, .5, '#5a3b26', 0, 1.15, C.z + .1);
  rbox(s, 6, .6, 1.2, '#7b4c2c', 0, .3, C.z - 1.6);              // mesa de la presidencia
  // escaños: 9 filas en semicírculo, 350 en total
  const rows = 9, r0 = 2.9, dr = .62, sum = Array.from({ length: rows }, (_, k) => r0 + k * dr).reduce((a, b) => a + b, 0);
  const counts = Array.from({ length: rows }, (_, k) => Math.round(350 * (r0 + k * dr) / sum)); counts[rows - 1] += 350 - counts.reduce((a, b) => a + b, 0);
  const seats = [];
  for (let k = 0; k < rows; k++) { const r = r0 + k * dr, n = counts[k]; for (let i = 0; i < n; i++) { const th = Math.PI * (i + .5) / n; seats.push({ th, k, x: C.x + r * Math.cos(th), z: C.z - r * Math.sin(th), y: k * .26 }); } }
  seats.sort((a, b) => b.th - a.th || a.k - b.k);
  const geo = new THREE.BoxGeometry(.3, .42, .3); geo.translate(0, .21, 0);
  const seatMesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: .6 }), 350);
  const stepMesh = new THREE.InstancedMesh(new THREE.BoxGeometry(.5, 1, .62), mat('#6b3a22'), 350);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0);
  const party = []; let idx = 0; for (const [name, n] of PARTIES) for (let i = 0; i < n; i++) party[idx++] = name;
  const centers = {};
  seats.forEach((st, i) => {
    q.setFromAxisAngle(up, Math.atan2(C.x - st.x, C.z - st.z));
    m4.compose(new THREE.Vector3(st.x, st.y, st.z), q, sc); seatMesh.setMatrixAt(i, m4);
    m4.compose(new THREE.Vector3(st.x, st.y / 2 - .001, st.z), q, new THREE.Vector3(1, Math.max(st.y, .001), 1)); stepMesh.setMatrixAt(i, m4);
    const pn = party[i]; const c = centers[pn] || (centers[pn] = { x: 0, y: 0, z: 0, n: 0 }); c.x += st.x; c.y += st.y; c.z += st.z; c.n++;
  });
  for (const k in centers) { const c = centers[k]; centers[k] = new THREE.Vector3(c.x / c.n, c.y / c.n + .3, c.z / c.n); }
  seatMesh.castShadow = seatMesh.receiveShadow = true; stepMesh.receiveShadow = true; s.add(stepMesh); s.add(seatMesh);
  const SWAP = 37; // el escaño de A Coruña: primero del bloque PSOE, antes era del BNG
  s.userData.swapPos = new THREE.Vector3(seats[SWAP].x, seats[SWAP].y + .5, seats[SWAP].z);
  const colOf = (pn) => PARTIES.find(p => p[0] === pn)[2];
  const cA = new THREE.Color(), cB = new THREE.Color(), EMPTY = new THREE.Color('#e9e1d2'), DIM = new THREE.Color('#4a3a36');
  // o.reveal 0..1 · o.hi: lista de partidos resaltados (los demás se oscurecen) · o.swap 0..1
  s.userData.setSeats = (o = {}) => {
    const rev = o.reveal ?? 1;
    for (let i = 0; i < 350; i++) {
      let pn = party[i]; if (i === SWAP && (o.swap ?? 1) < .5) pn = 'BNG';
      cA.set(colOf(pn));
      if (i / 350 >= rev) cA.copy(EMPTY);
      else if (o.hi && !o.hi.includes(pn) && !(o.hi.includes('OTROS') && colOf(pn) === OTRO)) cA.lerp(DIM, .75);
      if (i === SWAP && o.glow) cA.lerp(cB.set('#ffffff'), o.glow);
      seatMesh.setColorAt(i, cA);
    }
    seatMesh.instanceColor.needsUpdate = true;
  };
  s.userData.setSeats({});
  s.userData.centers = centers;
  s.userData.cal = calendario(s, -5.2, 6.2, -10.7, 3.2);
  // mesa de negociación (siempre en el mismo sitio, delante a la derecha)
  const NT = group(s, 6.2, 0, 4.2); s.userData.table = NT;
  cyl(NT, .9, .9, .08, '#f2efe6', 0, .78, 0); cyl(NT, .08, .12, .78, '#5a3b26', 0, .39, 0);
  for (let i = 0; i < 3; i++) { const d = rbox(NT, .3, .01, .4, '#ffffff', -.3 + i * .3, .83, (i % 2) * .15 - .05); d.rotation.y = hash(i) - .5; }
  return s;
}

// ---------- colegio electoral ----------
export function colegioSet() {
  const s = newScene({ skyTop: '#f4efe2', skyBot: '#f4efe2', clouds: false, fog: false, sun: 1.6, hemi: 1.8, sunPos: [4, 12, 9], shadowR: 8 });
  ground(s, 40, texMat(tex.checker('#ece6d8', '#d7cdb8', 14)));
  plane(s, 20, 7, '#cfe3c8', 0, 3.5, -3);
  plane(s, 20, 1.1, '#9fc095', 0, .55, -2.99);
  plane(s, 2.6, .65, texMat(tex.sign('COLEGIO ELECTORAL', '#2f5fa8', '#fff', 1024, 256, 96)), 0, 3.2, -2.97);
  rbox(s, 2.4, .08, 1, '#b08250', 0, .86, -1.1); for (const [x, z] of [[-1.1, -1.5], [1.1, -1.5], [-1.1, -.7], [1.1, -.7]]) box(s, .07, .86, .07, '#7a5232', x, .43, z);
  s.userData.urna = urna(s, 0, .9, -1.1);
  // cabina con cortina
  const cb = group(s, -2.6, 0, -1.6); box(cb, .06, 2.1, 1.1, '#e9e9ee', -.6, 1.05, 0); box(cb, .06, 2.1, 1.1, '#e9e9ee', .6, 1.05, 0); box(cb, 1.26, .06, 1.1, '#e9e9ee', 0, 2.1, 0);
  plane(cb, 1.15, 1.6, mat('#2f5fa8', { r: .9 }), 0, 1.2, .55);
  // mesa lateral con papeletas
  rbox(s, 1.2, .06, .6, '#b08250', 2.4, .8, -1.6); box(s, .06, .8, .06, '#7a5232', 1.9, .4, -1.6); box(s, .06, .8, .06, '#7a5232', 2.9, .4, -1.6);
  for (let i = 0; i < 4; i++) rbox(s, .22, .06 + i * .01, .3, ['#fbfaf6', '#f6e7a8', '#fbfaf6', '#f6e7a8'][i], 2.0 + i * .27, .86, -1.6);
  return s;
}

// ---------- Junta Electoral ----------
export function juntaSet() {
  const s = newScene({ skyTop: '#efe4cf', skyBot: '#efe4cf', clouds: false, fog: false, sun: 1.5, hemi: 1.7, sunPos: [-3, 12, 10], shadowR: 8 });
  ground(s, 40, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#9c6b43'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7f5534'; g.lineWidth = 4; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, [8, 8])));
  plane(s, 20, 8, '#e8dcc4', 0, 4, -3);
  plane(s, 3.6, .55, texMat(tex.sign('JUNTA ELECTORAL CENTRAL', '#5a3b26', '#f6e7c1', 1024, 160, 76)), 0, 3.0, -2.97);
  s.userData.cal = calendario(s, 2.7, 2.0, -2.95, 1.25);
  // mesa con tapete verde
  rbox(s, 4.4, .1, 1.1, '#2f6b45', 0, .85, -1.4); box(s, 4.4, .75, .05, '#2f6b45', 0, .45, -.86);
  s.userData.urna = urna(s, 0, .9, -1.4, .85);
  const pile = group(s, -1.4, .9, -1.4); for (let i = 0; i < 14; i++) { const e = sobre(pile, (hash(i) - .5) * .25, i * .02, (hash(i * 5) - .5) * .15); e.rotation.y = (hash(i * 3) - .5) * .8; } s.userData.pile = pile;
  // carpeta de recursos (aparece con la palabra "recursos")
  const rec = group(s, 1.35, .9, -1.35); for (let i = 0; i < 5; i++) { const d = rbox(rec, .42, .03, .55, i % 2 ? '#f5f1e6' : '#fffdf6', (hash(i) - .5) * .05, i * .032, 0); d.rotation.y = (hash(i * 3) - .5) * .2; }
  rbox(rec, .44, .02, .57, '#c8102e', 0, -.012, 0); s.userData.recursos = rec;
  // mazo
  const gv = group(s, .9, .92, -1.1); const hd = cyl(gv, .07, .07, .22, '#5a3b26', 0, .05, 0); hd.rotation.z = Math.PI / 2; const hdl = cyl(gv, .02, .02, .36, '#7a5232', 0, .05, .18); hdl.rotation.x = Math.PI / 2; s.userData.gavel = gv;
  return s;
}

// ---------- el mundo (voto exterior) ----------
export function globeSet() {
  const s = newScene({ skyTop: '#0b1030', skyBot: '#1c2a5a', clouds: false, fog: false, sun: 2.2, hemi: 1.0, hemiSky: '#9fb6ff', sunPos: [6, 8, 12], shadowR: 8 });
  s.background = canvasTex(512, 1024, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#070a22'); gr.addColorStop(1, '#1c2a5a'); g.fillStyle = gr; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(255,255,255,${.3 + hash(i) * .7})`; g.fillRect(hash(i * 3) * w, hash(i * 7) * h, 2, 2); } });
  const land = canvasTex(1024, 512, (g, w, h) => {
    g.fillStyle = '#2f7fd0'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#5fb05a';
    const blob = (x, y, rx, ry, n = 7, seed = 0) => { for (let i = 0; i < n; i++) { g.beginPath(); g.ellipse(x + (hash(seed + i) - .5) * rx, y + (hash(seed + i * 3) - .5) * ry, rx * (.4 + hash(seed + i * 5) * .4), ry * (.4 + hash(seed + i * 7) * .4), 0, 0, 7); g.fill(); } };
    blob(230, 150, 190, 120, 9, 1); blob(300, 330, 90, 150, 7, 2);   // América
    blob(540, 120, 110, 60, 7, 3); blob(560, 280, 110, 150, 8, 4);   // Europa / África
    blob(750, 150, 220, 120, 9, 5); blob(860, 370, 80, 50, 5, 6);    // Asia / Oceanía
  });
  const G = group(s, 0, 0, 0); s.userData.globe = G;
  const sp = new THREE.Mesh(new THREE.SphereGeometry(3, 48, 32), texMat(land, { r: .7 })); G.add(sp);
  // España: la textura usa lon=0 en u=.5 → orientamos para que quede de frente
  // España en la textura: u≈.505, v≈.25 (SphereGeometry: x=-cos(2πu)·sinθ, y=cosθ, z=sin(2πu)·sinθ). G.rotation.y=-π/2 la pone de frente.
  const ph = 2 * Math.PI * .505, thv = Math.PI * .25;
  const sv = new THREE.Vector3(-Math.cos(ph) * Math.sin(thv), Math.cos(thv), Math.sin(ph) * Math.sin(thv));
  G.rotation.y = -Math.PI / 2;
  // marcador de España (siempre el mismo)
  const pin = group(G, 0, 0, 0); s.userData.pin = pin;
  s.userData.spainLocal = sv.clone().multiplyScalar(3.02);
  cyl(pin, .05, .05, .5, '#ffffff', 0, .25, 0); sph(pin, .14, '#ffd21f', 0, .55, 0, { e: '#ffc400', ei: .6 });
  pin.position.copy(s.userData.spainLocal); pin.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), sv.clone().normalize());
  // sobres que viajan (mismo modelo que en la urna)
  s.userData.envs = []; for (let i = 0; i < 16; i++) { const e = sobre(s, 0, 0, 0, 1.4); e.visible = false; s.userData.envs.push(e); }
  return s;
}

// ---------- tu casa ----------
export function casaSet() {
  const s = newScene({ skyTop: '#fde9cf', skyBot: '#fde9cf', clouds: false, fog: false, sun: 1.5, hemi: 1.7, sunPos: [-4, 11, 9], shadowR: 8 });
  ground(s, 30, texMat(canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c8955f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ae7b48'; g.lineWidth = 4; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } }, [6, 6])));
  plane(s, 16, 6, '#f3c98b', 0, 3, -2.5);
  s.userData.cal = calendario(s, -1.5, 2.05, -2.45, 1.1);
  // sofá
  rbox(s, 2.2, .45, .9, '#3d7a8c', 1.4, .35, -1.8); rbox(s, 2.2, .7, .25, '#3d7a8c', 1.4, .75, -2.2); rbox(s, .25, .6, .9, '#356b7a', .35, .5, -1.8); rbox(s, .25, .6, .9, '#356b7a', 2.45, .5, -1.8);
  // lámpara de pie con bombilla (la "luz")
  cyl(s, .2, .25, .05, '#333', -2.6, .03, -1.9); cyl(s, .025, .025, 1.7, '#333', -2.6, .88, -1.9);
  s.userData.bulb = sph(s, .14, '#fff3b0', -2.6, 1.82, -1.9, { e: '#ffe27a', ei: 1 });
  cyl(s, .1, .32, .3, '#f6e3c0', -2.6, 1.98, -1.9, { op: .85 });
  s.userData.lamp = new THREE.PointLight('#ffd58a', 4, 6); s.userData.lamp.position.set(-2.6, 1.8, -1.6); s.add(s.userData.lamp);
  // árbol de Navidad (siempre ahí)
  const tr = group(s, 3.1, 0, -1.6); cyl(tr, .08, .1, .3, '#6b4a2f', 0, .15, 0);
  for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(.7 - i * .18, .8, 8), mat('#2f7d3a', { flat: true })); c.position.y = .6 + i * .45; c.castShadow = true; tr.add(c); }
  for (let i = 0; i < 12; i++) { const a = i * 2.4, y = .45 + (i % 4) * .33; sph(tr, .06, ['#e0141b', '#ffd21f', '#2f5fa8'][i % 3], Math.cos(a) * (.6 - (y - .4) * .35), y, Math.sin(a) * (.6 - (y - .4) * .35), { e: ['#e0141b', '#ffd21f', '#2f5fa8'][i % 3], ei: .3 }); }
  sph(tr, .12, '#ffd21f', 0, 1.95, 0, { e: '#ffcc00', ei: .7 });
  // mesita con la factura de la luz
  rbox(s, .8, .05, .5, '#8b5e3c', -.2, .5, -1.4); box(s, .05, .5, .05, '#6b4a2f', -.5, .25, -1.4); box(s, .05, .5, .05, '#6b4a2f', .1, .25, -1.4);
  const bill = rbox(s, .3, .01, .4, '#ffffff', -.25, .535, -1.4); bill.rotation.y = .2;
  return s;
}
