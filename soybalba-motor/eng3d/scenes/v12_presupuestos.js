// v12 — Presupuestos prorrogados por 4ª vez y aviso de Bruselas por el gasto (13-dic-2026). Neutral: hechos, Gobierno en funciones y PP.
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, lerp, pr, eOut, eIn, eIO, eBack, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, casaSet, COL } from '../sets3.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2, listCard } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const REP = (body, hair = 'flat', hairColor = '#3a2a20') => ({ body, hair, hairColor, suit: true, tie: '#16141c' });
const docHand = (lbl, col) => (g) => { g.save(); g.rotate(-.12); g.fillStyle = '#fffdf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-60, -150, 120, 145); g.strokeRect(-60, -150, 120, 145);
  g.fillStyle = col; g.font = '30px Lilita'; g.textAlign = 'center'; g.fillText(lbl, 0, -105); g.strokeStyle = '#999'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-40, -80 + i * 18); g.lineTo(40, -80 + i * 18); g.stroke(); } g.restore(); };

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^PP$|^Feijóo/.test(w) ? '#6fb0ff' : /^Cuerpo|^ministro/.test(w) ? '#ff8a8a' : /^Bruselas|^Comisión/.test(w) ? '#7fb2ff' : /^tres$|^cuarto|^2023|^2027|^2028|^nueve|^seis|^uno$/.test(w) ? '#ffd21f' : /^déficit|^excesivo|^límite/.test(w) ? '#ff6b5e' : null;
  const CO = congresoSet(), CA = casaSet();
  const cNov = new Actor(CA, NOV);
  const nPP = new Actor(CO, REP(COL.PP, 'grey', '#8a8a8a')), nPS = new Actor(CO, REP(COL.PSOE, 'flat', '#2a2a2a'));
  const NT = CO.userData.table.position, seats = CO.userData.setSeats;
  CO.userData.table.visible = false; nPP.at(NT.x, 0, NT.z + .4); nPS.at(NT.x, 0, NT.z + .4);
  const lamp = () => { CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1; };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^tres$/), .9], [T(/^presupuestos\./), .8], [T(/^cuarto/), 1.1], [T(/^prorrogan/), .9], [T(/^2027\./), .8], [T(/^primavera/), .6], [T(/^verano/), .6],
    [T(/^ojo/), 1], [T(/^Bruselas/), .9], [T(/^límite/), .8], [T(/^nueve/), .9], [T(/^tres$/, 1), .9], [T(/^seis/), .9], [T(/^déficit/), 1.1],
    [T(/^Cuerpo/), .7], [T(/^Oriente/), .6], [T(/^PP$/), .7], [T(/^auditoría/), .9]];

  // ===== GANCHO: 3 años con los mismos presupuestos
  shot(0, CA, (lt, p, t) => {
    lamp(); const k = t > T(/^cuarto/) - .1;
    cNov.at(.3, 0, -.6).pose({ mood: k ? 'shock' : 'tired', armL: k ? 140 : 14, armR: k ? 140 : 100, handR: k ? null : docHand('2023', '#c8102e'), look: [0, 0], blink: k ? 0 : blinkAt(lt) });
    camMove(lt / 4.2, { pos: V3(.4, 1.8, 5.2), look: V3(.3, 1.1, -.6), fov: 44 }, { pos: V3(.3, 1.35, 2.0), look: V3(.3, 1.15, -.6), fov: 36 }, eIO);
  }, { whip: false, sfx: [[.15, 'rise', .6]], overlay: (lt, p, t) => { bigNum(t, T(/^tres$/), 3, '#ffd21f', 470, { label: 'AÑOS', size: 240 }); stamp(t, T(/^mismos/), 'MISMOS PRESUPUESTOS', '#ffffff', 700, 84);
    if (t > T(/^cuarto/) - .05) { flash(t - T(/^cuarto/), 0, .18); stamp(t, T(/^cuarto/), '¡A POR EL 4º!', '#ff3b30', 900, 130); } emojiPop(t, T(/^cuarto/) + .15, '😵', W / 2 + 330, 1080, 150); } });

  // ===== Prórroga
  shot(T(/^Las$/), CO, (lt, p, t) => {
    seats({}); nPP.visible = false; nPS.visible = false;
    camMove(lt / 6.5, { pos: V3(0, 12, 22), look: V3(0, 1, -2), fov: 52 }, { pos: V3(0, 7, 13), look: V3(0, 1.2, -2), fov: 48 });
  }, { overlay: (lt, p, t) => { dim(.2); pill('CUENTAS DE 2023', W / 2, 470, '#16141c', eBack(pr(t, T(/^2023/), T(/^2023/) + .25)), 60, '#ffd21f'); stamp(t, T(/^prorrogan/), 'PRORROGADAS OTRA VEZ', '#ffffff', 640, 92);
    pill('HASTA LOS PRIMEROS MESES DE 2027', W / 2, 820, '#c8102e', eBack(pr(t, T(/^primeros/), T(/^primeros/) + .25)), 46); emojiPop(t, T(/^2027\./), '🔁', W / 2 + 330, 1000, 150); } });

  // ===== Promesa de Feijóo
  shot(T(/^Feijóo/), CO, (lt, p, t) => {
    seats({}); nPP.visible = true; nPS.visible = false;
    nPP.pose({ mood: 'happy', armL: 14, armR: 100, handR: docHand('2027', '#1f5fbf'), look: [0, 0], talk: talkMouth(lt, lt < 6.4), blink: blinkAt(lt) });
    const P = nPP.root.position; camMove(lt / 7.2, { pos: V3(P.x + .3, 1.7, P.z + 2.6), look: V3(P.x, 1.2, P.z), fov: 38 }, { pos: V3(P.x + .15, 1.55, P.z + 1.8), look: V3(P.x, 1.25, P.z), fov: 32 });
  }, { overlay: (lt, p, t) => { tag(nPP, 'A. N. FEIJÓO', COL.PP); stamp(t, T(/^dos$/), 'PROMETE 2 PRESUPUESTOS', '#6fb0ff', 470, 78);
    pill('2027 → PRIMAVERA 🌸', W / 2, 640, '#16141c', eBack(pr(t, T(/^primavera/), T(/^primavera/) + .25)), 56, '#ffd21f');
    pill('2028 → TRAS EL VERANO ☀️', W / 2, 780, '#16141c', eBack(pr(t, T(/^verano/) - .3, T(/^verano/))), 56, '#ffd21f'); } });

  // ===== 2º GANCHO: Bruselas
  shot(T(/^Pero/), CA, (lt, p, t) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: 'shock', armL: 140, armR: 140, blink: 0 });
    camMove(lt / 1.2, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.4), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^ojo/), '¡OJO!', '#ffd21f', 470, 160); stamp(t, T(/^Bruselas/), 'BRUSELAS ESTÁ MIRANDO', '#7fb2ff', 700, 84); emojiPop(t, T(/^mirando/), '👀', W / 2 + 320, 900, 160); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^La$/), CA, (lt, p, t) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: 'neutral', armL: 14, armR: 100, look: [.3, -.1], blink: blinkAt(lt) });
    camMove(lt / 11, { pos: V3(.9, 1.6, 3.4), look: V3(.5, 1.2, -.8), fov: 44 }, { pos: V3(.8, 1.45, 2.6), look: V3(.5, 1.2, -.8), fov: 42 });
  }, { overlay: (lt, p, t) => {
    dim(.15); stamp(t, T(/^límite/), 'LÍMITE DE GASTO', '#ff6b5e', 400, 90);
    card(t, T(/^desviación/) - .1, 999, W / 2, 560, 880, 470, 'DESVIACIÓN (% DEL PIB)', (x, y, w, h) => {
      if (t > T(/^nueve/)) { txt('2026', x + 200, y + 110, 64, { color: INK, shadow: false, stroke: 0 }); txt('0,9 %', x + 600, y + 110, 90, { color: '#c8102e', shadow: false, stroke: 0 }); }
      if (t > T(/^tres$/, 1)) { txt('2027', x + 200, y + 230, 64, { color: INK, shadow: false, stroke: 0 }); txt('1,3 %', x + 600, y + 230, 90, { color: '#c8102e', shadow: false, stroke: 0 }); }
      if (t > T(/^seis/)) { txt('MARGEN', x + 200, y + 360, 64, { color: INK, shadow: false, stroke: 0 }); txt('0,6 %', x + 600, y + 360, 90, { color: '#1e8f3a', shadow: false, stroke: 0 }); }
    });
    emojiPop(t, T(/^seis/) + .2, '⚠️', W / 2 + 360, 1100, 140);
  } });
  shot(T(/^A$/), CO, (lt, p, t) => {
    seats({}); nPP.visible = false; nPS.visible = false;
    camMove(lt / 5, { pos: V3(-4, 9, 16), look: V3(0, 1, -2), fov: 50 }, { pos: V3(3, 6, 11), look: V3(0, 1.2, -2), fov: 46 });
  }, { blur: 2, overlay: (lt, p, t) => { dim(.3); pill('FINALES DE NOVIEMBRE', W / 2, 400, '#16141c', eBack(pr(lt, 0, .25)), 50, '#ffd21f'); stamp(t, T(/^amenazar/), 'AMENAZA DE BRUSELAS', '#ffffff', 520, 84);
    card(t, T(/^procedimiento/) - .1, 999, W / 2, 820, 860, 300, 'PROCEDIMIENTO POR…', (x, y, w, h) => { txt('DÉFICIT EXCESIVO', x + w / 2, y + 130, 84, { color: '#c8102e', shadow: false, stroke: 0 }); });
    emojiPop(t, T(/^excesivo/), '🇪🇺', W / 2 + 330, 1120, 150); } });

  // ===== Cada uno
  shot(T(/^¿Qué/), CA, (lt) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 120, armR: 120, blink: blinkAt(lt) });
    camMove(lt / 1.4, { pos: V3(.3, 1.6, 4.4), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.3, 2.0), look: V3(.3, 1.1, -.6), fov: 34 }, eOut);
  }, { overlay: (lt, p, t) => { flash(lt, 0, .15); stamp(t, T(/^¿Qué/), '¿QUÉ DICE CADA UNO?', '#ffd21f', 560, 90); emojiPop(t, T(/^uno\?/), '⚖️', W / 2 + 320, 760, 150); } });
  shot(T(/^ministro/) - .1, CO, (lt, p, t) => {
    seats({}); nPP.visible = false; nPS.visible = true;
    nPS.pose({ mood: 'neutral', armL: 14, armR: 80 + Math.sin(lt * 4) * 10, look: [0, 0], talk: talkMouth(lt, lt < 6.2), blink: blinkAt(lt) });
    const P = nPS.root.position; camMove(lt / 6.6, { pos: V3(P.x + .3, 1.7, P.z + 2.6), look: V3(P.x, 1.2, P.z), fov: 38 }, { pos: V3(P.x + .15, 1.55, P.z + 1.8), look: V3(P.x, 1.25, P.z), fov: 32 });
  }, { overlay: (lt, p, t) => { tag(nPS, 'C. CUERPO · GOBIERNO', COL.PSOE); pill('MINISTRO EN FUNCIONES', W / 2, 440, '#c8102e', eBack(pr(lt, 0, .25)), 50);
    pill('MEDIDAS CONTRA LA INFLACIÓN', W / 2, 600, '#16141c', eBack(pr(t, T(/^medidas/), T(/^medidas/) + .25)), 50, '#ffd21f'); pill('POR EL CONFLICTO EN ORIENTE MEDIO', W / 2, 720, '#16141c', eBack(pr(t, T(/^conflicto/), T(/^conflicto/) + .25)), 44, '#ffffff');
    emojiPop(t, T(/^inflación/), '📈', W / 2 + 330, 900, 140); } });
  shot(T(/^PP$/) - .15, CO, (lt, p, t) => {
    seats({}); nPP.visible = true; nPS.visible = false;
    nPP.pose({ mood: 'angry', armL: 14, armR: 120 + Math.sin(lt * 6) * 10, handR: null, look: [0, 0], talk: talkMouth(lt, lt < 3.8), blink: blinkAt(lt) });
    const P = nPP.root.position; camMove(lt / 4.4, { pos: V3(P.x + .3, 1.7, P.z + 2.6), look: V3(P.x, 1.2, P.z), fov: 38 }, { pos: V3(P.x + .15, 1.55, P.z + 1.8), look: V3(P.x, 1.25, P.z), fov: 32 });
  }, { overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); pill('PIDE EL DESGLOSE', W / 2, 480, '#1e63c6', eBack(pr(t, T(/^desglose/), T(/^desglose/) + .25)), 60);
    stamp(t, T(/^auditoría/), 'PROMETE AUDITORÍA', '#ffd21f', 660, 96); emojiPop(t, T(/^auditoría/) + .1, '🔍', W / 2 + 330, 860, 150); } });

  // ===== CTA
  shot(T(/^¿Bajadas/), CA, (lt, p, t) => {
    lamp(); cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 2.4), blink: blinkAt(lt) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'BAJAR IMPUESTOS 💸', 'AJUSTE ✂️', '¿QUÉ TOCA AHORA?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  CUENTAS DE 2023 PRORROGADAS OTRA VEZ  ●  FEIJÓO PROMETE PRESUPUESTOS EN PRIMAVERA  ●  BRUSELAS AVISA: DESVIACIÓN DEL 0,9 % DEL PIB  ●  ', 'PRESUPUESTOS', 'LO QUE PASA AHORA', '#7a4fd0');
}
