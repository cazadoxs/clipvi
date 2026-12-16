// v16 — Tras la reunión del traspaso (14-dic-2026): qué pasó y qué falta para la investidura de Feijóo. Neutral: PP, Vox y Gobierno en funciones.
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
  g.strokeStyle = '#999'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-38, -125 + i * 18); g.lineTo(38, -125 + i * 18); g.stroke(); } g.restore(); };

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^PP|^Feijóo/.test(w) ? '#6fb0ff' : /^Sánchez|^Gobierno/.test(w) ? '#ff8a8a' : /Vox/.test(w) ? '#8fd16a' : /^seiscientos|^cuarenta|^dos$|^veintitrés/.test(w) ? '#ffd21f' : /^investidura|^llaves|^remigración/.test(w) ? '#ffd21f' : null;
  const CO = congresoSet(), CA = casaSet();
  const cNov = new Actor(CA, NOV);
  const nPP = new Actor(CO, REP(COL.PP, 'grey', '#8a8a8a')), nPS = new Actor(CO, REP(COL.PSOE, 'flat', '#2a2a2a')), nVX = new Actor(CO, REP(COL.VOX, 'flat', '#2a2a2a'));
  const NT = CO.userData.table.position, seats = CO.userData.setSeats; CO.userData.table.visible = false;
  const only = (...on) => [nPP, nPS, nVX].forEach(a => a.visible = on.includes(a));
  const lamp = () => { CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1; };
  const nov = (lt, o = {}) => cNov.at(.3, 0, -.6).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, o));
  const solo = (a, lt, o = {}) => a.at(NT.x, 0, NT.z + .4).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, o));
  const close = (a, lt, d) => { const P = a.root.position; camMove(lt / d, { pos: V3(P.x + .3, 1.7, P.z + 2.6), look: V3(P.x, 1.2, P.z), fov: 38 }, { pos: V3(P.x + .15, 1.65, P.z + 2.2), look: V3(P.x, 1.3, P.z), fov: 36 }); };
  const shockCam = (lt, d = 1.1) => camMove(lt / d, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.4), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^llaves/), 1], [T(/^casi/), 1], [T(/^seiscientos/), 1], [T(/^dos$/), .7], [T(/^cordialidad/), .8], [T(/^informes/), .6], [T(/^Bolaños/), .6], [T(/^Rubio/), .6],
    [T(/^ojo/), 1], [T(/^paso/), .9], [T(/^investidura/), 1], [T(/^Vox\./), 1], [T(/^antes\./), .6], [T(/^remigración/), .9], [T(/^abominable/), 1], [T(/^negociación/), .7], [T(/^veintitrés/), .8], [T(/^Rey$/), .6]];

  // ===== GANCHO
  shot(0, CO, (lt, p, t) => {
    seats({}); only(nPP); const k = t > T(/^llaves/) - .1; solo(nPP, lt, { mood: t > T(/^casi/) - .1 ? 'tired' : k ? 'happy' : 'neutral', armR: k ? 110 : 14, handR: k ? keyHand : null });
    const P = nPP.root.position; camMove(lt / 4.6, { pos: V3(P.x, 2.4, P.z + 5.5), look: V3(P.x, 1.2, P.z), fov: 44 }, { pos: V3(P.x + .1, 1.65, P.z + 2.2), look: V3(P.x, 1.3, P.z), fov: 36 }, eIO);
  }, { whip: false, sfx: [[.15, 'rise', .6]], overlay: (lt, p, t) => { tag(nPP, 'A. N. FEIJÓO', COL.PP); stamp(t, T(/^llaves/), 'LAS LLAVES DE LA MONCLOA', '#ffd21f', 470, 64); emojiPop(t, T(/^llaves/) + .1, '🔑', W / 2 + 330, 640, 150);
    stamp(t, T(/^casi/), '…CASI', '#ff3b30', 700, 130); emojiPop(t, T(/^casi/) + .1, '🤏', W / 2 - 320, 860, 150); } });

  // ===== REGALITO: la reunión
  shot(T(/^El$/, 0), CO, (lt, p, t) => {
    seats({}); only(nPP, nPS); nPP.at(NT.x - .6, 0, NT.z + .4).pose({ mood: 'neutral', armL: 14, armR: 14, look: [.5, 0], talk: talkMouth(lt, false), blink: blinkAt(lt) });
    nPS.at(NT.x + .6, 0, NT.z + .4).pose({ mood: 'smug', armL: 14, armR: 14, look: [-.5, 0], blink: blinkAt(lt + .6) });
    camMove(lt / 9.9, { pos: V3(NT.x, 2.1, NT.z + 5.6), look: V3(NT.x, 1.15, NT.z + .4), fov: 46 }, { pos: V3(NT.x, 1.9, NT.z + 4.6), look: V3(NT.x, 1.2, NT.z + .4), fov: 44 });
  }, { overlay: (lt, p, t) => { tag(nPP, 'FEIJÓO', COL.PP); tag(nPS, 'SÁNCHEZ', COL.PSOE); bigNum(t, T(/^seiscientos/), 640, '#ffd21f', 420, { label: 'DÍAS SIN VERSE', size: 200 });
    pill('MÁS DE 2 HORAS', W / 2, 640, '#16141c', eBack(pr(t, T(/^dos$/), T(/^dos$/) + .25)), 56, '#ffd21f'); emojiPop(t, T(/^horas/), '⏱️', W / 2 + 320, 640, 120);
    stamp(t, T(/^cordialidad/), '«PLENA CORDIALIDAD»', '#ffffff', 780, 72); pill('SEGÚN EL GOBIERNO', W / 2, 880, '#d9262c', eBack(pr(t, T(/^según/), T(/^según/) + .25)), 40); } });
  shot(T(/^Sánchez/, 1), CO, (lt, p, t) => {
    seats({}); only(nPS); solo(nPS, lt, { armR: 100, handR: docHand, talk: talkMouth(lt, lt < 6) }); close(nPS, lt, 6.8);
  }, { overlay: (lt, p, t) => { tag(nPS, 'P. SÁNCHEZ', COL.PSOE); pill('INFORMES DE CADA MINISTERIO', W / 2, 400, '#16141c', eBack(pr(t, T(/^informes/), T(/^informes/) + .25)), 48, '#ffffff'); emojiPop(t, T(/^ministerio/), '📂', W / 2 + 330, 540, 130);
    card(t, T(/^relevo/) - .1, 999, W / 2, 620, 840, 300, 'PILOTAN EL RELEVO', (x, y, w, h) => { if (t > T(/^Bolaños/)) txt('F. BOLAÑOS', x + w / 2, y + 110, 70, { color: '#c8102e', shadow: false, stroke: 0 }); if (t > T(/^Rubio/)) txt('D. RUBIO', x + w / 2, y + 200, 70, { color: '#c8102e', shadow: false, stroke: 0 }); }); } });

  // ===== 2º GANCHO
  shot(T(/^Pero/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 }); shockCam(lt, 1.4);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^ojo/), '¡OJO!', '#ffd21f', 470, 160); stamp(t, T(/^paso/), 'LE FALTA UN PASO', '#ffffff', 680, 90); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^La$/), CO, (lt, p, t) => {
    seats({ hi: t > T(/^Vox\./) ? ['PP', 'VOX'] : ['PP'] }); only();
    camMove(lt / 3.1, { pos: V3(0, 12, 22), look: V3(0, 1, -2), fov: 52 }, { pos: V3(0, 7, 13), look: V3(0, 1.2, -2), fov: 48 });
  }, { overlay: (lt, p, t) => { dim(.2); stamp(t, T(/^investidura/), 'LA INVESTIDURA', '#ffd21f', 470, 120); pill('Y NECESITA A VOX', W / 2, 660, COL.VOX, eBack(pr(t, T(/^Vox\./), T(/^Vox\./) + .25)), 60); emojiPop(t, T(/^Vox\./) + .1, '🤝', W / 2 + 320, 820, 150); } });
  shot(T(/^El$/, 1), CO, (lt, p, t) => {
    seats({}); only(nPP); solo(nPP, lt, { mood: 'happy', armR: 80, talk: talkMouth(lt, lt < 2.4) }); close(nPP, lt, 3.4);
  }, { overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); card(t, T(/^confía/) - .1, 999, W / 2, 480, 840, 300, 'EL PP CONFÍA EN UN ACUERDO…', (x, y, w, h) => { txt('«CUANTO ANTES»', x + w / 2, y + 150, 84, { color: '#1e63c6', shadow: false, stroke: 0 }); }); } });
  shot(T(/^Vox$/), CO, (lt, p, t) => {
    seats({}); only(nVX); solo(nVX, lt, { mood: 'angry', armR: 120 + Math.sin(lt * 6) * 10, talk: talkMouth(lt, lt < 2.6) }); close(nVX, lt, 2.8);
  }, { overlay: (lt, p, t) => { tag(nVX, 'VOX', COL.VOX); card(t, T(/^mesa/) - .1, 999, W / 2, 480, 840, 300, 'VOX PONE SOBRE LA MESA…', (x, y, w, h) => { if (t > T(/^remigración/) - .1) txt('LA «REMIGRACIÓN»', x + w / 2, y + 150, 76, { color: '#3d8a1e', shadow: false, stroke: 0 }); }); } });
  shot(T(/^El$/, 2), CO, (lt, p, t) => {
    seats({}); only(nPS); solo(nPS, lt, { mood: 'angry', armR: 120 + Math.sin(lt * 6) * 10, talk: talkMouth(lt, lt < 2.6) }); close(nPS, lt, 2.9);
  }, { overlay: (lt, p, t) => { tag(nPS, 'GOBIERNO EN FUNCIONES', COL.PSOE); stamp(t, T(/^abominable/), '«ABOMINABLE»', '#ff3b30', 520, 120); } });
  shot(T(/^Y$/, 1), CO, (lt, p, t) => {
    seats({}); only(nPP); solo(nPP, lt, { mood: 'smug', armR: 14, talk: talkMouth(lt, lt < 2.2) }); close(nPP, lt, 3.4);
  }, { overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); pill('NO FRENARÁ', W / 2, 460, COL.PP, eBack(pr(t, T(/^frenará/), T(/^frenará/) + .25)), 64); pill('LA NEGOCIACIÓN', W / 2, 580, '#16141c', eBack(pr(t, T(/^negociación/), T(/^negociación/) + .25)), 54, '#ffffff'); } });

  // ===== Calendario
  shot(T(/^¿Cuándo/), CA, (lt, p, t) => {
    lamp(); nov(lt, { look: [-.5, -.2], armR: lt > .5 ? 100 : 14 });
    camMove(lt / 7.5, { pos: V3(.2, 1.7, 3.4), look: V3(-.4, 1.3, -1.6), fov: 46 }, { pos: V3(-.2, 1.6, 2.4), look: V3(-.5, 1.3, -1.6), fov: 44 });
  }, { overlay: (lt, p, t) => { dim(.15); stamp(t, T(/^¿Cuándo/), '¿CUÁNDO?', '#ffd21f', 400, 100); listCard(t, T(/^Las$/) + .05, [['🏛️', '23 dic: nuevas Cortes'], ['👑', 'Consultas del Rey'], ['🗳️', 'Investidura']], 'EL CALENDARIO', 780, card); } });
  shot(T(/^¿Habrá/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', talk: talkMouth(lt, lt < 2.4) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'SÍ 🤝', 'SE ALARGA ⏳', '¿ACUERDO PP-VOX ANTES DE REYES?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  SÁNCHEZ Y FEIJÓO, 2 HORAS EN LA MONCLOA  ●  BOLAÑOS Y RUBIO PILOTAN EL RELEVO  ●  PP Y VOX NEGOCIAN LA INVESTIDURA  ●  NUEVAS CORTES EL 23 DE DICIEMBRE  ●  ', 'INVESTIDURA', 'LO QUE PASA AHORA', '#1e63c6');
}
