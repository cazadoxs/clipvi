// v5 — Puigdemont vuelve a Cataluña (12-dic-2026). Estilo rápido v4. Neutral: hechos + posición de cada parte.
// Personaje genérico (sin caricatura), siempre el mismo traje azul y la misma maleta.
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, clamp, lerp, pr, eOut, eIn, eIO, eBack, hash, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, casaSet, COL, OTRO } from '../sets3.js';
import { aeropuertoSet, parlamentSet, puebloSet, tribunalSet, maleta } from '../sets4.js';
import { pill, tag, bigNum, stamp, dim, newsChrome, vote2 } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const PG = { body: '#2f4f7a', hair: 'flat', hairColor: '#2a2a2a', suit: true, tie: '#16141c' };
const JUDGE = { body: '#26242e', hair: 'grey', suit: true, tie: '#7a1020' };
const CROWD = ['#3aa6a0', '#8a5cc2', '#e2b52b', '#d96b6b', '#5f8fd9', '#7fbf5a', '#c98a4a', '#b0b0c0'].map((b, i) => ({ body: b, hair: ['flat', 'spiky', 'blond', 'grey'][i % 4], hairColor: ['#3a2a20', '#1d1a24', '#e8b65a', '#888'][i % 4] }));
const suitcaseHand = (g) => { g.fillStyle = '#c8102e'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-45, 0, 90, 120, 12); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-20, 0); g.lineTo(-20, -18); g.lineTo(20, -18); g.lineTo(20, 0); g.stroke(); };
const docHand = (txtS, col = '#e0141b') => (g) => { g.save(); g.rotate(-.15); g.fillStyle = '#fffdf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-55, -150, 110, 145); g.strokeRect(-55, -150, 110, 145); g.lineWidth = 4; g.strokeStyle = '#9a9aa6'; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-40, -128 + i * 18); g.lineTo(40, -128 + i * 18); g.stroke(); } g.fillStyle = col; g.font = '22px Lilita'; g.textAlign = 'center'; g.fillText(txtS, 0, -22); g.restore(); };
function pressFlashes(t, n = 7, a = 1) { for (let i = 0; i < n; i++) { const ph = (t * 1.7 + hash(i) * 5) % 1; if (ph > .12) continue; const x = 80 + hash(i * 3 + Math.floor(t * 1.7)) * (W - 160), y = 300 + hash(i * 7 + Math.floor(t * 1.7)) * 900; const g = ctx.createRadialGradient(x, y, 0, x, y, 120); g.addColorStop(0, `rgba(255,255,255,${(1 - ph / .12) * .9 * a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - 120, y - 120, 240, 240); } }

export function build(S) {
  S.fx = true;
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^PP$/.test(w) ? '#6fb0ff' : /^PSOE$/.test(w) ? '#ff6161' : /^Vox$/.test(w) ? '#8ee05a' : /Puigdemont|amnistía/.test(w) ? '#ffd21f' : null;
  const AE = aeropuertoSet(), PA = parlamentSet(), PU = puebloSet(), TC = tribunalSet('TRIBUNAL CONSTITUCIONAL'), TS = tribunalSet('TRIBUNAL SUPREMO'), CO = congresoSet(), CA = casaSet();
  const aNov = new Actor(AE, NOV), aPG = new Actor(AE, PG), cNov = new Actor(CA, NOV);
  const pPG = new Actor(PA, PG), uPG = new Actor(PU, PG);
  const aCrowd = CROWD.slice(0, 6).map((st, i) => new Actor(AE, st).at(i < 3 ? -4.2 + i * .7 : 2.6 + (i - 3) * .7, 0, .35 + (i % 2) * .3));
  const pCrowd = CROWD.map((st, i) => new Actor(PA, st).at((i % 2 ? 1 : -1) * (2.2 + (i >> 1) % 2 * .8), 0, 3.2 - (i >> 1) * 1.6));
  const sCrowd = CROWD.map((st, i) => new Actor(PA, st).at(4.6 + (i % 4) * 1.2, 0, 5.4 + (i >> 2) * .9));
  const jTC = [-1.2, 0, 1.2].map(x => new Actor(TC, JUDGE).at(x, 0, -2.15)), jTS = [-1.2, 0, 1.2].map(x => new Actor(TS, JUDGE).at(x, 0, -2.15));
  const posePlain = (a, lt, o = {}) => a.pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, blink: blinkAt(lt, a.root.position.x) }, o));
  const clap = (list, lt, on = true) => list.forEach((a, i) => posePlain(a, lt + i * .3, on ? { mood: 'happy', armL: 95 + Math.sin(lt * 14 + i) * 25, armR: 95 + Math.sin(lt * 14 + i + 1) * 25 } : {}));
  const clock = (sc, t) => { const h = sc.userData.reloj.userData.h; h[1].rotation.z = -t * 2; h[0].rotation.z = -t * .2; };
  const PL = AE.userData.avion;
  const landing = (t) => { const q = eOut(pr(t, -.2, 2.4)); PL.position.set(lerp(-14, 4, q), lerp(4.5, 1.05, eOut(pr(t, -.2, 1.9))), -16); PL.rotation.z = lerp(-.12, 0, q); };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^aterrizado/), .8], [T(/^nueve$/), .9], [T(/^turista/), .7], [T(/^¡Carles/), 1.2], [T(/^detención!/), 1], [T(/^prohibido/), .9], [T(/^Bélgica/), .8], [T(/^amnistía\./), 1],
    [T(/^avaló/), .9], [T(/^levantó/), .8], [T(/^aplicó/), .9], [T(/^¡le$/), 1.2], [T(/^oficial/), .7], [T(/^exilio/), .6], [T(/^opusieron/), .7], [T(/^aprobó/), .7], [T(/^aclarado/), .8], [T(/^error/), .8]];

  // ===== GANCHO: un avión aterriza
  shot(0, AE, (lt, p, t) => {
    landing(t); for (const a of aCrowd) posePlain(a, lt); aPG.visible = false;
    aNov.at(-.9, 0, 1.6).pose({ mood: lt > 1.3 ? 'shock' : 'neutral', armL: 14, armR: lt > 1.3 ? 120 : 14, look: [.4, -.3], blink: blinkAt(lt) });
    camMove(lt / 2.4, { pos: V3(-2.6, 1.5, 4.6), look: V3(1, 2.2, -10), fov: 46 }, { pos: V3(-1.6, 1.45, 3.4), look: V3(2.5, 1.6, -12), fov: 40 });
  }, { whip: false, sfx: [[0, 'rise', .7], [1.6, 'thud', .6]], overlay: (lt, p, t) => { stamp(t, .25, 'HOY', '#ffd21f', 470, 170); emojiPop(t, T(/^aterrizado/), '✈️', W / 2 + 300, 700, 170); } });
  shot(T(/^llevaba/), AE, (lt, p, t) => {
    landing(t); aPG.visible = false;
    camMove(lt / 2.4, { pos: V3(-3.6, 2.4, -1.2), look: V3(-5.7, 2.6, -4.85), fov: 42 }, { pos: V3(-4.9, 2.6, -2.6), look: V3(-5.7, 2.7, -4.85), fov: 40 });
  }, { blur: 2, overlay: (lt, p, t) => { bigNum(t, T(/^nueve$/), 9, '#ffd21f', 780, { label: 'AÑOS SIN VOLVER', size: 300 }); } });
  shot(T(/^Y$/, 0), AE, (lt, p, t) => {
    landing(t + 3); aPG.visible = false; for (const a of aCrowd) posePlain(a, lt, { look: [.5, 0] });
    aNov.at(-.9, 0, 1.6).pose({ mood: 'smug', armL: 14, armR: 14, talk: talkMouth(lt, lt < 1.6), look: [0, 0], blink: blinkAt(lt) });
    camMove(lt / 1.85, { pos: V3(-.5, 1.35, 3.4), look: V3(-.9, 1.15, 1.6), fov: 36 }, { pos: V3(-.8, 1.25, 2.6), look: V3(-.9, 1.12, 1.6), fov: 30 });
  }, { sfx: [[.1, 'bubble', .4]], overlay: (lt, p, t) => { stamp(t, T(/^turista/), 'NO ES UN TURISTA', '#ffffff', 520, 84); emojiPop(t, T(/^turista/) + .15, '🧳', W / 2 + 300, 720, 150); } });
  shot(T(/^¡Carles/), AE, (lt, p, t) => {
    landing(t + 6); aPG.visible = true; clap(aCrowd, lt);
    const q = pr(lt, 0, 2.2); aPG.at(lerp(5.5, 1.2, q), 0, -2.3).pose({ mood: 'happy', walk: lt * 1.8, armL: 14, armR: 40, handR: suitcaseHand, blink: blinkAt(lt) });
    const P = aPG.root.position; camMove(lt / 2.2, { pos: V3(P.x - 1.2, 1.5, 2.4), look: V3(P.x, 1.1, -2.3), fov: 40 }, { pos: V3(P.x - .6, 1.35, 1.2), look: V3(P.x, 1.15, -2.3), fov: 34 });
  }, { blur: 3, sfx: [[0, 'click', .6], [.3, 'click', .6], [.6, 'click', .5], [1.0, 'click', .5]], overlay: (lt, p, t) => { flash(lt, 0, .2); pressFlashes(t, 8); tag(aPG, 'C. PUIGDEMONT', '#2f4f7a'); stamp(t, T(/^vuelto/), 'HA VUELTO', '#ffd21f', 470, 120); emojiPop(t, T(/^Cataluña/), '📍', W / 2 - 320, 760, 150); } });
  shot(T(/^sin$/, 1), AE, (lt, p, t) => {
    landing(t + 9); clap(aCrowd, lt); aPG.at(1.2, 0, -2.3).pose({ mood: 'happy', armL: 14, armR: 40, handR: suitcaseHand, blink: blinkAt(lt) });
    camMove(lt / 1.6, { pos: V3(1.0, 1.4, -.6), look: V3(1.2, 1.25, -2.3), fov: 40 }, { pos: V3(1.1, 1.35, -1.1), look: V3(1.2, 1.3, -2.3), fov: 34 });
  }, { overlay: (lt, p, t) => { pressFlashes(t, 5, .7); card(t, T(/^orden$/), 999, W / 2, 560, 840, 250, 'ORDEN DE DETENCIÓN', (x, y, w, h, l) => { txt('NINGUNA', x + w / 2, y + h / 2 + 20, 90, { color: '#1e8f3a', shadow: false, stroke: 0 }); }); emojiPop(t, T(/^detención!/), '✅', W / 2 + 330, 820, 150); } });

  // ===== REGALITO / CONTEXTO: por qué se fue
  shot(T(/^¿Por$/), PA, (lt, p, t) => {
    PA.userData.life(t); pPG.visible = false; clap(pCrowd, lt, false); sCrowd.forEach(a => a.visible = false);
    camMove(lt / 2, { pos: V3(0, 3.5, 16), look: V3(0, 4, -9), fov: 50 }, { pos: V3(0, 2.6, 11), look: V3(0, 4.2, -9), fov: 48 });
  }, { sfx: [[.2, 'rise', .5]], overlay: (lt, p, t) => { ctx.fillStyle = 'rgba(80,60,30,.25)'; ctx.fillRect(0, 0, W, H); pill('¿POR QUÉ SE FUE?', W / 2, 470, '#5a3b26', eBack(pr(lt, 0, .25)), 60); bigNum(t, T(/^dos$/), 2017, '#ffd21f', 820, { from: 2026, size: 240, raw: true }); } });
  shot(T(/^tras$/), TC, (lt, p, t) => {
    jTC.forEach((j, i) => posePlain(j, lt + i, { legsHidden: true, mood: 'tired' })); clock(TC, t);
    const bang = pr(t, T(/^prohibido/), T(/^prohibido/) + .2); TC.userData.gavel.rotation.x = -Math.sin(bang * Math.PI) * .9;
    camMove(lt / 2.4, { pos: V3(-.6, 2.0, 2.8), look: V3(0, 1.5, -2), fov: 46 }, { pos: V3(.2, 1.6, 1.6), look: V3(.4, 1.2, -1.6), fov: 40 });
  }, { overlay: (lt, p, t) => { pill('REFERÉNDUM 1-O', W / 2, 470, '#5a3b26', eBack(pr(t, T(/^referéndum/), T(/^referéndum/) + .25)), 60); stamp(t, T(/^prohibido/), 'PROHIBIDO POR EL TC', '#ff3b30', 640, 84); emojiPop(t, T(/^referéndum/) + .1, '🗳️', W / 2 + 320, 820, 150); } });
  shot(T(/^y$/, 1), PA, (lt, p, t) => {
    PA.userData.life(t); pPG.visible = false; clap(pCrowd, lt, false); sCrowd.forEach(a => a.visible = false);
    camMove(lt / 1.8, { pos: V3(-3, 2, 4), look: V3(0, 5.5, -7), fov: 46 }, { pos: V3(-1.5, 1.6, 1.5), look: V3(0, 6.4, -7), fov: 42 });
  }, { blur: 2, overlay: (lt, p, t) => { pill('DECLARACIÓN DE INDEPENDENCIA', W / 2, 520, '#16141c', eBack(pr(lt, .1, .35)), 48); emojiPop(t, T(/^independencia/), '📜', W / 2 - 320, 760, 150); } });
  shot(T(/^se$/, 1), AE, (lt, p, t) => {
    aPG.visible = false; for (const a of aCrowd) a.visible = false; aNov.visible = false;
    const q = eIn(pr(lt, .1, 2.2)); PL.position.set(lerp(-6, 40, q), lerp(1.05, 14, eIn(pr(lt, .6, 2.2))), -16); PL.rotation.z = lerp(0, .22, pr(lt, .5, 1));
    camMove(lt / 2.2, { pos: V3(0, 1.7, 5), look: V3(4, 3, -16), fov: 50 }, { pos: V3(.5, 1.6, 4), look: V3(12, 7, -16), fov: 50 });
  }, { sfx: [[.2, 'whoosh', .7]], overlay: (lt, p, t) => { pill('2017 → BÉLGICA', W / 2, 480, '#1d4f91', eBack(pr(lt, .05, .3)), 64); emojiPop(t, T(/^Bélgica/), '🇧🇪', W / 2 + 320, 700, 160); stamp(t, T(/^juzgado/), 'PARA NO SER JUZGADO', '#ffd21f', 1150, 76); } });
  shot(T(/^¿Y$/), CA, (lt, p, t) => {
    cNov.at(.3, 0, -.6).pose({ mood: lt > 1.2 ? 'shock' : 'neutral', armL: 14, armR: lt > 1.2 ? 130 : 60, look: [.2, -.2], talk: talkMouth(lt, lt < .8), blink: blinkAt(lt) });
    camMove(lt / 2.8, { pos: V3(.9, 1.4, 2.6), look: V3(.3, 1.1, -.6), fov: 38 }, { pos: V3(.4, 1.2, 1.1), look: V3(.3, 1.12, -.6), fov: 30 }, eOut);
  }, { overlay: (lt, p, t) => { pill('¿Y POR QUÉ AHORA?', W / 2, 470, '#5a3b26', eBack(pr(lt, 0, .25)), 58); stamp(t, T(/^amnistía\./), 'LEY DE AMNISTÍA', '#ffd21f', 640, 110); emojiPop(t, T(/^amnistía\./) + .1, '📜', W / 2 + 320, 820, 160); } });

  // ===== INFO: los pasos judiciales
  shot(T(/^En$/, 1), TC, (lt, p, t) => {
    jTC.forEach((j, i) => posePlain(j, lt + i, { legsHidden: true, armR: i === 1 ? 60 + Math.sin(lt * 5) * 8 : 14, talk: i === 1 ? talkMouth(lt) : 0 })); clock(TC, t);
    const bang = pr(t, T(/^avaló/), T(/^avaló/) + .2); TC.userData.gavel.rotation.x = -Math.sin(bang * Math.PI) * .9;
    camMove(lt / 4.2, { pos: V3(1.4, 1.7, 2.6), look: V3(0, 1.3, -2), fov: 44 }, { pos: V3(.4, 1.4, 1.3), look: V3(.3, 1.15, -1.6), fov: 36 });
  }, { overlay: (lt, p, t) => {
    pill('OCTUBRE · TRIBUNAL CONSTITUCIONAL', W / 2, 470, '#5a3b26', eBack(pr(lt, .05, .3)), 44);
    stamp(t, T(/^avaló/), 'AVALA LA AMNISTÍA', '#2ecc71', 620, 84); stamp(t, T(/^malversación/), '+ MALVERSACIÓN', '#ffd21f', 760, 84); emojiPop(t, T(/^avaló/) + .1, '⚖️', W / 2 + 330, 900, 150);
  } });
  shot(T(/^El$/, 0), TS, (lt, p, t) => {
    jTS.forEach((j, i) => posePlain(j, lt + i, { legsHidden: true, armR: i === 0 ? lerp(14, 150, eOut(pr(t, T(/^levantó/), T(/^levantó/) + .3))) : 14, handR: i === 0 ? docHand('ORDEN') : null })); clock(TS, t);
    camMove(lt / 2.4, { pos: V3(-1.9, 1.6, 1.8), look: V3(-1.2, 1.4, -2.15), fov: 40 }, { pos: V3(-1.4, 1.5, .9), look: V3(-1.2, 1.5, -2.15), fov: 34 });
  }, { overlay: (lt, p, t) => { tag(jTS[0], 'JUEZ LLARENA', '#26242e', 1, 1.9); stamp(t, T(/^levantó/) + .1, 'ORDEN RETIRADA', '#2ecc71', 560, 96); emojiPop(t, T(/^detención,/), '🔓', W / 2 + 320, 760, 150); } });
  shot(T(/^y$/, 2), TS, (lt, p, t) => {
    jTS.forEach((j, i) => posePlain(j, lt + i, { legsHidden: true })); clock(TS, t);
    const bang = pr(t, T(/^aplicó/), T(/^aplicó/) + .2); TS.userData.gavel.rotation.x = -Math.sin(bang * Math.PI) * .9;
    const G = TS.userData.gavel.position; camMove(lt / 2.2, { pos: V3(G.x + 1.4, 1.6, G.z + 1.8), look: V3(G.x, 1.0, G.z), fov: 40 }, { pos: V3(G.x + .5, 1.3, G.z + .8), look: V3(G.x, .95, G.z), fov: 34 });
  }, { blur: 2, overlay: (lt, p, t) => { pill('TRIBUNAL SUPREMO', W / 2, 470, '#5a3b26', eBack(pr(lt, .05, .3)), 56); stamp(t, T(/^aplicó/), 'AMNISTÍA APLICADA', '#ffd21f', 640, 92); emojiPop(t, T(/^aplicó/) + .1, '🔨', W / 2 - 320, 820, 160); } });

  // ===== 2º GANCHO
  shot(T(/^Pero$/), CA, (lt) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 100, look: [.3, -.1], talk: talkMouth(lt, lt < 1.2), blink: blinkAt(lt) });
    camMove(lt / 1.4, { pos: V3(.6, 1.2, 1.5), look: V3(.3, 1.08, -.6), fov: 32 }, { pos: V3(.35, 1.15, .75), look: V3(.3, 1.1, -.6), fov: 26 });
  }, { sfx: [[0, 'bubble', .4]], overlay: (lt, p, t) => { dim(.3); emojiPop(t, T(/^fuerte/), '👀', W / 2 + 300, 660, 160, 1.2); } });
  shot(T(/^¡le$/), PA, (lt, p, t) => {
    PA.userData.life(t); sCrowd.forEach(a => a.visible = false); pCrowd.forEach(a => a.visible = true); clap(pCrowd, lt); pPG.visible = true;
    const q = pr(lt, 0, 3.0); pPG.at(0, 0, lerp(3.6, -3.6, q)).pose({ mood: 'happy', walk: lt * 1.8, armL: 14, armR: 90 + Math.sin(lt * 6) * 15, blink: blinkAt(lt) });
    camMove(lt / 3, { pos: V3(0, 1.6, 7.5), look: V3(0, 1.4, 0), fov: 44 }, { pos: V3(1.2, 2.0, 1.5), look: V3(0, 2.4, -6.5), fov: 48 });
  }, { blur: 3, sfx: [[0, 'rise', .6], [.4, 'sparkle', .6]], overlay: (lt, p, t) => { flash(lt, 0, .22); if (lt < 1) speedLines(lt, .5 * (1 - lt)); pressFlashes(t, 6, .6); tag(pPG, 'C. PUIGDEMONT', '#2f4f7a'); stamp(t, T(/^Parlament/), 'PARLAMENT', '#ffd21f', 470, 110); stamp(t, T(/^recibimiento/), 'RECIBIMIENTO OFICIAL', '#ffffff', 620, 76); emojiPop(t, T(/^oficial/), '🏛️', W / 2 + 320, 800, 160); } });
  shot(T(/^Después,/), PA, (lt, p, t) => {
    PA.userData.life(t); pCrowd.forEach(a => a.visible = false); sCrowd.forEach(a => a.visible = true); clap(sCrowd, lt, lt % 2 < 1.2); pPG.visible = true;
    const ST = PA.userData.stage.position; pPG.at(ST.x + .15, .6, ST.z + .1).pose({ mood: 'happy', armL: 14, armR: 70 + Math.sin(lt * 5) * 10, talk: talkMouth(lt), blink: blinkAt(lt) });
    camMove(lt / 2.2, { pos: V3(ST.x - 4, 2.6, ST.z + 9), look: V3(ST.x, 1.5, ST.z), fov: 44 }, { pos: V3(ST.x - 2, 2.2, ST.z + 6.5), look: V3(ST.x, 1.8, ST.z), fov: 40 });
  }, { overlay: (lt, p, t) => { pill('ACTO EN LA CIUTADELLA', W / 2, 480, '#1d4f91', eBack(pr(t, T(/^acto/), T(/^acto/) + .25)), 54); emojiPop(t, T(/^acto/) + .2, '🎤', W / 2 + 320, 700, 150); } });
  shot(T(/^y$/, 3), PU, (lt, p, t) => {
    uPG.at(lerp(-1.5, .8, pr(lt, 0, 2.2)), 0, -2).pose({ mood: 'happy', walk: lt * 1.8, armL: 14, armR: 14, blink: blinkAt(lt) });
    camMove(lt / 2.2, { pos: V3(-3, 2.6, 7), look: V3(0, 2.5, -6), fov: 48 }, { pos: V3(-1, 1.8, 4.5), look: V3(0, 1.6, -3), fov: 44 });
  }, { sfx: [[.1, 'ding', .5]], overlay: (lt, p, t) => { pill('AMER, SU PUEBLO', W / 2, 480, '#1c6b40', eBack(pr(t, T(/^Amer/), T(/^Amer/) + .25)), 60); emojiPop(t, T(/^pueblo/), '🏡', W / 2 + 320, 700, 150); } });

  // ===== QUÉ DICE CADA UNO
  shot(T(/^Para$/), PA, (lt, p, t) => {
    PA.userData.life(t); sCrowd.forEach(a => a.visible = false); pCrowd.forEach(a => a.visible = true); clap(pCrowd, lt); pPG.visible = false;
    camMove(lt / 2.6, { pos: V3(-4.5, 1.4, 6), look: V3(-2.4, 1.1, 1.5), fov: 44 }, { pos: V3(-3.4, 1.3, 4.6), look: V3(-2.4, 1.2, 1.5), fov: 40 });
  }, { overlay: (lt, p, t) => { pill('INDEPENDENTISMO', W / 2, 470, '#6b6b80', eBack(pr(lt, .05, .3)), 56); stamp(t, T(/^fin$/), '«FIN DE UN EXILIO»', '#ffd21f', 620, 88); emojiPop(t, T(/^exilio/), '🎉', W / 2 + 320, 800, 150); } });
  const C = CO.userData.centers, seats = CO.userData.setSeats;
  shot(T(/^PP$/), CO, (lt, p, t) => {
    seats({ hi: ['PP', 'VOX'] });
    camMove(lt / 3.1, { pos: V3(6, 9, 14), look: V3(3, 1.0, -2), fov: 58 }, { pos: V3(4, 7, 11.5), look: V3(3, 1.0, -2), fov: 56 });
  }, { overlay: (lt, p, t) => { pill('PP', W / 2 - 150, 470, COL.PP, eBack(pr(lt, .05, .3)), 64); pill('VOX', W / 2 + 150, 470, COL.VOX, eBack(pr(lt, .25, .5)), 64); stamp(t, T(/^opusieron/), 'EN CONTRA DESDE EL INICIO', '#ffffff', 640, 70); emojiPop(t, T(/^opusieron/) + .1, '👎', W / 2 + 320, 820, 150); } });
  shot(T(/^Y$/, 1), CO, (lt, p, t) => {
    seats({ hi: ['PSOE', 'FA', 'ERC', 'BILDU', 'PNV', 'JUNTS', 'BNG'] });
    camMove(lt / 4.4, { pos: V3(-6, 9, 14), look: V3(-3, 1.0, -2), fov: 58 }, { pos: V3(-4, 7, 11.5), look: V3(-3, 1.0, -2), fov: 56 });
  }, { overlay: (lt, p, t) => { pill('PSOE + SOCIOS', W / 2, 470, COL.PSOE, eBack(pr(lt, .05, .3)), 60); stamp(t, T(/^aprobó/), 'LA APROBARON', '#ffffff', 620, 80); stamp(t, T(/^convivencia/), '«VÍA PARA LA CONVIVENCIA»', '#ffd21f', 760, 64); emojiPop(t, T(/^aprobó/) + .1, '👍', W / 2 + 320, 900, 150); } });
  shot(T(/^¿Seguirá/), PA, (lt, p, t) => {
    PA.userData.life(t); pCrowd.forEach(a => a.visible = false); sCrowd.forEach(a => a.visible = false); pPG.visible = true;
    pPG.at(0, 0, -3.6).pose({ mood: 'neutral', armL: 14, armR: 14, look: [.5, -.3], blink: blinkAt(lt) });
    camMove(lt / 4.1, { pos: V3(1.4, 1.5, -1.2), look: V3(0, 1.2, -3.6), fov: 40 }, { pos: V3(.8, 1.35, -2.2), look: V3(0, 1.25, -3.6), fov: 34 });
  }, { sfx: [[.1, 'pop', .6]], overlay: (lt, p, t) => {
    thought(lt, .1, 99, W / 2 + 230, 640, 160, (x, y, w, h) => { txt('?', x + w / 2, y + h / 2 + 50, 200, { color: '#5a3b26', stroke: 0, shadow: false }); });
    pill('¿LÍDER DE JUNTS?', W / 2, 430, '#16141c', eBack(pr(t, T(/^¿Seguirá/), T(/^¿Seguirá/) + .25)), 52);
    pill('¿Y SU ESCAÑO?', W / 2, 560, '#16141c', eBack(pr(t, T(/^¿Mantendrá/), T(/^¿Mantendrá/) + .25)), 52);
    stamp(t, T(/^Aún$/), 'AÚN NO LO HA ACLARADO', '#ffd21f', 1180, 70);
  } });
  // ===== CIERRE: te toca a ti
  shot(T(/^¿Tú$/), CA, (lt, p, t) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 2.4), blink: blinkAt(lt) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'PASAR PÁGINA', 'ERROR', '¿TÚ QUÉ OPINAS?'); emojiPop(t, T(/^comentarios/), '💬', W / 2 - 330, 880, 150); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('ÚLTIMA HORA  ●  PUIGDEMONT VUELVE A CATALUÑA  ●  SIN ORDEN DE DETENCIÓN  ●  RECIBIMIENTO EN EL PARLAMENT  ●  ACTO EN LA CIUTADELLA  ●  ', 'AMNISTÍA');
}
