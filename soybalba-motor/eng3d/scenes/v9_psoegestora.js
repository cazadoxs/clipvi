// v9 — ¿Quién manda ahora en el PSOE? Dimisión de Sánchez y gestora (12-dic-2026). Estilo rápido, sin marca de canal.
// Neutral: hechos y calendario del partido; personaje genérico (sin caricatura).
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, lerp, pr, eOut, eIn, eIO, eBack, hash, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, casaSet, COL } from '../sets3.js';
import { tribunalSet } from '../sets4.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2, listCard } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const PS = { body: '#b81f26', hair: 'flat', hairColor: '#2a2a2a', suit: true, tie: '#16141c' };
const MEMB = ['#d9262c', '#c8343a', '#e04a4a', '#b81f26', '#d63b3b', '#c22a30'].map((b, i) => ({ body: b, hair: ['flat', 'spiky', 'blond', 'grey'][i % 4], hairColor: ['#3a2a20', '#1d1a24', '#e8b65a', '#888'][i % 4], suit: i % 2 === 0, tie: '#16141c' }));
const boxHand = (g) => { g.fillStyle = '#c99a5b'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.rect(-70, -40, 140, 100); g.fill(); g.stroke(); g.fillStyle = '#e0b878'; g.fillRect(-70, -40, 140, 22); g.strokeRect(-70, -40, 140, 22); };
const actaHand = (g) => { g.save(); g.rotate(-.12); g.fillStyle = '#fffdf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-55, -150, 110, 145); g.strokeRect(-55, -150, 110, 145); g.fillStyle = '#c8102e'; g.font = '24px Lilita'; g.textAlign = 'center'; g.fillText('ACTA', 0, -110); g.restore(); };

export function build(S) {
  S.fx = true; S.endText = 'SÍGUEME PARA ENTERARTE';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^PSOE/.test(w) ? '#ff6161' : /^Sánchez/.test(w) ? '#ff9a9a' : /^gestora/.test(w) ? '#ffd21f' : /^116|^doce|^noventa/.test(w) ? '#ffd21f' : null;
  const FE = tribunalSet('PSOE · COMITÉ FEDERAL'), CO = congresoSet(), CA = casaSet();
  FE.userData.gavel.visible = false;
  // silla vacía del líder (solo en los planos sin gestora)
  const chair = new THREE.Group(); FE.add(chair); chair.position.set(0, 0, -2.25);
  { const m = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: .6 }); const add = (w, h, d, c, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m(c)); b.position.set(x, y, z); b.castShadow = true; chair.add(b); };
    add(.7, .12, .6, '#b81f26', 0, .55, 0); add(.7, 1.0, .12, '#b81f26', 0, 1.1, -.28); add(.06, .5, .06, '#222', 0, .28, 0); add(.5, .05, .5, '#222', 0, .03, 0); add(.08, .3, .5, '#8e161b', -.36, .75, 0); add(.08, .3, .5, '#8e161b', .36, .75, 0); }
  const lead = new Actor(FE, PS), cNov = new Actor(CA, NOV), coLead = new Actor(CO, PS);
  // gestora: 6 sentados tras la mesa + 6 de pie delante
  const gest = []; for (let i = 0; i < 12; i++) { const a = new Actor(FE, MEMB[i % 6]); if (i < 6) a.at(-1.9 + i * .76, 0, -2.15); else a.at(-2.4 + (i - 6) * .96, 0, .55 + (i % 2) * .25); gest.push(a); }
  const C = CO.userData.centers, seats = CO.userData.setSeats;
  const posePlain = (a, lt, o = {}) => a.pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, blink: blinkAt(lt, a.root.position.x) }, o));
  const clock = (sc, t) => { const h = sc.userData.reloj.userData.h; h[1].rotation.z = -t * 2; h[0].rotation.z = -t * .2; };
  const showGest = (t, t0, o = () => ({})) => (chair.visible = false, gest).forEach((a, i) => { const st = t0 + i * .09; a.visible = t >= st; if (!a.visible) return; const q = eBack(pr(t, st, st + .25)); a.root.scale.setScalar(Math.max(.01, q)); posePlain(a, t, Object.assign(i < 6 ? { legsHidden: true } : {}, o(i))); });
  const hideGest = () => { chair.visible = true; gest.forEach(a => { a.visible = false; }); };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^PSOE\?/), .9], [T(/^nadie/), 1], [T(/^29N,/), .7], [T(/^116/), .8], [T(/^cinco/), .7], [T(/^dimitió/), 1.1], [T(/^diputado/), .7], [T(/^ojo/), .9],
    [T(/^gestora/), 1.1], [T(/^doce/), .8], [T(/^federaciones/), .6], [T(/^noventa/), .8], [T(/^prorrogables/), .7], [T(/^verano/), .6], [T(/^primarias/), .9], [T(/^descarta/), .8], [T(/^salida/), .7], [T(/^etapa/), .7]];

  // ===== GANCHO: la silla vacía
  shot(0, FE, (lt, p, t) => {
    hideGest(); lead.visible = false; clock(FE, t);
    camMove(lt / 1.9, { pos: V3(0, 2.2, 5.6), look: V3(0, 1.3, -2.3), fov: 46 }, { pos: V3(0, 1.7, 2.8), look: V3(0, 1.1, -2.3), fov: 40 });
  }, { whip: false, sfx: [[.2, 'rise', .6]], overlay: (lt, p, t) => { stamp(t, T(/^manda/), '¿QUIÉN MANDA?', '#ffd21f', 520, 120); thought(lt, .9, 99, W / 2 + 270, 700, 140, (x, y, w, h) => txt('?', x + w / 2, y + h / 2 + 45, 200, { color: '#c8102e', stroke: 0, shadow: false })); } });
  shot(T(/^Spoiler/), FE, (lt, p, t) => {
    hideGest(); lead.visible = false; clock(FE, t);
    camMove(lt / 1.6, { pos: V3(.4, 2.6, 1.6), look: V3(0, 2.9, -2.9), fov: 40 }, { pos: V3(.1, 2.8, .6), look: V3(0, 3.0, -2.9), fov: 36 });
  }, { blur: 2, overlay: (lt, p, t) => { pill('SPOILER', W / 2, 460, '#16141c', eBack(pr(lt, 0, .25)), 52, '#ffd21f'); pill('SECRETARIO GENERAL', W / 2, 640, '#c8102e', eBack(pr(t, T(/^secretario/), T(/^secretario/) + .25)), 60); stamp(t, T(/^nadie/), 'NADIE', '#ffffff', 820, 150); emojiPop(t, T(/^general/), '🪑', W / 2 + 320, 1000, 150); } });

  // ===== REGALITO: la caída
  shot(T(/^Tras$/), CO, (lt, p, t) => {
    seats({ hi: ['PSOE'] }); coLead.visible = false; const c = C.PSOE;
    camMove(lt / 2.2, { pos: V3(c.x * .5 - 2, 7.5, c.z + 13), look: c, fov: 50 }, { pos: V3(c.x * .55 - .6, 5.6, c.z + 10), look: c, fov: 48 });
  }, { overlay: (lt, p, t) => { bigNum(t, T(/^116/), 116, '#ff4545', 700, { label: 'ESCAÑOS PSOE', size: 260 }); pill('29N', W / 2, 470, '#c8102e', eBack(pr(t, T(/^29N/), T(/^29N/) + .25)), 56); } });
  shot(T(/^cinco/) - .05, CO, (lt, p, t) => {
    seats({ hi: ['PSOE'] }); coLead.visible = false; const c = C.PSOE;
    camMove(lt / 1.4, { pos: V3(c.x * .5 - 1, 5, c.z + 8), look: c, fov: 46 }, { pos: V3(c.x * .5 - .4, 4.2, c.z + 6.5), look: c, fov: 44 });
  }, { sfx: [[.4, 'wahwah', .5]], overlay: (lt, p, t) => { bigNum(t, T(/^cinco/), 5, '#ff3b30', 720, { pre: '−', label: 'QUE EN 2023', size: 260 }); emojiPop(t, T(/^2023/), '📉', W / 2 + 320, 980, 150); } });
  shot(T(/^Pedro$/), FE, (lt, p, t) => {
    hideGest(); clock(FE, t); lead.visible = true;
    const q = pr(lt, .3, 2.4); lead.at(lerp(.2, 3.6, eIn(q)), 0, -.2).pose({ mood: 'sad', walk: q > 0 ? lt * 1.8 : 0, armL: 60, armR: 60, handR: boxHand, look: [.6, 0], blink: blinkAt(lt) });
    const P = lead.root.position; camMove(lt / 2.6, { pos: V3(P.x - .4, 1.5, 3.0), look: V3(P.x, 1.15, -.2), fov: 40 }, { pos: V3(P.x - .2, 1.4, 2.3), look: V3(P.x + .3, 1.15, -.2), fov: 36 });
  }, { overlay: (lt, p, t) => { tag(lead, 'P. SÁNCHEZ', '#b81f26'); stamp(t, T(/^dimitió/), 'DIMITE', '#ff3b30', 520, 150); pill('COMO LÍDER DEL PSOE', W / 2, 700, '#16141c', eBack(pr(t, T(/^líder/), T(/^líder/) + .25)), 50); emojiPop(t, T(/^partido/), '📦', W / 2 - 320, 880, 140); } });
  shot(T(/^Y$/, 0), CO, (lt, p, t) => {
    seats({ hi: ['PSOE'] }); const c = C.PSOE; coLead.visible = true;
    coLead.at(c.x + 1.2, 0, c.z + 3.2).pose({ mood: 'neutral', armL: 14, armR: lt > .4 ? 110 : 14, handR: lt > .4 ? actaHand : null, look: [-.3, 0], blink: blinkAt(lt) });
    const P = coLead.root.position; camMove(lt / 2.2, { pos: P.clone().add(V3(.8, 1.6, 2.8)), look: V3(P.x, 1.1, P.z), fov: 40 }, { pos: P.clone().add(V3(.4, 1.45, 1.9)), look: V3(P.x, 1.15, P.z), fov: 34 });
  }, { overlay: (lt, p, t) => { tag(coLead, 'P. SÁNCHEZ', '#b81f26'); stamp(t, T(/^recogerá/), 'NO RECOGE EL ACTA', '#ffffff', 520, 90); emojiPop(t, T(/^diputado/), '🚫', W / 2 + 320, 760, 150); } });

  // ===== OJO: en funciones
  shot(T(/^Pero$/), CA, (lt) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: 'shock', armL: 140, armR: 140, blink: 0 });
    camMove(lt / 1.2, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.4), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^ojo/), '¡OJO!', '#ffd21f', 520, 170); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^sigue$/), CA, (lt, p, t) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 100, look: [.3, -.1], talk: talkMouth(lt, lt < 3), blink: blinkAt(lt) });
    camMove(lt / 3.6, { pos: V3(.9, 1.6, 3.4), look: V3(.5, 1.2, -.8), fov: 44 }, { pos: V3(.8, 1.45, 2.6), look: V3(.5, 1.2, -.8), fov: 42 });
  }, { overlay: (lt, p, t) => {
    card(t, T(/^sigue$/), 999, W / 2, 560, 840, 360, 'PRESIDENTE EN FUNCIONES', (x, y, w, h, l) => {
      txt('SIGUE ✔', x + w / 2, y + 80, 90, { color: '#1e8f3a', shadow: false, stroke: 0 });
      if (l > T(/^hasta/) - T(/^sigue$/)) txt('hasta que haya nuevo Gobierno', x + w / 2, y + 180, 42, { color: INK, shadow: false, stroke: 0 });
    });
  } });

  // ===== 2º GANCHO: la gestora
  shot(T(/^Entonces/), FE, (lt, p, t) => {
    hideGest(); lead.visible = false; clock(FE, t);
    camLook(V3(lerp(-1.6, -1.0, lt / 2.4), 1.6, lerp(2.6, 1.9, lt / 2.4)), V3(0, 1.0, -2.2), 40, -.1);
  }, { sfx: [[.05, 'bubble', .5]], overlay: (lt, p, t) => { dim(.35); stamp(t, T(/^lleva/), '¿Y QUIÉN LO LLEVA?', '#ffffff', 540, 84); emojiPop(t, T(/^partido\?/), '🤫', W / 2 + 300, 760, 150); } });
  shot(T(/^Una$/), FE, (lt, p, t) => {
    lead.visible = false; clock(FE, t); showGest(t, T(/^Una$/) + .1, (i) => ({ mood: 'happy', armL: i % 3 === 0 ? 100 : 14 }));
    camMove(lt / 1.6, { pos: V3(0, 2.6, 6.4), look: V3(0, 1.1, -1.0), fov: 48 }, { pos: V3(0, 2.3, 5.2), look: V3(0, 1.1, -1.0), fov: 46 });
  }, { blur: 2, sfx: [[.2, 'pop', .5], [.5, 'pop', .5], [.8, 'pop', .5]], overlay: (lt, p, t) => { flash(lt, 0, .18, '255,230,80'); stamp(t, T(/^gestora/), 'UNA GESTORA', '#ffd21f', 470, 120); } });
  shot(T(/^Como$/), FE, (lt, p, t) => {
    lead.visible = false; clock(FE, t); showGest(t, -9);
    camMove(lt / 1.6, { pos: V3(-2.4, 2.2, 4.4), look: V3(0, 1.1, -1.0), fov: 46 }, { pos: V3(-1.6, 2.0, 3.6), look: V3(0, 1.1, -1.0), fov: 44 });
  }, { overlay: (lt, p, t) => { bigNum(t, T(/^doce/), 12, '#ffd21f', 640, { label: 'PERSONAS COMO MÁXIMO', size: 260 }); } });
  shot(T(/^con$/, 2), FE, (lt, p, t) => {
    lead.visible = false; clock(FE, t); showGest(t, -9, (i) => ({ armR: 60 + Math.sin(t * 5 + i) * 20 }));
    camMove(lt / 2.4, { pos: V3(2.4, 2.0, 3.6), look: V3(0, 1.1, -1.0), fov: 44 }, { pos: V3(1.6, 1.8, 3.0), look: V3(0, 1.1, -1.0), fov: 42 });
  }, { overlay: (lt, p, t) => { pill('TODAS LAS FEDERACIONES', W / 2, 520, '#c8102e', eBack(pr(t, T(/^todas/), T(/^todas/) + .25)), 58); emojiPop(t, T(/^federaciones/), '🗺️', W / 2 + 320, 720, 150); } });
  shot(T(/^Por$/), FE, (lt, p, t) => {
    lead.visible = false; clock(FE, t * 4); showGest(t, -9);
    camMove(lt / 3.2, { pos: V3(0, 3.0, 6.8), look: V3(0, 1.1, -1.0), fov: 48 }, { pos: V3(0, 2.6, 5.6), look: V3(0, 1.1, -1.0), fov: 46 });
  }, { overlay: (lt, p, t) => { pill('ESTATUTOS', W / 2, 460, '#5a3b26', eBack(pr(lt, .05, .3)), 52); bigNum(t, T(/^noventa/), 90, '#ffd21f', 760, { label: 'DÍAS', size: 260 }); stamp(t, T(/^prorrogables/), 'PRORROGABLES', '#ffffff', 1100, 84); } });

  // ===== Calendario del partido
  shot(T(/^El$/), CA, (lt, p, t) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'neutral', armL: 14, armR: 14, look: [-.6, -.3], blink: blinkAt(lt) });
    camMove(lt / 8, { pos: V3(.2, 1.7, 3.4), look: V3(-.4, 1.3, -1.6), fov: 46 }, { pos: V3(-.2, 1.6, 2.4), look: V3(-.5, 1.3, -1.6), fov: 44 });
  }, { overlay: (lt, p, t) => { dim(.15); listCard(t, T(/^El$/) + .05, [['🗳️', 'Mayo: autonómicas y municipales'], ['🏛️', 'Congreso: nuevo líder'], ['☀️', 'Antes del verano'], ['✋', 'Después, primarias']], 'EL CALENDARIO', 600, card); } });
  shot(T(/^¿Se$/), FE, (lt, p, t) => {
    hideGest(); clock(FE, t); lead.visible = true;
    lead.at(.2, 0, -.2).pose({ mood: 'neutral', armL: lt > .8 ? 70 : 14, armR: lt > .8 ? 70 : 14, look: [0, 0], blink: blinkAt(lt) });
    camMove(lt / 3.4, { pos: V3(.2, 1.4, 2.6), look: V3(.2, 1.15, -.2), fov: 38 }, { pos: V3(.2, 1.3, 1.6), look: V3(.2, 1.18, -.2), fov: 32 });
  }, { overlay: (lt, p, t) => { tag(lead, 'P. SÁNCHEZ', '#b81f26'); thought(lt, .1, 99, W / 2 + 220, 560, 150, (x, y, w, h) => txt('?', x + w / 2, y + h / 2 + 45, 200, { color: '#c8102e', stroke: 0, shadow: false })); pill('NI LO CONFIRMA', W / 2, 900, '#16141c', eBack(pr(t, T(/^confirma/), T(/^confirma/) + .25)), 48); pill('NI LO DESCARTA', W / 2, 1020, '#16141c', eBack(pr(t, T(/^descarta/), T(/^descarta/) + .25)), 48); } });
  shot(T(/^Dentro$/), FE, (lt, p, t) => {
    lead.visible = false; clock(FE, t);
    showGest(t, -9, (i) => { const side = i % 2 === 0; const on = side ? t > T(/^unos/) : t > T(/^otros/); return on ? (side ? { mood: 'angry', armR: 120 + Math.sin(t * 9 + i) * 15 } : { mood: 'happy', armL: 110, armR: 110 }) : {}; });
    camMove(lt / 4, { pos: V3(0, 2.6, 6.2), look: V3(0, 1.1, -1.0), fov: 48 }, { pos: V3(0, 2.2, 5.0), look: V3(0, 1.1, -1.0), fov: 46 });
  }, { overlay: (lt, p, t) => { pill('UNOS: PEDÍAN SU SALIDA', W / 2, 470, '#ff3b30', eBack(pr(t, T(/^unos/), T(/^unos/) + .25)), 50); pill('OTROS: DEFIENDEN SU ETAPA', W / 2, 600, '#1e8f3a', eBack(pr(t, T(/^otros/), T(/^otros/) + .25)), 50); emojiPop(t, T(/^salida/), '👋', W / 2 - 330, 760, 140); emojiPop(t, T(/^etapa/), '👍', W / 2 + 330, 760, 140); } });
  shot(T(/^¿Vuelve/), CA, (lt, p, t) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 2.2), blink: blinkAt(lt) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.2, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'VUELVE 🔁', 'CARA NUEVA 🆕', '¿QUIÉN LIDERA EL PSOE?', 520); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  SÁNCHEZ DEJA LA SECRETARÍA GENERAL  ●  UNA GESTORA DIRIGE EL PSOE  ●  CONGRESO TRAS LAS ELECCIONES DE MAYO  ●  SIGUE COMO PRESIDENTE EN FUNCIONES  ●  ', 'PSOE', 'LO QUE PASA AHORA', '#c8102e');
}
