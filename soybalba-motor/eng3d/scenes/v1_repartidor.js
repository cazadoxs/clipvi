// Vídeo de prueba 1: "El repartidor de la bici vieja" (historia con giro)
// Estructura: 0-3 s gancho · 3-11 s regalito (el final adelantado) · 11-30 s info (la carrera) · 30-38 s 2º gancho (el ascensor) · desarrollo · cierre con pregunta
import { THREE, S, V3, Actor, camLook, camMove, shake, project, wordT, clamp, lerp, pr, eOut, eIn, eIO, eBack, hash, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, box, cyl, group } from '../core.js';
import { pizzeriaSet, streetSet, lobbySet, stairsSet, officeSet, sinkSet, bike, moto, car, pizzaBox, pizza, plates } from '../sets.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };                  // protagonista SoyBalba
const RIV = { body: '#2f6fd6', hair: 'blond', hairColor: '#e8b65a' };
const JEFE = { body: '#f4f1ea', hair: 'none', hat: 'chef', mustache: true, buttonColor: '#c8102e' };
const LIMP = { body: '#2f9ad8', hair: 'none', hat: 'hard', hatColor: '#f2b705' };
const CLI = { body: '#6b4f9a', hair: 'grey', buttons: false, bodyExtra: (g, by, bw, bh) => { g.fillStyle = '#d0021b'; g.beginPath(); g.moveTo(-14, by + 30); g.lineTo(14, by + 30); g.lineTo(8, by + 170); g.lineTo(0, by + 190); g.lineTo(-8, by + 170); g.closePath(); g.fill(); } };

const pizzaHand = (g, d) => { g.fillStyle = '#e9c27d'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-60, -30, 120, 26); g.strokeRect(-60, -30, 120, 26); g.fillStyle = '#c8102e'; g.beginPath(); g.arc(0, -17, 9, 0, Math.PI * 2); g.fill(); };
const sliceHand = (g) => { g.fillStyle = '#e8b25e'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(-30, -90); g.quadraticCurveTo(0, -105, 30, -90); g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#d9452b'; g.beginPath(); g.moveTo(0, -12); g.lineTo(-22, -80); g.quadraticCurveTo(0, -92, 22, -80); g.closePath(); g.fill(); g.fillStyle = '#a3271c'; g.beginPath(); g.arc(-6, -55, 7, 0, 7); g.arc(8, -72, 6, 0, 7); g.fill(); };
const mopHand = (g) => { g.strokeStyle = '#8b5a2b'; g.lineWidth = 12; g.beginPath(); g.moveTo(0, -220); g.lineTo(0, 260); g.stroke(); g.fillStyle = '#e8e2d0'; g.beginPath(); g.ellipse(0, 270, 50, 22, 0, 0, Math.PI * 2); g.fill(); };
const mapHand = (g) => { g.fillStyle = '#f4efe2'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-70, -110, 140, 100); g.strokeRect(-70, -110, 140, 100); g.strokeStyle = '#d0021b'; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(-50, -30); g.quadraticCurveTo(0, -90, 50, -90); g.stroke(); g.setLineDash([]); };
const coinHand = (g) => { g.fillStyle = '#ffd21f'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(0, -20, 22, 0, 7); g.fill(); g.stroke(); };

