// v10 — Traspaso de poderes: Sánchez y Feijóo en La Moncloa (lunes 14-dic-2026). Neutral: hechos, límites del Gobierno en funciones y calendario.
// Personajes genéricos por color de partido (sin caricaturas). Decorados de v8 (hemiciclo con mesa, casa).
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, lerp, pr, eOut, eIn, eIO, eBack, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, casaSet, COL } from '../sets3.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2, listCard } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const REP = (body, hair = 'flat', hairColor = '#3a2a20') => ({ body, hair, hairColor, suit: true, tie: '#16141c' });
const keyHand = (g) => { g.save(); g.rotate(-.3); g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = '#ffd21f';
  g.beginPath(); g.arc(0, -110, 32, 0, Math.PI * 2); g.fill(); g.stroke(); g.fillStyle = '#16141c'; g.beginPath(); g.arc(0, -110, 11, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#ffd21f'; g.fillRect(-9, -80, 18, 80); g.strokeRect(-9, -80, 18, 80); g.fillRect(9, -30, 22, 12); g.strokeRect(9, -30, 22, 12); g.fillRect(9, -12, 16, 12); g.strokeRect(9, -12, 16, 12); g.restore(); };
const docHand = (g) => { g.save(); g.rotate(-.12); g.fillStyle = '#fffdf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-55, -150, 110, 145); g.strokeRect(-55, -150, 110, 145);
  g.fillStyle = '#1f5fbf'; g.font = '30px Lilita'; g.textAlign = 'center'; g.fillText('93', 0, -105); g.strokeStyle = '#999'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-38, -80 + i * 18); g.lineTo(38, -80 + i * 18); g.stroke(); } g.restore(); };

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^PP$/.test(w) ? '#6fb0ff' : /^Feijóo/.test(w) ? '#6fb0ff' : /^Sánchez/.test(w) ? '#ff8a8a' : /^veintiún|^noventa|^tres$|^cuarta|^veintitrés/.test(w) ? '#ffd21f' : /^llaves|^traspaso|^funciones/.test(w) ? '#ffd21f' : null;
  const CO = congresoSet(), CA = casaSet();
  const cNov = new Actor(CA, NOV);
  const nPP = new Actor(CO, REP(COL.PP, 'grey', '#8a8a8a')), nPS = new Actor(CO, REP(COL.PSOE, 'flat', '#2a2a2a'));
  const NT = CO.userData.table.position;
  nPP.at(NT.x - .7, 0, NT.z - .75); nPS.at(NT.x + .7, 0, NT.z - .75);
  const seats = CO.userData.setSeats;
  const posePlain = (a, lt, o = {}) => a.pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, blink: blinkAt(lt, a.root.position.x) }, o));
  const clock = (sc, t) => { const h = sc.userData.reloj.userData.h; h[1].rotation.z = -t * 2; h[0].rotation.z = -t * .2; };
  const duo = (lt, o = {}) => { posePlain(nPP, lt, Object.assign({ look: [.5, 0] }, o.pp)); posePlain(nPS, lt + .6, Object.assign({ look: [-.5, 0] }, o.ps)); };
  const tags = () => { tag(nPP, 'A. N. FEIJÓO', COL.PP); tag(nPS, 'P. SÁNCHEZ', COL.PSOE); };
  const lamp = () => { CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1; };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^caras/), .8], [T(/^Moncloa/), .9], [T(/^veintiún/), 1.1], [T(/^pactos/), .9], [T(/^llaves/), 1.1], [T(/^traspaso/), .9], [T(/^noventa/), 1],
    [T(/^equipo/), .6], [T(/^intercambio/), .6], [T(/^ojo/), 1], [T(/^reproches/), 1], [T(/^funciones\./), .8], [T(/^límites/), .9], [T(/^presupuestos/), .7], [T(/^ley/), .7],
    [T(/^cuarta/), 1], [T(/^Cortes/), .8], [T(/^Rey/), .7], [T(/^investidura/), .9]];

  // ===== GANCHO: cara a cara
  shot(0, CO, (lt) => {
    seats({}); duo(lt, { pp: { talk: talkMouth(lt, lt < 1.2) }, ps: { mood: 'smug' } });
    camMove(lt / 3.2, { pos: V3(NT.x, 2.8, NT.z + 6.4), look: V3(NT.x, 1.0, NT.z - .7), fov: 46 }, { pos: V3(NT.x, 1.8, NT.z + 2.9), look: V3(NT.x, 1.15, NT.z - .7), fov: 40 });
  }, { whip: false, sfx: [[.15, 'rise', .6]], overlay: (lt, p, t) => { tags(); stamp(t, T(/^caras/), 'CARA A CARA', '#ffd21f', 470, 120); pill('LA MONCLOA', W / 2, 640, '#16141c', eBack(pr(t, T(/^Moncloa/), T(/^Moncloa/) + .25)), 56, '#ffd21f'); emojiPop(t, T(/^Moncloa/) + .2, '🏛️', W / 2 + 330, 780, 140); } });
  shot(T(/^¡Después/), CA, (lt, p, t) => {
    lamp();
    cNov.at(.3, 0, -.6).pose({ mood: 'shock', armL: 140, armR: 140, blink: 0 });
    camMove(lt / 1.2, { pos: V3(.3, 1.6, 4.6), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.3, 1.8), look: V3(.3, 1.1, -.6), fov: 34 }, eOut);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .18); bigNum(t, T(/^veintiún/), 21, '#ffd21f', 620, { label: 'MESES SIN REUNIRSE', size: 280 }); emojiPop(t, T(/^reunirse/), '⏳', W / 2 + 330, 960, 150); } });
  shot(T(/^Spoiler/), CO, (lt, p, t) => {
    seats({}); const k = t > T(/^llaves/) - .1; duo(lt, { pp: { armR: k ? 110 : 14, handR: k ? keyHand : null, mood: k ? 'happy' : 'neutral' }, ps: { mood: k ? 'tired' : 'neutral' } });
    camMove(lt / 4.2, { pos: V3(NT.x, 2.5, NT.z + 3.8), look: V3(NT.x, 1.15, NT.z - .75), fov: 40 }, { pos: V3(NT.x - .3, 2.2, NT.z + 2.8), look: V3(NT.x - .3, 1.2, NT.z - .75), fov: 36 });
  }, { overlay: (lt, p, t) => { tags(); pill('SPOILER', W / 2, 440, '#16141c', eBack(pr(lt, 0, .25)), 52, '#ffd21f'); stamp(t, T(/^pactos/), 'NI PACTOS', '#ff3b30', 600, 120); emojiPop(t, T(/^pactos/) + .1, '❌', W / 2 + 330, 760, 140); stamp(t, T(/^llaves/), 'LAS LLAVES', '#ffd21f', 860, 130); emojiPop(t, T(/^llaves/) + .1, '🔑', W / 2 - 330, 1040, 160); } });

  // ===== REGALITO: qué es y qué pide el PP
  shot(T(/^Se$/), CA, (lt, p, t) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 100, look: [.3, -.1], talk: talkMouth(lt, lt < 2), blink: blinkAt(lt) });
    camMove(lt / 2.4, { pos: V3(.9, 1.6, 3.4), look: V3(.5, 1.2, -.8), fov: 44 }, { pos: V3(.8, 1.45, 2.6), look: V3(.5, 1.2, -.8), fov: 42 });
  }, { overlay: (lt, p, t) => {
    card(t, T(/^traspaso/), 999, W / 2, 560, 860, 380, 'SE LLAMA…', (x, y, w, h) => { txt('TRASPASO', x + w / 2, y + 95, 96, { color: '#c8102e', shadow: false, stroke: 0 }); txt('DE PODERES', x + w / 2, y + 200, 80, { color: INK, shadow: false, stroke: 0 }); });
    emojiPop(t, T(/^poderes/), '🔁', W / 2 + 330, 900, 140);
  } });
  shot(T(/^El$/, 0), CO, (lt, p, t) => {
    seats({}); duo(lt, { pp: { armR: 100, handR: docHand, look: [.4, 0], talk: talkMouth(lt, lt < 1.2) }, ps: { look: [-.6, -.1] } });
    camMove(lt / 3.8, { pos: V3(NT.x - .9, 2.3, NT.z + 2.9), look: V3(NT.x - .7, 1.2, NT.z - .75), fov: 38 }, { pos: V3(NT.x - .75, 2.1, NT.z + 2.2), look: V3(NT.x - .7, 1.25, NT.z - .75), fov: 34 });
  }, { overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); bigNum(t, T(/^noventa/), 93, '#6fb0ff', 560, { label: 'PETICIONES', size: 280 }); emojiPop(t, T(/^peticiones/), '📄', W / 2 + 320, 880, 150); } });
  shot(T(/^Feijóo/, 1), CA, (lt, p, t) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'neutral', armL: 14, armR: 14, look: [-.6, -.3], blink: blinkAt(lt) });
    camMove(lt / 5, { pos: V3(.2, 1.7, 3.4), look: V3(-.4, 1.3, -1.6), fov: 46 }, { pos: V3(-.2, 1.6, 2.4), look: V3(-.5, 1.3, -1.6), fov: 44 });
  }, { overlay: (lt, p, t) => { dim(.15); listCard(t, T(/^Feijóo/, 1) + .05, [['👥', 'Equipo negociador formal'], ['📂', 'Intercambio de documentación']], 'LO QUE PEDIRÁ FEIJÓO', 620, card); } });

  // ===== 2º GANCHO: ojo, reproches
  shot(T(/^Pero$/), CA, (lt) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: 'shock', armL: 140, armR: 140, blink: 0 });
    camMove(lt / 1.0, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.4), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^ojo/), '¡OJO!', '#ffd21f', 520, 170); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^Llegan/), CO, (lt, p, t) => {
    seats({}); duo(lt, { pp: { mood: 'angry', armR: 120 + Math.sin(lt * 9) * 15, talk: talkMouth(lt) }, ps: { mood: 'angry', armL: 120 + Math.sin(lt * 9 + 1) * 15, talk: talkMouth(lt + .3) } });
    camMove(lt / 2, { pos: V3(NT.x, 1.9, NT.z + 3.6), look: V3(NT.x, 1.2, NT.z - .75), fov: 40 }, { pos: V3(NT.x, 1.7, NT.z + 2.6), look: V3(NT.x, 1.25, NT.z - .75), fov: 36 });
  }, { sfx: [[.1, 'bubble', .5]], overlay: (lt, p, t) => { tags(); dim(.2); stamp(t, T(/^reproches/), 'REPROCHES', '#ff3b30', 520, 130); emojiPop(t, T(/^reproches/) + .1, '💢', W / 2 - 320, 700, 140); emojiPop(t, T(/^reproches/) + .25, '💢', W / 2 + 320, 700, 140); } });
  shot(T(/^Porque/), CO, (lt, p, t) => {
    seats({}); duo(lt, { ps: { mood: 'smug', armL: 14, armR: 70, look: [0, 0], talk: talkMouth(lt, false) } });
    const P = nPS.root.position; camMove(lt / 3.8, { pos: V3(P.x + .4, 1.6, P.z + 2.6), look: V3(P.x, 1.2, P.z), fov: 38 }, { pos: V3(P.x + .2, 1.5, P.z + 1.8), look: V3(P.x, 1.25, P.z), fov: 32 });
  }, { overlay: (lt, p, t) => { tag(nPS, 'P. SÁNCHEZ', COL.PSOE); card(t, T(/^Sánchez/, 1), 999, W / 2, 560, 840, 300, 'HASTA EL RELEVO, SIGUE…', (x, y, w, h) => { txt('EN FUNCIONES', x + w / 2, y + 130, 96, { color: '#c8102e', shadow: false, stroke: 0 }); }); } });

  // ===== Límites del Gobierno en funciones
  shot(T(/^Y$/, 0), CA, (lt, p, t) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: 'neutral', armL: 14, armR: lt > .5 ? 100 : 14, look: [-.5, -.2], blink: blinkAt(lt) });
    camMove(lt / 8, { pos: V3(.2, 1.7, 3.4), look: V3(-.4, 1.3, -1.6), fov: 46 }, { pos: V3(-.2, 1.6, 2.4), look: V3(-.5, 1.3, -1.6), fov: 44 });
  }, { overlay: (lt, p, t) => { dim(.15); listCard(t, T(/^Y$/, 0) + .05, [['✅', 'Asuntos ordinarios'], ['❌', 'Aprobar presupuestos'], ['❌', 'Proyectos de ley']], 'GOBIERNO EN FUNCIONES', 600, card); } });
  shot(T(/^Mientras/), CA, (lt, p, t) => {
    lamp();
    cNov.at(.3, 0, -.6).pose({ mood: 'tired', armL: 14, armR: 14, look: [0, .2], blink: blinkAt(lt) });
    camMove(lt / 4.2, { pos: V3(.9, 1.6, 3.4), look: V3(.4, 1.2, -.8), fov: 44 }, { pos: V3(.8, 1.45, 2.6), look: V3(.4, 1.2, -.8), fov: 42 });
  }, { overlay: (lt, p, t) => { pill('CUENTAS DE 2023', W / 2, 470, '#16141c', eBack(pr(t, T(/^2023/), T(/^2023/) + .25)), 56, '#ffd21f'); stamp(t, T(/^prorrogan/), 'PRORROGADAS', '#ffffff', 640, 100); bigNum(t, T(/^cuarta/), 4, '#ffd21f', 860, { label: 'ª VEZ', size: 260 }); emojiPop(t, T(/^vez/), '🔁', W / 2 + 330, 1060, 150); } });

  // ===== Calendario
  shot(T(/^El$/, 1), CO, (lt, p, t) => {
    seats({}); duo(lt);
    camMove(lt / 8, { pos: V3(NT.x - 3, 6.5, NT.z + 11), look: V3(NT.x - 2, 1.5, NT.z - 2), fov: 52 }, { pos: V3(NT.x - 2, 5.4, NT.z + 9), look: V3(NT.x - 2, 1.5, NT.z - 2), fov: 50 });
  }, { overlay: (lt, p, t) => { dim(.25); listCard(t, T(/^El$/, 1) + .05, [['🏛️', '23 dic: nuevas Cortes'], ['👑', 'Consultas del Rey'], ['🗳️', 'Investidura']], 'EL CALENDARIO', 600, card); } });
  shot(T(/^¿Traspaso/), CA, (lt, p, t) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 2.2), blink: blinkAt(lt) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'TRANQUILO 🤝', 'CON CHOQUE 💥', '¿CÓMO SERÁ EL TRASPASO?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  SÁNCHEZ Y FEIJÓO, CARA A CARA EN LA MONCLOA  ●  EL PP PRESENTA 93 PETICIONES  ●  NUEVAS CORTES EL 23 DE DICIEMBRE  ●  GOBIERNO EN FUNCIONES  ●  ', 'TRASPASO', 'LO QUE PASA EL LUNES', '#1f5fbf');
}
