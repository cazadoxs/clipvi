// v11 — El PNV se queda sin grupo propio en el Congreso por primera vez (13-dic-2026). Neutral: reglamento, qué pierde, resultado en Euskadi.
// Personaje genérico verde (sin caricatura). Decorados de v8/v10 (hemiciclo, casa).
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, lerp, pr, eOut, eIn, eIO, eBack, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, casaSet, COL } from '../sets3.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2, listCard } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const PNVC = '#1f8a4c';
const PNVB = { body: PNVC, hair: 'grey', hairColor: '#7a7a7a', suit: true, tie: '#c8102e' };
const boxHand = (g) => { g.fillStyle = '#c99a5b'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.rect(-70, -40, 140, 100); g.fill(); g.stroke(); g.fillStyle = '#e0b878'; g.fillRect(-70, -40, 140, 22); g.strokeRect(-70, -40, 140, 22); };

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^PNV/.test(w) ? '#5fd08a' : /^Bildu|^EH$/.test(w) ? '#b7e07a' : /^PSE/.test(w) ? '#ff8a8a' : /^tres|^Dos$|^cinco|^siete|^treinta|^uno$/.test(w) ? '#ffd21f' : /^Mixto|^grupo$|^Grupo/.test(w) ? '#ffd21f' : null;
  const CO = congresoSet(), CA = casaSet();
  const cNov = new Actor(CA, NOV), pnv = new Actor(CO, PNVB);
  const NT = CO.userData.table.position, C = CO.userData.centers, seats = CO.userData.setSeats;
  CO.userData.table.visible = false;
  const lamp = () => { CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1; };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^democracia/), .8], [T(/^PNV$/), 1], [T(/^grupo$/), 1.1], [T(/^tres$/), .9], [T(/^Dos$/), .8], [T(/^importa/), .9], [T(/^cinco/), 1], [T(/^tres\./), 1.1],
    [T(/^Mixto/), 1], [T(/^Dinero/), .6], [T(/^Tiempo/), .6], [T(/^Puestos/), .6], [T(/^portavoz/), .7], [T(/^Euskadi/), .8], [T(/^Bildu/), .9], [T(/^PSE/), .9],
    [T(/^malo/), 1], [T(/^dimitir/), .8], [T(/^mayo/), .7]];
  const seatsCam = (lt, party, d0, d1, dur) => { const c = C[party]; camMove(lt / dur, { pos: V3(c.x * .5 - 1.5, d0 * .55, c.z + d0), look: c, fov: 48 }, { pos: V3(c.x * .5 - .4, d1 * .55, c.z + d1), look: c, fov: 44 }); };

  // ===== GANCHO
  shot(0, CO, (lt, p, t) => {
    seats({ hi: t > T(/^PNV$/) ? ['PNV'] : null }); pnv.visible = false;
    camMove(lt / 3, { pos: V3(0, 12, 22), look: V3(0, 1, -2), fov: 52 }, { pos: V3(C.PNV.x * .6, 6, C.PNV.z + 9), look: C.PNV, fov: 46 });
  }, { whip: false, sfx: [[.15, 'rise', .6]], overlay: (lt, p, t) => { pill('POR PRIMERA VEZ', W / 2, 440, '#16141c', eBack(pr(lt, .05, .3)), 56, '#ffd21f'); pill('PNV', W / 2, 600, PNVC, eBack(pr(t, T(/^PNV$/), T(/^PNV$/) + .25)), 70); stamp(t, T(/^grupo$/), 'SIN GRUPO PROPIO', '#ff3b30', 780, 110); emojiPop(t, T(/^Congreso/), '😱', W / 2 + 330, 980, 150); } });

  // ===== REGALITO: 3 escaños
  shot(T(/^El$/, 0), CO, (lt, p, t) => {
    seats({ hi: ['PNV'] }); pnv.visible = false; seatsCam(lt, 'PNV', 9, 6.5, 2.6);
  }, { overlay: (lt, p, t) => { pill('29N', W / 2, 460, '#16141c', eBack(pr(lt, 0, .25)), 56, '#ffd21f'); bigNum(t, T(/^tres$/), 3, '#5fd08a', 700, { label: 'ESCAÑOS PNV', size: 280 }); } });
  shot(T(/^Dos$/) - .05, CO, (lt, p, t) => {
    seats({ hi: ['PNV'] }); pnv.visible = false; seatsCam(lt, 'PNV', 6, 4.6, 2);
  }, { sfx: [[.4, 'wahwah', .5]], overlay: (lt, p, t) => { bigNum(t, T(/^Dos$/), 2, '#ff3b30', 700, { pre: '−', label: 'QUE EN 2023', size: 260 }); emojiPop(t, T(/^2023/), '📉', W / 2 + 320, 980, 150); } });

  // ===== ¿Por qué importa? El reglamento
  shot(T(/^¿Y$/, 0), CA, (lt) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: 'shock', armL: 140, armR: 140, blink: 0 });
    camMove(lt / 1.0, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.5), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^importa/) - .1, '¿POR QUÉ IMPORTA?', '#ffd21f', 520, 100); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^Porque/), CA, (lt, p, t) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: t > T(/^tres\./) ? 'smug' : 'neutral', armL: 14, armR: 100, look: [.3, -.1], talk: talkMouth(lt, t < T(/^diputados/)), blink: blinkAt(lt) });
    camMove(lt / 5.2, { pos: V3(.9, 1.6, 3.4), look: V3(.5, 1.2, -.8), fov: 44 }, { pos: V3(.8, 1.45, 2.6), look: V3(.5, 1.2, -.8), fov: 42 });
  }, { overlay: (lt, p, t) => {
    card(t, T(/^Porque/) + .1, 999, W / 2, 520, 860, 380, 'REGLAMENTO DEL CONGRESO', (x, y, w, h, l) => { txt('MÍNIMO', x + w / 2, y + 95, 70, { color: INK, shadow: false, stroke: 0 }); if (t > T(/^cinco/)) txt('5 DIPUTADOS', x + w / 2, y + 200, 96, { color: '#1e8f3a', shadow: false, stroke: 0 }); });
    stamp(t, T(/^tres\./), 'Y TIENE 3', '#ff3b30', 980, 130);
  } });

  // ===== Al Grupo Mixto
  shot(T(/^Así/), CO, (lt, p, t) => {
    seats({ hi: ['PNV'] }); pnv.visible = true;
    const q = pr(lt, .1, 1.8); pnv.at(lerp(NT.x - 2.2, NT.x + 1.6, eIn(q)), 0, NT.z + .4).pose({ mood: 'sad', walk: q > 0 && q < 1 ? lt * 1.8 : 0, armL: 60, armR: 60, handR: boxHand, look: [.6, 0], blink: blinkAt(lt) });
    const P = pnv.root.position; camMove(lt / 1.9, { pos: V3(P.x - .4, 2.0, P.z + 3.0), look: V3(P.x, 1.1, P.z), fov: 42 }, { pos: V3(P.x - .2, 1.8, P.z + 2.4), look: V3(P.x + .2, 1.1, P.z), fov: 38 });
  }, { overlay: (lt, p, t) => { tag(pnv, 'PNV', PNVC); stamp(t, T(/^Mixto/) - .1, 'AL GRUPO MIXTO', '#ffd21f', 520, 110); emojiPop(t, T(/^Mixto/) + .1, '📦', W / 2 - 320, 760, 140); } });
  shot(T(/^¿Qué$/), CA, (lt, p, t) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: 'neutral', armL: 14, armR: lt > .5 ? 100 : 14, look: [-.5, -.2], blink: blinkAt(lt) });
    camMove(lt / 8, { pos: V3(.2, 1.7, 3.4), look: V3(-.4, 1.3, -1.6), fov: 46 }, { pos: V3(-.2, 1.6, 2.4), look: V3(-.5, 1.3, -1.6), fov: 44 });
  }, { overlay: (lt, p, t) => { dim(.15); listCard(t, T(/^¿Qué$/) + .05, [['💶', 'Dinero fijo cada mes'], ['🎤', 'Tiempo en el pleno'], ['🪑', 'Puestos en comisiones'], ['🗣️', 'Portavoz propio']], 'LO QUE PIERDE', 560, card); } });

  // ===== 2º GANCHO: ¿quién ganó en Euskadi?
  shot(T(/^¿Y$/, 1), CO, (lt, p, t) => {
    seats({ hi: ['BILDU'] }); pnv.visible = false; seatsCam(lt, 'BILDU', 9, 6.5, 4.8);
  }, { blur: 2, overlay: (lt, p, t) => { flash(lt, 0, .15); stamp(t, T(/^Euskadi/) - .1, '¿QUIÉN GANÓ EN EUSKADI?', '#ffffff', 460, 74); pill('EH BILDU', W / 2, 620, '#6a9a2a', eBack(pr(t, T(/^Bildu/), T(/^Bildu/) + .25)), 64); bigNum(t, T(/^treinta/), 31, '#b7e07a', 820, { label: '% DE LOS VOTOS', size: 240, pre: '+' }); emojiPop(t, T(/^votos/), '🥇', W / 2 + 330, 1040, 140); } });
  shot(T(/^Y$/, 2), CO, (lt, p, t) => {
    seats({ hi: ['PSOE'] }); pnv.visible = false; seatsCam(lt, 'PSOE', 9, 6.8, 3.3);
  }, { overlay: (lt, p, t) => { pill('PSE-EE', W / 2, 520, '#c8102e', eBack(pr(t, T(/^PSE/), T(/^PSE/) + .25)), 64); pill('PRIMERO EN ESCAÑOS', W / 2, 650, '#16141c', eBack(pr(t, T(/^escaños,/), T(/^escaños,/) + .25)), 50, '#ffd21f'); bigNum(t, T(/^siete/), 7, '#ff8a8a', 860, { label: 'ESCAÑOS EN EUSKADI', size: 240 }); } });

  // ===== Reacción
  shot(T(/^Aitor/), CO, (lt, p, t) => {
    seats({ hi: ['PNV'] }); pnv.visible = true;
    pnv.at(NT.x, 0, NT.z + .4).pose({ mood: 'sad', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, t > T(/^un$/) && t < T(/^paliativos/) + .3), blink: blinkAt(lt) });
    const P = pnv.root.position; camMove(lt / 4.2, { pos: V3(P.x + .3, 1.7, P.z + 2.6), look: V3(P.x, 1.2, P.z), fov: 38 }, { pos: V3(P.x + .15, 1.55, P.z + 1.8), look: V3(P.x, 1.25, P.z), fov: 32 });
  }, { overlay: (lt, p, t) => { tag(pnv, 'A. ESTEBAN · PNV', PNVC); stamp(t, T(/^malo/), '«MALO, SIN PALIATIVOS»', '#ffffff', 520, 80); emojiPop(t, T(/^paliativos/), '😔', W / 2 + 320, 760, 140); } });
  shot(T(/^Pero$/), CO, (lt, p, t) => {
    seats({ hi: ['PNV'] }); pnv.visible = true;
    pnv.at(NT.x, 0, NT.z + .4).pose({ mood: 'angry', armL: 14, armR: 120 + Math.sin(lt * 6) * 10, look: [0, 0], talk: talkMouth(lt, lt < 2.4), blink: blinkAt(lt) });
    const P = pnv.root.position; camMove(lt / 3.6, { pos: V3(P.x - .6, 1.9, P.z + 3.0), look: V3(P.x, 1.2, P.z), fov: 40 }, { pos: V3(P.x - .4, 1.7, P.z + 2.3), look: V3(P.x, 1.2, P.z), fov: 36 });
  }, { overlay: (lt, p, t) => { tag(pnv, 'A. ESTEBAN · PNV', PNVC); pill('NO DIMITE', W / 2, 480, '#1e8f3a', eBack(pr(t, T(/^dimitir/), T(/^dimitir/) + .25)), 64); pill('MAYO: FORALES Y MUNICIPALES', W / 2, 620, '#16141c', eBack(pr(t, T(/^forales/), T(/^forales/) + .25)), 46, '#ffd21f'); emojiPop(t, T(/^mayo/), '🗳️', W / 2 + 320, 800, 140); } });
  shot(T(/^¿Remontada/), CA, (lt, p, t) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 2), blink: blinkAt(lt) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'REMONTADA 📈', 'FIN DE ERA 📉', '¿QUÉ LE ESPERA AL PNV?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  EL PNV, SIN GRUPO PROPIO POR PRIMERA VEZ  ●  3 ESCAÑOS EL 29N  ●  SE VA AL GRUPO MIXTO  ●  EH BILDU GANA EN VOTOS EN EUSKADI  ●  ', 'PNV', 'CONGRESO', PNVC);
}
