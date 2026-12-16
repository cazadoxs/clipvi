// v19 — El TC rechaza los últimos recursos de Puigdemont, Puig y Comín (15-dic-2026): la amnistía queda cerrada en los tribunales. Neutral: por qué, y debate político.
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, lerp, pr, eOut, eIn, eIO, eBack, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, casaSet, juntaSet, COL } from '../sets3.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2, listCard } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const PG = { body: '#2f4f7a', hair: 'flat', hairColor: '#2a2a2a', suit: true, tie: '#16141c' };
const REP = (body, hair = 'flat', hairColor = '#3a2a20') => ({ body, hair, hairColor, suit: true, tie: '#16141c' });
const lawHand = (g) => { g.save(); g.rotate(-.12); g.fillStyle = '#fffdf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-60, -155, 120, 150); g.strokeRect(-60, -155, 120, 150);
  g.fillStyle = '#16141c'; g.font = '26px Lilita'; g.textAlign = 'center'; g.fillText('LEY DE', 0, -120); g.fillText('AMNISTÍA', 0, -92); g.strokeStyle = '#999'; g.lineWidth = 3; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(-40, -65 + i * 18); g.lineTo(40, -65 + i * 18); g.stroke(); } g.restore(); };

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^amnistía|^unanimidad|^malversación|^Bassa/.test(w) ? '#ffd21f' : /^PP/.test(w) ? '#6fb0ff' : /^PSOE/.test(w) ? '#ff8a8a' : /Vox/.test(w) ? '#8fd16a' : /^Constitucional|^Supremo/.test(w) ? '#ff6b5e' : null;
  const JU = juntaSet('TRIBUNAL CONSTITUCIONAL'), CA = casaSet(), CO = congresoSet();
  JU.userData.urna.visible = false; JU.userData.pile.visible = false;
  const cNov = new Actor(CA, NOV), pg = new Actor(JU, PG);
  const nPP = new Actor(CO, REP(COL.PP, 'grey', '#8a8a8a')), nVX = new Actor(CO, REP(COL.VOX, 'flat', '#2a2a2a')), nPS = new Actor(CO, REP(COL.PSOE, 'flat', '#2a2a2a')), nJU = new Actor(CO, REP('#2fb5a5', 'flat', '#2a2a2a'));
  const NT = CO.userData.table.position, seats = CO.userData.setSeats; CO.userData.table.visible = false;
  const all = [nPP, nVX, nPS, nJU]; const only = (...on) => all.forEach(a => a.visible = on.includes(a));
  const lamp = () => { CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1; };
  const nov = (lt, o = {}) => cNov.at(.3, 0, -.6).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, o));
  const midCam = (lt, dur) => camMove(lt / dur, { pos: V3(.9, 1.6, 3.4), look: V3(.5, 1.2, -.8), fov: 44 }, { pos: V3(.8, 1.45, 2.6), look: V3(.5, 1.2, -.8), fov: 42 });
  const shockCam = (lt, d = 1.1) => camMove(lt / d, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.4), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  const pgCam = (lt, d) => camMove(lt / d, { pos: V3(0, 2.2, 5.2), look: V3(0, 1.3, -.2), fov: 44 }, { pos: V3(0, 1.65, 2.6), look: V3(0, 1.3, .2), fov: 38 });
  const benchCam = (lt, d) => camMove(lt / d, { pos: V3(0, 2.4, 4.6), look: V3(0, 1.4, -2), fov: 46 }, { pos: V3(.4, 1.6, 1.8), look: V3(.9, 1.0, -1.1), fov: 40 });
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^amnistía/), .9], [T(/^atrás/), 1], [T(/^rechazado/), .9], [T(/^unanimidad/), 1], [T(/^falta/), .8], [T(/^cerrado/), .9], [T(/^malversación/), 1], [T(/^Bassa/), .8],
    [T(/^razón/), .8], [T(/^ojo/), 1], [T(/^política/), 1], [T(/^contra/), .8], [T(/^defienden/), .8], [T(/^Gobierno/), .8]];

  // ===== GANCHO
  shot(0, JU, (lt, p, t) => {
    pg.at(0, 0, .2).pose({ mood: t > T(/^atrás/) - .2 ? 'happy' : 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) });
    camMove(lt / 3.4, { pos: V3(0, 2.6, 6.2), look: V3(0, 1.3, -.6), fov: 46 }, { pos: V3(0, 1.6, 2.4), look: V3(0, 1.25, .2), fov: 36 }, eIO);
  }, { whip: false, sfx: [[.15, 'rise', .6]], overlay: (lt, p, t) => { tag(pg, 'C. PUIGDEMONT', '#2f4f7a'); pill('SU AMNISTÍA', W / 2, 430, '#16141c', eBack(pr(t, T(/^amnistía/), T(/^amnistía/) + .25)), 56, '#ffd21f');
    stamp(t, T(/^atrás/), 'SIN VUELTA ATRÁS', '#ff3b30', 600, 100); emojiPop(t, T(/^atrás/) + .1, '🔒', W / 2 + 330, 800, 150); } });

  // ===== REGALITO
  shot(T(/^El$/), JU, (lt, p, t) => {
    pg.visible = false; benchCam(lt, 4.6);
  }, { sfx: [[.1, 'thud', .8]], overlay: (lt, p, t) => { stamp(t, T(/^El$/) + .1, 'EL CONSTITUCIONAL', '#ffffff', 720, 90); pill('RECHAZA SUS ÚLTIMOS RECURSOS', W / 2, 860, '#c8102e', eBack(pr(t, T(/^recursos/), T(/^recursos/) + .25)), 48);
    stamp(t, T(/^unanimidad/), 'POR UNANIMIDAD', '#ffd21f', 1020, 92); emojiPop(t, T(/^unanimidad/) + .1, '⚖️', W / 2 + 330, 1160, 140); } });
  shot(T(/^¿Y/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 }); shockCam(lt, 1.1);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^¿Y/), '¿POR QUÉ?', '#ffd21f', 520, 120); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^Porque/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', armR: 100, look: [.3, -.1], talk: talkMouth(lt, false) }); midCam(lt, 5);
  }, { overlay: (lt, p, t) => { stamp(t, T(/^falta/), 'YA NO HACÍAN FALTA', '#ffffff', 400, 80);
    listCard(t, T(/^Supremo/) - .1, [['✅', 'El Supremo ya le amnistió'], ['📁', 'Y cerró su causa']], 'LO QUE YA PASÓ', 620, card); } });
  shot(T(/^Él/), JU, (lt, p, t) => {
    pg.visible = true; pg.at(0, 0, .2).pose({ mood: 'angry', armL: 100, armR: 100, look: [0, 0], blink: blinkAt(lt), talk: talkMouth(lt, lt < 2.5) }); pgCam(lt, 3.4);
  }, { overlay: (lt, p, t) => { tag(pg, 'C. PUIGDEMONT', '#2f4f7a'); stamp(t, T(/^Él/) + .1, 'ANTES RECURRIÓ', '#ffffff', 420, 86); pill('MALVERSACIÓN: NO PERDONADA', W / 2, 560, '#c8102e', eBack(pr(t, T(/^malversación/), T(/^malversación/) + .25)), 48); emojiPop(t, T(/^malversación/) + .1, '💰', W / 2 + 330, 700, 130); } });
  shot(T(/^Todo/), JU, (lt, p, t) => {
    pg.visible = false; camMove(lt / 4.6, { pos: V3(1.2, 2.3, 4.4), look: V3(0, 1.4, -1.5), fov: 46 }, { pos: V3(.8, 2, 3.6), look: V3(0, 1.4, -1.5), fov: 44 });
  }, { overlay: (lt, p, t) => { dim(.3); stamp(t, T(/^Todo/) + .1, 'TODO CAMBIÓ', '#ffd21f', 780, 100);
    card(t, T(/^Bassa/) - .1, 999, W / 2, 1050, 840, 300, 'EL CASO DOLORS BASSA', (x, y, w, h) => { if (t > T(/^razón/)) txt('EL TC LE DIO LA RAZÓN', x + w / 2, y + 150, 60, { color: '#1e8f3a', shadow: false, stroke: 0 }); }); } });

  // ===== 2º GANCHO
  shot(T(/^Pero/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 }); shockCam(lt, 1.1);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^ojo/), '¡OJO!', '#ffd21f', 470, 160); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^En$/), CO, (lt, p, t) => {
    seats({}); only(); camMove(lt / 3.4, { pos: V3(0, 12, 22), look: V3(0, 1, -2), fov: 52 }, { pos: V3(0, 7, 13), look: V3(0, 1.2, -2), fov: 48 });
  }, { overlay: (lt, p, t) => { dim(.25); stamp(t, T(/^tribunales/), 'TRIBUNALES: FIN ✅', '#ffffff', 460, 84); stamp(t, T(/^política/), 'POLÍTICA: NO', '#ff3b30', 640, 100); } });
  shot(T(/^PP$/), CO, (lt, p, t) => {
    seats({}); only(nPP, nVX, nPS, nJU); const yes = t > T(/^PSOE/) - .1;
    [[nPP, -1.8], [nVX, -.6], [nPS, .6], [nJU, 1.8]].forEach(([a, x], i) => a.at(NT.x + x, 0, NT.z + .4).pose({ mood: i < 2 ? 'angry' : (yes ? 'happy' : 'neutral'), armL: i >= 2 && yes ? 120 : 14, armR: i < 2 ? 100 : 14, handR: i >= 2 && yes ? lawHand : null, look: [0, 0], blink: blinkAt(lt + i * .4) }));
    camMove(lt / 5.6, { pos: V3(NT.x, 2.6, NT.z + 9.5), look: V3(NT.x, 1.1, NT.z + .4), fov: 52 }, { pos: V3(NT.x, 2.4, NT.z + 8.8), look: V3(NT.x, 1.15, NT.z + .4), fov: 52 });
  }, { overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); tag(nVX, 'VOX', COL.VOX); tag(nPS, 'PSOE', COL.PSOE); tag(nJU, 'JUNTS', '#2fb5a5');
    pill('VOTARON EN CONTRA', W / 2, 400, '#16141c', eBack(pr(t, T(/^contra/), T(/^contra/) + .25)), 50, '#ff6b5e'); pill('LA DEFIENDEN', W / 2, 520, '#16141c', eBack(pr(t, T(/^defienden/), T(/^defienden/) + .25)), 50, '#8fd16a'); } });
  shot(T(/^Y$/), CO, (lt, p, t) => {
    seats({ hi: ['PP', 'VOX'] }); only(); camMove(lt / 3, { pos: V3(0, 12, 22), look: V3(0, 1, -2), fov: 52 }, { pos: V3(0, 7, 13), look: V3(0, 1.2, -2), fov: 48 });
  }, { overlay: (lt, p, t) => { dim(.15); stamp(t, T(/^negocian/), 'NEGOCIAN EL PRÓXIMO GOBIERNO', '#ffd21f', 460, 64); emojiPop(t, T(/^Gobierno/), '🏛️', W / 2 + 330, 620, 140); } });
  shot(T(/^¿Convivencia/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', talk: talkMouth(lt, lt < 1.6) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'CONVIVENCIA 🤝', 'PRIVILEGIO 👑', '¿QUÉ ES PARA TI?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  EL CONSTITUCIONAL CIERRA LA AMNISTÍA DE PUIGDEMONT  ●  RECURSOS RECHAZADOS POR UNANIMIDAD  ●  PUIG Y COMÍN, TAMBIÉN  ●  ', 'AMNISTÍA', 'LO QUE PASA AHORA', '#2f4f7a');
}
