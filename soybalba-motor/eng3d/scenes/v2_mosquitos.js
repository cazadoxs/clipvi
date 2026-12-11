// Vídeo de prueba 2: "¿Qué pasaría si desaparecieran los mosquitos?"
// 0-3 s gancho (tú + mosquito) · 3-10 s regalito (te quedas sin chocolate) · 10-29 s info (cacao) · 29-34 s 2º gancho (lo peor: el Ártico) · desarrollo · cierre con votación
import { THREE, S, V3, Actor, camLook, camMove, shake, project, wordT, clamp, lerp, pr, eOut, eIn, eIO, eBack, hash, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, box, sph, group } from '../core.js';
import { bedroomSet, jungleSet, kitchenSet, arcticSet, makeBird, waterSet, jengaSet } from '../sets2.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
function mosquito(x, y, s, t, seed = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 7 + seed) * .2);
  const fl = Math.sin(t * 90 + seed) * .5 + .5;
  ctx.fillStyle = 'rgba(220,235,255,.75)'; ctx.strokeStyle = INK; ctx.lineWidth = 3;
  for (const d of [-1, 1]) { ctx.save(); ctx.rotate(d * (.5 + fl * .5)); ctx.beginPath(); ctx.ellipse(d * 26, -18, 26, 10, d * .3, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  ctx.lineWidth = 3; for (let i = 0; i < 3; i++) for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * 4, 6 + i * 5); ctx.lineTo(d * (22 + i * 4), 24 + i * 10); ctx.lineTo(d * (26 + i * 4), 42 + i * 8); ctx.stroke(); }
  ctx.fillStyle = '#3a3226'; ctx.beginPath(); ctx.ellipse(0, 10, 9, 26, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -20, 10, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(0, -52); ctx.stroke();
  ctx.fillStyle = '#ff3b30'; for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(d * 6, -22, 4, 0, 7); ctx.fill(); }
  ctx.restore();
}
function bee(x, y, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(230,240,255,.8)'; ctx.strokeStyle = INK; ctx.lineWidth = 4; const fl = Math.sin(t * 80) * .3;
  for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(d * 14, -28, 18, 26, d * (.4 + fl), 0, 7); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#f5c518'; ctx.beginPath(); ctx.ellipse(0, 0, 40, 28, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; for (const x2 of [-10, 10]) ctx.fillRect(x2 - 5, -26, 10, 52);
  ctx.beginPath(); ctx.arc(38, -6, 16, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(44, -10, 5, 0, 7); ctx.fill();
  ctx.restore();
}
const zzz = (g, by, hy, lt) => { g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 6; g.font = '80px Lilita'; for (let i = 0; i < 3; i++) { const p = ((lt * .6 + i / 3) % 1); g.globalAlpha = 1 - p; g.strokeText('z', 120 + p * 80, hy - 120 - p * 200); g.fillText('z', 120 + p * 80, hy - 120 - p * 200); } g.globalAlpha = 1; };
const chocHand = (g) => { g.fillStyle = '#5a2f1b'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-45, -90, 90, 110); g.strokeRect(-45, -90, 90, 110); g.fillStyle = '#c8102e'; g.fillRect(-48, -20, 96, 44); g.strokeRect(-48, -20, 96, 44); g.strokeStyle = '#3a1d10'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, -90); g.lineTo(0, -20); g.moveTo(-45, -55); g.lineTo(45, -55); g.stroke(); };

