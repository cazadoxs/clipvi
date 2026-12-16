// v14 — Sentencia del caso Kitchen (15-dic-2026). Neutral: condenas, matices (sin organización criminal, recurso) y reacción de PP y PSOE.
// Personajes genéricos (sin caricaturas): condenados en gris neutro.
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, lerp, pr, eOut, eIn, eIO, eBack, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, casaSet, juntaSet, COL } from '../sets3.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2, listCard } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const GRIS = (hair = 'grey', hairColor = '#8a8a8a') => ({ body: '#9a9a9a', hair, hairColor, suit: true, tie: '#16141c' });
const POLI = { body: '#5c6b80', hair: 'flat', hairColor: '#2a2a2a', suit: true, tie: '#16141c' };
const REP = (body, hair = 'flat', hairColor = '#3a2a20') => ({ body, hair, hairColor, suit: true, tie: '#16141c' });

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^doce|^nueve|^tres$|^once/.test(w) ? '#ffd21f' : /^Kitchen|^condenad/.test(w) ? '#ff6b5e' : /^PP/.test(w) ? '#6fb0ff' : /^PSOE/.test(w) ? '#ff8a8a' : /^criminal|^recurrir/.test(w) ? '#ffd21f' : null;
  const JU = juntaSet('AUDIENCIA NACIONAL'), CA = casaSet(), CO = congresoSet();
  JU.userData.urna.visible = false; JU.userData.pile.visible = false; JU.userData.recursos.visible = false;
  const cNov = new Actor(CA, NOV);
  const mFD = new Actor(JU, GRIS()), mFM = new Actor(JU, GRIS('flat', '#3a2a20'));
  const p1 = new Actor(JU, POLI), p2 = new Actor(JU, POLI), p3 = new Actor(JU, POLI), chof = new Actor(JU, { body: '#b08a6a', hair: 'flat', hairColor: '#2a2a2a' });
  const nPP = new Actor(CO, REP(COL.PP, 'grey', '#8a8a8a')), nPS = new Actor(CO, REP(COL.PSOE, 'flat', '#2a2a2a'));
  const NT = CO.userData.table.position, seats = CO.userData.setSeats; CO.userData.table.visible = false;
  const lamp = () => { CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1; };
  const juOnly = (...on) => [mFD, mFM, p1, p2, p3, chof].forEach(a => a.visible = on.includes(a));
  const nov = (lt, o = {}) => cNov.at(.3, 0, -.6).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, o));
  const midCam = (lt, dur) => camMove(lt / dur, { pos: V3(.9, 1.6, 3.4), look: V3(.5, 1.2, -.8), fov: 44 }, { pos: V3(.8, 1.45, 2.6), look: V3(.5, 1.2, -.8), fov: 42 });
  const shockCam = (lt, d = 1.1) => camMove(lt / d, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.4), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  const close = (a, lt, d) => { const P = a.root.position; camMove(lt / d, { pos: V3(P.x + .3, 1.7, P.z + 2.6), look: V3(P.x, 1.2, P.z), fov: 38 }, { pos: V3(P.x + .15, 1.65, P.z + 2.3), look: V3(P.x, 1.3, P.z), fov: 36 }); };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^condenado/), 1], [T(/^doce/), 1.1], [T(/^Kitchen/), .9], [T(/^Audiencia/), .7], [T(/^doce/, 1), 1], [T(/^espiar/), .8], [T(/^papeles/), .8],
    [T(/^Villarejo/), .8], [T(/^doce/, 2), .8], [T(/^nueve/), .9], [T(/^ojo/), 1], [T(/^criminal/), 1], [T(/^recurrir/), .9], [T(/^PP/, 1), .6], [T(/^PSOE/), .7], [T(/^perdón/), .9]];

  // ===== GANCHO
  shot(0, JU, (lt, p, t) => {
    juOnly(mFD); mFD.at(0, 0, .2).pose({ mood: t > T(/^condenado/) ? 'sad' : 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) });
    camMove(lt / 3.9, { pos: V3(0, 2.6, 6.2), look: V3(0, 1.3, -.6), fov: 46 }, { pos: V3(0, 1.6, 2.4), look: V3(0, 1.25, .2), fov: 36 }, eIO);
  }, { whip: false, sfx: [[.15, 'rise', .6]], overlay: (lt, p, t) => { pill('EXMINISTRO DEL INTERIOR', W / 2, 430, '#16141c', eBack(pr(lt, .05, .3)), 54, '#ffd21f');
    stamp(t, T(/^condenado/), 'CONDENADO', '#ff3b30', 590, 120); bigNum(t, T(/^doce/), 12, '#ffd21f', 800, { label: 'AÑOS DE CÁRCEL', size: 260 }); emojiPop(t, T(/^cárcel/), '⚖️', W / 2 + 330, 1040, 150); } });
  shot(T(/^Es$/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', armR: 100 }); midCam(lt, 1.7);
  }, { overlay: (lt, p, t) => { card(t, T(/^Kitchen/) - .1, 999, W / 2, 520, 820, 300, 'ES EL CASO…', (x, y, w, h) => { txt('KITCHEN', x + w / 2, y + 140, 120, { color: '#c8102e', shadow: false, stroke: 0 }); }); emojiPop(t, T(/^Kitchen/) + .1, '🍳', W / 2 + 330, 880, 150); } });

  // ===== Las condenas
  shot(T(/^La$/), JU, (lt, p, t) => {
    juOnly(mFD, mFM); mFD.at(-.55, 0, .2).pose({ mood: 'sad', armL: 14, armR: 14, look: [.4, 0], blink: blinkAt(lt) }); mFM.at(.55, 0, .2).pose({ mood: 'sad', armL: 14, armR: 14, look: [-.4, 0], blink: blinkAt(lt + .7) });
    camMove(lt / 8.5, { pos: V3(0, 1.9, 4.2), look: V3(0, 1.2, 0), fov: 42 }, { pos: V3(0, 1.75, 3.6), look: V3(0, 1.25, .2), fov: 42 });
  }, { overlay: (lt, p, t) => { tag(mFD, 'J. FERNÁNDEZ DÍAZ', '#5a5a5a'); if (t > T(/^Francisco/)) tag(mFM, 'F. MARTÍNEZ', '#5a5a5a');
    pill('AUDIENCIA NACIONAL', W / 2, 420, '#5a3b26', eBack(pr(t, T(/^Audiencia/), T(/^Audiencia/) + .25)), 54);
    pill('MINISTRO CON RAJOY', W / 2, 540, '#16141c', eBack(pr(t, T(/^Rajoy/), T(/^Rajoy/) + .25)), 46, '#ffffff'); pill('Y SU NÚMERO DOS', W / 2, 640, '#16141c', eBack(pr(t, T(/^número/), T(/^número/) + .25)), 46, '#ffffff');
    bigNum(t, T(/^doce/, 1), 12, '#ffd21f', 1060, { label: 'AÑOS Y 3 MESES', size: 220 }); } });
  shot(T(/^¿El/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', look: [-.5, -.2], armR: lt > .5 ? 100 : 14 });
    camMove(lt / 7, { pos: V3(.2, 1.7, 3.4), look: V3(-.4, 1.3, -1.6), fov: 46 }, { pos: V3(-.2, 1.6, 2.4), look: V3(-.5, 1.3, -1.6), fov: 44 });
  }, { overlay: (lt, p, t) => { dim(.15); stamp(t, T(/^¿El/), '¿EL CASO?', '#ffd21f', 430, 100);
    listCard(t, T(/^Una/) + .05, [['🕵️', 'Espiar a Luis Bárcenas'], ['💼', 'Extesorero del PP'], ['📂', 'Hacerse con sus papeles']], 'LA OPERACIÓN', 620, card); } });
  shot(T(/^Al$/, 0), JU, (lt, p, t) => {
    juOnly(p1, p2, p3); [p1, p2, p3].forEach((a, i) => a.at((i - 1) * .85, 0, .2).pose({ mood: 'sad', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt + i * .5) }));
    camMove(lt / 4.2, { pos: V3(0, 2.0, 4.6), look: V3(0, 1.2, 0), fov: 44 }, { pos: V3(0, 1.8, 3.4), look: V3(0, 1.25, .2), fov: 40 });
  }, { overlay: (lt, p, t) => { tag(p2, 'COMISARIO VILLAREJO', '#3b4a60'); tag(p1, 'POLICÍA', '#3b4a60'); tag(p3, 'POLICÍA', '#3b4a60');
    bigNum(t, T(/^doce/, 2) - .3, 11, '#ffd21f', 560, { label: 'AÑOS Y 11 MESES', size: 220 }); emojiPop(t, T(/^doce/, 2), '🚔', W / 2 + 330, 760, 140); } });
  shot(T(/^Al$/, 1), JU, (lt, p, t) => {
    juOnly(chof); chof.at(0, 0, .2).pose({ mood: 'sad', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }); close(chof, lt, 5.1);
  }, { overlay: (lt, p, t) => { tag(chof, 'CHÓFER DE BÁRCENAS', '#7a5a3a'); pill('HACÍA DE CONFIDENTE', W / 2, 440, '#16141c', eBack(pr(t, T(/^confidente/), T(/^confidente/) + .25)), 50, '#ffd21f');
    bigNum(t, T(/^nueve/), 9, '#ffd21f', 680, { label: 'AÑOS Y 3 MESES', size: 240 }); emojiPop(t, T(/^confidente/) + .2, '🤫', W / 2 + 330, 900, 140); } });

  // ===== 2º GANCHO: los matices
  shot(T(/^Pero/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 }); shockCam(lt);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^ojo/), '¡OJO!', '#ffd21f', 470, 160); stamp(t, T(/^organización/), 'SIN ORGANIZACIÓN CRIMINAL', '#ffffff', 680, 70); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^Y$/), JU, (lt, p, t) => {
    juOnly(mFM); mFM.at(0, 0, .2).pose({ mood: 'angry', armL: 14, armR: 120 + Math.sin(lt * 6) * 10, look: [0, 0], blink: blinkAt(lt) }); close(mFM, lt, 2.8);
  }, { overlay: (lt, p, t) => { tag(mFM, 'F. MARTÍNEZ', '#5a5a5a'); stamp(t, T(/^recurrir/), 'RECURRIRÁ', '#ffd21f', 520, 130); emojiPop(t, T(/^recurrir/) + .1, '📝', W / 2 + 320, 720, 140); } });

  // ===== Reacciones
  shot(T(/^¿Qué/), CA, (lt) => {
    lamp(); nov(lt, { mood: 'smug', armL: 120, armR: 120 });
    camMove(lt / 1.4, { pos: V3(.3, 1.6, 4.4), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.3, 2.0), look: V3(.3, 1.1, -.6), fov: 34 }, eOut);
  }, { overlay: (lt, p, t) => { flash(lt, 0, .15); stamp(t, T(/^¿Qué/), '¿QUÉ DICE CADA UNO?', '#ffd21f', 560, 90); emojiPop(t, T(/^uno\?/), '⚖️', W / 2 + 320, 760, 150); } });
  shot(T(/^El$/, 1), CO, (lt, p, t) => {
    seats({}); nPP.visible = true; nPS.visible = false; nPP.at(NT.x, 0, NT.z + .4).pose({ mood: 'neutral', armL: 14, armR: 80, look: [0, 0], talk: talkMouth(lt, lt < 3), blink: blinkAt(lt) }); close(nPP, lt, 3.4);
  }, { overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); card(t, T(/^respeto/) - .1, 999, W / 2, 480, 840, 380, 'EL PP', (x, y, w, h) => { txt('«RESPETO A LA', x + w / 2, y + 110, 64, { color: INK, shadow: false, stroke: 0 }); txt('JUSTICIA»', x + w / 2, y + 200, 76, { color: '#1e63c6', shadow: false, stroke: 0 }); }); } });
  shot(T(/^El$/, 2), CO, (lt, p, t) => {
    seats({}); nPP.visible = false; nPS.visible = true; nPS.at(NT.x, 0, NT.z + .4).pose({ mood: 'angry', armL: 14, armR: 120 + Math.sin(lt * 6) * 10, look: [0, 0], talk: talkMouth(lt, lt < 3.6), blink: blinkAt(lt) }); close(nPS, lt, 4);
  }, { overlay: (lt, p, t) => { tag(nPS, 'PSOE', COL.PSOE); pill('A FEIJÓO: EXPLICACIONES', W / 2, 470, '#d9262c', eBack(pr(t, T(/^explicaciones/), T(/^explicaciones/) + .25)), 54);
    stamp(t, T(/^perdón/), 'Y QUE PIDA PERDÓN', '#ffffff', 640, 92); emojiPop(t, T(/^perdón/) + .1, '🙏', W / 2 + 330, 820, 140); } });
  shot(T(/^¿Justicia/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', talk: talkMouth(lt, lt < 2.2) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'JUSTICIA TARDÍA ⏳', 'CASO CERRADO 📁', '¿Y TÚ QUÉ OPINAS?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  CASO KITCHEN: 12 AÑOS Y 3 MESES PARA FERNÁNDEZ DÍAZ Y MARTÍNEZ  ●  EL TRIBUNAL NO VE ORGANIZACIÓN CRIMINAL  ●  MARTÍNEZ RECURRIRÁ  ●  ', 'KITCHEN', 'LO QUE PASA AHORA', '#5a3b26');
}
