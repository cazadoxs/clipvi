// v17 — Indulto previsto al ex fiscal general García Ortiz (Consejo de Ministros 21-dic-2026). Neutral: condena, qué borra el indulto, Gobierno vs PP y Supremo.
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, lerp, pr, eOut, eIn, eIO, eBack, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, casaSet, juntaSet, COL } from '../sets3.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2, listCard } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const GRIS = { body: '#9a9a9a', hair: 'flat', hairColor: '#e0e0e0', suit: true, tie: '#16141c' };
const GOB = { body: '#8a6fc0', hair: 'flat', hairColor: '#2a2a2a', suit: true, tie: '#16141c' };
const REP = (body, hair = 'flat', hairColor = '#3a2a20') => ({ body, hair, hairColor, suit: true, tie: '#16141c' });
const penHand = (g) => { g.save(); g.rotate(-.5); g.fillStyle = '#16141c'; g.strokeStyle = INK; g.lineWidth = 5; g.fillRect(-8, -130, 16, 120); g.fillStyle = '#ffd21f'; g.fillRect(-8, -130, 16, 22); g.restore(); };
const docHand = (g) => { g.save(); g.rotate(-.12); g.fillStyle = '#fffdf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-55, -150, 110, 145); g.strokeRect(-55, -150, 110, 145);
  g.fillStyle = '#c8102e'; g.font = '30px Lilita'; g.textAlign = 'center'; g.fillText('INDULTO', 0, -110); g.strokeStyle = '#999'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-38, -85 + i * 18); g.lineTo(38, -85 + i * 18); g.stroke(); } g.restore(); };

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^lunes|^[Dd]os$|^siete|^veintiuno/.test(w) ? '#ffd21f' : /^Feijóo|^PP/.test(w) ? '#6fb0ff' : /^Sánchez|^Gobierno/.test(w) ? '#ff8a8a' : /^indulto|^perdonar|^inhabilitación|^graves/.test(w) ? '#ffd21f' : /^Supremo/.test(w) ? '#ff6b5e' : null;
  const JU = juntaSet('TRIBUNAL SUPREMO'), CA = casaSet(), CO = congresoSet();
  JU.userData.urna.visible = false; JU.userData.pile.visible = false; JU.userData.recursos.visible = false;
  const cNov = new Actor(CA, NOV), fg = new Actor(JU, GRIS), gob = new Actor(CO, GOB), nPP = new Actor(CO, REP(COL.PP, 'grey', '#8a8a8a'));
  const NT = CO.userData.table.position, seats = CO.userData.setSeats; CO.userData.table.visible = false;
  const lamp = () => { CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1; };
  const nov = (lt, o = {}) => cNov.at(.3, 0, -.6).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, o));
  const solo = (a, lt, o = {}) => { [gob, nPP].forEach(b => b.visible = b === a); a.at(NT.x, 0, NT.z + .4).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, o)); };
  const close = (a, lt, d) => { const P = a.root.position; camMove(lt / d, { pos: V3(P.x + .3, 1.7, P.z + 2.7), look: V3(P.x, 1.2, P.z), fov: 40 }, { pos: V3(P.x + .15, 1.65, P.z + 2.3), look: V3(P.x, 1.3, P.z), fov: 37 }); };
  const midCam = (lt, dur) => camMove(lt / dur, { pos: V3(.9, 1.6, 3.4), look: V3(.5, 1.2, -.8), fov: 44 }, { pos: V3(.8, 1.45, 2.6), look: V3(.5, 1.2, -.8), fov: 42 });
  const shockCam = (lt, d = 1.1) => camMove(lt / d, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.4), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  const fgCam = (lt, d) => camMove(lt / d, { pos: V3(0, 2.2, 5.2), look: V3(0, 1.3, -.2), fov: 44 }, { pos: V3(0, 1.65, 2.6), look: V3(0, 1.3, .2), fov: 38 });
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^lunes/), .9], [T(/^perdonar/), 1], [T(/^fiscal/), .7], [T(/^secretos/), .8], [T(/^[Dd]os$/), .9], [T(/^siete/), .9], [T(/^borra/), .9], [T(/^inhabilitación/), .9],
    [T(/^injusta/), .7], [T(/^legal/), .7], [T(/^ojo/), 1], [T(/^Feijóo/), .8], [T(/^opuso/), .8], [T(/^graves/), 1], [T(/^veintiuno/), .9], [T(/^último/), .7]];

  // ===== GANCHO
  shot(0, CO, (lt, p, t) => {
    seats({}); const pen = t > T(/^perdonar/) - .1; solo(gob, lt, { mood: pen ? 'smug' : 'neutral', armR: pen ? 100 : 14, handR: pen ? penHand : null });
    const P = gob.root.position; camMove(lt / 3.6, { pos: V3(P.x, 2.4, P.z + 5.5), look: V3(P.x, 1.2, P.z), fov: 44 }, { pos: V3(P.x + .1, 1.65, P.z + 2.3), look: V3(P.x, 1.3, P.z), fov: 36 }, eIO);
  }, { whip: false, sfx: [[.15, 'rise', .6]], overlay: (lt, p, t) => { tag(gob, 'GOBIERNO EN FUNCIONES', '#6a4fa0'); stamp(t, T(/^lunes/), 'EL LUNES…', '#ffffff', 430, 110);
    stamp(t, T(/^perdonar/), 'PERDONAR UNA CONDENA', '#ffd21f', 600, 80); emojiPop(t, T(/^perdonar/) + .1, '✍️', W / 2 + 330, 800, 150); pill('ANTES DE IRSE', W / 2, 760, '#c8102e', eBack(pr(t, T(/^irse/), T(/^irse/) + .25)), 54); } });

  // ===== REGALITO: quién y qué condena
  shot(T(/^Es$/), JU, (lt, p, t) => {
    fg.at(0, 0, .2).pose({ mood: 'sad', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }); fgCam(lt, 3.6);
  }, { overlay: (lt, p, t) => { tag(fg, 'Á. GARCÍA ORTIZ', '#5a5a5a'); pill('EX FISCAL GENERAL DEL ESTADO', W / 2, 420, '#16141c', eBack(pr(t, T(/^fiscal/), T(/^fiscal/) + .25)), 50, '#ffd21f'); } });
  shot(T(/^El$/, 1), JU, (lt, p, t) => {
    fg.at(0, 0, .2).pose({ mood: 'tired', armL: 14, armR: 14, look: [-.3, -.1], blink: blinkAt(lt) });
    camMove(lt / 8, { pos: V3(1.2, 2.3, 4.4), look: V3(0, 1.1, -.6), fov: 46 }, { pos: V3(.8, 2, 3.6), look: V3(0, 1.1, -.6), fov: 44 });
  }, { overlay: (lt, p, t) => { stamp(t, T(/^El$/, 1), 'CONDENADO', '#ff3b30', 360, 100); pill('REVELACIÓN DE SECRETOS', W / 2, 500, '#16141c', eBack(pr(t, T(/^secretos/), T(/^secretos/) + .25)), 52, '#ffffff');
    card(t, T(/^[Dd]os$/) - .1, 999, W / 2, 640, 860, 330, 'LA PENA', (x, y, w, h) => { txt('2 AÑOS SIN SER FISCAL GENERAL', x + w / 2, y + 100, 48, { color: '#c8102e', shadow: false, stroke: 0 });
      if (t > T(/^siete/)) txt('+ 7.200 € DE MULTA', x + w / 2, y + 200, 62, { color: INK, shadow: false, stroke: 0 }); }); emojiPop(t, T(/^multa/) , '💶', W / 2 + 330, 1060, 140); } });

  // ===== qué borra
  shot(T(/^¿Y/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 }); shockCam(lt, 1.2);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^¿Y/), '¿QUÉ BORRA EL INDULTO?', '#ffd21f', 520, 80); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^Solo/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', armR: 100, look: [.3, -.1], talk: talkMouth(lt, false) }); midCam(lt, 4.5);
  }, { overlay: (lt, p, t) => { listCard(t, T(/^Solo/) + .05, [['✅', 'La inhabilitación: SÍ'], ['❌', 'La multa: NO'], ['❌', 'Las indemnizaciones: NO']], 'EL INDULTO', 520, card); } });
  shot(T(/^El$/, 2), CO, (lt, p, t) => {
    seats({}); solo(gob, lt, { mood: 'neutral', armR: 100, handR: docHand, talk: talkMouth(lt, lt < 3.5) }); close(gob, lt, 4.2);
  }, { overlay: (lt, p, t) => { tag(gob, 'GOBIERNO', '#6a4fa0'); stamp(t, T(/^injusta/), '«CONDENA INJUSTA»', '#ffffff', 420, 76); pill('«EL INDULTO ES LEGAL»', W / 2, 560, '#6a4fa0', eBack(pr(t, T(/^legal/), T(/^legal/) + .25)), 54); } });

  // ===== 2º GANCHO
  shot(T(/^Pero/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 }); shockCam(lt, 1.1);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^ojo/), '¡OJO!', '#ffd21f', 470, 160); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^Feijóo/), CO, (lt, p, t) => {
    seats({}); solo(nPP, lt, { mood: 'angry', armR: 100, talk: talkMouth(lt, lt < 3) }); close(nPP, lt, 3.6);
  }, { overlay: (lt, p, t) => { tag(nPP, 'A. N. FEIJÓO', COL.PP); stamp(t, T(/^Feijóo/) + .2, '«NO LO HAGAS»', '#ffffff', 430, 100); pill('SE LO PIDIÓ EN LA MONCLOA', W / 2, 720, COL.PP, eBack(pr(t, T(/^Moncloa/), T(/^Moncloa/) + .25)), 48); emojiPop(t, T(/^Moncloa/) + .1, '🏛️', W / 2 + 330, 860, 130); } });
  shot(T(/^Y$/), JU, (lt, p, t) => {
    fg.visible = false; camMove(lt / 3.6, { pos: V3(0, 2.4, 4.6), look: V3(0, 1.6, -2), fov: 46 }, { pos: V3(.4, 1.6, 1.6), look: V3(.9, .95, -1.1), fov: 40 });
  }, { sfx: [[.1, 'thud', .8]], overlay: (lt, p, t) => { stamp(t, T(/^opuso/), 'EL SUPREMO SE OPUSO', '#ff3b30', 420, 80); pill('«HECHOS GRAVES»', W / 2, 580, '#16141c', eBack(pr(t, T(/^graves/), T(/^graves/) + .25)), 60, '#ffd21f'); emojiPop(t, T(/^graves/) + .1, '⚖️', W / 2 + 330, 720, 140); } });
  shot(T(/^Se$/), CO, (lt, p, t) => {
    seats({}); gob.visible = nPP.visible = false;
    camMove(lt / 4.6, { pos: V3(0, 12, 22), look: V3(0, 1, -2), fov: 52 }, { pos: V3(0, 7, 13), look: V3(0, 1.2, -2), fov: 48 });
  }, { overlay: (lt, p, t) => { dim(.25); bigNum(t, T(/^veintiuno/), 21, '#ffd21f', 560, { label: 'DE DICIEMBRE, LUNES', size: 240 }); emojiPop(t, T(/^veintiuno/) + .1, '📅', W / 2 + 330, 520, 140);
    pill('ÚLTIMO CONSEJO DE MINISTROS DE SÁNCHEZ', W / 2, 860, '#d9262c', eBack(pr(t, T(/^último/), T(/^último/) + .25)), 42); } });
  shot(T(/^¿Indulto/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', talk: talkMouth(lt, lt < 1.6) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'JUSTO ✅', 'ABUSO ❌', '¿Y TÚ QUÉ OPINAS?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  EL GOBIERNO PREVÉ INDULTAR AL EX FISCAL GENERAL  ●  CONSEJO DE MINISTROS EL LUNES 21  ●  EL PP PIDE QUE NO LO HAGA  ●  ', 'INDULTO', 'LO QUE PASA AHORA', '#6a4fa0');
}
