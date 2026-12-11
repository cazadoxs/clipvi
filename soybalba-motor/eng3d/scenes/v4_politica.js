// Vídeo 4 (versión rápida del de política): voz x1.12, cortes cada ~1,5 s, edición "pro" (punch-in, transiciones,
// golpes, subtítulos palabra a palabra), rótulo de noticias, números que cuentan, emojis, más vida en los decorados.
// Mismos decorados y objetos que v3 (consistencia). Datos provisionales a 11-dic-2026; tono neutral.
import { THREE, S, V3, Actor, camLook, camMove, shake, project, wordT, clamp, lerp, pr, eOut, eIn, eIO, eBack, hash, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { congresoSet, colegioSet, juntaSet, globeSet, casaSet, COL, OTRO } from '../sets3.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const REP = (body) => ({ body, hair: 'flat', hairColor: '#3a2a20', suit: true, tie: '#16141c' });
const JUDGE = { body: '#26242e', hair: 'grey', suit: true, tie: '#7a1020' };
const VOTERS = [{ body: '#3aa6a0', hair: 'blond', hairColor: '#e8b65a' }, { body: '#8a5cc2', hair: 'spiky', hairColor: '#4a2a1a' }, { body: '#e2b52b', hair: 'grey' }];

const envHand = (g) => { g.fillStyle = '#fbfaf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-55, -70, 110, 76); g.strokeRect(-55, -70, 110, 76); g.beginPath(); g.moveTo(-55, -70); g.lineTo(0, -30); g.lineTo(55, -70); g.stroke(); };
const docHand = (g) => { g.save(); g.rotate(-.15); g.fillStyle = '#fffdf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-50, -140, 100, 135); g.strokeRect(-50, -140, 100, 135); g.lineWidth = 4; g.strokeStyle = '#9a9aa6'; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-36, -118 + i * 18); g.lineTo(36, -118 + i * 18); g.stroke(); } g.fillStyle = '#e0141b'; g.font = '24px Lilita'; g.textAlign = 'center'; g.fillText('RECURSO', 0, -22); g.restore(); };
const lupaHand = (g) => { g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 0); g.lineTo(-30, -60); g.stroke(); g.fillStyle = 'rgba(190,225,255,.6)'; g.lineWidth = 12; g.beginPath(); g.arc(-48, -100, 46, 0, 7); g.fill(); g.stroke(); };
const passHand = (g) => { g.save(); g.rotate(-.2); g.fillStyle = '#2f5fa8'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-60, -110, 120, 80, 12); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(-40, -95, 50, 30); g.fillStyle = '#ffd21f'; g.beginPath(); g.arc(30, -55, 12, 0, 7); g.fill(); g.restore(); };

function pill(s, x, y, bg, q = 1, size = 52, fg = '#ffffff') {
  if (q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.font = `${size}px Lilita`; const w = ctx.measureText(s).width + size * 1.1, h = size * 1.6;
  ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  txt(s, 0, 4, size, { color: fg, stroke: 0, shadow: false, font: 'Lilita', weight: 400 }); ctx.restore();
}
function tag(actor, s, bg, q = 1) { const p = actor.root.position; const [x, y] = project(V3(p.x, p.y + 1.62, p.z)); pill(s, x, y - 30, bg, q, 40); }
function bigNum(t, t0, n, col, y = 820, label = '') { // número que cuenta hacia arriba con rebote
  const q = eBack(pr(t, t0, t0 + .25)); if (q <= 0) return; const v = Math.round(n * eOut(pr(t, t0, t0 + .7)));
  ctx.save(); ctx.translate(W / 2, y); ctx.scale(q, q); ctx.rotate(-.04); txt(String(v), 0, 0, 260, { color: col, stroke: 28, weight: 900 }); if (label) txt(label, 0, 150, 70, { color: '#fff', stroke: 14, weight: 900 }); ctx.restore();
}
function stamp(t, t0, s, col = '#ff3b30', y = 560, size = 86) { const q = eBack(pr(t, t0, t0 + .22)); if (q <= 0) return; ctx.save(); ctx.translate(W / 2, y); ctx.rotate(-.07); ctx.scale(q * (1 + .4 * (1 - q)), q * (1 + .4 * (1 - q))); txt(s, 0, 0, size, { color: col, stroke: 18, weight: 900 }); ctx.restore(); }
function majBar(t, t0, segs, verdict, good) {
  const q = eBack(pr(t, t0, t0 + .3)); if (q <= 0) return;
  const X = 90, Y = 560, Wd = 900, Hh = 80; ctx.save(); ctx.translate(W / 2, Y); ctx.scale(q, q); ctx.translate(-W / 2, -Y);
  ctx.fillStyle = 'rgba(244,239,226,.96)'; ctx.beginPath(); ctx.roundRect(X - 20, Y - 120, Wd + 40, 260, 30); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#d8d0c0'; ctx.fillRect(X, Y - Hh / 2, Wd, Hh);
  let acc = 0; const grow = eOut(pr(t, t0 + .2, t0 + .9));
  for (const [n, c] of segs) { ctx.fillStyle = c; ctx.fillRect(X + acc / 350 * Wd, Y - Hh / 2, n / 350 * Wd * grow, Hh); acc += n * grow; }
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(X, Y - Hh / 2, Wd, Hh);
  const mx = X + 176 / 350 * Wd; ctx.setLineDash([14, 10]); ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(mx, Y - Hh / 2 - 30); ctx.lineTo(mx, Y + Hh / 2 + 18); ctx.stroke(); ctx.setLineDash([]);
  txt('MAYORÍA: 176', mx, Y - 85, 42, { color: INK, shadow: false, stroke: 0, weight: 900 });
  if (verdict) { const v = eBack(pr(t, t0 + .9, t0 + 1.15)); if (v > 0) { ctx.save(); ctx.translate(W / 2, Y + 95); ctx.scale(v, v); txt(verdict, 0, 0, 56, { color: good ? '#1e8f3a' : '#d9262c', shadow: false, stroke: 0, weight: 900 }); ctx.restore(); } }
  ctx.restore();
}
// rótulo de noticias fijo abajo + sello de cabecera
const TICK = 'ÚLTIMA HORA  ●  VOX RECURRE EL VOTO EXTERIOR  ●  LA JUNTA ELECTORAL DECIDE ANTES DEL 15  ●  LAS CORTES ARRANCAN EL 23  ●  PP Y VOX NEGOCIAN  ●  DATOS PROVISIONALES  ●  ';
function newsChrome(t) {
  if (t > S.dur - 2.1) return;
  const y = 1740, h = 74;
  ctx.fillStyle = '#c8102e'; ctx.fillRect(0, y, 250, h); txt('29N', 125, y + h / 2 + 2, 52, { stroke: 0, weight: 900, shadow: false });
  ctx.fillStyle = 'rgba(15,15,22,.9)'; ctx.fillRect(250, y, W - 250, h);
  ctx.save(); ctx.beginPath(); ctx.rect(250, y, W - 250, h); ctx.clip(); ctx.font = '900 40px Baloo'; const tw = ctx.measureText(TICK).width;
  const off = (t * 260) % tw; for (let k = 0; k < 3; k++) txt(TICK, 270 - off + k * tw, y + h / 2 + 2, 40, { align: 'left', stroke: 0, shadow: false, color: '#ffd21f', weight: 900 });
  ctx.restore();
  ctx.save(); ctx.translate(40, 70); ctx.fillStyle = '#ffd21f'; ctx.beginPath(); ctx.roundRect(0, 0, 430, 64, 14); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); txt('LO QUE PASA AHORA', 215, 34, 38, { color: INK, stroke: 0, shadow: false, weight: 900 }); ctx.restore();
}

export function build(S) {
  S.fx = true;
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /^PP$/.test(w) ? '#6fb0ff' : /^PSOE$/.test(w) ? '#ff6161' : /^VOX$/.test(w) ? '#8ee05a' : /^BNG$/.test(w) ? '#c9bde6' : null;
  const CG = colegioSet(), CO = congresoSet(), JU = juntaSet(), GL = globeSet(), CA = casaSet();
  const gNov = new Actor(CG, NOV), cNov = new Actor(CA, NOV);
  const voters = VOTERS.map((st, i) => new Actor(CG, st).at(-3.2 + i * .75, 0, -2.0 + i * .12));
  voters.forEach((v, i) => v.pose({ mood: ['neutral', 'happy', 'tired'][i], armL: 14, armR: 14 }));
  const jVox = new Actor(JU, REP(COL.VOX)), jPP = new Actor(JU, REP(COL.PP)), jPS = new Actor(JU, REP(COL.PSOE));
  const judges = [-1.2, 0, 1.2].map(x => new Actor(JU, JUDGE).at(x, 0, -2.15));
  const nPP = new Actor(CO, REP(COL.PP)), nVox = new Actor(CO, REP(COL.VOX));
  const NT = CO.userData.table.position;
  nPP.at(NT.x - .7, 0, NT.z - .75); nVox.at(NT.x + .7, 0, NT.z - .75);
  jVox.at(-1.6, 0, .3); jPP.at(0, 0, .3); jPS.at(1.6, 0, .3);
  const C = CO.userData.centers, seats = CO.userData.setSeats, SW = CO.userData.swapPos;
  const posePlain = (a, lt, o = {}) => a.pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, blink: blinkAt(lt, a.root.position.x) }, o));
  const repsJ = (lt, who) => {
    posePlain(jVox, lt, who === 'vox' ? { armR: 120 + Math.sin(lt * 6) * 8, handR: docHand, talk: talkMouth(lt) } : {});
    posePlain(jPP, lt, who === 'pp' ? { armR: 70 + Math.sin(lt * 5) * 8, handR: lupaHand, talk: talkMouth(lt) } : {});
    posePlain(jPS, lt, who === 'ps' ? { armL: 60 + Math.sin(lt * 7) * 15, armR: 60 + Math.sin(lt * 7 + 1) * 15, talk: talkMouth(lt) } : {});
    judges.forEach((j, i) => posePlain(j, lt + i, { legsHidden: true }));
  };
  const LEFT = ['PSOE', 'FA', 'ERC', 'BILDU', 'ADELANTE', 'COMPROMÍS', 'BNG', 'PNV', 'CC', 'JUNTS'];
  const clock = (sc, t) => { const h = sc.userData.reloj.userData.h; h[1].rotation.z = -t * 2; h[0].rotation.z = -t * .2; };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^¡ojo!/), 1], [T(/^recursos/), .8], [T(/^cambiado/), .6], [T(/^veintitrés$/), 1], [T(/^PP,$/), .6], [T(/^PSOE,$/), .6], [T(/^Vox,$/), .6], [T(/^Ciento$/), .9],
    [T(/^llegan/), .6], [T(/^no\.$/), .7], [T(/^¡el$/), 1.2], [T(/^Coruña/), .7], [T(/^recurrido/), .8], [T(/^grave/), .7], [T(/^quince/), .9], [T(/^ti:$/), 1], [T(/^uno\.$/), .8]];

  // ===== GANCHO
  const U = CG.userData.urna.position;
  const flyEnv = (() => { const g = new THREE.Group(); CG.add(g); const m = new THREE.Mesh(new THREE.BoxGeometry(.34, .012, .24), new THREE.MeshStandardMaterial({ color: '#fbfaf6' })); m.castShadow = true; g.add(m); return g; })();
  const envAnim = (lt, t0) => { const q = eIO(pr(lt, t0, t0 + .55)), inside = pr(lt, t0 + .55, t0 + .8); flyEnv.visible = lt >= t0 && inside < 1; flyEnv.position.set(lerp(.45, U.x, q), lerp(1.45, U.y + .75, Math.sin(q * Math.PI / 2)) - inside * .5, lerp(-.5, U.z, q)); flyEnv.rotation.set(Math.PI / 2 * q, 0, 0); return q; };
  shot(0, CG, (lt) => {
    clock(CG, lt); const q = envAnim(lt, .35);
    gNov.at(.85, 0, -.35).pose({ mood: 'happy', armL: lerp(40, 125, eOut(pr(lt, 0, .35))) - q * 30, handL: lt < .35 ? envHand : null, armR: 14, blink: blinkAt(lt) });
    camMove(lt / 1.25, { pos: V3(2.2, 1.7, 3.0), look: V3(.2, 1.15, -.9), fov: 44 }, { pos: V3(1.4, 1.5, 1.9), look: V3(.2, 1.2, -.9), fov: 40 });
  }, { whip: false, sfx: [[.9, 'pop', .9]] });
  shot(T(/^noviembre/), CG, (lt) => {
    clock(CG, lt + 2); flyEnv.visible = false;
    gNov.at(.85, 0, -.35).pose({ mood: 'happy', armL: 14, armR: 14, blink: blinkAt(lt) });
    camMove(lt / .7, { pos: V3(U.x + .3, U.y + 1.0, U.z + 1.2), look: V3(U.x, U.y + .35, U.z), fov: 36 }, { pos: V3(U.x + .1, U.y + .8, U.z + .95), look: V3(U.x, U.y + .3, U.z), fov: 34 });
  }, { sfx: [[.05, 'ding', .5]], overlay: (lt, p, t) => emojiPop(t, T(/^noviembre/) + .05, '🗳️', W / 2 + 280, 650, 170) });
  shot(T(/^¡ojo!/), CG, (lt) => {
    gNov.at(.85, 0, -.35).pose({ mood: 'shock', armL: 150, armR: 150, blink: 0 });
    camMove(lt / .5, { pos: V3(.85, 1.25, 2.6), look: V3(.85, 1.1, -.35), fov: 40 }, { pos: V3(.85, 1.15, .9), look: V3(.85, 1.12, -.35), fov: 30 }, eOut);
  }, { blur: 3, overlay: (lt, p, t) => { stamp(t, T(/^¡ojo!/) + .05, '¡OJO!', '#ffd21f', 520, 170); speedLines(lt, .5 * (1 - pr(lt, 0, .6))); } });
  shot(T(/^Esto$/), CG, (lt) => {
    clock(CG, lt + 5);
    gNov.at(.85, 0, -.35).pose({ mood: 'smug', armL: 14, armR: 90, look: [-.4, 0], talk: talkMouth(lt, lt < 1.4), blink: blinkAt(lt + 1) });
    camLook(V3(lerp(-.2, .1, lt / 1.6), 1.3, lerp(1.2, .95, lt / 1.6)), V3(.85, 1.12, -.35), 30, -.12);
  }, { sfx: [[.1, 'bubble', .4]], overlay: (lt, p, t) => { ctx.fillStyle = 'rgba(0,0,30,.25)'; ctx.fillRect(0, 0, W, H); stamp(t, T(/^terminado/), 'NO HA TERMINADO', '#ff3b30', 560, 90); emojiPop(t, T(/^terminado/) + .2, '🤫', W / 2 - 300, 760, 150, .9); } });

  // ===== REGALITO
  shot(T(/^Hay$/), JU, (lt) => {
    for (const a of [jVox, jPP, jPS]) a.visible = false; repsJ(lt, null); clock(JU, lt);
    const R = JU.userData.recursos; R.position.y = .9 + 1.6 * (1 - eIn(pr(lt, 0, .3)));
    camMove(lt / 1, { pos: V3(2.4, 1.9, 1.0), look: V3(1.2, 1.0, -1.35), fov: 40 }, { pos: V3(2.0, 1.6, .5), look: V3(1.25, .98, -1.35), fov: 34 });
  }, { overlay: (lt, p, t) => { pill('RECURSOS', W / 2, 520, '#c8102e', eBack(pr(lt, .25, .5)), 70); emojiPop(t, T(/^recursos/) + .1, '📄', W / 2 + 300, 700, 140, .8); emojiPop(t, T(/^recursos/) + .25, '⚖️', W / 2 - 300, 760, 140, .8); } });
  shot(T(/^un$/, 0), CO, (lt, p, t) => {
    const sw = pr(t, T(/^cambiado/), T(/^cambiado/) + .2); seats({ swap: sw, glow: Math.sin(Math.min(1, sw) * Math.PI) * .9 });
    camMove(lt / 2, { pos: SW.clone().add(V3(4.2, 4.0, 7.2)), look: SW, fov: 40 }, { pos: SW.clone().add(V3(2.6, 2.6, 4.6)), look: SW, fov: 38 });
  }, { sfx: [[.85, 'sparkle', .6]], overlay: (lt, p, t) => { const [x, y] = project(SW); puff(x, y, t, T(/^cambiado/), 1, '#ffffff'); arrowDown(x, y - 130, 1, t, T(/^cambiado/)); stamp(t, T(/^manos/), '1 ESCAÑO CAMBIA', '#ffd21f', 520, 80); } });
  shot(T(/^¡y$/), CO, (lt, p, t) => {
    seats({});
    const cal = CO.userData.cal, d23 = cal.userData.day(23), cp = cal.position;
    const zoom = eIO(pr(t, T(/^veintitrés$/) - .3, T(/^veintitrés$/) + .2));
    camLook(V3(lerp(cp.x + .6, d23.x, zoom), lerp(cp.y - .4, d23.y, zoom), cp.z + lerp(7, 2.2, zoom)), V3(lerp(cp.x, d23.x, zoom), lerp(cp.y, d23.y, zoom), cp.z), 40, Math.sin(lt * 2) * .03);
  }, { blur: 2, sfx: [[0, 'rise', .5]], overlay: (lt, p, t) => {
    const [x, y] = project(CO.userData.cal.userData.day(23)); arrowDown(x, y - 170, 1.1, t, T(/^veintitrés$/));
    stamp(t, T(/^veintitrés$/) + .2, '23 DE DICIEMBRE', '#ffd21f', 1180, 96); emojiPop(t, T(/^veintitrés$/) + .3, '⏰', W / 2 + 320, 1000, 150);
  } });

  // ===== INFO rápida: números
  const block = (t0, party, side, n, col, label) => shot(t0, CO, (lt, p, t) => {
    seats({ hi: [party] }); const c = C[party];
    camMove(lt / 1.6, { pos: V3(c.x * .5 + side * 2, 7.5, c.z + 13), look: c, fov: 50 }, { pos: V3(c.x * .55 + side * .6, 5.6, c.z + 10), look: c, fov: 48 });
  }, { overlay: (lt, p, t) => { bigNum(t, t0 + .05, n, col, 760, label); } });
  block(T(/^PP,$/), 'PP', 1, 132, '#3d8bff', 'ESCAÑOS PP');
  block(T(/^PSOE,$/), 'PSOE', -1, 117, '#ff4545', 'ESCAÑOS PSOE');
  block(T(/^Vox,$/), 'VOX', 1, 52, '#7fd651', 'ESCAÑOS VOX');
  shot(T(/^¿Para$/), CO, (lt, p, t) => {
    seats({});
    camMove(lt / 2.5, { pos: V3(0, 22, 7), look: V3(0, 0, -2.2), fov: 56 }, { pos: V3(0, 15, 4), look: V3(0, 0, -2.4), fov: 58 });
  }, { sfx: [[.1, 'tick', .8], [.35, 'tick', .8], [.6, 'tick', .8]], overlay: (lt, p, t) => { pill('¿PARA GOBERNAR?', W / 2, 470, '#5a3b26', eBack(pr(lt, 0, .25)), 56); bigNum(t, T(/^Ciento$/), 176, '#ffd21f', 900, 'MAYORÍA'); } });
  shot(T(/^PP$/, 0), CO, (lt, p, t) => {
    seats({ hi: ['PP', 'VOX'] });
    camMove(lt / 2.3, { pos: V3(6, 9, 14), look: V3(3, 1.0, -2), fov: 58 }, { pos: V3(4, 7, 11.5), look: V3(3, 1.0, -2), fov: 56 });
  }, { sfx: [[1.0, 'ding', .8]], overlay: (lt, p, t) => majBar(t, T(/^PP$/, 0) + .05, [[132, COL.PP], [52, COL.VOX]], 'PP + VOX = 184  ✔', true) });
  shot(T(/^El$/, 0), CO, (lt, p, t) => {
    seats({ hi: LEFT });
    camMove(lt / 2, { pos: V3(-6, 9, 14), look: V3(-3, 1.0, -2), fov: 58 }, { pos: V3(-4, 7, 11.5), look: V3(-3, 1.0, -2), fov: 56 });
  }, { sfx: [[1.4, 'wahwah', .5]], overlay: (lt, p, t) => majBar(t, T(/^El$/, 0) + .05, [[117, COL.PSOE], [47, OTRO]], 'PSOE + SOCIOS: 164 COMO MÁXIMO', false) });

  // ===== 2º GANCHO
  shot(T(/^Pero$/), CA, (lt) => {
    CA.userData.lamp.intensity = 1; CA.userData.bulb.material.emissiveIntensity = .3;
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 100, look: [.3, -.1], talk: talkMouth(lt, lt < 1.4), blink: blinkAt(lt) });
    camMove(lt / 1.6, { pos: V3(.6, 1.2, 1.5), look: V3(.3, 1.08, -.6), fov: 32 }, { pos: V3(.35, 1.15, .75), look: V3(.3, 1.1, -.6), fov: 26 });
  }, { sfx: [[0, 'bubble', .4]], overlay: (lt, p, t) => { ctx.fillStyle = 'rgba(0,0,30,.3)'; ctx.fillRect(0, 0, W, H); emojiPop(t, T(/^salseo/), '🍿', W / 2 + 300, 620, 170, 1.2); emojiPop(t, T(/^salseo/) + .2, '👀', W / 2 - 300, 700, 150, 1.0); } });
  const SP = () => { GL.userData.globe.updateMatrixWorld(true); return GL.userData.spainLocal.clone().applyMatrix4(GL.userData.globe.matrixWorld); };
  const globeLife = (t) => { GL.userData.planes.forEach((pl, i) => { const a = t * .8 + i * 1.05; pl.position.set(Math.cos(a) * 4.3, Math.sin(a * .7 + i) * 1.2, Math.sin(a) * 4.3); pl.rotation.y = -a; }); GL.userData.ring.rotation.z = t * .3; };
  const envFlight = (t, t0) => {
    const tgt = SP();
    GL.userData.envs.forEach((e, i) => {
      const st = t0 + i * .14, q = pr(t, st, st + 1.1); e.visible = q > 0 && q < 1; if (!e.visible) return;
      const a = hash(i) * Math.PI * 2, from = V3(Math.cos(a) * 4.6, (hash(i * 3) - .5) * 4.5, Math.sin(a) * 2.5 + 1.5);
      const mid = from.clone().lerp(tgt, .5).multiplyScalar(1.5);
      const u = eIO(q); e.position.set(0, 0, 0).addScaledVector(from, (1 - u) * (1 - u)).addScaledVector(mid, 2 * u * (1 - u)).addScaledVector(tgt, u * u);
      e.rotation.set(t * 3 + i, t * 2, 0);
    });
  };
  shot(T(/^¡el$/), GL, (lt, p, t) => {
    GL.userData.globe.rotation.y = -Math.PI / 2 - 1.2 + eOut(pr(lt, 0, 1.6)) * 1.2; globeLife(t);
    envFlight(t, T(/^¡el$/) + .1);
    camMove(lt / 1.6, { pos: V3(0, 2.5, 22), look: V3(0, 0, 0), fov: 40 }, { pos: V3(0, 2.0, 12), look: V3(0, .4, 0), fov: 42 }, eOut);
  }, { blur: 3, sfx: [[.1, 'rise', .6]], overlay: (lt, p, t) => { flash(lt, 0, .25); if (lt < 1) speedLines(lt, .6 * (1 - lt)); stamp(t, T(/^extranjero/), 'VOTO EXTERIOR', '#ffd21f', 470, 100); emojiPop(t, T(/^extranjero/) + .2, '✈️', W / 2 + 320, 1150, 160); } });
  shot(T(/^Fuera$/), GL, (lt, p, t) => {
    GL.userData.globe.rotation.y = -Math.PI / 2 + Math.sin(lt * .5) * .1; globeLife(t);
    envFlight(t, T(/^¡el$/) + .1);
    const sp = SP(); camMove(lt / 2, { pos: V3(3.2, 3.2, 12.5), look: sp.clone().multiplyScalar(.5).add(V3(0, -.8, 0)), fov: 44 }, { pos: V3(2.2, 2.6, 10.5), look: sp.clone().multiplyScalar(.55).add(V3(0, -.8, 0)), fov: 44 });
  }, { overlay: (lt, p, t) => {
    card(t, T(/^Fuera$/), 999, W / 2, 520, 820, 400, 'VOTO DESDE EL EXTRANJERO', (x, y, w, h, l) => {
      [['PSOE', 37, COL.PSOE], ['PP', 32, COL.PP]].forEach(([n, v, c], i) => { const yy = y + 50 + i * 95, g = eOut(pr(l, .2 + i * .15, .8 + i * .15)); txt(n, x + 70, yy + 10, 42, { color: INK, shadow: false, stroke: 0 }); ctx.fillStyle = c; ctx.fillRect(x + 150, yy - 25, (w - 300) * v / 40 * g, 60); txt('≈' + Math.round(v * g) + ' %', x + w - 70, yy + 10, 40, { color: INK, shadow: false, stroke: 0 }); });
      txt('≈1 % de todos los votos', x + w / 2, y + h - 22, 30, { color: '#555', shadow: false, stroke: 0 });
    });
  } });
  shot(T(/^eso$/) - .15, CO, (lt, p, t) => {
    const sw = pr(t, T(/^Coruña/), T(/^Coruña/) + .2); seats({ swap: sw, hi: ['PSOE', 'BNG'], glow: Math.sin(Math.min(1, sw) * Math.PI) * .9 });
    camMove(lt / 3.4, { pos: SW.clone().add(V3(-.8, 4.4, 7.6)), look: SW, fov: 42 }, { pos: SW.clone().add(V3(-.4, 3.2, 5.6)), look: SW, fov: 40 });
  }, { sfx: [[1.1, 'sparkle', .5]], overlay: (lt, p, t) => {
    const [x, y] = project(SW); puff(x, y, t, T(/^Coruña/), 1, '#ffffff'); arrowDown(x, y - 130, 1, t, T(/^Coruña/));
    card(t, T(/^Coruña/), 999, W / 2, 520, 760, 300, 'A CORUÑA: 1 ESCAÑO', (x, y, w, h) => { pill('BNG', x + 150, y + h / 2, OTRO, 1, 50); txt('→', x + w / 2, y + h / 2 + 10, 90, { color: INK, shadow: false, stroke: 0 }); pill('PSOE', x + w - 150, y + h / 2, COL.PSOE, 1, 50); });
  } });

  // ===== Qué dice cada uno
  const repShot = (t0, who, a, col, text, camFrom, camTo, emo) => shot(t0, JU, (lt, p, t) => {
    for (const r of [jVox, jPP, jPS]) r.visible = true; repsJ(lt, who); clock(JU, t);
    const P = a.root.position; camMove(lt / 2.2, { pos: P.clone().add(camFrom), look: V3(P.x, 1.0, P.z - .3), fov: 40 }, { pos: P.clone().add(camTo), look: V3(P.x, 1.05, P.z - .3), fov: 34 });
  }, { overlay: (lt, p, t) => { tag(jVox, 'VOX', COL.VOX); tag(jPP, 'PP', COL.PP); tag(jPS, 'PSOE', COL.PSOE); pill(text, W / 2, 520, col, eBack(pr(lt, .15, .4)), 52); emojiPop(t, t0 + .4, emo, W / 2 + 330, 760, 140, 1); } });
  repShot(T(/^Vox$/, 1), 'vox', jVox, COL.VOX, 'RECURRE EL VOTO EXTERIOR', V3(-.9, 1.0, 3.2), V3(-.3, .7, 2.0), '📝');
  repShot(T(/^El$/, 1), 'pp', jPP, COL.PP, 'NO IMPUGNA · INVESTIGAR EL CENSO', V3(.6, 1.1, 3.2), V3(.1, .8, 2.0), '🔍');
  repShot(T(/^Y$/, 0), 'ps', jPS, COL.PSOE, 'GRAVE SEMBRAR DUDAS', V3(.9, 1.0, 3.2), V3(.3, .7, 2.0), '⚠️');
  shot(T(/^La$/, 0), JU, (lt, p, t) => {
    for (const r of [jVox, jPP, jPS]) r.visible = true; repsJ(lt, null); clock(JU, t);
    const bang = pr(t, T(/^quince/), T(/^quince/) + .2); JU.userData.gavel.rotation.x = -Math.sin(bang * Math.PI) * .9;
    camMove(lt / 2.6, { pos: V3(-.2, 1.9, 2.6), look: V3(1.2, 1.5, -2.3), fov: 46 }, { pos: V3(.6, 1.9, 1.4), look: V3(1.7, 1.7, -2.5), fov: 44 });
  }, { overlay: (lt, p, t) => {
    const [x, y] = project(JU.userData.cal.userData.day(15)); arrowDown(x, y - 110, .8, t, T(/^quince/) - .2);
    pill('JUNTA ELECTORAL CENTRAL', W / 2, 470, '#5a3b26', eBack(pr(lt, .1, .35)), 46);
    stamp(t, T(/^quince/), 'DECIDE ANTES DEL 15', '#ffd21f', 600, 78); emojiPop(t, T(/^quince/) + .1, '🔨', W / 2 - 320, 800, 150);
  } });

  // ===== Negociación
  shot(T(/^Mientras/), CO, (lt) => {
    seats({});
    posePlain(nPP, lt, { armR: 50 + Math.sin(lt * 6) * 10, talk: talkMouth(lt, lt % 1.2 < .6) }); posePlain(nVox, lt + .7, { armL: 50 + Math.sin(lt * 6 + 2) * 10, talk: talkMouth(lt, lt % 1.2 >= .6) });
    camMove(lt / 1.8, { pos: V3(NT.x - 1.4, 2.4, NT.z + 5.2), look: V3(NT.x, 1.0, NT.z - .6), fov: 44 }, { pos: V3(NT.x - .2, 2.0, NT.z + 3.9), look: V3(NT.x, 1.0, NT.z - .6), fov: 44 });
  }, { overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); tag(nVox, 'VOX', COL.VOX); pill('NEGOCIAN', W / 2, 500, '#5a3b26', eBack(pr(lt, .1, .35)), 60); emojiPop(t, T(/^negocian/), '🤝', W / 2 + 300, 700, 150); } });
  shot(T(/^acuerdo$/), CO, (lt, p, t) => {
    seats({});
    const d = CO.userData.cal.userData.day(23);
    camMove(lt / 1.6, { pos: V3(-2.5, 5.2, -4.5), look: d, fov: 44 }, { pos: V3(-4.2, 5.8, -7.2), look: d, fov: 40 });
  }, { blur: 2, overlay: (lt, p, t) => { const [x, y] = project(CO.userData.cal.userData.day(23)); arrowDown(x, y - 150, .9, t, T(/^veintitrés\.$/)); stamp(t, T(/^veintitrés\.$/), '¿ACUERDO ANTES DEL 23?', '#ffd21f', 1220, 70); } });
  shot(T(/^¿Entrará$/), CO, (lt, p, t) => {
    seats({});
    posePlain(nPP, lt, {}); posePlain(nVox, lt + .7, { mood: 'neutral', look: [.3, -.4], armL: 30, armR: 30 });
    camMove(lt / 2.7, { pos: V3(NT.x + 1.4, 1.7, NT.z + 3.0), look: V3(NT.x + .55, 1.1, NT.z - .75), fov: 38 }, { pos: V3(NT.x + 1.0, 1.4, NT.z + 2.0), look: V3(NT.x + .6, 1.15, NT.z - .75), fov: 32 });
  }, { sfx: [[.2, 'pop', .6]], overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); tag(nVox, 'VOX', COL.VOX); thought(lt, .1, 99, W / 2 + 200, 600, 170, (x, y, w, h) => { txt('?', x + w / 2, y + h / 2 + 50, 220, { color: '#5a3b26', stroke: 0, shadow: false }); }); stamp(t, T(/^Aún$/), 'AÚN NO SE SABE', '#ffffff', 1200, 70); } });

  // ===== Te toca a ti
  shot(T(/^Y$/, 1), CA, (lt) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: 'shock', armL: 140, armR: 140, blink: 0 });
    camMove(lt / 1.4, { pos: V3(.3, 1.6, 5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.4), look: V3(.3, 1.1, -.6), fov: 32 }, eOut);
  }, { blur: 3, overlay: (lt, p, t) => { flash(lt, 0, .2); stamp(t, T(/^ti:$/), 'ESTO TE TOCA A TI', '#ffd21f', 520, 90); emojiPop(t, T(/^ti:$/) + .1, '🫵', W / 2 + 300, 760, 170); } });
  shot(T(/^si$/), CA, (lt, p, t) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'neutral', armL: 14, armR: 14, look: [-.6, -.3], blink: blinkAt(lt) });
    const d = CA.userData.cal.userData.day(31);
    camMove(lt / 1.3, { pos: V3(0, 1.7, 3.0), look: V3(-.8, 1.6, -2.2), fov: 44 }, { pos: V3(-1.1, 1.9, .9), look: d, fov: 40 });
  }, { overlay: (lt, p, t) => { pill('GOBIERNO EN FUNCIONES', W / 2, 470, '#5a3b26', eBack(pr(lt, .05, .3)), 46); } });
  shot(T(/^descuento$/), CA, (lt, p, t) => {
    const fl = lt > 1.4 ? (Math.sin(lt * 40) > .3 ? 1 : .2) : 1; CA.userData.lamp.intensity = 4 * fl; CA.userData.bulb.material.emissiveIntensity = fl;
    cNov.at(.3, 0, -.6).pose({ mood: lt > 1.6 ? 'sad' : 'neutral', armL: 14, armR: 14, look: [-.8, 0], blink: blinkAt(lt) });
    camMove(lt / 3.4, { pos: V3(-.9, 1.5, 1.6), look: V3(-1.6, 1.2, -1.6), fov: 46 }, { pos: V3(-1.2, 1.5, .9), look: V3(-1.9, 1.4, -1.7), fov: 42 });
  }, { sfx: [[1.4, 'click', .7], [1.7, 'click', .6]], overlay: (lt, p, t) => {
    card(t, T(/^descuento$/), 999, W / 2, 560, 820, 380, 'BONO SOCIAL DE LA LUZ', (x, y, w, h) => {
      txt('Descuento extra', x + w / 2, y + 50, 44, { color: INK, shadow: false, stroke: 0 });
      txt('42,5 % → 35 %', x + w / 2, y + 120, 54, { color: '#d9262c', shadow: false, stroke: 0 });
      txt('desde el 1 de enero si no se prorroga', x + w / 2, y + 185, 30, { color: '#555', shadow: false, stroke: 0 });
    });
    const [x, y] = project(CA.userData.cal.userData.day(31)); arrowDown(x, y - 110, .8, t, T(/^treinta$/, 1)); emojiPop(t, T(/^luz/), '💡', W / 2 - 330, 880, 150);
  } });
  shot(T(/^Las$/), CA, (lt) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: 'happy', armL: 14, armR: 120 + Math.sin(lt * 8) * 10, handR: passHand, blink: blinkAt(lt) });
    camMove(lt / 2.4, { pos: V3(1.3, 1.3, 2.3), look: V3(.4, 1.1, -.6), fov: 38 }, { pos: V3(.9, 1.25, 1.5), look: V3(.35, 1.12, -.6), fov: 32 });
  }, { sfx: [[.3, 'sparkle', .6]], overlay: (lt, p, t) => { pill('TRANSPORTE: SIGUE ✔', W / 2, 520, '#1e8f3a', eBack(pr(lt, .4, .65)), 56); emojiPop(t, T(/^siguen/), '🚌', W / 2 + 310, 760, 160); } });
  shot(T(/^¿Habrá$/), CA, (lt, p, t) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 2.8), blink: blinkAt(lt) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => {
    for (const [i, lab, col, x] of [[0, 'SÍ 👍', '#2ecc71', W / 2 - 220], [1, 'NO 👎', '#ff3b30', W / 2 + 220]]) { const q = eBack(pr(lt, .05 + i * .2, .3 + i * .2)); if (q <= 0) continue; ctx.save(); ctx.translate(x, 520); ctx.scale(q * (1 + Math.sin(lt * 6 + i) * .04), q); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-170, -75, 340, 150, 36); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); txt(lab, 0, 10, 70, { shadow: false }); ctx.restore(); }
    const q = pr(lt, .5, .8); if (q > 0) { ctx.globalAlpha = q; txt('¿GOBIERNO ANTES DE NAVIDAD?', W / 2, 680, 52, { color: '#ffd21f', stroke: 12, weight: 900 }); ctx.globalAlpha = 1; }
    emojiPop(t, T(/^Navidad/), '🎄', W / 2 - 330, 850, 150, 1.4);
    endCard(t, S.dur - 2.0);
  } });
  S.shots = shots;
  S.post = newsChrome;
}
