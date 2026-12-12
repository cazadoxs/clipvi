// v8 — Pacto PP-Vox antes del 23-D (12-dic-2026). Estilo rápido v4/v5, sin marca de canal. Neutral: cifras + posición de cada parte.
// Personajes genéricos por color de partido (sin caricaturas). Mismos decorados que v4 (colegio, hemiciclo, casa).
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, lerp, pr, eOut, eIn, eIO, eBack, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, colegioSet, casaSet, COL, OTRO } from '../sets3.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2, majBar, listCard } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const REP = (body) => ({ body, hair: 'flat', hairColor: '#3a2a20', suit: true, tie: '#16141c' });
const UPN = '#3a7bd5';
const envHand = (g) => { g.fillStyle = '#fbfaf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-55, -70, 110, 76); g.strokeRect(-55, -70, 110, 76); g.beginPath(); g.moveTo(-55, -70); g.lineTo(0, -30); g.lineTo(55, -70); g.stroke(); };
const blankDoc = (g) => { g.save(); g.rotate(-.12); g.fillStyle = '#fffdf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-55, -150, 110, 145); g.strokeRect(-55, -150, 110, 145); g.fillStyle = '#16141c'; g.font = '22px Lilita'; g.textAlign = 'center'; g.fillText('PACTO', 0, -122); g.restore(); };

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^PP$/.test(w) ? '#6fb0ff' : /^PSOE$/.test(w) ? '#ff6161' : /^Vox/.test(w) ? '#8ee05a' : /^UPN/.test(w) ? '#9cc4ff' : /^186|^176|^133|^52/.test(w) ? '#ffd21f' : null;
  const CG = colegioSet(), CO = congresoSet(), CA = casaSet();
  const gNov = new Actor(CG, NOV), cNov = new Actor(CA, NOV);
  const nPP = new Actor(CO, REP(COL.PP)), nVox = new Actor(CO, REP(COL.VOX)), nPS = new Actor(CO, REP(COL.PSOE));
  const NT = CO.userData.table.position;
  nPP.at(NT.x - .7, 0, NT.z - .75); nVox.at(NT.x + .7, 0, NT.z - .75); nPS.at(NT.x - 2.6, 0, NT.z + .6);
  const C = CO.userData.centers, seats = CO.userData.setSeats;
  const posePlain = (a, lt, o = {}) => a.pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, blink: blinkAt(lt, a.root.position.x) }, o));
  const clock = (sc, t) => { const h = sc.userData.reloj.userData.h; h[1].rotation.z = -t * 2; h[0].rotation.z = -t * .2; };
  const table = (lt, who, o = {}) => {
    posePlain(nPP, lt, who === 'pp' ? Object.assign({ armR: 70 + Math.sin(lt * 6) * 12, talk: talkMouth(lt) }, o.pp) : o.pp || {});
    posePlain(nVox, lt + .7, who === 'vox' ? Object.assign({ armL: 70 + Math.sin(lt * 6 + 2) * 12, talk: talkMouth(lt) }, o.vox) : o.vox || {});
    posePlain(nPS, lt + 1.3, who === 'ps' ? { armL: 60 + Math.sin(lt * 7) * 15, armR: 60 + Math.sin(lt * 7 + 1) * 15, talk: talkMouth(lt), mood: 'smug' } : { look: [.6, 0] });
  };
  const tags = () => { tag(nPP, 'PP', COL.PP); tag(nVox, 'VOX', COL.VOX); };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^29N,/), .8], [T(/^importa/), 1], [T(/^urnas/), .9], [T(/^133/), .8], [T(/^176/), .9], [T(/^52,/), .8], [T(/^186/), 1.2], [T(/^problema/), .9],
    [T(/^escrito/), .8], [T(/^cerca/), .9], [T(/^Mesa$/), .8], [T(/^23$/), 1], [T(/^gordo/), .9], [T(/^"prioridad/), 1.1], [T(/^ministerios/), .7], [T(/^amnistía/), .9], [T(/^Feijóo/), .8], [T(/^Reyes/), .8]];

  // ===== GANCHO: tú votaste
  const U = CG.userData.urna.position;
  const flyEnv = (() => { const g = new THREE.Group(); CG.add(g); const m = new THREE.Mesh(new THREE.BoxGeometry(.34, .012, .24), new THREE.MeshStandardMaterial({ color: '#fbfaf6' })); m.castShadow = true; g.add(m); return g; })();
  shot(0, CG, (lt) => {
    clock(CG, lt); const q = eIO(pr(lt, .3, .85)), inside = pr(lt, .85, 1.1);
    flyEnv.visible = lt >= .3 && inside < 1; flyEnv.position.set(lerp(.45, U.x, q), lerp(1.45, U.y + .75, Math.sin(q * Math.PI / 2)) - inside * .5, lerp(-.5, U.z, q)); flyEnv.rotation.set(Math.PI / 2 * q, 0, 0);
    gNov.at(.85, 0, -.35).pose({ mood: 'happy', armL: lerp(40, 125, eOut(pr(lt, 0, .3))) - q * 30, handL: lt < .3 ? envHand : null, armR: 14, blink: blinkAt(lt) });
    camMove(lt / 1.6, { pos: V3(2.2, 1.7, 3.0), look: V3(.2, 1.15, -.9), fov: 44 }, { pos: V3(1.4, 1.5, 1.9), look: V3(.2, 1.2, -.9), fov: 40 });
  }, { whip: false, sfx: [[1.0, 'pop', .9]], overlay: (lt, p, t) => { stamp(t, T(/^29N,/), 'VOTASTE EL 29N', '#ffd21f', 480, 96); emojiPop(t, T(/^29N,/) + .1, '🗳️', W / 2 + 300, 700, 160); } });
  shot(T(/^esto$/), CG, (lt) => {
    flyEnv.visible = false; clock(CG, lt + 2);
    gNov.at(.85, 0, -.35).pose({ mood: 'shock', armL: 14, armR: 125, look: [0, 0], talk: talkMouth(lt, lt < 1), blink: 0 });
    camMove(lt / 1.2, { pos: V3(.85, 1.25, 2.4), look: V3(.85, 1.1, -.35), fov: 40 }, { pos: V3(.85, 1.15, .95), look: V3(.85, 1.12, -.35), fov: 30 }, eOut);
  }, { blur: 3, overlay: (lt, p, t) => { stamp(t, T(/^importa/), 'ESTO TE IMPORTA', '#ffffff', 520, 100); emojiPop(t, T(/^importa/) + .1, '🫵', W / 2 - 300, 760, 170); speedLines(lt, .45 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^el$/, 1), CO, (lt, p, t) => {
    seats({}); table(lt, lt % 1.2 < .6 ? 'pp' : 'vox');
    camMove(lt / 2.6, { pos: V3(NT.x - 1.6, 2.6, NT.z + 5.4), look: V3(NT.x, 1.0, NT.z - .6), fov: 44 }, { pos: V3(NT.x - .2, 2.0, NT.z + 3.8), look: V3(NT.x, 1.0, NT.z - .6), fov: 42 });
  }, { sfx: [[.2, 'tick', .6], [.6, 'tick', .6]], overlay: (lt, p, t) => { tags(); pill('PRÓXIMO GOBIERNO', W / 2, 480, '#5a3b26', eBack(pr(lt, .05, .3)), 56); stamp(t, T(/^ahora$/), 'AHORA MISMO', '#ffd21f', 620, 90); emojiPop(t, T(/^decidiendo/), '🤝', W / 2 + 310, 800, 150); } });
  shot(T(/^Y$/, 0), CG, (lt) => {
    clock(CG, lt + 4); gNov.visible = false;
    camMove(lt / 1.2, { pos: V3(U.x + .3, U.y + 1.0, U.z + 1.3), look: V3(U.x, U.y + .35, U.z), fov: 36 }, { pos: V3(U.x + .1, U.y + .8, U.z + .95), look: V3(U.x, U.y + .3, U.z), fov: 32 });
  }, { blur: 2, overlay: (lt, p, t) => { stamp(t, T(/^urnas/), 'NO EN LAS URNAS', '#ff3b30', 520, 92); emojiPop(t, T(/^urnas/) + .1, '❌', W / 2 + 300, 760, 160); } });

  // ===== REGALITO: las cuentas
  const block = (t0, party, side, n, col, label) => shot(t0, CO, (lt, p, t) => {
    seats({ hi: [party] }); table(lt, null); const c = C[party];
    camMove(lt / 1.6, { pos: V3(c.x * .5 + side * 2, 7.5, c.z + 13), look: c, fov: 50 }, { pos: V3(c.x * .55 + side * .6, 5.6, c.z + 10), look: c, fov: 48 });
  }, { overlay: (lt, p, t) => { bigNum(t, t0 + .05, n, col, 760, { label, size: 260 }); } });
  block(T(/^PP$/, 0) - .1, 'PP', 1, 133, '#3d8bff', 'ESCAÑOS PP');
  shot(T(/^Necesita$/), CO, (lt, p, t) => {
    seats({}); table(lt, null);
    camMove(lt / 2, { pos: V3(0, 22, 7), look: V3(0, 0, -2.2), fov: 56 }, { pos: V3(0, 15, 4), look: V3(0, 0, -2.4), fov: 58 });
  }, { sfx: [[.1, 'tick', .8], [.35, 'tick', .8]], overlay: (lt, p, t) => { bigNum(t, T(/^176/), 176, '#ffd21f', 820, { label: 'PARA LA MAYORÍA', size: 260 }); } });
  block(T(/^Vox,/) - .1, 'VOX', 1, 52, '#7fd651', 'ESCAÑOS VOX');
  shot(T(/^UPN,/) - .05, CO, (lt, p, t) => {
    seats({ hi: ['UPN'] }); table(lt, null); const c = C.UPN;
    camMove(lt / 1.2, { pos: V3(c.x + 2, 5.5, c.z + 8), look: c, fov: 46 }, { pos: V3(c.x + 1, 4.2, c.z + 6), look: c, fov: 44 });
  }, { overlay: (lt, p, t) => { pill('UPN', W / 2, 600, UPN, eBack(pr(lt, .05, .3)), 90); bigNum(t, T(/^uno,/), 1, '#9cc4ff', 860, { pre: '+', size: 220 }); } });
  shot(T(/^suman/), CO, (lt, p, t) => {
    seats({ hi: ['PP', 'VOX', 'UPN'] }); table(lt, null, { pp: { mood: 'happy' }, vox: { mood: 'happy' } });
    camMove(lt / 2.6, { pos: V3(6, 9, 14), look: V3(3, 1.0, -2), fov: 58 }, { pos: V3(4, 7, 11.5), look: V3(3, 1.0, -2), fov: 56 });
  }, { sfx: [[.9, 'ding', .8], [1.6, 'sparkle', .6]], overlay: (lt, p, t) => { majBar(t, T(/^suman/) + .05, [[133, COL.PP], [52, COL.VOX], [1, UPN]], 'PP + VOX + UPN = 186 ✔', true); stamp(t, T(/^¡Mayoría/), '¡MAYORÍA ABSOLUTA!', '#ffd21f', 900, 84); } });

  // ===== EL PROBLEMA
  shot(T(/^Pero$/), CA, (lt) => {
    CA.userData.lamp.intensity = 1; CA.userData.bulb.material.emissiveIntensity = .3;
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 100, look: [.3, -.1], talk: talkMouth(lt, lt < 1.2), blink: blinkAt(lt) });
    camMove(lt / 1.4, { pos: V3(.6, 1.2, 1.5), look: V3(.3, 1.08, -.6), fov: 32 }, { pos: V3(.35, 1.15, .75), look: V3(.3, 1.1, -.6), fov: 26 });
  }, { sfx: [[0, 'bubble', .4]], overlay: (lt, p, t) => { dim(.3); stamp(t, T(/^problema/), 'HAY UN PROBLEMA', '#ff3b30', 540, 96); emojiPop(t, T(/^problema/) + .15, '⚠️', W / 2 + 300, 760, 150); } });
  shot(T(/^el$/, 2), CO, (lt, p, t) => {
    seats({}); table(lt, null, { pp: { armR: 100, handR: blankDoc, look: [.4, 0] }, vox: { mood: 'tired', look: [-.4, 0] } });
    camMove(lt / 1.8, { pos: V3(NT.x - .9, 1.7, NT.z + 2.6), look: V3(NT.x - .6, 1.3, NT.z - .75), fov: 38 }, { pos: V3(NT.x - .7, 1.55, NT.z + 1.7), look: V3(NT.x - .65, 1.35, NT.z - .75), fov: 32 });
  }, { overlay: (lt, p, t) => { tags(); stamp(t, T(/^escrito/), 'SIN ESCRIBIR', '#ffffff', 520, 100); emojiPop(t, T(/^escrito/) + .1, '📄', W / 2 - 300, 760, 150); } });
  shot(T(/^Vox$/, 0), CO, (lt, p, t) => {
    seats({}); table(lt, 'vox');
    const P = nVox.root.position; camMove(lt / 2.4, { pos: P.clone().add(V3(.9, 1.75, 2.6)), look: V3(P.x, 1.15, P.z), fov: 38 }, { pos: P.clone().add(V3(.45, 1.6, 1.7)), look: V3(P.x, 1.2, P.z), fov: 32 });
  }, { overlay: (lt, p, t) => { tag(nVox, 'VOX', COL.VOX); pill('«NI CERCA»', W / 2, 520, COL.VOX, eBack(pr(t, T(/^"ni/), T(/^"ni/) + .25)), 80); emojiPop(t, T(/^cerca/) + .1, '🙅', W / 2 + 310, 760, 150); } });

  // ===== LA MESA Y EL 23
  shot(T(/^Lo$/), CO, (lt, p, t) => {
    seats({}); table(lt, null);
    camMove(lt / 2.2, { pos: V3(0, 6, 13), look: V3(0, 2.2, -6), fov: 50 }, { pos: V3(0, 4.6, 9), look: V3(0, 2.4, -7), fov: 46 });
  }, { blur: 2, overlay: (lt, p, t) => { pill('MESA DEL CONGRESO', W / 2, 500, '#5a3b26', eBack(pr(t, T(/^Mesa$/), T(/^Mesa$/) + .25)), 60); emojiPop(t, T(/^Mesa$/) + .15, '🏛️', W / 2 + 320, 700, 150); } });
  shot(T(/^la$/, 1), CO, (lt, p, t) => {
    seats({}); table(lt, null);
    camMove(lt / 2.2, { pos: V3(-3, 4, 9), look: V3(0, 1.5, -4), fov: 48 }, { pos: V3(-1.5, 3.4, 7.5), look: V3(0, 1.6, -4), fov: 46 });
  }, { overlay: (lt, p, t) => { listCard(t, T(/^decide/) - .1, [['📜', 'Qué leyes se votan'], ['📅', 'Y cuándo']], 'LA MESA DECIDE', 560, card); } });
  shot(T(/^Y$/, 1), CO, (lt, p, t) => {
    seats({}); table(lt, null);
    const cal = CO.userData.cal, d23 = cal.userData.day(23), cp = cal.position;
    const zoom = eIO(pr(t, T(/^23$/) - .3, T(/^23$/) + .2));
    camLook(V3(lerp(cp.x + .6, d23.x, zoom), lerp(cp.y - .4, d23.y, zoom), cp.z + lerp(7, 2.2, zoom)), V3(lerp(cp.x, d23.x, zoom), lerp(cp.y, d23.y, zoom), cp.z), 40, Math.sin(lt * 2) * .03);
  }, { blur: 2, sfx: [[0, 'rise', .5]], overlay: (lt, p, t) => {
    const [x, y] = project(CO.userData.cal.userData.day(23)); arrowDown(x, y - 170, 1.1, t, T(/^23$/));
    stamp(t, T(/^23$/) + .2, '23 DE DICIEMBRE', '#ffd21f', 1180, 96); emojiPop(t, T(/^diciembre/) + .1, '⏰', W / 2 + 320, 1000, 150);
  } });

  // ===== 2º GANCHO: lo gordo
  shot(T(/^Y$/, 2), CA, (lt) => {
    CA.userData.lamp.intensity = .8; CA.userData.bulb.material.emissiveIntensity = .2;
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [.5, 0], talk: talkMouth(lt, lt < 1), blink: blinkAt(lt) });
    camLook(V3(lerp(-.2, .1, lt / 1.4), 1.3, lerp(1.2, .9, lt / 1.4)), V3(.3, 1.12, -.6), 30, -.12);
  }, { sfx: [[.05, 'bubble', .5]], overlay: (lt, p, t) => { dim(.35); stamp(t, T(/^gordo/), 'LO GORDO', '#ffd21f', 540, 120); emojiPop(t, T(/^gordo/) + .1, '🍿', W / 2 + 300, 740, 170, 1.1); emojiPop(t, T(/^gordo/) + .25, '🤫', W / 2 - 300, 800, 150, 1.0); } });
  shot(T(/^Vox$/, 1), CO, (lt, p, t) => {
    seats({ hi: ['VOX'] }); table(lt, 'vox');
    const P = nVox.root.position; camMove(lt / 2.2, { pos: P.clone().add(V3(-.9, 1.8, 2.8)), look: V3(P.x, 1.15, P.z), fov: 40 }, { pos: P.clone().add(V3(-.45, 1.6, 1.8)), look: V3(P.x, 1.2, P.z), fov: 34 });
  }, { blur: 2, overlay: (lt, p, t) => { tag(nVox, 'VOX', COL.VOX); flash(t, T(/^"prioridad/), .2, '255,230,80'); pill('PRIORIDAD NACIONAL', W / 2, 520, COL.VOX, eBack(pr(t, T(/^"prioridad/), T(/^"prioridad/) + .25)), 66); } });
  shot(T(/^que$/, 3), CO, (lt, p, t) => {
    seats({}); table(lt, 'vox');
    camMove(lt / 3.4, { pos: V3(NT.x + 1.6, 2.2, NT.z + 4.4), look: V3(NT.x + .4, 1.1, NT.z - .7), fov: 44 }, { pos: V3(NT.x + 1.1, 1.9, NT.z + 3.4), look: V3(NT.x + .5, 1.1, NT.z - .7), fov: 42 });
  }, { overlay: (lt, p, t) => { tags(); listCard(t, T(/^españoles/) - .2, [['🥇', 'Españoles primero'], ['💶', 'En ayudas'], ['🏥', 'Y servicios públicos']], 'LO QUE PIDE VOX', 560, card); } });
  shot(T(/^El$/, 1), CO, (lt, p, t) => {
    seats({ hi: ['PP'] }); table(lt, 'pp');
    const P = nPP.root.position; camMove(lt / 2, { pos: P.clone().add(V3(.9, 1.8, 2.8)), look: V3(P.x, 1.15, P.z), fov: 40 }, { pos: P.clone().add(V3(.45, 1.6, 1.8)), look: V3(P.x, 1.2, P.z), fov: 34 });
  }, { overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); pill('MENOS MINISTERIOS', W / 2, 480, COL.PP, eBack(pr(t, T(/^menos/), T(/^menos/) + .25)), 58); pill('DEROGAR LA AMNISTÍA', W / 2, 620, COL.PP, eBack(pr(t, T(/^derogar/), T(/^derogar/) + .25)), 58); emojiPop(t, T(/^amnistía/), '✂️', W / 2 + 330, 780, 140); } });
  shot(T(/^Y$/, 3), CO, (lt, p, t) => {
    seats({ hi: ['PP', 'VOX'] }); table(lt, null, { pp: { look: [.6, 0], armR: 60 }, vox: { mood: 'smug', look: [-.6, 0] } });
    camMove(lt / 2.6, { pos: V3(NT.x + 1.4, 1.7, NT.z + 3.0), look: V3(NT.x, 1.1, NT.z - .75), fov: 38 }, { pos: V3(NT.x + .3, 1.5, NT.z + 2.2), look: V3(NT.x, 1.12, NT.z - .75), fov: 34 });
  }, { overlay: (lt, p, t) => { tags(); stamp(t, T(/^votos/), 'NECESITA A VOX', '#7fd651', 520, 96); emojiPop(t, T(/^votos/) + .1, '🔑', W / 2 - 300, 760, 150); } });

  // ===== PSOE y calendario
  shot(T(/^El$/, 2), CO, (lt, p, t) => {
    seats({ hi: ['PSOE'] }); table(lt, 'ps');
    const P = nPS.root.position; camMove(lt / 2.6, { pos: P.clone().add(V3(-.6, .4, 3.0)), look: V3(P.x + .5, 1.0, P.z - .4), fov: 40 }, { pos: P.clone().add(V3(-.2, .2, 2.0)), look: V3(P.x + .3, 1.05, P.z - .4), fov: 34 });
  }, { overlay: (lt, p, t) => { tag(nPS, 'PSOE', COL.PSOE); pill('¿HASTA DÓNDE CEDERÁ?', W / 2, 520, COL.PSOE, eBack(pr(lt, .3, .55)), 60); emojiPop(t, T(/^cederá/), '🤔', W / 2 + 320, 740, 150); } });
  shot(T(/^Y$/, 4), CA, (lt, p, t) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: 'neutral', armL: 14, armR: 14, look: [-.6, -.3], blink: blinkAt(lt) });
    camMove(lt / 3.4, { pos: V3(0, 1.7, 3.0), look: V3(-.6, 1.4, -1.8), fov: 44 }, { pos: V3(-.3, 1.6, 2.2), look: V3(-.6, 1.4, -1.8), fov: 42 });
  }, { overlay: (lt, p, t) => {
    card(t, T(/^investidura/), 999, W / 2, 560, 820, 360, 'INVESTIDURA', (x, y, w, h, l) => {
      txt('ENERO', x + w / 2, y + 90, 110, { color: '#c8102e', shadow: false, stroke: 0 });
      if (l > T(/^después/) - T(/^investidura/)) txt('después de Reyes 👑', x + w / 2, y + 190, 46, { color: INK, shadow: false, stroke: 0 });
    });
    pill('SEGÚN EL PP', W / 2, 820, COL.PP, eBack(pr(t, T(/^PP$/, 2), T(/^PP$/, 2) + .25)), 44);
  } });
  shot(T(/^¿Pacto/), CA, (lt, p, t) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 2.4), blink: blinkAt(lt) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'NAVIDAD 🎄', 'SE ALARGA ⏳', '¿CUÁNDO HAY PACTO?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  PP Y VOX NEGOCIAN  ●  LA MESA DEL CONGRESO SE VOTA EL 23  ●  VOX PIDE «PRIORIDAD NACIONAL»  ●  INVESTIDURA, EN ENERO SEGÚN EL PP  ●  ', 'PACTO', 'LO QUE PASA AHORA', '#2b2f38');
}