export function build(S) {
  const T = (re, n = 0) => wordT(re, n);
  const BR = bedroomSet(true), BD = bedroomSet(false), JG = jungleSet(), KT = kitchenSet(), AR = arcticSet(), WT = waterSet(), JN = jengaSet();
  const bNov = new Actor(BR, NOV), dNov = new Actor(BD, NOV), kNov = new Actor(KT, NOV), aNov = new Actor(AR, Object.assign({}, NOV, { hat: 'cap', hatColor: '#3d5a80' }));
  const birds = []; for (let i = 0; i < 26; i++) birds.push(makeBird(AR, i % 3 ? '#f4f1ea' : '#cdb48a'));
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  const mosqAround = (cx, cy, r, t, n = 1, s = 1) => { for (let i = 0; i < n; i++) { const a = t * (2.2 + i * .3) + i * 2; mosquito(cx + Math.cos(a) * r * (1 + .2 * Math.sin(t * 3 + i)), cy + Math.sin(a * 1.3) * r * .6, s, t, i); } };

  // ===== 0-3 s GANCHO: tú, en la cama, con un mosquito en la oreja
  shot(0, BR, (lt) => {
    bNov.at(0, .2, -.3).pose({ mood: lt > .9 ? 'angry' : 'tired', look: [1, -.3], armL: 20, armR: lt > 1.2 ? 150 : 20, legsHidden: true, blink: 0 });
    camMove(lt / 1.9, { pos: V3(.9, 1.3, 2.0), look: V3(0, 1.2, -.3), fov: 38 }, { pos: V3(.6, 1.3, 1.4), look: V3(0, 1.25, -.3), fov: 34 });
  }, { whip: false, sfx: [[0, 'bubble', .5]], overlay: (lt) => { const [x, y] = project(V3(.35, 1.5, -.3)); mosqAround(x, y, 140, lt, 1, 1.4); } });
  shot(T(/^cuidado$/), BR, (lt) => {
    bNov.at(0, .2, -.3).pose({ mood: 'angry', armL: 160, armR: 160, legsHidden: true, talk: talkMouth(lt, lt < 1) });
    camLook(V3(0, 1.3, 2.6), V3(0, 1.25, -.3), 40);
  }, { sfx: [[0, 'pop', .7]], overlay: (lt) => thought(lt, 0, 9, W / 2 + 180, 560, 190, (x, y, w, h, l) => { mosquito(x + w / 2, y + h / 2, 2.4, l); ctx.strokeStyle = '#ff2a1f'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, 120, 0, 7); ctx.moveTo(x + w / 2 - 85, y + h / 2 - 85); ctx.lineTo(x + w / 2 + 85, y + h / 2 + 85); ctx.stroke(); }) });
  // ===== 3-10 s REGALITO: desaparecen... y tu chocolate también
  shot(T(/^Porque$/), BR, (lt) => {
    bNov.at(0, .2, -.3).pose({ mood: lt > 1.6 ? 'happy' : 'neutral', armL: 20, armR: 20, legsHidden: true, look: [0, -.5] });
    camMove(lt / 3, { pos: V3(-1.6, 2.6, 3.4), look: V3(0, 1.2, 0), fov: 46 }, { pos: V3(-1.2, 2.2, 2.8), look: V3(0, 1.2, 0), fov: 44 });
  }, { sfx: [[1.7, 'pop', .6], [1.9, 'pop', .6], [2.1, 'pop', .6], [2.3, 'sparkle', .5]], overlay: (lt) => {
    for (let i = 0; i < 7; i++) { const tx = 200 + hash(i) * 680, ty = 450 + hash(i * 3) * 700, die = 1.7 + i * .1; if (lt < die) mosquito(tx + Math.sin(lt * 3 + i) * 40, ty + Math.cos(lt * 2 + i) * 30, 1, lt, i); puff(tx, ty, lt, die, .6, '#ffffff'); }
  } });
  shot(T(/^tú$/, 0) - .1, KT, (lt, p, t) => {
    kNov.at(0, 0, .7).pose({ mood: lt > 1.0 ? 'shock' : 'happy', armR: 120, handR: lt < 1.0 ? chocHand : null, armL: 20, blink: blinkAt(lt) }); kNov.visible = true;
    for (const it of KT.userData.items) it.visible = false;
    camMove(lt / 3, { pos: V3(0, 1.2, 3.4), look: V3(0, 1.0, .7), fov: 36 }, { pos: V3(0, 1.15, 2.6), look: V3(0, 1.0, .7), fov: 34 });
  }, { sfx: [[1.0, 'pop', 1], [1.15, 'wahwah', .9]], overlay: (lt) => { const [x, y] = project(V3(.55, 1.25, .7)); puff(x, y, lt, 1.0, .9, '#8b5a3c'); const q = eBack(pr(lt, 1.2, 1.5)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 470); ctx.scale(q, q); ctx.rotate(-.05); txt('SIN CHOCOLATE', 0, 0, 100, { color: '#ffd21f', stroke: 18 }); ctx.restore(); } } });
  // ===== 10-29 s INFO: el cacao
  shot(T(/^La$/, 0), JG, (lt) => {
    const C = JG.userData.cacao;
    camMove(lt / 6, { pos: V3(3.5, 2.2, 5), look: V3(0, 1.8, -1.5), fov: 44 }, { pos: V3(1.3, 1.7, 1.3), look: V3(0, 1.5, -1.5), fov: 38 }, eIO);
  }, { sfx: [[0, 'whoosh', .8], [3.8, 'boing', .7]], overlay: (lt, p, t) => {
    // una abeja intenta entrar y rebota
    if (lt > 2.6) { const q = lt - 2.6; const bx = lerp(-100, 560, clamp(q / 1.3)) - (q > 1.3 ? (q - 1.3) * 500 : 0); const by = 900 + Math.sin(q * 8) * 40 - (q > 1.3 ? (q - 1.3) * 300 : 0); bee(bx, by, 1.8, lt); if (q > 1.25 && q < 1.8) txt('¡BOING!', 640, 780, 70, { color: '#ffd21f', stroke: 14 }); }
    const [fx, fy] = project(V3(.2, 1.6, -1.2)); if (lt > 1.2 && lt < 2.6) arrowDown(fx, fy - 120, .8, lt, 1.2);
  } });
  shot(T(/^Solo$/), JG, (lt) => {
    const F = JG.userData.flower;
    camMove(lt / 5, { pos: V3(0, 54.2, 3.0), look: V3(0, 50.2, 0), fov: 44 }, { pos: V3(.3, 53.4, 2.2), look: V3(0, 50.25, 0), fov: 40 });
  }, { sfx: [[.2, 'bubble', .5], [2.6, 'ding', .6]], overlay: (lt, p, t) => {
    const [x, y] = project(V3(0, 50.35, 0)); const q = clamp(lt / 2.2); mosquito(lerp(x + 380, x, eOut(q)), lerp(y - 300, y - 10, eOut(q)), .45, lt);
    card(t, T(/^tamaño$/), 999, W / 2, 470, 760, 420, '¿CÓMO DE PEQUEÑO?', (cx, cy, w, h) => {
      ctx.fillStyle = '#9aa3ad'; ctx.fillRect(cx + 40, cy + h / 2 - 8, 330, 16); ctx.beginPath(); ctx.arc(cx + 70, cy + h / 2, 48, 0, 7); ctx.fillStyle = '#d0021b'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
      txt('alfiler', cx + 200, cy + h / 2 + 70, 34, { color: INK, shadow: false });
      mosquito(cx + w - 140, cy + h / 2 - 10, .7, t); txt('≈ 1-3 mm', cx + w - 140, cy + h / 2 + 70, 34, { color: INK, shadow: false });
    });
  } });
  shot(T(/^Sin$/, 0), JG, (lt) => {
    const C = JG.userData.cacao; C.userData.pods.forEach((p, i) => { const q = eIn(pr(lt, .4 + i * .08, .9 + i * .08)); p.position.y = p.userData.y0 ?? (p.userData.y0 = p.position.y); p.position.y = p.userData.y0 - q * p.userData.y0; p.material = q > .1 ? p.material : p.material; p.scale.set(.9 * (1 - q * .3), 1.7 * (1 - q * .3), .9); });
    camLook(V3(2.2, 1.6, 2.6), V3(0, 1.3, -1.5), 42);
  }, { sfx: [[.5, 'thud', .4], [.8, 'thud', .4], [1.1, 'thud', .4]], overlay: (lt) => { const q = eBack(pr(lt, .3, .6)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 470); ctx.scale(q, q); txt('= 0 CACAO', 0, 0, 110, { color: '#ff3b30', stroke: 18 }); ctx.restore(); } } });
  shot(T(/^Y$/, 1), KT, (lt, p, t) => {
    const items = KT.userData.items; const ts = [T(/^chocolate,/), T(/^bombones/), T(/^merienda/)];
    items.forEach((it, i) => it.visible = t < ts[i] + .1);
    kNov.at(1.25, 0, 1.0).pose({ mood: t > ts[2] ? 'sad' : 'shock', armL: 20, armR: 20, look: [0, .6], blink: blinkAt(lt) });
    camMove(lt / 5.5, { pos: V3(.55, 1.5, 6.0), look: V3(.55, 1.0, -.2), fov: 46 }, { pos: V3(.55, 1.4, 5.4), look: V3(.55, 1.0, -.2), fov: 46 });
  }, { sfx: [[0, 'whoosh', .5]], overlay: (lt, p, t) => { const ts = [T(/^chocolate,/), T(/^bombones/), T(/^merienda/)]; const pts = [V3(-1.1, .95, -.4), V3(.1, .95, -.5), V3(1.2, .95, -.4)]; ts.forEach((tt, i) => { const [x, y] = project(pts[i]); puff(x, y, t, tt + .1, 1, '#c9a27a'); }); } });
  // ===== 29-34 s 2º GANCHO
  shot(T(/^Pero$/), BR, (lt) => {
    bNov.at(0, .2, -.3).pose({ mood: 'shock', armL: 30, armR: 30, legsHidden: true, look: [0, 0] });
    camMove(lt / 2, { pos: V3(0, 1.3, 1.9), look: V3(0, 1.25, -.3), fov: 36 }, { pos: V3(0, 1.28, 1.0), look: V3(0, 1.26, -.3), fov: 32 }, eIn);
  }, { sfx: [[0, 'heart', 1], [.9, 'heart', 1]], overlay: (lt) => { ctx.fillStyle = `rgba(0,0,0,${clamp(lt / 1.6) * .4})`; ctx.fillRect(0, 0, W, H); } });
  shot(T(/^Lo$/, 0), AR, (lt) => {
    AR.userData.swarm.visible = false; aNov.visible = false; birds.forEach(b => b.visible = false);
    camMove(lt / 2.4, { pos: V3(0, 60, 60), look: V3(0, 0, -60), fov: 50 }, { pos: V3(0, 12, 30), look: V3(0, 4, -40), fov: 50 }, eOut);
  }, { blur: 2, sfx: [[0, 'whoosh', 1]], overlay: (lt) => { flash(lt, 0, .2); const q = eBack(pr(lt, .5, .8)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 520); ctx.scale(q, q); txt('ÁRTICO', 0, 0, 150, { color: '#ffffff', stroke: 22, strokeColor: '#1d3557' }); ctx.restore(); } } });
  // ===== DESARROLLO
  shot(T(/^Allí,/), AR, (lt) => {
    const sw = AR.userData.swarm; sw.visible = true; const g = eOut(pr(lt, 0, 4)); sw.scale.setScalar(.3 + g * .9); sw.rotation.y = lt * .2; sw.material.opacity = .4 + g * .5;
    AR.userData.sun.intensity = 2.2 - g * 1.3; AR.userData.hemi.intensity = 1.7 - g * .7;
    aNov.visible = true; aNov.at(.9, 0, 5.4).pose({ mood: g > .5 ? 'shock' : 'neutral', look: [0, -1], armL: g > .6 ? 150 : 20, armR: g > .6 ? 150 : 20, blink: blinkAt(lt) });
    camMove(lt / 5.5, { pos: V3(2, 1.6, 9), look: V3(0, 4, -20), fov: 50 }, { pos: V3(1, 1.2, 8), look: V3(0, 8, -30), fov: 56 });
  }, { sfx: [[0, 'bubble', .4], [1.5, 'rise', .6]], overlay: (lt) => { const g = eOut(pr(lt, 0, 4)); ctx.fillStyle = `rgba(20,20,30,${g * .25})`; ctx.fillRect(0, 0, W, H); } });
  shot(T(/^Y$/, 2), AR, (lt, p, t) => {
    aNov.visible = false;
    const sw = AR.userData.swarm; sw.visible = true; sw.scale.setScalar(1.2 - eOut(clamp(lt / 6)) * .5); sw.rotation.y = lt * .2;
    AR.userData.sun.intensity = 1.4; AR.userData.hemi.intensity = 1.2;
    birds.forEach((b, i) => { b.visible = true; const ph = (lt * .35 + i / birds.length) % 1; b.position.set(-60 + ph * 120 + Math.sin(i) * 6, 6 + (i % 5) * 2.4 + Math.sin(lt * 2 + i) * .8, -38 + (i % 7) * 1.5 - 4); b.rotation.y = Math.PI / 2; b.scale.setScalar(2.2); for (const w of b.userData.wings) w.rotation.z = Math.sin(lt * 14 + i) * .7 * (w.position.x > 0 ? 1 : -1); });
    camMove(lt / 6.3, { pos: V3(-10, 8, -14), look: V3(0, 8, -40), fov: 46 }, { pos: V3(10, 7, -16), look: V3(0, 8, -40), fov: 46 });
  }, { sfx: [[.5, 'whoosh', .5]], overlay: (lt, p, t) => card(t, T(/^miles$/, 0) - .2, T(/^Sin$/, 1), W / 2, 560, 760, 560, 'MILES DE KM', (x, y, w, h, l) => {
    ctx.fillStyle = '#a8d5f2'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#f4f7f8'; ctx.fillRect(x, y, w, 90); ctx.fillStyle = '#9cc58a'; ctx.beginPath(); ctx.ellipse(x + w * .35, y + h * .55, 200, 140, .3, 0, 7); ctx.fill();
    const q = clamp(l / 1.2); ctx.strokeStyle = '#d0021b'; ctx.lineWidth = 10; ctx.setLineDash([22, 14]); ctx.beginPath(); ctx.moveTo(x + w * .4, y + h - 30); ctx.quadraticCurveTo(x + w * .8, y + h * .5, lerp(x + w * .4, x + w * .55, q), lerp(y + h - 30, y + 50, q)); ctx.stroke(); ctx.setLineDash([]);
    txt('🐦', lerp(x + w * .4, x + w * .55, q), lerp(y + h - 30, y + 50, q), 56, { shadow: false, font: 'sans-serif', weight: 400 });
  }) });
  shot(T(/^Sin$/, 1), AR, (lt) => {
    birds.forEach(b => b.visible = false); AR.userData.swarm.visible = false; AR.userData.sun.intensity = 2; AR.userData.hemi.intensity = 1.6;
    const N = AR.userData.nest; N.userData.chicks.forEach((c, i) => { const o = (Math.sin(lt * 10 + i * 2) * .5 + .5) * .5; c.userData.b1.rotation.x = Math.PI / 2 - .2 - o; c.userData.b2.rotation.x = Math.PI / 2 + .2 + o; c.position.y = .35 + Math.abs(Math.sin(lt * 5 + i)) * .05; });
    camMove(lt / 4.5, { pos: V3(6, 1.6, 12.6), look: V3(6, .4, 10), fov: 40 }, { pos: V3(6.2, 1.1, 11.6), look: V3(6, .45, 10), fov: 38 });
  }, { sfx: [[.3, 'tick', .8], [.6, 'tick', .8], [.9, 'tick', .8], [1.2, 'tick', .8], [2.6, 'wahwah', .6]], overlay: (lt, p, t) => { const q = eBack(pr(t, T(/^nada$/), T(/^nada$/) + .3)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 470); ctx.scale(q, q); txt('NADA QUE COMER', 0, 0, 92, { color: '#ffd21f', stroke: 16 }); ctx.restore(); } } });
  shot(T(/^Y$/, 3), WT, (lt) => {
    const F = WT.userData.fish; F.forEach((f, i) => { const a = lt * .5 + i * .7; f.position.set(Math.cos(a) * (2 + i * .3), 1.3 + (i % 3) * .7 + Math.sin(lt + i) * .2, -3 + Math.sin(a) * 2); f.rotation.y = -a; f.userData.tail.rotation.y = Math.sin(lt * 12 + i) * .5; });
    WT.userData.larvae.forEach((l, i) => { l.rotation.z = Math.sin(lt * 8 + i) * .6; l.visible = lt < 2 + i * .08; });
    camMove(lt / 5.4, { pos: V3(0, 2.4, 5), look: V3(0, 1.8, -3), fov: 46 }, { pos: V3(.6, 2.1, 3.8), look: V3(0, 1.8, -3), fov: 44 });
  }, { sfx: [[0, 'splash', .8], [.4, 'bubble', .6], [2.2, 'bubble', .5]], overlay: (lt) => { ctx.fillStyle = 'rgba(0,80,140,.12)'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 18; i++) { const y = H - ((lt * 160 + i * 140) % H); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(100 + hash(i) * 880 + Math.sin(lt * 2 + i) * 20, y, 6 + hash(i * 3) * 10, 0, 7); ctx.stroke(); } } });
  shot(T(/^Si$/, 1), JN, (lt, p, t) => {
    const Tw = JN.userData.tower, sm = JN.userData.small;
    const pull = eIO(pr(t, T(/^pieza/) , T(/^pequeña/) + .6)); sm.position.x = pull * 2.6;
    const fall = pr(t, T(/^tambalea/) - .1, T(/^tambalea/) + 1.6);
    Tw.rotation.z = Math.sin(fall * 30) * .05 * (1 - fall) + eIn(fall) * .9; Tw.rotation.x = Math.sin(fall * 26) * .03;
    camMove(lt / 4, { pos: V3(4.8, 2.6, 7.0), look: V3(.4, 1.4, 0), fov: 42 }, { pos: V3(4.0, 1.8, 6.0), look: V3(.6, 1.2, 0), fov: 44 });
    if (fall > 0) shake(.05 * (1 - fall), lt);
  }, { sfx: [[.6, 'whoosh', .4], [2.8, 'thud', .9], [3.2, 'thud', .9], [3.5, 'thud', .7]] });
  // ===== cierre
  shot(T(/^Eso$/), BD, (lt) => {
    dNov.at(0, .2, -.3).pose({ mood: 'sleep', armL: 20, armR: 20, legsHidden: true, extra: (g, by, hy) => zzz(g, by, hy, lt) });
    camMove(lt / 4.6, { pos: V3(1.8, 2.0, 2.8), look: V3(0, 1.0, -.3), fov: 42 }, { pos: V3(1.0, 1.7, 2.0), look: V3(0, 1.1, -.3), fov: 38 });
  }, { sfx: [[0, 'sparkle', .5]] });
  shot(T(/^¿Merecería$/), BD, (lt, p, t) => {
    dNov.at(0, .2, -.3).pose({ mood: 'smug', armL: 20, armR: 20, legsHidden: true, look: [0, 0], blink: blinkAt(lt) });
    camLook(V3(0, 1.3, 1.9), V3(0, 1.22, -.3), 36);
  }, { sfx: [[0, 'pop', .7], [.4, 'pop', .7]], overlay: (lt, p, t) => {
    for (const [i, lab, col, x] of [[0, 'SÍ 👍', '#2ecc71', W / 2 - 220], [1, 'NO 👎', '#ff3b30', W / 2 + 220]]) { const q = eBack(pr(lt, .1 + i * .25, .4 + i * .25)); if (q <= 0) continue; ctx.save(); ctx.translate(x, 520); ctx.scale(q, q); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-170, -75, 340, 150, 36); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); txt(lab, 0, 4, 76, { shadow: false }); ctx.restore(); }
    const q = pr(lt, .8, 1.1); if (q > 0) { ctx.globalAlpha = q; txt('VOTA EN COMENTARIOS', W / 2, 680, 52, { color: '#ffd21f', stroke: 12 }); ctx.globalAlpha = 1; }
    endCard(t, S.dur - 2.0);
  } });
  S.shots = shots;
}
