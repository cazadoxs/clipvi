// v13 — Españoles en el exterior que no pudieron votar el 29N (13-dic-2026). Neutral: hechos, fallo de décadas, recurso de Vox rechazado por la JEC.
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, lerp, pr, eOut, eIn, eIO, eBack, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, casaSet, COL } from '../sets3.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2, listCard } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const VOXB = { body: COL.VOX, hair: 'flat', hairColor: '#2a2a2a', suit: true, tie: '#16141c' };
const voteHand = (g) => { g.save(); g.rotate(-.15); g.fillStyle = '#fffdf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-70, -130, 140, 100); g.strokeRect(-70, -130, 140, 100);
  g.fillStyle = '#16141c'; g.font = '34px Lilita'; g.textAlign = 'center'; g.fillText('VOTO', 0, -70); g.restore(); };

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^Vox/.test(w) ? '#8fd16a' : /^29N|^tres$|^cincuenta|^dos$|^millones|^ochocientos|^mayo/.test(w) ? '#ffd21f' : /^tarde|^votar|^Nadie/.test(w) ? '#ff6b5e' : /^España|^exterior|^extranjero/.test(w) ? '#7fb2ff' : null;
  const CO = congresoSet(), CA = casaSet();
  const cNov = new Actor(CA, NOV), vox = new Actor(CO, VOXB);
  const NT = CO.userData.table.position, seats = CO.userData.setSeats;
  CO.userData.table.visible = false;
  const lamp = () => { CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1; };
  const nov = (lt, o = {}) => cNov.at(.3, 0, -.6).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, o));
  const midCam = (lt, dur) => camMove(lt / dur, { pos: V3(.9, 1.6, 3.4), look: V3(.5, 1.2, -.8), fov: 44 }, { pos: V3(.8, 1.45, 2.6), look: V3(.5, 1.2, -.8), fov: 42 });
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^España/), .8], [T(/^29N/), 1], [T(/^votar\./), 1], [T(/^culpa/), .9], [T(/^China/), .6], [T(/^Europa/), .6], [T(/^Sudamérica/), .6], [T(/^tarde/), 1],
    [T(/^tres$/), .9], [T(/^Aires/), .8], [T(/^cincuenta/), 1], [T(/^votar\?/), .9], [T(/^Nadie/), 1.1], [T(/^millones/), 1], [T(/^décadas/), .8],
    [T(/^Vox/), .9], [T(/^provincias/), .7], [T(/^rechazó/), 1.1], [T(/^aviso/), 1], [T(/^mayo/), .9]];

  // ===== GANCHO
  shot(0, CA, (lt, p, t) => {
    lamp(); const k = t > T(/^culpa/) - .1;
    nov(lt, { mood: k ? 'angry' : t > T(/^votar\./) - .1 ? 'sad' : 'neutral', armR: 100, handR: voteHand, look: [0, 0] });
    camMove(lt / 5.5, { pos: V3(.4, 1.8, 5.2), look: V3(.3, 1.1, -.6), fov: 44 }, { pos: V3(.3, 1.35, 2.0), look: V3(.3, 1.15, -.6), fov: 36 }, eIO);
  }, { whip: false, sfx: [[.15, 'rise', .6]], overlay: (lt, p, t) => { pill('SI VIVES FUERA DE ESPAÑA ✈️', W / 2, 440, '#16141c', eBack(pr(lt, .05, .3)), 52, '#ffd21f');
    stamp(t, T(/^29N/), '29N', '#ffffff', 620, 130); stamp(t, T(/^votar\./) - .1, '¿NO PUDISTE VOTAR?', '#ff3b30', 800, 100); stamp(t, T(/^culpa/), 'Y NO FUE CULPA TUYA', '#ffd21f', 980, 84); emojiPop(t, T(/^tuya/), '😤', W / 2 + 330, 1140, 150); } });

  // ===== REGALITO: qué falló
  shot(T(/^La$/, 0), CA, (lt, p, t) => {
    lamp(); nov(lt, { look: [-.5, -.2], armR: lt > .5 ? 100 : 14 });
    camMove(lt / 6, { pos: V3(.2, 1.7, 3.4), look: V3(-.4, 1.3, -1.6), fov: 46 }, { pos: V3(-.2, 1.6, 2.4), look: V3(-.5, 1.3, -1.6), fov: 44 });
  }, { overlay: (lt, p, t) => { dim(.15); listCard(t, T(/^La$/, 0) + .05, [['🌏', 'Consulados en China'], ['🌍', 'Consulados en Europa'], ['🌎', 'Consulados en Sudamérica']], 'NO LLEGÓ A TIEMPO', 600, card); } });
  shot(T(/^Los$/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'tired', armR: 100, handR: voteHand, look: [.2, -.1] }); midCam(lt, 6.2);
  }, { overlay: (lt, p, t) => { pill('CERTIFICADOS DEL CENSO', W / 2, 430, '#16141c', eBack(pr(lt, 0, .25)), 50, '#ffffff'); stamp(t, T(/^tarde/), 'TARDE', '#ff6b5e', 560, 120); emojiPop(t, T(/^tarde/) + .1, '⏰', W / 2 + 330, 600, 130);
    bigNum(t, T(/^tres$/), 3, '#ffd21f', 820, { label: 'DÍAS ANTES', size: 260 }); pill('PAPELETAS 🗳️', W / 2, 1120, '#c8102e', eBack(pr(t, T(/^papeletas/), T(/^papeletas/) + .25)), 54); } });
  shot(T(/^En$/, 0), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 120, armR: 120, look: [0, 0] });
    camMove(lt / 5.6, { pos: V3(.3, 1.6, 4.2), look: V3(.3, 1.1, -.6), fov: 42 }, { pos: V3(.3, 1.4, 2.4), look: V3(.3, 1.15, -.6), fov: 36 });
  }, { overlay: (lt, p, t) => { dim(.2); pill('BUENOS AIRES 🇦🇷', W / 2, 440, '#16141c', eBack(pr(lt, 0, .25)), 58, '#ffd21f'); stamp(t, T(/^imprenta/), 'A UNA IMPRENTA', '#ffffff', 600, 96); emojiPop(t, T(/^imprenta/) + .1, '🖨️', W / 2 + 330, 760, 140);
    bigNum(t, T(/^cincuenta/), 52, '#ffd21f', 880, { label: 'CIRCUNSCRIPCIONES', size: 260 }); } });

  // ===== 2º GANCHO
  shot(T(/^¿Cuántos/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 });
    camMove(lt / 1.2, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.4), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^¿Cuántos/), '¿CUÁNTOS NO VOTARON?', '#ffd21f', 520, 90); stamp(t, T(/^Nadie/), 'NADIE LO SABE', '#ff3b30', 720, 120); emojiPop(t, T(/^sabe/), '🤷', W / 2 + 320, 900, 150); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^Hay$/), CO, (lt, p, t) => {
    seats({}); vox.visible = false;
    camMove(lt / 4.4, { pos: V3(0, 13, 24), look: V3(0, 1, -2), fov: 54 }, { pos: V3(0, 8, 15), look: V3(0, 1.2, -2), fov: 48 });
  }, { overlay: (lt, p, t) => { dim(.3); bigNum(t, T(/^dos$/), 2800000, '#ffd21f', 700, { label: 'ESPAÑOLES EN EL CENSO EXTERIOR', size: 170, pre: '≈' }); emojiPop(t, T(/^exterior\./), '🌍', W / 2 + 330, 940, 150); } });
  shot(T(/^La$/, 1), CA, (lt, p, t) => {
    lamp(); nov(lt, { armR: 100, look: [.3, -.1], talk: talkMouth(lt, false) }); midCam(lt, 7.2);
  }, { overlay: (lt, p, t) => {
    card(t, T(/^La$/, 1) + .1, 999, W / 2, 500, 880, 330, 'LA ASOCIACIÓN DEL EXTERIOR', (x, y, w, h) => { if (t > T(/^funcionamiento/)) txt('UN FALLO DE DÉCADAS', x + w / 2, y + 150, 76, { color: '#c8102e', shadow: false, stroke: 0 }); });
    if (t > T(/^gobiernos/)) { const q = eBack(pr(t, T(/^gobiernos/), T(/^gobiernos/) + .25)); pill('CON GOBIERNOS ROJOS', W / 2, 920, COL.PSOE, q, 50); pill('Y CON GOBIERNOS AZULES', W / 2, 1040, COL.PP, eBack(pr(t, T(/^ambos/), T(/^ambos/) + .25)), 50); }
  } });

  // ===== Polémica
  shot(T(/^Y$/, 2), CO, (lt, p, t) => {
    seats({ hi: ['VOX'] }); vox.visible = true;
    vox.at(NT.x, 0, NT.z + .4).pose({ mood: t > T(/^rechazó/) ? 'sad' : 'angry', armL: 14, armR: t > T(/^rechazó/) ? 14 : 120 + Math.sin(lt * 6) * 10, look: [0, 0], talk: talkMouth(lt, t < T(/^provincias/) + .4), blink: blinkAt(lt) });
    const P = vox.root.position; camMove(lt / 7.4, { pos: V3(P.x - .5, 2.0, P.z + 3.0), look: V3(P.x, 1.2, P.z), fov: 40 }, { pos: V3(P.x - .3, 1.75, P.z + 2.1), look: V3(P.x, 1.2, P.z), fov: 34 });
  }, { overlay: (lt, p, t) => { tag(vox, 'VOX', COL.VOX); stamp(t, T(/^polémica/), 'POLÉMICA', '#ffd21f', 440, 110);
    pill('RECURRE EN TODAS LAS PROVINCIAS', W / 2, 600, '#16141c', eBack(pr(t, T(/^recurrió/), T(/^recurrió/) + .25)), 46, '#8fd16a');
    pill('JUNTA ELECTORAL CENTRAL', W / 2, 760, '#16141c', eBack(pr(t, T(/^Junta/), T(/^Junta/) + .25)), 50, '#ffffff'); stamp(t, T(/^rechazó/), 'RECHAZADO', '#ff3b30', 900, 120); emojiPop(t, T(/^todo\./), '❌', W / 2 + 330, 1060, 140); } });

  // ===== Aviso
  shot(T(/^aviso/) - .15, CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'shock', armL: 140, armR: 140, blink: 0 });
    camMove(lt / 1.4, { pos: V3(.3, 1.6, 4.8), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.25, 1.6), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  }, { blur: 2, overlay: (lt, p, t) => { flash(lt, 0, .18); stamp(t, T(/^aviso/), '¡AVISO!', '#ffd21f', 480, 150); pill('PUEDE REPETIRSE', W / 2, 660, '#c8102e', eBack(pr(t, T(/^repetirse/), T(/^repetirse/) + .25)), 60);
    pill('MAYO: AUTONÓMICAS Y MUNICIPALES', W / 2, 800, '#16141c', eBack(pr(t, T(/^autonómicas/), T(/^autonómicas/) + .25)), 46, '#ffd21f'); emojiPop(t, T(/^mayo/), '🗳️', W / 2 + 330, 960, 150); } });
  shot(T(/^¿Hay/), CA, (lt, p, t) => {
    lamp(); nov(lt, { mood: 'smug', talk: talkMouth(lt, lt < 2.2) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'HAY QUE CAMBIARLO ✅', 'ASÍ VALE 👌', '¿Y EL VOTO DESDE FUERA?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  ESPAÑOLES EN EL EXTERIOR SIN PODER VOTAR EL 29N  ●  PAPELETAS 3 DÍAS ANTES  ●  LA JEC RECHAZA LOS RECURSOS DE VOX  ●  ', 'VOTO EXTERIOR', 'LO QUE PASA AHORA', '#0f8a8a');
}
