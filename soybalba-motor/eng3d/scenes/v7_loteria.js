// v7 — Lotería de Navidad 2026: cuánto se queda Hacienda de cada premio y la probabilidad real. Estilo rápido v4.
// Datos: exentos 40.000 €/décimo, 20 % del resto (1º, 2º y 3º premio). Gordo 400.000 → 72.000 de impuesto, 328.000 netos.
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, clamp, lerp, pr, eOut, eIn, eIO, eBack, hash, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { casaSet } from '../sets3.js';
import { sorteoSet, haciendaSet, drawDecimo } from '../sets4.js';
import { pill, bigNum, stamp, dim, newsChrome, vote2, fmt } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const INSP = { body: '#7a7f8a', hair: 'grey', suit: true, tie: '#2f5fa8' };
const decimoHand = (g) => { g.save(); g.translate(0, -70); g.rotate(-.15); drawDecimo(g, 210, 105); g.restore(); };
const GREEN = '#2ecc71', RED = '#ff3b30', GOLD = '#ffd21f';
export function build(S) {
  S.fx = true;
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /Hacienda/.test(w) ? '#ff6161' : /Gordo|décimo/.test(w) ? '#ffd21f' : null;
  const SO = sorteoSet(), HA = haciendaSet(), CA = casaSet();
  const cNov = new Actor(CA, NOV), insp = new Actor(HA, INSP).at(0, 0, -2.15);
  const kids = [-1.2, 1.2].map((x, i) => new Actor(SO, { body: i ? '#e2b52b' : '#3aa6a0', hair: i ? 'blond' : 'spiky', hairColor: i ? '#e8b65a' : '#3a2a20' }, 1.25).at(x, 0, -.2));
  const posePlain = (a, lt, o = {}) => a.pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, blink: blinkAt(lt, a.root.position.x) }, o));
  const clock = (sc, t) => { const h = sc.userData.reloj.userData.h; h[1].rotation.z = -t * 2; h[0].rotation.z = -t * .2; };
  const drums = (t, sp = 1) => { SO.userData.bombo.userData.anim(t, sp); SO.userData.bomboP.userData.anim(t, sp * 1.3); };
  const singers = (lt, sing = true) => kids.forEach((k, i) => posePlain(k, lt + i, sing ? { mood: 'happy', armR: 50, talk: talkMouth(lt + i * .4) } : {}));
  const money = HA.userData.money.userData.list;
  const takeMoney = (t, t0, frac = .18) => money.forEach((b, i) => { const take = i >= money.length * (1 - frac); const q = take ? eIO(pr(t, t0 + (i % 4) * .08, t0 + .6 + (i % 4) * .08)) : 0; b.userData.base = b.userData.base || b.position.clone(); b.position.set(b.userData.base.x + q * .3, b.userData.base.y + Math.sin(q * Math.PI) * .5, b.userData.base.z - q * .9); });
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^Gordo$/), 1], [T(/^cuatrocientos/), .8], [T(/^Hacienda$/), .8], [T(/^¡Setenta/), 1.2], [T(/^nada\.$/), .6], [T(/^ciento\.$/), .9], [T(/^dos:$/), .7], [T(/^veintiocho$/, 0), 1],
    [T(/^diecisiete$/), .6], [T(/^dos$/, 2), .6], [T(/^nada!$/), .8], [T(/^probabilidad!/), 1.2], [T(/^números/), .8], [T(/^Gordo\.$/), .9], [T(/^nada,$/), .7], [T(/^reintegro/), .7]];

  // ===== GANCHO
  shot(0, SO, (lt, p, t) => {
    drums(t, 1.5); singers(lt);
    camMove(lt / 2.3, { pos: V3(-1.5, 2.4, 6.5), look: V3(-3.6, 1.9, -3), fov: 46 }, { pos: V3(-3.0, 2.2, 1.6), look: V3(-3.6, 1.8, -3), fov: 42 });
  }, { whip: false, sfx: [[0, 'rise', .7], [.6, 'ding', .7]], overlay: (lt, p, t) => { stamp(t, T(/^Gordo$/), 'EL GORDO', GOLD, 470, 150); pill('22 DE DICIEMBRE', W / 2, 640, '#c8102e', eBack(pr(t, T(/^veintidós/), T(/^veintidós/) + .25)), 56); } });
  shot(T(/^no$/, 0), CA, (lt, p, t) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: 'happy', armL: 14, armR: 150, handR: decimoHand, blink: blinkAt(lt) });
    camMove(lt / 2.6, { pos: V3(.9, 1.4, 2.6), look: V3(.3, 1.3, -.6), fov: 40 }, { pos: V3(.5, 1.35, 1.5), look: V3(.3, 1.35, -.6), fov: 34 });
  }, { overlay: (lt, p, t) => {
    bigNum(t, T(/^cuatrocientos/), 400000, GOLD, 560, { post: ' €', size: 150 });
    const q = pr(t, T(/^euros\.$/), T(/^euros\.$/) + .25); if (q > 0) { ctx.save(); ctx.strokeStyle = RED; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(140, 600); ctx.lineTo(140 + (W - 280) * q, 520); ctx.stroke(); ctx.restore(); }
    stamp(t, T(/^llevar/), 'NO', RED, 380, 130);
  } });
  shot(T(/^Hacienda$/, 0), HA, (lt, p, t) => {
    clock(HA, t); takeMoney(t, T(/^queda$/) + .1);
    posePlain(insp, lt, { legsHidden: true, mood: 'smug', armR: lerp(14, 110, eOut(pr(t, T(/^queda$/), T(/^queda$/) + .4))) });
    camMove(lt / 1.7, { pos: V3(-1.4, 1.8, 1.8), look: V3(-.2, 1.0, -1.6), fov: 42 }, { pos: V3(-.9, 1.6, 1.0), look: V3(-.2, 1.0, -1.6), fov: 38 });
  }, { sfx: [[.8, 'whoosh', .5]], overlay: (lt, p, t) => { dim(.15); pill('HACIENDA', W / 2, 470, '#c8102e', eBack(pr(lt, .05, .3)), 70); emojiPop(t, T(/^parte/), '💸', W / 2 + 320, 760, 160); } });
  shot(T(/^¿Cuánto/), HA, (lt, p, t) => {
    clock(HA, t); takeMoney(t, T(/^queda$/) + .1);
    posePlain(insp, lt, { legsHidden: true, mood: 'happy', armL: 14, armR: 110 });
    camMove(lt / 3, { pos: V3(.4, 1.5, 1.2), look: V3(-.3, 1.0, -1.4), fov: 38 }, { pos: V3(.1, 1.3, .5), look: V3(-.3, 1.0, -1.4), fov: 32 }, eOut);
  }, { blur: 2, overlay: (lt, p, t) => { stamp(t, T(/^¿Cuánto/), '¿CUÁNTO?', '#ffffff', 470, 110); bigNum(t, T(/^¡Setenta/), 72000, RED, 760, { post: ' €', size: 190, label: 'POR DÉCIMO' }); } });

  // ===== REGALITO: la cuenta
  const calc = (t, rows, title = 'LA CUENTA DEL GORDO') => card(t, rows[0][0], 999, W / 2, 600, 900, 520, title, (x, y, w, h) => {
    rows.forEach(([t0, a, b, col], i) => { const q = eBack(pr(t, t0, t0 + .25)); if (q <= 0) return; const yy = y + 70 + i * 100; ctx.save(); ctx.translate(x + 40, yy); ctx.scale(q, q); txt(a, 0, 0, 50, { align: 'left', color: INK, shadow: false, stroke: 0 }); ctx.restore(); if (b) { ctx.save(); ctx.translate(x + w - 40, yy); ctx.scale(q, q); txt(b, 0, 0, 54, { align: 'right', color: col, shadow: false, stroke: 0 }); ctx.restore(); } });
  });
  shot(T(/^Los$/), HA, (lt, p, t) => {
    clock(HA, t); posePlain(insp, lt, { legsHidden: true });
    camMove(lt / 5.3, { pos: V3(0, 2.6, 3.4), look: V3(0, 1.2, -1.6), fov: 46 }, { pos: V3(0, 2.3, 2.6), look: V3(0, 1.2, -1.6), fov: 44 });
  }, { overlay: (lt, p, t) => { dim(.25); calc(t, [[T(/^primeros/), 'Premio por décimo', '400.000 €', INK], [T(/^cuarenta/), 'Exentos', '40.000 €', '#1e8f3a'], [T(/^resto/), 'Resto', '360.000 €', INK], [T(/^veinte$/), 'Hacienda: 20 %', '', INK]]); stamp(t, T(/^ciento\.$/), '20 %', RED, 1150, 160); } });
  shot(T(/^Trescientos/), HA, (lt, p, t) => {
    clock(HA, t); takeMoney(t, T(/^setenta$/) - .3, .2); posePlain(insp, lt, { legsHidden: true, mood: 'smug', armR: 100 });
    camMove(lt / 3.2, { pos: V3(1.2, 1.9, 2.2), look: V3(-.3, 1.0, -1.6), fov: 44 }, { pos: V3(.6, 1.7, 1.5), look: V3(-.3, 1.0, -1.6), fov: 40 });
  }, { overlay: (lt, p, t) => { dim(.2); card(t, T(/^Trescientos/), 999, W / 2, 520, 900, 230, '', (x, y, w, h) => { txt('360.000 × 0,2', x + w / 2, y + 90, 72, { color: INK, shadow: false, stroke: 0 }); const q = pr(t, T(/^setenta$/), T(/^setenta$/) + .2); if (q > 0) txt('= 72.000 €', x + w / 2, y + 180, 72, { color: RED, shadow: false, stroke: 0 }); }); emojiPop(t, T(/^dos:$/), '🧮', W / 2 + 330, 840, 150); } });
  shot(T(/^Te$/), CA, (lt, p, t) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'happy', armL: 140 + Math.sin(lt * 12) * 10, armR: 140 + Math.sin(lt * 12 + 1) * 10, handR: decimoHand, blink: blinkAt(lt) });
    camMove(lt / 2, { pos: V3(.3, 1.6, 4.2), look: V3(.3, 1.3, -.6), fov: 40 }, { pos: V3(.3, 1.4, 2.4), look: V3(.3, 1.3, -.6), fov: 36 }, eOut);
  }, { blur: 2, sfx: [[.3, 'sparkle', .8]], overlay: (lt, p, t) => { pill('TE QUEDAN', W / 2, 430, '#1e8f3a', eBack(pr(lt, .05, .3)), 60); bigNum(t, T(/^trescientos$/, 0), 328000, GREEN, 620, { post: ' €', size: 160 }); emojiPop(t, T(/^mil\.$/, 1), '🤑', W / 2 + 320, 880, 170); } });

  // ===== resto de premios
  const prizes = (t) => card(t, T(/^Con$/, 0), 999, W / 2, 640, 920, 560, 'CUÁNTO PAGA CADA PREMIO', (x, y, w, h) => {
    const rows = [[T(/^segundo/), '2º · 125.000 €', '−17.000 €', RED], [T(/^tercero/), '3º · 50.000 €', '−2.000 €', RED], [T(/^cuarto/), '4º y 5º', '0 €', '#1e8f3a'], [T(/^pedrea/), 'Pedrea', '0 €', '#1e8f3a']];
    rows.forEach(([t0, a, b, col], i) => { const q = eBack(pr(t, t0, t0 + .25)); if (q <= 0) return; const yy = y + 80 + i * 110; ctx.save(); ctx.translate(x + 40, yy); ctx.scale(q, q); txt(a, 0, 0, 50, { align: 'left', color: INK, shadow: false, stroke: 0 }); ctx.restore(); const qb = eBack(pr(t, t0 + .5, t0 + .75)); if (qb > 0) { ctx.save(); ctx.translate(x + w - 40, yy); ctx.scale(qb, qb); txt(b, 0, 0, 54, { align: 'right', color: col, shadow: false, stroke: 0 }); ctx.restore(); } });
  });
  shot(T(/^Con$/, 0), SO, (lt, p, t) => {
    drums(t); singers(lt);
    camMove(lt / 5.4, { pos: V3(3.8, 2.0, 3.4), look: V3(3.8, 1.5, -3), fov: 44 }, { pos: V3(3.4, 1.8, 1.0), look: V3(3.8, 1.5, -3), fov: 40 });
  }, { overlay: (lt, p, t) => { dim(.2); prizes(t); } });
  shot(T(/^Y$/, 0), SO, (lt, p, t) => {
    drums(t, 1.4); singers(lt);
    camMove(lt / 3.5, { pos: V3(0, 2.6, 7), look: V3(0, 2, -3), fov: 50 }, { pos: V3(0, 2.2, 5), look: V3(0, 2.1, -3), fov: 48 });
  }, { sfx: [[2.3, 'ding', .7]], overlay: (lt, p, t) => { dim(.2); prizes(t); stamp(t, T(/^nada!$/), '¡SIN IMPUESTO!', GREEN, 1240, 90); emojiPop(t, T(/^nada!$/) + .1, '✅', W / 2 + 330, 1380, 140); } });

  // ===== 2º GANCHO
  shot(T(/^Pero$/), CA, (lt) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 100, handR: null, look: [.3, -.1], talk: talkMouth(lt, lt < 1.2), blink: blinkAt(lt) });
    camMove(lt / 1.9, { pos: V3(.6, 1.2, 1.5), look: V3(.3, 1.08, -.6), fov: 32 }, { pos: V3(.35, 1.15, .75), look: V3(.3, 1.1, -.6), fov: 26 });
  }, { sfx: [[0, 'bubble', .4]], overlay: (lt, p, t) => { dim(.3); emojiPop(t, T(/^duro/), '😬', W / 2 + 300, 660, 160, 1.2); } });
  shot(T(/^¡la$/), SO, (lt, p, t) => {
    drums(t, 2.2); singers(lt, false);
    const B = SO.userData.bombo.position; camMove(lt / 1.5, { pos: V3(B.x + 3, B.y + 1, B.z + 6), look: B, fov: 48 }, { pos: V3(B.x + 1.2, B.y + .3, B.z + 2.8), look: B, fov: 42 }, eOut);
  }, { blur: 3, sfx: [[0, 'rise', .6]], overlay: (lt, p, t) => { flash(lt, 0, .22); if (lt < 1) speedLines(lt, .6 * (1 - lt)); stamp(t, T(/^probabilidad!/), 'LA PROBABILIDAD', GOLD, 520, 104); } });
  shot(T(/^Hay$/), SO, (lt, p, t) => {
    drums(t, 1.2); singers(lt, false);
    const B = SO.userData.bombo.position; camMove(lt / 1.4, { pos: V3(B.x + .9, B.y + .2, B.z + 2.4), look: B, fov: 42 }, { pos: V3(B.x + .4, B.y, B.z + 2.0), look: B, fov: 38 });
  }, { overlay: (lt, p, t) => { bigNum(t, T(/^cien$/, 0), 100000, '#ffffff', 640, { size: 200, label: 'NÚMEROS' }); } });
  shot(T(/^Con$/, 2), SO, (lt, p, t) => {
    drums(t); singers(lt, false);
    camMove(lt / 4, { pos: V3(0, 3, 8), look: V3(0, 3.6, -4.4), fov: 50 }, { pos: V3(0, 3.6, 4), look: V3(0, 3.9, -4.4), fov: 46 });
  }, { overlay: (lt, p, t) => {
    dim(.72); const q = pr(lt, .1, 1.4), N = 1500, cols = 30; const hl = 977;
    for (let i = 0; i < N * q; i++) { const x = 90 + (i % cols) * 30, y = 420 + Math.floor(i / cols) * 17; ctx.fillStyle = i === hl ? GOLD : 'rgba(255,255,255,.35)'; ctx.fillRect(x, y, i === hl ? 16 : 10, i === hl ? 16 : 10); }
    const [hx, hy] = [90 + (hl % cols) * 30 + 8, 420 + Math.floor(hl / cols) * 17 + 8]; if (q >= 1) { ctx.strokeStyle = GOLD; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(hx, hy, 34 + Math.sin(lt * 8) * 4, 0, 7); ctx.stroke(); }
    stamp(t, T(/^posibilidad/), '1 ENTRE 100.000', GOLD, 340, 96);
  } });
  shot(T(/^Lo$/), CA, (lt, p, t) => {
    CA.userData.lamp.intensity = 2.5;
    cNov.at(.3, 0, -.6).pose({ mood: 'sad', armL: 14, armR: 14, look: [-.4, -.4], blink: blinkAt(lt) });
    camMove(lt / 1.9, { pos: V3(-.4, 1.5, 2.0), look: V3(.3, 1.0, -.6), fov: 38 }, { pos: V3(-.1, 1.4, 1.2), look: V3(.3, 1.05, -.6), fov: 32 });
  }, { sfx: [[.8, 'wahwah', .5]], overlay: (lt, p, t) => { stamp(t, T(/^probable$/), 'LO MÁS PROBABLE…', '#ffffff', 470, 80); stamp(t, T(/^nada,$/), 'NO GANAR NADA', RED, 620, 100); } });
  shot(T(/^y$/, 3), CA, (lt, p, t) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'happy', armL: 14, armR: 150, handR: decimoHand, blink: blinkAt(lt) });
    camMove(lt / 5.3, { pos: V3(1.2, 1.6, 3.0), look: V3(.4, 1.3, -.6), fov: 42 }, { pos: V3(.9, 1.5, 2.2), look: V3(.4, 1.3, -.6), fov: 40 });
  }, { overlay: (lt, p, t) => {
    card(t, T(/^reintegro/), 999, W / 2, 600, 900, 470, 'EL REINTEGRO', (x, y, w, h) => { txt('Recuperas tus 20 €', x + w / 2, y + 60, 52, { color: INK, shadow: false, stroke: 0 }); for (let i = 0; i < 10; i++) { const q = eBack(pr(t, T(/^una$/, 2) + i * .05, T(/^una$/, 1) + .25 + i * .05)); if (q <= 0) continue; ctx.save(); ctx.translate(x + 90 + (i % 5) * 168, y + 150 + Math.floor(i / 5) * 110); ctx.scale(q * .6, q * .6); ctx.globalAlpha = i === 3 ? 1 : .35; drawDecimo(ctx, 240, 120, i === 3 ? '✔' : ''); ctx.restore(); } ctx.globalAlpha = 1; });
    stamp(t, T(/^diez$/), '1 DE CADA 10', GOLD, 960, 96);
  } });
  shot(T(/^¿Qué$/), CA, (lt, p, t) => {
    CA.userData.lamp.intensity = 4;
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 2.2), blink: blinkAt(lt) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'CASA 🏠', 'VIAJAR ✈️', '¿QUÉ HARÍAS CON 328.000 €?'); emojiPop(t, T(/^comentarios/), '💬', W / 2 - 330, 880, 150); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('LOTERÍA DE NAVIDAD  ●  SORTEO EL 22 DE DICIEMBRE  ●  EL GORDO: 400.000 € POR DÉCIMO  ●  HACIENDA: 20 % DESDE 40.000 €  ●  ', '22-D', 'LO QUE PASA AHORA', '#b5152a');
}