function mapInner(x, y, w, h, lt, showElevator) {
  ctx.fillStyle = '#bfe0a8'; ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#8a8f99'; ctx.fillRect(x, y + h * .55, w, 40); ctx.fillRect(x + w * .62, y, 40, h);
  // pizzería y torre
  ctx.fillStyle = '#c8102e'; ctx.fillRect(x + 30, y + h * .62, 90, 70); txt('PIZZERÍA', x + 75, y + h * .62 + 100, 26, { color: INK, shadow: false });
  ctx.fillStyle = '#4e6f96'; ctx.fillRect(x + w - 150, y + 40, 100, 200); txt('TORRE', x + w - 100, y + 270, 28, { color: INK, shadow: false });
  const p = clamp(lt / 1.6);
  ctx.strokeStyle = '#d0021b'; ctx.lineWidth = 9; ctx.setLineDash([22, 16]); ctx.lineDashOffset = -lt * 60;
  ctx.beginPath(); const x0 = x + 120, y0 = y + h * .62 + 20, x1 = x + w - 150, y1 = y + 200;
  const N = 40; for (let i = 0; i <= N * p; i++) { const q = i / N; const px = lerp(x0, x1, q), py = lerp(y0, y1, q) - Math.sin(q * Math.PI) * 120; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.setLineDash([]);
  if (showElevator) { const q = pr(lt, .2, .5); ctx.save(); ctx.globalAlpha = q; ctx.translate(x + w - 100, y + 140); ctx.rotate(-.15); ctx.strokeStyle = '#d0021b'; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.stroke(); txt('ASCENSOR', 0, 105, 30, { color: '#d0021b', shadow: false }); ctx.restore(); }
}

export function build(S) {
  const T = (re, n = 0) => wordT(re, n);
  const P = pizzeriaSet(), ST = streetSet(), LB = lobbySet(), SS = stairsSet(), OF = officeSet(), SK = sinkSet();
  // --- actores y objetos en la pizzería
  const pNov = new Actor(P, NOV), pRiv = new Actor(P, RIV), pJefe = new Actor(P, JEFE);
  const oldBike = bike(P, 1.6, 0, .5, true); oldBike.rotation.y = Math.PI / 2;
  const newMoto = moto(P, -2.2, 0, .3, '#e0262f'); newMoto.rotation.y = Math.PI / 2;
  const pz = pizzaBox(P, 0, 1.25, -3, 1.2);
  // --- calle
  const sNov = new Actor(ST, NOV), sRiv = new Actor(ST, Object.assign({}, RIV, { hat: 'helmet', hatColor: '#e0262f' })), sLimp = new Actor(ST, LIMP);
  const sBike = bike(ST, 0, 0, 0, true), sMoto = moto(ST, 0, 0, 0);
  const cars = []; const ccol = ['#f2c14e', '#5fa8d3', '#e76f51', '#8ab17d', '#ffffff', '#9b5de5'];
  for (let i = 0; i < 12; i++) cars.push(car(ST, i % 2 ? 2.4 : -2.4, -10 - i * 9, ccol[i % 6], -1));
  const T80 = ST.userData.tower, G = ST.userData.gondola;
  // --- vestíbulo, escaleras, oficina, fregadero
  const lRiv = new Actor(LB, Object.assign({}, RIV, { hat: 'helmet', hatColor: '#e0262f' }));
  const dRiv = new Actor(SS, Object.assign({}, RIV, { hat: 'helmet', hatColor: '#e0262f' }));
  const oCli = new Actor(OF, CLI), oRiv = new Actor(OF, Object.assign({}, RIV, { hat: 'helmet', hatColor: '#e0262f' })), oLimp = new Actor(OF, LIMP), oNovG = null;
  const ofPizza = pizzaBox(OF, .3, .82, -1, 1.4); const ofOpen = pizza(OF, .3, .82, -1, .32);
  const kRiv = new Actor(SK, RIV);

  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));

  // ===== 0-3 s GANCHO: moto nueva brillante vs bici oxidada
  shot(0, P, (lt) => {
    pRiv.visible = true; pRiv.at(-2.2, .55, .3).pose({ mood: 'smug', armL: 60, armR: 70, blink: blinkAt(lt), look: [1, 0] });
    pNov.visible = true; pNov.at(1.7, 0, 1.1).pose({ mood: 'sad', armL: 20, armR: 40, blink: blinkAt(lt, 1), look: [-1, .3] });
    pJefe.visible = false;
    camMove(lt / 2.1, { pos: V3(-3.4, 1.0, 4.2), look: V3(-2.2, 1.0, .3), fov: 34 }, { pos: V3(2.6, 1.3, 4.6), look: V3(1.6, 1.1, .8), fov: 34 }, eIO);
  }, { whip: false, sfx: [[0, 'whoosh', .8], [.05, 'skid', .5]], overlay: (lt) => { if (lt < .6) speedLines(lt, (1 - lt / .6) * .7); } });
  shot(T(/^mira/), P, (lt) => {
    pNov.at(1.7, 0, 1.1).pose({ mood: lt > .4 ? 'smug' : 'sad', look: [-.2, -.2], armL: 20, armR: 40, blink: blinkAt(lt, 2) });
    camMove(lt / .9, { pos: V3(2.3, 1.2, 3.6), look: V3(1.7, 1.0, 1.1), fov: 30 }, { pos: V3(2.0, 1.1, 2.5), look: V3(1.7, 1.02, 1.1), fov: 28 }, eOut);
  }, { sfx: [[.4, 'boing', .6]] });
  // ===== 3-11 s REGALITO
  shot(T(/^A$/), P, (lt) => {
    pJefe.visible = true; pRiv.visible = false;
    const push = eOut(pr(lt, .1, 1.4));
    oldBike.position.set(lerp(-1, 1.0, push), 0, .9);
    pJefe.at(lerp(-1.9, -.1, push), 0, .6).pose({ mood: 'happy', talk: talkMouth(lt, lt < 2.5), armR: 70, walk: push < 1 ? lt * 1.8 : null });
    pNov.at(2.2, 0, 1.0).pose({ mood: lt > 2.2 ? 'shock' : 'neutral', armL: 30, armR: 15, look: [-1, .2], blink: blinkAt(lt) });
    camLook(V3(.6 + lt * .1, 1.7, 6.4), V3(.6, 1.0, .5), 36);
  }, { sfx: [[.3, 'click', .8], [2.6, 'wahwah', .9]] });
  // flash-forward: el novato en la azotea con la pizza entregada, el rival tirado
  shot(T(/^y$/, 0) - .05, OF, (lt) => {
    oCli.visible = false; oLimp.visible = false;
    oRiv.at(2.6, 0, .2).pose({ mood: 'tired', lean: 0, sweat: 1, armL: 10, armR: 10, squash: .1 });
    camMove(lt / 2.8, { pos: V3(1.6, 1.2, 5.2), look: V3(1.95, .9, .6), fov: 40 }, { pos: V3(1.9, 1.15, 4.4), look: V3(1.95, .9, .6), fov: 38 });
    if (!S._ffNov) { S._ffNov = new Actor(OF, NOV); }
    S._ffNov.visible = true; S._ffNov.at(1.3, 0, 1.2).pose({ mood: 'laugh', armL: 150, armR: 150, handR: pizzaHand });
  }, { sfx: [[.1, 'whoosh'], [.5, 'sparkle', .8]], overlay: (lt) => { flash(lt, 0, .25); const p = eBack(pr(lt, .3, .7)); if (p > 0) { ctx.save(); ctx.translate(W / 2, 300); ctx.rotate(-.06); ctx.scale(p, p); txt('¡GANÓ!', 0, 0, 120, { color: '#ffd21f', stroke: 20 }); ctx.restore(); } } });
  // ===== 11-30 s INFO
  shot(T(/^Su$/), P, (lt) => {
    if (S._ffNov) S._ffNov.visible = false;
    pRiv.visible = true; pJefe.visible = true;
    oldBike.position.set(3.4, 0, -1.2); newMoto.position.set(-3.6, 0, -1.2);
    pJefe.at(0, 0, .2).pose({ mood: 'neutral', talk: talkMouth(lt), armL: 40, armR: 40 });
    pNov.at(1.4, 0, .9).pose({ mood: 'neutral', look: [-1, 0], blink: blinkAt(lt) });
    pRiv.at(-1.4, 0, .9).pose({ mood: 'smug', look: [1, 0], blink: blinkAt(lt, 2) });
    camMove(lt / 3, { pos: V3(0, 1.6, 7), look: V3(0, 1.1, .4), fov: 40 }, { pos: V3(0, 1.5, 5.6), look: V3(0, 1.1, .4), fov: 40 });
  }, { overlay: (lt, p, t) => { const q = eBack(pr(t, T(/^un$/, 0), T(/^un$/, 0) + .3)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 520); ctx.scale(q, q); ctx.fillStyle = '#ffd21f'; ctx.beginPath(); ctx.roundRect(-230, -70, 460, 140, 30); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); txt('1 PUESTO', 0, 6, 86, { color: INK, shadow: false }); ctx.restore(); } } });
  shot(T(/^Así$/), P, (lt) => {
    pJefe.at(0, 0, .2).pose({ mood: 'angry', talk: talkMouth(lt), armR: 150, armL: 20, handR: pizzaHand });
    camMove(lt / 2.2, { pos: V3(.2, 1.35, 2.7), look: V3(0, 1.1, .2), fov: 32 }, { pos: V3(.1, 1.3, 2.2), look: V3(0, 1.12, .2), fov: 30 });
  }, { sfx: [[0, 'pop', .6]] });
  shot(T(/^"El$/), P, (lt) => {
    pJefe.at(0, 0, .2).pose({ mood: 'angry', talk: talkMouth(lt), armR: 160, armL: 30, handR: pizzaHand });
    camLook(V3(.3, 1.0, 3.6), V3(0, 1.3, .2), 38);
  }, { overlay: (lt) => card(lt, .05, 99, W / 2, 760, 900, 780, 'RUTA DE LA CARRERA', (x, y, w, h, l) => mapInner(x, y, w, h, l, false)), sfx: [[.05, 'whoosh', .7]] });
  shot(T(/^El$/, 0), SK, (lt) => {
    kRiv.visible = false;
    camMove(lt / 2.4, { pos: V3(0, 2.6, 2.2), look: V3(0, 1.1, -1.8), fov: 40 }, { pos: V3(0, 2.0, 1.2), look: V3(0, 1.2, -1.8), fov: 40 });
  }, { sfx: [[.1, 'thud', .5]], overlay: (lt) => { const q = eBack(pr(lt, .4, .7)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 520); ctx.scale(q, q); ctx.rotate(.04); txt('365 DÍAS', 0, 0, 110, { color: '#7fd3ff', stroke: 18 }); ctx.restore(); } } });
  shot(T(/^El$/, 1), P, (lt) => {
    pJefe.visible = false; pNov.visible = false;
    newMoto.position.set(-.6, 0, .6); newMoto.rotation.y = Math.PI / 2 + .4;
    pRiv.at(.6, 0, 1.2).pose({ mood: lt < 1.9 ? 'laugh' : 'smug', squash: lt < 1.9 ? Math.sin(lt * 20) * .03 : 0, armL: lt > 2.2 ? 120 : 30, armR: 30, hat: lt > 3.4 ? 'helmet' : null, hatColor: '#e0262f', handL: lt > 4.6 && lt < 5.1 ? mapHand : null, blink: blinkAt(lt) });
    camMove(lt / 6.5, { pos: V3(1.2, 1.2, 4.8), look: V3(.5, .9, 1.2), fov: 36 }, { pos: V3(.8, 1.15, 3.9), look: V3(.6, .95, 1.2), fov: 34 });
  }, { sfx: [[3.4, 'pop'], [4.7, 'whoosh', .6]], overlay: (lt, p, t) => {
    // el mapa sale volando por encima del hombro
    const q = pr(lt, 5.0, 6.0); if (q > 0 && q < 1) { ctx.save(); ctx.translate(lerp(560, -200, q), lerp(900, 200, q) + Math.sin(q * 9) * 40); ctx.rotate(q * 8); ctx.fillStyle = '#f4efe2'; ctx.fillRect(-90, -65, 180, 130); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.strokeRect(-90, -65, 180, 130); ctx.restore(); }
  } });
  // ===== 30-38 s 2º GANCHO
  shot(T(/^Pero$/), P, (lt) => {
    pRiv.visible = false; pNov.visible = true; newMoto.position.set(-3.6, 0, -1.2);
    pNov.at(.3, 0, 1.0).pose({ mood: lt > 1.1 ? 'shock' : 'neutral', armL: 140, armR: 140, handR: mapHand, look: [0, -.4], blink: lt < 1 ? blinkAt(lt) : 0 });
    camMove(lt / 4.2, { pos: V3(.3, 1.2, 3.8), look: V3(.3, 1.0, 1.0), fov: 34 }, { pos: V3(.3, 1.1, 2.3), look: V3(.3, 1.02, 1.0), fov: 28 }, eIn);
  }, { sfx: [[1.6, 'heart', 1], [2.6, 'heart', 1], [3.4, 'rise', .9]], overlay: (lt) => { if (lt > 2.4) { ctx.fillStyle = `rgba(0,0,0,${clamp((lt - 2.4) / 1.5) * .35})`; ctx.fillRect(0, 0, W, H); } } });
  shot(T(/^ascensor$/) - .25, LB, (lt) => {
    const fl = LB.userData.flicker; fl.intensity = hash(Math.floor(lt * 12)) > .25 ? 6 : .5;
    lRiv.visible = false;
    camMove(lt / 3.2, { pos: V3(0, 2.0, 5), look: V3(0, 1.8, -2.9), fov: 40 }, { pos: V3(-1.2, 1.9, 2.6), look: V3(-1.6, 1.8, -2.8), fov: 34 });
  }, { sfx: [[0, 'thud', .7], [1.2, 'alarm', .7]], overlay: (lt) => { flash(lt, 0, .2, '255,40,40'); const q = eBack(pr(lt, .9, 1.2)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 470); ctx.scale(q, q); ctx.rotate(-.05); txt('3 DÍAS ROTO', 0, 0, 104, { color: '#ff3b30', stroke: 18 }); ctx.restore(); } arrowDown(300, 760, 1.1, lt, 1.6); } });
  // ===== DESARROLLO: la carrera
  shot(T(/^La$/, 0), ST, (lt) => {
    sNov.visible = false; sLimp.visible = false; sRiv.visible = true;
    const z = -lt * 26;
    sMoto.position.set(-.7, 0, z); sMoto.rotation.y = 0;
    sRiv.at(-.7, .75, z + .1).pose({ mood: 'smug', armL: 120, armR: 120, legsHidden: false, walk: null, squash: -.02 });
    for (const w of sMoto.userData.wheels) w.rotation.x = -lt * 30;
    cars.forEach((c, i) => c.position.z = -18 - i * 9 - lt * 8);
    camLook(V3(-4.8, 1.3, z + 3.6), V3(-.7, 1.2, z - 1.5), 46);
    shake(.04, lt);
  }, { blur: 3, sfx: [[0, 'whoosh', 1], [1.8, 'horn', .6], [3.2, 'whoosh', .8]], overlay: (lt) => speedLines(lt, .35) });
  shot(T(/^frenó$/) - .1, ST, (lt) => {
    const stop = eOut(pr(lt, 0, .8)); cars.forEach((c, i) => c.position.z = -20 - i * 5);
    const z = lerp(-96, -108.5, stop);
    sMoto.position.set(-2.4, 0, z); sMoto.rotation.y = -stop * .9;
    sRiv.at(-2.4 + stop * .1, .75, z).pose({ mood: stop > .9 ? 'smug' : 'angry', armL: 110, armR: 110 });
    camLook(V3(3, 2.2, -101), V3(-2.4, 1.6, -110), 44);
  }, { sfx: [[0, 'skid', 1], [.75, 'thud', .6]], overlay: (lt, p, t) => {
    const [x, y] = project(V3(-2.4, .2, -108.5)); puff(x, y, lt, .55, 1.6);
    const q = eBack(pr(t, T(/^dos$/), T(/^dos$/) + .3)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 520); ctx.scale(q, q); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-200, -80, 400, 160, 30); ctx.fill(); txt('2:00', 0, 6, 120, { color: '#4dff7a', shadow: false }); ctx.restore(); }
  } });
  shot(T(/^Ochenta$/), ST, (lt) => {
    sMoto.position.set(-2.4, 0, -108.5);
    sRiv.at(4.5, 0, -110.5).pose({ mood: 'shock', look: [0, -1], armL: 20, armR: 20 });
    camMove(lt / 1.4, { pos: V3(5.5, 1.0, -104), look: V3(10, 30, -114), fov: 60 }, { pos: V3(5.2, .8, -105), look: V3(10, 60, -116), fov: 64 }, eOut);
  }, { sfx: [[0, 'rise', .7]], overlay: (lt) => { const q = eBack(pr(lt, .1, .4)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 760); ctx.scale(q, q); txt('80', 0, 0, 300, { color: '#ffd21f', stroke: 30 }); txt('PISOS', 0, 170, 90, { stroke: 16 }); ctx.restore(); } } });
  shot(T(/^Por$/), SS, (lt) => {
    const L = SS.userData.landing, run = lt * 1.1; // tramos por segundo
    const f = Math.floor(run), q = run - f, dir = f % 2 ? -1 : 1;
    const x = dir * lerp(-2, 2, q), y = f * L + q * L;
    dRiv.flip = dir < 0;
    dRiv.at(x, y, 0).pose({ mood: 'tired', walk: lt * 2.4, run: true, sweat: .8, armL: 35, armR: 35 });
    camMove(lt / 1.6, { pos: V3(0, y + 1.2, 10.5), look: V3(0, y + 1.0, 0), fov: 52 }, { pos: V3(0, y + 2, 10.5), look: V3(0, y + 8, 0), fov: 58 }, eIn);
  }, { sfx: [[0, 'thud', .3], [.35, 'thud', .3], [.7, 'thud', .3], [1.05, 'thud', .3]], overlay: (lt) => { const q = eBack(pr(lt, .3, .6)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 470); ctx.scale(q, q); txt('PISO 1 de 80', 0, 0, 84, { color: '#ffd21f', stroke: 16 }); ctx.restore(); } } });
  shot(T(/^El$/, 2), ST, (lt) => {
    sRiv.visible = false; sNov.visible = true;
    const z = -60 - lt * 6;
    sBike.position.set(2.4, 0, z); sBike.rotation.y = 0;
    for (const w of sBike.userData.wheels) w.rotation.x = -lt * 8;
    sNov.at(2.4, .45, z + .3).pose({ mood: 'happy', walk: lt * 1.3, armL: 130, armR: 130, blink: blinkAt(lt), extra: (g, by, hy) => { // notas musicales (silbando)
      g.fillStyle = INK; g.font = '90px Lilita'; g.globalAlpha = .9; g.fillText('♪', 150, hy - 40 - (lt * 60 % 80)); } });
    camMove(lt / 3.6, { pos: V3(7, 1.6, z + 3), look: V3(2.4, 1.2, z), fov: 40 }, { pos: V3(6.5, 1.8, z - 2), look: V3(2.4, 1.2, z), fov: 40 }, (q) => q);
  }, { sfx: [[.2, 'sparkle', .4]] });
  shot(T(/^donde$/), ST, (lt) => {
    G.position.set(8.9, 1, 2);
    sBike.position.set(24.5, 0, -116); sBike.rotation.y = Math.PI / 2;
    sNov.at(24.2, 0, -117.2).pose({ mood: 'happy', armL: 20, armR: 60, look: [-1, 0] });
    sLimp.visible = true; sLimp.at(23.3, 1.15, -118).pose({ mood: 'neutral', look: [1, 0], blink: blinkAt(lt) });
    camMove(lt / 2.4, { pos: V3(31, 3.5, -108), look: V3(23.5, 2, -118), fov: 42 }, { pos: V3(29, 2.6, -112), look: V3(23.5, 1.6, -118), fov: 40 });
  });
  shot(T(/^Le$/, 0), ST, (lt) => {
    const give = eOut(pr(lt, .2, .8));
    sNov.at(24.0, 0, -117.4).pose({ mood: 'smug', armL: 20, armR: 80, handR: give < .5 ? pizzaHand : null, look: [-1, 0] });
    sLimp.at(23.3, 1.15, -118).pose({ mood: lt > 1.4 ? 'happy' : 'neutral', armR: 80, handR: give >= .5 ? pizzaHand : null, armL: lt > 1.4 ? 80 : 15, handL: lt > 1.4 ? coinHand : null, look: [1, 0] });
    camLook(V3(26.4, 2.1, -114.2), V3(23.7, 1.7, -117.8), 34);
  }, { sfx: [[.4, 'pop'], [1.4, 'ding', .8]], overlay: (lt) => { const [x, y] = project(V3(23.0, 2.4, -118)); if (lt > 1.4) for (let i = 0; i < 6; i++) { const a = lt * 3 + i; ctx.fillStyle = '#fff6a0'; ctx.globalAlpha = .8; ctx.beginPath(); ctx.arc(x + Math.cos(a) * 80, y + Math.sin(a * 1.3) * 60, 8, 0, 7); ctx.fill(); ctx.globalAlpha = 1; } } });
  shot(T(/^plataforma$/) - .15, ST, (lt) => {
    const up = eIO(pr(lt, .2, 3.6)) * 70;
    G.position.set(8.9, 1 + up, 2);
    sLimp.at(23.3, 1.15 + up, -118).pose({ mood: 'happy', armR: 80, handR: pizzaHand, armL: 15, blink: blinkAt(lt) });
    sNov.at(24.0, 0, -117.4).pose({ mood: 'happy', armL: 20, armR: 160, look: [-.5, -1] });
    camLook(V3(32, 2 + up * .9, -106), V3(23, 1.5 + up, -118), 44);
  }, { sfx: [[0, 'rise', .8]] });
  // ===== desenlace en el piso 80
  shot(T(/^Cuando$/), OF, (lt) => {
    oRiv.visible = true; oCli.visible = true; oLimp.visible = true; if (S._ffNov) S._ffNov.visible = false;
    ofPizza.visible = false; ofOpen.visible = true;
    const enter = eOut(pr(lt, 0, 1.2));
    oRiv.at(lerp(6.5, 3.8, enter), 0, 1.5).pose({ mood: 'tired', sweat: 1, walk: enter < 1 ? lt * 1.4 : null, squash: Math.sin(lt * 9) * .03, lean: Math.sin(lt * 4) * 5, armL: 10, armR: 10, look: [-1, 0] });
    oCli.at(-.4, 0, -1.7).pose({ mood: 'happy', armR: 150, handR: sliceHand, talk: 0, blink: blinkAt(lt), look: [1, 0] });
    G.position.set(0, .4, -4.2); oLimp.at(-1.4, .55, -4.2).pose({ mood: 'happy', armL: 150, armR: 20, blink: blinkAt(lt, 3) });
    camMove((lt - 2.4) / 3, { pos: V3(5.0, 1.4, 6.0), look: V3(3.6, 1.0, 1.4), fov: 42 }, { pos: V3(3.2, 1.6, 5.8), look: V3(.6, .9, -1.2), fov: 50 });
  }, { sfx: [[.2, 'click', .7]], overlay: (lt, p, t) => { if (t > T(/^porción/) - .9) { const q = eBack(pr(t, T(/^última/) - .1, T(/^última/) + .2)); const [x, y] = project(V3(.3, .9, -1)); arrowDown(x, y - 140, .9, t, T(/^última/) - .1); } } });
  shot(T(/^"Llegó$/), OF, (lt) => {
    oCli.at(-.4, 0, -1.7).pose({ mood: 'happy', armR: 150, handR: sliceHand, talk: talkMouth(lt, lt < 1.6), look: [1, 0] });
    oRiv.at(3.8, 0, 1.5).pose({ mood: 'sad', sweat: 1, armL: 5, armR: 5, squash: .08 });
    camLook(V3(.1, 1.25, 1.2), V3(-.4, 1.05, -1.7), 34);
  }, { sfx: [[1.3, 'wahwah', .7]] });
  // ===== cierre: quién reparte y quién friega
  shot(T(/^Desde$/), ST, (lt) => {
    sRiv.visible = false; sLimp.visible = false; sNov.visible = true;
    const z = -40 - lt * 4;
    sBike.position.set(-2.4, 0, z); sBike.rotation.y = Math.PI;
    for (const w of sBike.userData.wheels) w.rotation.x = lt * 8;
    sNov.at(-2.4, .45, z - .3).pose({ mood: 'laugh', walk: lt * 1.3, armL: 130, armR: 130, hat: 'cap', hatColor: '#c8102e', hatLogo: 'B' });
    camLook(V3(-5.5, 1.5, z - 4), V3(-2.4, 1.3, z), 38);
  }, { sfx: [[.1, 'sparkle', .6]] });
  shot(T(/^y$/, 6) + .05, SK, (lt) => {
    kRiv.visible = true;
    kRiv.at(0, 0, -.6).pose({ mood: 'sad', armR: 25, handR: mopHand, armL: 20, sweat: .7, blink: blinkAt(lt) });
    camLook(V3(.6, 1.7, 2.8), V3(0, 1.3, -1), 38);
  }, { sfx: [[0, 'wahwah', .8]] });
  shot(T(/^¿Tú$/), P, (lt) => {
    pJefe.visible = false; pRiv.visible = false; pNov.visible = true;
    pNov.at(0, 0, 1.0).pose({ mood: 'smug', armL: 140, armR: 15, handL: mapHand, look: [0, 0], blink: blinkAt(lt), talk: 0 });
    camMove(lt / 2, { pos: V3(0, 1.2, 3.8), look: V3(0, .95, 1), fov: 34 }, { pos: V3(0, 1.15, 3.0), look: V3(0, .98, 1), fov: 32 });
  }, { sfx: [[0, 'pop', .6]], overlay: (lt, p, t) => { const q = eBack(pr(lt, .2, .5)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 470); ctx.scale(q, q); txt('¿Y TÚ?', 0, 0, 130, { color: '#ffd21f', stroke: 22 }); ctx.restore(); } endCard(t, S.dur - 2.1); } });
  S.shots = shots;
}
