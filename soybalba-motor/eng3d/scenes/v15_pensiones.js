// v15 — Subida de pensiones 2027 (aprobada 15-dic-2026). Neutral: cifras, por qué (ley e IPC), escudo social y debate de financiación.
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, lerp, pr, eOut, eIn, eIO, eBack, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, casaSet, COL } from '../sets3.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2, listCard } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const ABU = { body: '#7a9cc6', hair: 'grey', hairColor: '#d8d8d8' };
const GOB = { body: '#8a6fc0', hair: 'flat', hairColor: '#2a2a2a', suit: true, tie: '#16141c' };
const billHand = (g) => { g.save(); g.rotate(-.2); g.fillStyle = '#7fc48a'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-70, -90, 140, 70); g.strokeRect(-70, -90, 140, 70); g.fillStyle = '#1e5a2a'; g.font = '40px Lilita'; g.textAlign = 'center'; g.fillText('€', 0, -40); g.restore(); };

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^tres$|^cinco|^ocho|^catorce|^dos$|^cuatro|^2027/.test(w) ? '#ffd21f' : /^pensi|^mínimas/.test(w) ? '#8fd16a' : /^IPC|^inflación/.test(w) ? '#ff6b5e' : null;
  const CA = casaSet(), CO = congresoSet();
  const cNov = new Actor(CA, NOV), abu = new Actor(CA, ABU), gob = new Actor(CO, GOB);
  const NT = CO.userData.table.position, seats = CO.userData.setSeats; CO.userData.table.visible = false;
  const lamp = () => { CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1; };
  const nov = (lt, o = {}) => { abu.visible = false; cNov.visible = true; cNov.at(.3, 0, -.6).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, o)); };
  const ab = (lt, o = {}) => { cNov.visible = false; abu.visible = true; abu.at(.3, 0, -.6).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, o)); };
  const midCam = (lt, dur) => camMove(lt / dur, { pos: V3(.9, 1.6, 3.4), look: V3(.5, 1.2, -.8), fov: 44 }, { pos: V3(.8, 1.45, 2.6), look: V3(.5, 1.2, -.8), fov: 42 });
  const shockCam = (lt, d = 1.1) => camMove(lt / d, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.4), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  const gobCam = (lt, d) => { const P = gob.root.position; camMove(lt / d, { pos: V3(P.x + .3, 1.7, P.z + 2.6), look: V3(P.x, 1.2, P.z), fov: 38 }, { pos: V3(P.x + .15, 1.65, P.z + 2.2), look: V3(P.x, 1.3, P.z), fov: 36 }); };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^pensión/), .8], [T(/^enero/), .9], [T(/^2027/), .7], [T(/^tres$/), 1], [T(/^bajas/), .9], [T(/^ocho/), .9], [T(/^catorce/), 1.1], [T(/^qué\?/), .8],
    [T(/^ley/), .6], [T(/^cuatro/), .9], [T(/^ojo/), 1], [T(/^últimas/), .8], [T(/^escudo/), .7], [T(/^carburantes/), .7], [T(/^pagarlo/), .9], [T(/^presupuestos/), .7]];

  // ===== GANCHO
  shot(0, CA, (lt, p, t) => {
    lamp(); ab(lt, { mood: t > T(/^esto/) ? 'shock' : 'happy', armR: 100, handR: billHand });
    camMove(lt / 3.2, { pos: V3(.4, 1.8, 5.2), look: V3(.3, 1.1, -.6), fov: 44 }, { pos: V3(.3, 1.35, 2.0), look: V3(.3, 1.15, -.6), fov: 36 }, eIO);
  }, { whip: false, sfx: [[.15, 'rise', .6]], overlay: (lt, p, t) => { pill('SI COBRAS UNA PENSIÓN', W / 2, 440, '#16141c', eBack(pr(lt, .05, .3)), 56, '#ffd21f');
    stamp(t, T(/^enero/), 'EN ENERO…', '#ffffff', 620, 110); emojiPop(t, T(/^enero/) + .1, '📅', W / 2 - 320, 780, 140); emojiPop(t, T(/^esto/), '👀', W / 2 + 320, 780, 150); } });

  // ===== REGALITO: la subida
  shot(T(/^El$/), CO, (lt, p, t) => {
    seats({}); gob.at(NT.x, 0, NT.z + .4).pose({ mood: 'happy', armL: 14, armR: 100, look: [0, 0], talk: talkMouth(lt, lt < 6), blink: blinkAt(lt) }); gobCam(lt, 7.2);
  }, { overlay: (lt, p, t) => { tag(gob, 'GOBIERNO EN FUNCIONES', '#6a4fa0'); pill('SUBIDA 2027', W / 2, 330, '#16141c', eBack(pr(t, T(/^2027/), T(/^2027/) + .25)), 60, '#ffd21f');
    if (t > T(/^tres$/)) stamp(t, T(/^tres$/), '+3,5 %', '#8fd16a', 620, 200); pill('PENSIONES CONTRIBUTIVAS', W / 2, 800, '#1e8f3a', eBack(pr(t, T(/^contributivas\./), T(/^contributivas\./) + .25)), 50);
    emojiPop(t, T(/^ciento/), '📈', W / 2 + 330, 960, 140); } });
  shot(T(/^¿Y$/), CA, (lt, p, t) => {
    lamp(); ab(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 }); shockCam(lt, 1.2);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^¿Y$/), '¿Y LAS MÁS BAJAS?', '#ffd21f', 520, 100); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^Las$/), CA, (lt, p, t) => {
    lamp(); ab(lt, { mood: t > T(/^catorce/) ? 'happy' : 'neutral', armR: 100, handR: billHand, look: [.3, -.1] }); midCam(lt, 6);
  }, { overlay: (lt, p, t) => {
    card(t, T(/^Las$/) + .1, 999, W / 2, 470, 880, 420, 'MÍNIMAS Y NO CONTRIBUTIVAS', (x, y, w, h) => {
      txt('SUBEN ENTRE', x + w / 2, y + 100, 56, { color: INK, shadow: false, stroke: 0 });
      if (t > T(/^ocho/)) txt('+8,8 %', x + 230, y + 240, 110, { color: '#1e8f3a', shadow: false, stroke: 0 });
      if (t > T(/^catorce/)) { txt('Y', x + w / 2, y + 240, 60, { color: INK, shadow: false, stroke: 0 }); txt('+14,2 %', x + 650, y + 240, 110, { color: '#1e8f3a', shadow: false, stroke: 0 }); }
    }); emojiPop(t, T(/^catorce/) + .3, '💶', W / 2 + 330, 1000, 150); } });

  // ===== Por qué
  shot(T(/^¿Por/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', armR: 100, look: [.3, -.1], talk: talkMouth(lt, false) }); midCam(lt, 8);
  }, { overlay: (lt, p, t) => { stamp(t, T(/^¿Por/), '¿POR QUÉ?', '#ffd21f', 430, 110);
    card(t, T(/^ley/) - .1, 999, W / 2, 640, 860, 390, 'LA LEY', (x, y, w, h) => { txt('PENSIONES', x + w / 2, y + 100, 64, { color: INK, shadow: false, stroke: 0 }); txt('= IPC MEDIO DEL AÑO', x + w / 2, y + 200, 64, { color: '#c8102e', shadow: false, stroke: 0 }); });
    pill('IPC DE NOVIEMBRE: 4 %', W / 2, 1180, '#c8102e', eBack(pr(t, T(/^cuatro/), T(/^cuatro/) + .25)), 58); emojiPop(t, T(/^cuatro/) + .2, '🛒', W / 2 + 330, 1300, 140); } });

  // ===== 2º GANCHO
  shot(T(/^Pero/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 }); shockCam(lt, 1.3);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^ojo/), '¡OJO!', '#ffd21f', 470, 160); pill('UNA DE SUS ÚLTIMAS DECISIONES', W / 2, 680, '#6a4fa0', eBack(pr(t, T(/^últimas/), T(/^últimas/) + .25)), 48); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^Y$/, 1), CO, (lt, p, t) => {
    seats({}); gob.at(NT.x, 0, NT.z + .4).pose({ mood: 'neutral', armL: 14, armR: 14, look: [-.5, -.2], blink: blinkAt(lt) });
    camMove(lt / 6, { pos: V3(NT.x - 3, 6.5, NT.z + 11), look: V3(NT.x - 2, 1.5, NT.z - 2), fov: 52 }, { pos: V3(NT.x - 2, 5.4, NT.z + 9), look: V3(NT.x - 2, 1.5, NT.z - 2), fov: 50 });
  }, { overlay: (lt, p, t) => { dim(.25); listCard(t, T(/^Y$/, 1) + .05, [['🛡️', 'Prorrogar el escudo social'], ['🌍', 'Por la guerra de Irán'], ['⛽', 'Rebajas en carburantes']], 'EN ESTUDIO', 600, card); } });
  shot(T(/^Cómo/), CO, (lt, p, t) => {
    seats({}); gob.visible = false;
    camMove(lt / 4.4, { pos: V3(0, 12, 22), look: V3(0, 1, -2), fov: 52 }, { pos: V3(0, 7, 13), look: V3(0, 1.2, -2), fov: 48 });
  }, { overlay: (lt, p, t) => { dim(.25); stamp(t, T(/^Cómo/), '¿CÓMO SE PAGA?', '#ffd21f', 520, 110); emojiPop(t, T(/^pagarlo/) + .1, '💰', W / 2 + 320, 700, 150);
    pill('NUEVO GOBIERNO', W / 2, 820, '#16141c', eBack(pr(t, T(/^nuevo/), T(/^nuevo/) + .25)), 54, '#ffffff'); pill('+ PRESUPUESTOS', W / 2, 940, '#16141c', eBack(pr(t, T(/^presupuestos/), T(/^presupuestos/) + .25)), 54, '#ffd21f'); } });
  shot(T(/^¿Te/), CA, (lt, p, t) => {
    lamp(); ab(lt, { mood: 'smug', talk: talkMouth(lt, lt < 1.6) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'SUFICIENTE 👍', 'SE QUEDA CORTA 👎', '¿QUÉ TE PARECE LA SUBIDA?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  LAS PENSIONES SUBEN UN 3,5 % EN 2027  ●  MÍNIMAS Y NO CONTRIBUTIVAS, HASTA UN 14,2 %  ●  IPC DE NOVIEMBRE: 4 %  ●  ', 'PENSIONES', 'LO QUE PASA AHORA', '#1e8f3a');
}
