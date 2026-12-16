// v18 — Mesa del Congreso (23-dic-2026): qué es, por qué importa, qué quieren PP, Vox y PSOE. Neutral.
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, lerp, pr, eOut, eIn, eIO, eBack, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, casaSet, COL } from '../sets3.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2, listCard, majBar } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const REP = (body, hair = 'flat', hairColor = '#3a2a20') => ({ body, hair, hairColor, suit: true, tie: '#16141c' });
const GRISC = '#cfc8b8';
// 9 sillas de la Mesa: [presidencia, 4 vice, 4 secretarías]; cols = color de cada silla (o null = vacía)
function mesa(t, t0, cols, y = 640, labels = true) {
  const q = eBack(pr(t, t0, t0 + .3)); if (q <= 0) return;
  ctx.save(); ctx.translate(W / 2, y); ctx.scale(q, q);
  ctx.fillStyle = 'rgba(244,239,226,.96)'; ctx.beginPath(); ctx.roundRect(-470, -190, 940, 400, 34); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  txt('LA MESA DEL CONGRESO', 0, -140, 48, { color: INK, shadow: false, stroke: 0, weight: 900 });
  const pos = [[0, -40, 1.35]]; for (let i = 0; i < 4; i++) pos.push([-330 + i * 220, 60, 1]); for (let i = 0; i < 4; i++) pos.push([-330 + i * 220, 150, .85]);
  pos.forEach(([x, yy, s], i) => { const a = eBack(pr(t, t0 + .15 + i * .06, t0 + .35 + i * .06)); if (a <= 0) return; ctx.save(); ctx.translate(x, yy); ctx.scale(a * s, a * s);
    ctx.fillStyle = cols[i] || GRISC; ctx.beginPath(); ctx.roundRect(-38, -46, 76, 60, 14); ctx.fill(); ctx.lineWidth = 6; ctx.stroke(); ctx.fillRect(-30, 14, 60, 22); ctx.strokeRect(-30, 14, 60, 22); ctx.restore(); });
  if (labels) { txt('PRESIDENCIA', 210, -40, 34, { color: INK, shadow: false, stroke: 0, align: 'left' }); }
  ctx.restore();
}

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^veintitrés|^nueve|^cuatro|^dos$/.test(w) ? '#ffd21f' : /^PP|^Gamarra/.test(w) ? '#6fb0ff' : /^PSOE/.test(w) ? '#ff8a8a' : /Vox/.test(w) ? '#8fd16a' : /^Mesa|^absoluta|^manda|^prueba|^investidura/.test(w) ? '#ffd21f' : null;
  const CO = congresoSet(), CA = casaSet();
  const cNov = new Actor(CA, NOV);
  const nPP = new Actor(CO, REP(COL.PP, 'grey', '#8a8a8a')), nPS = new Actor(CO, REP(COL.PSOE, 'flat', '#2a2a2a')), nVX = new Actor(CO, REP(COL.VOX, 'flat', '#2a2a2a'));
  const NT = CO.userData.table.position, seats = CO.userData.setSeats; CO.userData.table.visible = false;
  const only = (...on) => [nPP, nPS, nVX].forEach(a => a.visible = on.includes(a));
  const lamp = () => { CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1; };
  const nov = (lt, o = {}) => cNov.at(.3, 0, -.6).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, o));
  const solo = (a, lt, o = {}) => { only(a); a.at(NT.x, 0, NT.z + .4).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, o)); };
  const close = (a, lt, d) => { const P = a.root.position; camMove(lt / d, { pos: V3(P.x + .3, 1.7, P.z + 2.7), look: V3(P.x, 1.2, P.z), fov: 40 }, { pos: V3(P.x + .15, 1.65, P.z + 2.3), look: V3(P.x, 1.3, P.z), fov: 37 }); };
  const wide = (lt, d) => camMove(lt / d, { pos: V3(0, 12, 22), look: V3(0, 1, -2), fov: 52 }, { pos: V3(0, 7, 13), look: V3(0, 1.2, -2), fov: 48 });
  const shockCam = (lt, d = 1.1) => camMove(lt / d, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.4), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  const midCam = (lt, dur) => camMove(lt / dur, { pos: V3(.9, 1.6, 3.4), look: V3(.5, 1.2, -.8), fov: 44 }, { pos: V3(.8, 1.45, 2.6), look: V3(.5, 1.2, -.8), fov: 42 });
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^veintitrés/), 1], [T(/^manda/), .9], [T(/^Mesa/), .8], [T(/^nueve/), 1], [T(/^importa/), .8], [T(/^debate/), .7], [T(/^absoluta/), 1], [T(/^Gamarra/), .8],
    [T(/^primera/), .9], [T(/^ojo/), 1], [T(/^fuera/), 1], [T(/^puestos/), .7], [T(/^prueba/), .9], [T(/^investidura/), .8]];

  // ===== GANCHO
  shot(0, CO, (lt, p, t) => {
    seats({}); only(); camMove(lt / 3.6, { pos: V3(0, 14, 24), look: V3(0, 1, -2), fov: 54 }, { pos: V3(0, 3.6, 7), look: V3(0, 2, -2), fov: 44 }, eIO);
  }, { whip: false, sfx: [[.15, 'rise', .6]], overlay: (lt, p, t) => { stamp(t, T(/^veintitrés/), '23 DE DICIEMBRE', '#ffd21f', 430, 100); emojiPop(t, T(/^veintitrés/) + .1, '📅', W / 2 + 330, 580, 140);
    stamp(t, T(/^manda/), '¿QUIÉN MANDA AQUÍ?', '#ffffff', 640, 88); emojiPop(t, T(/^Congreso/), '🏛️', W / 2 - 330, 800, 140); } });

  // ===== REGALITO: qué es la Mesa
  shot(T(/^Es$/), CO, (lt, p, t) => {
    seats({}); only(); camMove(lt / 6.2, { pos: V3(0, 5, 10), look: V3(0, 1.5, -2), fov: 48 }, { pos: V3(0, 4.4, 8.6), look: V3(0, 1.5, -2), fov: 46 });
  }, { overlay: (lt, p, t) => { dim(.3); mesa(t, T(/^Mesa/), []); bigNum(t, T(/^nueve/), 9, '#ffd21f', 1060, { label: 'SILLAS', size: 200 }); } });
  shot(T(/^¿Y/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 }); shockCam(lt, 1.1);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^¿Y/), '¿Y POR QUÉ IMPORTA?', '#ffd21f', 520, 86); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^Porque/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', armR: 100, look: [.3, -.1], talk: talkMouth(lt, false) }); midCam(lt, 2.6);
  }, { overlay: (lt, p, t) => { listCard(t, T(/^Porque/) + .05, [['📜', 'QUÉ se debate'], ['⏰', 'CUÁNDO se debate']], 'LA MESA DECIDE', 560, card); } });
  shot(T(/^PP$/), CO, (lt, p, t) => {
    seats({ hi: ['PP', 'VOX'] }); only(); wide(lt, 2.6);
  }, { overlay: (lt, p, t) => { majBar(t, T(/^PP$/) + .1, [[132, COL.PP], [52, COL.VOX]], 'MAYORÍA ABSOLUTA', true, 560); } });
  shot(T(/^El$/, 1), CO, (lt, p, t) => {
    seats({}); solo(nPP, lt, { mood: 'happy', armR: 100, talk: talkMouth(lt, lt < 3) }); close(nPP, lt, 4.4);
  }, { overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); pill('QUIERE LA PRESIDENCIA', W / 2, 400, COL.PP, eBack(pr(t, T(/^presidencia/), T(/^presidencia/) + .25)), 52);
    stamp(t, T(/^Gamarra/) - .2, 'SUENA: CUCA GAMARRA', '#ffffff', 560, 70); mesa(t, T(/^Gamarra/) + .5, [COL.PP], 1050, false); } });
  shot(T(/^Vox$/, 1), CO, (lt, p, t) => {
    seats({}); solo(nVX, lt, { mood: 'smug', armR: 100, talk: talkMouth(lt, lt < 3) }); close(nVX, lt, 3.8);
  }, { overlay: (lt, p, t) => { tag(nVX, 'VOX', COL.VOX); pill('QUIERE ENTRAR', W / 2, 400, COL.VOX, eBack(pr(t, T(/^entrar/), T(/^entrar/) + .25)), 54);
    stamp(t, T(/^primera/), 'VICEPRESIDENCIA 1ª', '#ffffff', 560, 76); mesa(t, T(/^primera/) + .3, [COL.PP, COL.VOX], 1050, false); } });

  // ===== 2º GANCHO
  shot(T(/^Pero/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 }); shockCam(lt, 1.1);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^ojo/), '¡OJO!', '#ffd21f', 470, 160); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^En$/), CO, (lt, p, t) => {
    seats({}); only(nPP, nVX); nPP.at(NT.x - .6, 0, NT.z + .4).pose({ mood: 'smug', armL: 14, armR: 14, look: [.5, 0], blink: blinkAt(lt) });
    nVX.at(NT.x + .6, 0, NT.z + .4).pose({ mood: t > T(/^fuera/) ? 'angry' : 'neutral', armL: 14, armR: 14, look: [-.5, 0], blink: blinkAt(lt + .5) });
    camMove(lt / 4, { pos: V3(NT.x, 2.1, NT.z + 5.6), look: V3(NT.x, 1.15, NT.z + .4), fov: 46 }, { pos: V3(NT.x, 1.9, NT.z + 4.6), look: V3(NT.x, 1.2, NT.z + .4), fov: 44 });
  }, { overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); tag(nVX, 'VOX', COL.VOX); stamp(t, T(/^En$/) + .1, 'EN 2023…', '#ffffff', 430, 100);
    stamp(t, T(/^fuera/), 'VOX, FUERA DE LA MESA', '#ff3b30', 620, 76); emojiPop(t, T(/^fuera/) + .1, '🚪', W / 2 + 330, 800, 140); } });
  shot(T(/^Y$/), CO, (lt, p, t) => {
    seats({}); solo(nPS, lt, { mood: 'angry', armL: 100, armR: 100, talk: talkMouth(lt, lt < 2) }); close(nPS, lt, 2.6);
  }, { overlay: (lt, p, t) => { tag(nPS, 'PSOE', COL.PSOE); pill('PELEA POR SUS PUESTOS', W / 2, 420, COL.PSOE, eBack(pr(t, T(/^puestos/), T(/^puestos/) + .25)), 52); } });
  shot(T(/^Es$/, 1), CO, (lt, p, t) => {
    seats({ hi: ['PP', 'VOX'] }); only(); wide(lt, 5);
  }, { overlay: (lt, p, t) => { dim(.2); stamp(t, T(/^Es$/, 1) + .1, '1ª VOTACIÓN JUNTOS', '#ffd21f', 430, 90); emojiPop(t, T(/^juntos/), '🤝', W / 2 + 330, 580, 140);
    pill('LA PRUEBA ANTES DE LA INVESTIDURA', W / 2, 660, '#16141c', eBack(pr(t, T(/^prueba/), T(/^prueba/) + .25)), 46, '#ffd21f'); } });
  shot(T(/^¿Vox/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', talk: talkMouth(lt, lt < 1.6) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'DENTRO 🪑', 'FUERA 🚪', '¿VOX EN LA MESA?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  EL 23 DE DICIEMBRE SE ELIGE LA MESA DEL CONGRESO  ●  PP Y VOX NEGOCIAN EL REPARTO  ●  PRIMERA VOTACIÓN CONJUNTA  ●  ', 'CONGRESO', 'LO QUE PASA AHORA', '#c8102e');
}
