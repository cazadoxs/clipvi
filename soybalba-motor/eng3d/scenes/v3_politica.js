// Vídeo 3: "¿Qué pasa ahora tras el 29N?" — informativo y neutral (datos provisionales a 11-dic-2026).
// 0-3 s gancho (tú votaste) · 3-13 s regalito (recursos, un escaño que cambia, una fecha) · 13-31 s info (escaños y mayorías)
// · 31-41 s 2º gancho (el voto exterior) · desarrollo (qué dice cada partido, la Junta, la negociación) · lo que te toca a ti · votación.
// Consistencia: cada decorado se construye una vez; urna, sobres y calendario son el mismo modelo en todos; los tres
// portavoces genéricos (azul, rojo, verde) tienen el mismo dibujo y siempre el mismo sitio.
import { THREE, S, V3, Actor, camLook, camMove, shake, project, wordT, clamp, lerp, pr, eOut, eIn, eIO, eBack, hash, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK } from '../core.js';
import { congresoSet, colegioSet, juntaSet, globeSet, casaSet, COL, OTRO } from '../sets3.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const REP = (body) => ({ body, hair: 'flat', hairColor: '#3a2a20', buttonColor: '#f4efe2' });
const JUDGE = { body: '#26242e', hair: 'grey', buttonColor: '#d4af37' };

// ---- objetos en la mano (2D) ----
const envHand = (g) => { g.fillStyle = '#fbfaf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-55, -70, 110, 76); g.strokeRect(-55, -70, 110, 76); g.beginPath(); g.moveTo(-55, -70); g.lineTo(0, -30); g.lineTo(55, -70); g.stroke(); };
const docHand = (g) => { g.save(); g.rotate(-.15); g.fillStyle = '#fffdf6'; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(-50, -140, 100, 135); g.strokeRect(-50, -140, 100, 135); g.lineWidth = 4; g.strokeStyle = '#9a9aa6'; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-36, -118 + i * 18); g.lineTo(36, -118 + i * 18); g.stroke(); } g.fillStyle = '#e0141b'; g.font = '24px Lilita'; g.textAlign = 'center'; g.fillText('RECURSO', 0, -22); g.restore(); };
const lupaHand = (g) => { g.strokeStyle = INK; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 0); g.lineTo(-30, -60); g.stroke(); g.fillStyle = 'rgba(190,225,255,.6)'; g.lineWidth = 12; g.beginPath(); g.arc(-48, -100, 46, 0, 7); g.fill(); g.stroke(); };
const passHand = (g) => { g.save(); g.rotate(-.2); g.fillStyle = '#2f5fa8'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-60, -110, 120, 80, 12); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.fillRect(-40, -95, 50, 30); g.fillStyle = '#ffd21f'; g.beginPath(); g.arc(30, -55, 12, 0, 7); g.fill(); g.restore(); };

// ---- ayudas de overlay ----
function pill(s, x, y, bg, q = 1, size = 52, fg = '#ffffff') {
  if (q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.font = `${size}px Lilita`; const w = ctx.measureText(s).width + size * 1.1, h = size * 1.6;
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  txt(s, 0, 4, size, { color: fg, stroke: 0, shadow: false }); ctx.restore();
}
function tag(actor, s, bg, q = 1) { const p = actor.root.position; const [x, y] = project(V3(p.x, p.y + 1.62, p.z)); pill(s, x, y - 30, bg, q, 40); }
// barra de mayoría: 350 escaños, marca en 176
function majBar(t, t0, segs, verdict, good) {
  const q = eBack(pr(t, t0, t0 + .35)); if (q <= 0) return;
  const X = 90, Y = 560, Wd = 900, Hh = 70; ctx.save(); ctx.translate(W / 2, Y); ctx.scale(q, q); ctx.translate(-W / 2, -Y);
  ctx.fillStyle = 'rgba(244,239,226,.95)'; ctx.beginPath(); ctx.roundRect(X - 20, Y - 120, Wd + 40, 250, 30); ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  ctx.fillStyle = '#d8d0c0'; ctx.fillRect(X, Y - Hh / 2, Wd, Hh);
  let acc = 0; const grow = eOut(pr(t, t0 + .3, t0 + 1.3));
  for (const [n, c] of segs) { ctx.fillStyle = c; ctx.fillRect(X + acc / 350 * Wd, Y - Hh / 2, n / 350 * Wd * grow, Hh); acc += n * grow; }
  ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.strokeRect(X, Y - Hh / 2, Wd, Hh);
  const mx = X + 176 / 350 * Wd; ctx.setLineDash([14, 10]); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(mx, Y - Hh / 2 - 30); ctx.lineTo(mx, Y + Hh / 2 + 18); ctx.stroke(); ctx.setLineDash([]);
  txt('MAYORÍA: 176', mx, Y - 85, 40, { color: INK, shadow: false, stroke: 0 });
  if (verdict) { const v = eBack(pr(t, t0 + 1.3, t0 + 1.6)); if (v > 0) { ctx.save(); ctx.translate(W / 2, Y + 90); ctx.scale(v, v); txt(verdict, 0, 0, 50, { color: good ? '#1e8f3a' : '#d9262c', shadow: false, stroke: 0 }); ctx.restore(); } }
  ctx.restore();
}

export function build(S) {
  const T = (re, n = 0) => wordT(re, n);
  const CG = colegioSet(), CO = congresoSet(), JU = juntaSet(), GL = globeSet(), CA = casaSet();
  // actores (uno por decorado, mismo estilo siempre)
  const gNov = new Actor(CG, NOV), cNov = new Actor(CA, NOV);
  const jVox = new Actor(JU, REP(COL.VOX)), jPP = new Actor(JU, REP(COL.PP)), jPS = new Actor(JU, REP(COL.PSOE));
  const judges = [-1.2, 0, 1.2].map(x => new Actor(JU, JUDGE).at(x, 0, -2.15));
  const nPP = new Actor(CO, REP(COL.PP)), nVox = new Actor(CO, REP(COL.VOX));
  const NT = CO.userData.table.position;
  nPP.at(NT.x - .7, 0, NT.z - .75); nVox.at(NT.x + .7, 0, NT.z - .75);
  jVox.at(-1.6, 0, .3); jPP.at(0, 0, .3); jPS.at(1.6, 0, .3);
  const C = CO.userData.centers, seats = CO.userData.setSeats, SW = CO.userData.swapPos;
  const posePlain = (a, lt, o = {}) => a.pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, blink: blinkAt(lt, a.root.position.x) }, o));
  const repsJ = (lt, who) => { // los tres portavoces en la Junta: quien habla mueve la boca
    posePlain(jVox, lt, who === 'vox' ? { armR: 120, handR: docHand, talk: talkMouth(lt) } : {});
    posePlain(jPP, lt, who === 'pp' ? { armR: 70, handR: lupaHand, talk: talkMouth(lt) } : {});
    posePlain(jPS, lt, who === 'ps' ? { armL: 60, armR: 60, talk: talkMouth(lt) } : {});
    judges.forEach((j, i) => posePlain(j, lt + i, { legsHidden: true }));
  };
  const LEFT = ['PSOE', 'FA', 'ERC', 'BILDU', 'ADELANTE', 'COMPROMÍS', 'BNG', 'PNV', 'CC', 'JUNTS'];
  const tPP = T(/^PP$/, 0), tPS = T(/^PSOE/, 0), tVX = T(/^Vox,$/), tOT = T(/^Para$/);
  const scoreboard = (t) => { // marcador fijo durante todo el bloque de resultados
    if (t > T(/^Pero$/)) return;
    pill('PP 132', 245, 300, COL.PP, eBack(pr(t, tPP, tPP + .3)));
    pill('PSOE 117', 545, 300, COL.PSOE, eBack(pr(t, tPS, tPS + .3)));
    pill('VOX 52', 835, 300, COL.VOX, eBack(pr(t, tVX, tVX + .3)));
    pill('OTROS 49', W / 2, 410, '#8f86a6', eBack(pr(t, tOT, tOT + .3)), 40);
    txt('Datos provisionales', W / 2, 1300, 30, { color: '#ffffff' });
  };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));

  // ===== 0-2.5 s GANCHO: tú votando
  const U = CG.userData.urna.position;
  const flyEnv = (() => { const g = new THREE.Group(); CG.add(g); const m = new THREE.Mesh(new THREE.BoxGeometry(.34, .012, .24), new THREE.MeshStandardMaterial({ color: '#fbfaf6' })); m.castShadow = true; g.add(m); return g; })();
  shot(0, CG, (lt) => {
    const q = eIO(pr(lt, .7, 1.6)), inside = pr(lt, 1.6, 2.0);
    gNov.at(.85, 0, -.35).pose({ mood: 'happy', armL: lerp(40, 125, eOut(pr(lt, .1, .7))) - q * 30, handL: lt < .7 ? envHand : null, armR: 14, blink: blinkAt(lt) });
    flyEnv.visible = lt >= .7 && inside < 1;
    flyEnv.position.set(lerp(.45, U.x, q), lerp(1.45, U.y + .75, Math.sin(q * Math.PI / 2)) - inside * .5, lerp(-.5, U.z, q)); flyEnv.rotation.set(Math.PI / 2 * q, 0, 0);
    camMove(lt / 2.5, { pos: V3(1.9, 1.6, 2.6), look: V3(.4, 1.15, -.8), fov: 42 }, { pos: V3(1.2, 1.45, 1.6), look: V3(.3, 1.2, -.85), fov: 38 });
  }, { whip: false, sfx: [[1.65, 'pop', .9], [1.9, 'ding', .5]] });
  // "ojo, que esto todavía no ha terminado" (susurro): primer plano
  shot(T(/^ojo/), CG, (lt) => {
    flyEnv.visible = false;
    gNov.at(.85, 0, -.35).pose({ mood: lt > .5 ? 'shock' : 'neutral', armL: 14, armR: 14, look: [-.4, 0], blink: blinkAt(lt + 1) });
    camMove(lt / 2.9, { pos: V3(-.3, 1.3, 1.2), look: V3(.85, 1.1, -.35), fov: 32 }, { pos: V3(-.05, 1.25, .8), look: V3(.85, 1.12, -.35), fov: 28 });
  }, { sfx: [[.1, 'whoosh', .4], [1.9, 'thud', .7]], overlay: (lt) => { const q = eBack(pr(lt, 1.9, 2.2)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 560); ctx.rotate(-.08); ctx.scale(q, q); txt('AÚN NO HA TERMINADO', 0, 0, 82, { color: '#ff3b30', stroke: 16 }); ctx.restore(); } } });

  // ===== 5.4-13 s REGALITO: recursos · un escaño · una fecha
  shot(T(/^Hay$/), JU, (lt) => {
    for (const a of [jVox, jPP, jPS]) a.visible = false; repsJ(lt, null);
    const R = JU.userData.recursos; R.position.y = .9 + 1.6 * (1 - eIn(pr(lt, 0, .35)));
    camMove(lt / 1.2, { pos: V3(2.4, 1.9, 1.0), look: V3(1.2, 1.0, -1.35), fov: 40 }, { pos: V3(2.1, 1.7, .6), look: V3(1.25, .98, -1.35), fov: 36 });
    if (lt > .35 && lt < .7) shake(.03 * (1 - pr(lt, .35, .7)), lt);
  }, { sfx: [[.35, 'thud', 1]], overlay: (lt) => { pill('RECURSOS', W / 2, 520, '#c8102e', eBack(pr(lt, .4, .7)), 60); } });
  shot(T(/^un$/, 0), CO, (lt, p, t) => {
    const sw = pr(t, T(/^cambiado/), T(/^cambiado/) + .25);
    seats({ swap: sw, glow: Math.sin(Math.min(1, sw) * Math.PI) * .8 });
    camMove(lt / 2.2, { pos: SW.clone().add(V3(4.2, 4.0, 7.2)), look: SW, fov: 40 }, { pos: SW.clone().add(V3(3.3, 3.2, 5.8)), look: SW, fov: 38 });
  }, { sfx: [[1.0, 'pop', .9], [1.05, 'sparkle', .5]], overlay: (lt, p, t) => { const [x, y] = project(SW); puff(x, y, t, T(/^cambiado/), .8, '#ffffff'); arrowDown(x, y - 120, .8, t, T(/^cambiado/) + .1); } });
  shot(T(/^¡y$/), CO, (lt, p, t) => {
    seats({});
    const cal = CO.userData.cal, d23 = cal.userData.day(23), cp = cal.position;
    const zoom = eIO(pr(t, T(/^veintitrés$/), T(/^veintitrés$/) + .6));
    camLook(V3(lerp(cp.x + .6, d23.x, zoom), lerp(cp.y - .4, d23.y, zoom), cp.z + lerp(6.5, 2.4, zoom)), V3(lerp(cp.x, d23.x, zoom), lerp(cp.y, d23.y, zoom), cp.z), 40);
  }, { sfx: [[0, 'whoosh', .6], [2.45, 'ding', .8]], overlay: (lt, p, t) => {
    const d = CO.userData.cal.userData.day(23); const [x, y] = project(d); arrowDown(x, y - 170, 1, t, T(/^veintitrés$/) + .3);
    const q = eBack(pr(t, T(/^veintitrés$/) + .5, T(/^veintitrés$/) + .8)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 1180); ctx.scale(q, q); ctx.rotate(-.05); txt('23 DE DICIEMBRE', 0, 0, 84, { color: '#ffd21f', stroke: 16 }); ctx.restore(); }
  } });

  // ===== 13-31 s INFO: quién tiene cuántos escaños
  const WIDE_A = { pos: V3(0, 10, 16.5), look: V3(0, 1.0, -2.2), fov: 60 }, WIDE_B = { pos: V3(0, 8.6, 14.5), look: V3(0, 1.2, -2.4), fov: 60 };
  shot(T(/^Vamos$/), CO, (lt, p, t) => {
    seats({ reveal: eIO(pr(lt, 0, 1.3)), hi: t > tPP ? ['PP'] : null });
    camMove(lt / 4.4, WIDE_A, WIDE_B);
  }, { sfx: [[0, 'rise', .5], [1.5, 'pop', .8]], overlay: (lt, p, t) => scoreboard(t) });
  const blockShot = (t0, party, side) => shot(t0, CO, (lt, p, t) => {
    seats({ hi: [party] }); const c = C[party];
    camMove(lt / 2.2, { pos: V3(c.x * .5 + side * 1.2, 6.8, c.z + 12.5), look: c, fov: 50 }, { pos: V3(c.x * .55 + side * .8, 6.0, c.z + 11), look: c, fov: 50 });
  }, { sfx: [[0, 'whoosh', .5], [.2, 'pop', .7]], overlay: (lt, p, t) => scoreboard(t) });
  blockShot(T(/^El$/, 2), 'PSOE', -1);
  blockShot(tVX - .05, 'VOX', 1);
  shot(tOT, CO, (lt, p, t) => {
    seats({});
    camMove(lt / 3, { pos: V3(0, 19, 6), look: V3(0, 0, -2.2), fov: 58 }, { pos: V3(0, 17, 5), look: V3(0, 0, -2.4), fov: 58 });
  }, { sfx: [[1.3, 'tick', .8], [1.6, 'tick', .8], [1.9, 'tick', .8], [2.4, 'ding', .7]], overlay: (lt, p, t) => {
    scoreboard(t); const q = eBack(pr(t, T(/^ciento$/, 2), T(/^ciento$/, 2) + .35)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 980); ctx.scale(q, q); txt('176', 0, 0, 220, { color: '#ffd21f', stroke: 24 }); ctx.restore(); }
  } });
  shot(T(/^PP$/, 1), CO, (lt, p, t) => {
    seats({ hi: ['PP', 'VOX'] });
    camMove(lt / 2.8, { pos: V3(5, 8.5, 13), look: V3(3, 1.0, -2), fov: 58 }, { pos: V3(4, 7.5, 12), look: V3(3, 1.0, -2), fov: 56 });
  }, { sfx: [[1.4, 'ding', .8]], overlay: (lt, p, t) => { scoreboard(t); majBar(t, T(/^PP$/, 1) + .1, [[132, COL.PP], [52, COL.VOX]], 'PP + VOX = 184  ✔', true); } });
  shot(T(/^PSOE$/, 0) - .12, CO, (lt, p, t) => {
    seats({ hi: LEFT });
    camMove(lt / 3.6, { pos: V3(-5, 8.5, 13), look: V3(-3, 1.0, -2), fov: 58 }, { pos: V3(-4, 7.5, 12), look: V3(-3, 1.0, -2), fov: 56 });
  }, { sfx: [[2.7, 'wahwah', .5]], overlay: (lt, p, t) => { scoreboard(t); majBar(t, T(/^PSOE$/, 0), [[117, COL.PSOE], [47, OTRO]], 'PSOE + SOCIOS: 164 COMO MÁXIMO', false); } });

  // ===== 31-41 s 2º GANCHO: el voto desde el extranjero
  shot(T(/^Pero$/), CA, (lt) => {
    CA.userData.lamp.intensity = 1.2; CA.userData.bulb.material.emissiveIntensity = .4;
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 100, look: [.3, -.1], talk: talkMouth(lt, lt < 1.6), blink: blinkAt(lt) });
    camMove(lt / 1.85, { pos: V3(.3, 1.2, 1.6), look: V3(.3, 1.08, -.6), fov: 34 }, { pos: V3(.3, 1.15, .9), look: V3(.3, 1.1, -.6), fov: 28 });
  }, { sfx: [[0, 'bubble', .4]] });
  const SP = () => { GL.userData.globe.updateMatrixWorld(true); return GL.userData.spainLocal.clone().applyMatrix4(GL.userData.globe.matrixWorld); };
  const envFlight = (t, t0) => { // los sobres salen de puntos del mundo y llegan al marcador de España
    const tgt = SP();
    GL.userData.envs.forEach((e, i) => {
      const st = t0 + i * .22, q = pr(t, st, st + 1.4); e.visible = q > 0 && q < 1; if (!e.visible) return;
      const a = hash(i) * Math.PI * 2, from = V3(Math.cos(a) * 4.4, (hash(i * 3) - .5) * 4, Math.sin(a) * 2.5 + 1.5);
      const mid = from.clone().lerp(tgt, .5).multiplyScalar(1.5);
      const u = eIO(q); e.position.set(0, 0, 0).addScaledVector(from, (1 - u) * (1 - u)).addScaledVector(mid, 2 * u * (1 - u)).addScaledVector(tgt, u * u);
      e.rotation.set(t * 3 + i, t * 2, 0);
    });
  };
  shot(T(/^¡el$/), GL, (lt, p, t) => {
    GL.userData.globe.rotation.y = -Math.PI / 2 - .9 + eOut(pr(lt, 0, 1.9)) * .9;
    envFlight(t, T(/^¡el$/) + .2);
    camMove(lt / 1.9, { pos: V3(0, 2.5, 18), look: V3(0, 0, 0), fov: 40 }, { pos: V3(0, 2.0, 10.5), look: V3(0, .4, 0), fov: 40 }, eOut);
  }, { blur: 3, sfx: [[0, 'whoosh', 1], [.1, 'rise', .6]], overlay: (lt, p, t) => { flash(lt, 0, .25); if (lt < .9) speedLines(lt, .5 * (1 - lt / .9)); } });
  shot(T(/^Fuera$/), GL, (lt, p, t) => {
    GL.userData.globe.rotation.y = -Math.PI / 2 + Math.sin(lt * .4) * .08;
    envFlight(t, T(/^¡el$/) + .2);
    const sp = SP(); camMove(lt / 2.6, { pos: V3(3.2, 3.2, 12.5), look: sp.clone().multiplyScalar(.5).add(V3(0, -.8, 0)), fov: 44 }, { pos: V3(2.4, 2.8, 11), look: sp.clone().multiplyScalar(.55).add(V3(0, -.8, 0)), fov: 44 });
  }, { sfx: [[.1, 'pop', .6], [.4, 'pop', .6], [.7, 'pop', .6]], overlay: (lt, p, t) => {
    card(t, T(/^Fuera$/) + .1, 999, W / 2, 520, 820, 400, 'VOTO DESDE EL EXTRANJERO', (x, y, w, h, l) => {
      const rows = [['PSOE', 37, COL.PSOE], ['PP', 32, COL.PP]];
      rows.forEach(([n, v, c], i) => { const yy = y + 50 + i * 95, g = eOut(pr(l, .3 + i * .2, 1.1 + i * .2)); txt(n, x + 70, yy + 10, 42, { color: INK, shadow: false, stroke: 0 }); ctx.fillStyle = c; ctx.fillRect(x + 150, yy - 25, (w - 300) * v / 40 * g, 60); txt('≈' + Math.round(v * g) + ' %', x + w - 70, yy + 10, 40, { color: INK, shadow: false, stroke: 0 }); });
      txt('≈1 % de todos los votos', x + w / 2, y + h - 22, 30, { color: '#555', shadow: false, stroke: 0 });
    });
    const sp = SP(); const [x, y] = project(sp); arrowDown(x, y - 90, .7, t, T(/^Fuera$/) + .5);
  } });
  shot(T(/^eso$/) - .2, CO, (lt, p, t) => {
    const sw = pr(t, T(/^Coruña/), T(/^Coruña/) + .25);
    seats({ swap: sw, hi: ['PSOE', 'BNG'], glow: Math.sin(Math.min(1, sw) * Math.PI) * .8 });
    camMove(lt / 3.8, { pos: SW.clone().add(V3(-.8, 4.4, 7.6)), look: SW, fov: 42 }, { pos: SW.clone().add(V3(-.5, 3.6, 6.2)), look: SW, fov: 40 });
  }, { sfx: [[1.7, 'pop', .9], [1.75, 'sparkle', .5]], overlay: (lt, p, t) => {
    const [x, y] = project(SW); puff(x, y, t, T(/^Coruña/), .8, '#ffffff');
    card(t, T(/^Coruña/) + .1, 999, W / 2, 520, 760, 300, 'A CORUÑA: 1 ESCAÑO', (x, y, w, h) => { pill('BNG', x + 150, y + h / 2, OTRO, 1, 50); txt('→', x + w / 2, y + h / 2 + 10, 90, { color: INK, shadow: false, stroke: 0 }); pill('PSOE', x + w - 150, y + h / 2, COL.PSOE, 1, 50); });
  } });

  // ===== Qué dice cada uno (mismo plano, mismo sitio para los tres)
  const repShot = (t0, who, a, label, col, text, camFrom, camTo, extraSfx = []) => shot(t0, JU, (lt, p, t) => {
    for (const r of [jVox, jPP, jPS]) r.visible = true; repsJ(lt, who);
    const P = a.root.position; camMove(lt / 4, { pos: P.clone().add(camFrom), look: V3(P.x, 1.0, P.z - .3), fov: 40 }, { pos: P.clone().add(camTo), look: V3(P.x, 1.05, P.z - .3), fov: 36 });
  }, { sfx: [[0, 'whoosh', .4], ...extraSfx], overlay: (lt, p, t) => { tag(jVox, 'VOX', COL.VOX); tag(jPP, 'PP', COL.PP); tag(jPS, 'PSOE', COL.PSOE); pill(text, W / 2, 520, col, eBack(pr(lt, .5, .8)), 50); } });
  repShot(T(/^Vox$/, 1), 'vox', jVox, 'VOX', COL.VOX, 'RECURRE EL VOTO EXTERIOR', V3(-.6, .9, 3.0), V3(-.3, .7, 2.2), [[1.2, 'thud', .6]]);
  repShot(T(/^PP$/, 2) - .12, 'pp', jPP, 'PP', COL.PP, 'NO IMPUGNA · INVESTIGAR EL CENSO', V3(.2, 1.0, 3.0), V3(.1, .8, 2.2));
  repShot(T(/^Y$/, 0), 'ps', jPS, 'PSOE', COL.PSOE, 'GRAVE SEMBRAR DUDAS', V3(.6, .9, 3.0), V3(.3, .7, 2.2));
  shot(T(/^La$/, 0), JU, (lt, p, t) => {
    for (const r of [jVox, jPP, jPS]) r.visible = true; repsJ(lt, null);
    const bang = pr(t, T(/^decidir/), T(/^decidir/) + .25); JU.userData.gavel.rotation.x = -Math.sin(bang * Math.PI) * .9;
    camMove(lt / 3.7, { pos: V3(-.2, 1.9, 2.6), look: V3(1.2, 1.5, -2.3), fov: 46 }, { pos: V3(.4, 1.9, 1.6), look: V3(1.6, 1.7, -2.5), fov: 44 });
    if (bang > .5 && bang < 1) shake(.02, lt);
  }, { sfx: [[0, 'whoosh', .4]], overlay: (lt, p, t) => {
    const d = JU.userData.cal.userData.day(15); const [x, y] = project(d); arrowDown(x, y - 110, .75, t, T(/^quince/));
    pill('JUNTA ELECTORAL CENTRAL', W / 2, 470, '#5a3b26', eBack(pr(lt, .2, .5)), 46);
    const q = eBack(pr(t, T(/^quince/) + .3, T(/^quince/) + .6)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 600); ctx.scale(q, q); txt('DECIDE ANTES DEL 15', 0, 0, 70, { color: '#ffd21f', stroke: 14 }); ctx.restore(); }
  } });
  // la sfx del mazo va con la palabra
  shots[shots.length - 1].sfx.push([T(/^decidir/) - T(/^La$/, 0) + .12, 'thud', 1]);

  // ===== La negociación PP-Vox (mesa fija en el Congreso)
  shot(T(/^Mientras$/), CO, (lt) => {
    seats({});
    posePlain(nPP, lt, { armR: 50, talk: talkMouth(lt, lt % 1.6 < .8) }); posePlain(nVox, lt + .7, { armL: 50, talk: talkMouth(lt, lt % 1.6 >= .8) });
    camMove(lt / 2.7, { pos: V3(NT.x - .6, 2.1, NT.z + 4.8), look: V3(NT.x, 1.0, NT.z - .6), fov: 44 }, { pos: V3(NT.x - .2, 2.0, NT.z + 4.0), look: V3(NT.x, 1.0, NT.z - .6), fov: 44 });
  }, { sfx: [[0, 'whoosh', .5]], overlay: () => { tag(nPP, 'PP', COL.PP); tag(nVox, 'VOX', COL.VOX); pill('NEGOCIAN', W / 2, 500, '#5a3b26', 1, 56); } });
  shot(T(/^PP$/, 4) - .12, CO, (lt, p, t) => {
    seats({});
    const cal = CO.userData.cal, d = cal.userData.day(23);
    camMove(lt / 5.3, { pos: V3(1.5, 4.0, 9.0), look: V3(-2.0, 3.0, -6), fov: 58 }, { pos: V3(-1.0, 4.6, 4.0), look: d, fov: 48 });
  }, { sfx: [[2.4, 'ding', .7]], overlay: (lt, p, t) => { const [x, y] = project(CO.userData.cal.userData.day(23)); arrowDown(x, y - 150, .9, t, T(/^veintitrés,$/)); pill('ACUERDO ANTES DEL 23?', W / 2, 1240, '#5a3b26', eBack(pr(lt, .4, .7)), 46); } });
  shot(T(/^¿Entrará$/), CO, (lt, p, t) => {
    seats({});
    posePlain(nPP, lt, {}); posePlain(nVox, lt + .7, { mood: 'neutral', look: [.3, -.4], armL: 30, armR: 30 });
    camMove(lt / 3.2, { pos: V3(NT.x + 1.2, 1.6, NT.z + 2.8), look: V3(NT.x + .5, 1.1, NT.z - .75), fov: 38 }, { pos: V3(NT.x + 1.0, 1.4, NT.z + 2.0), look: V3(NT.x + .6, 1.15, NT.z - .75), fov: 34 });
  }, { sfx: [[.3, 'pop', .6]], overlay: (lt, p, t) => { tag(nPP, 'PP', COL.PP); tag(nVox, 'VOX', COL.VOX); thought(lt, .2, 99, W / 2 + 200, 600, 170, (x, y, w, h, l) => { txt('?', x + w / 2, y + h / 2 + 50, 220, { color: '#5a3b26', stroke: 0, shadow: false }); }); pill('¿VOX EN EL GOBIERNO? SIN DECIDIR', W / 2, 1240, '#5a3b26', eBack(pr(t, T(/^Todavía$/, 0), T(/^Todavía$/, 0) + .3)), 40); } });

  // ===== Lo que te toca a ti
  shot(T(/^Y$/, 1), CA, (lt) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: 'shock', armL: 140, armR: 140, blink: 0 });
    camMove(lt / 1.8, { pos: V3(.3, 1.6, 4.5), look: V3(.3, 1.0, -.6), fov: 40 }, { pos: V3(.3, 1.25, 1.6), look: V3(.3, 1.1, -.6), fov: 34 }, eOut);
  }, { blur: 3, sfx: [[0, 'whoosh', .9], [.25, 'pop', .6]], overlay: (lt) => { flash(lt, 0, .2); pill('ESTO TE TOCA A TI', W / 2, 520, '#e0141b', eBack(pr(lt, .4, .7)), 56); } });
  shot(T(/^con$/, 1), CA, (lt, p, t) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'neutral', armL: 14, armR: 14, look: [-.6, -.3], blink: blinkAt(lt) });
    const cal = CA.userData.cal, d = cal.userData.day(31);
    camMove(lt / 5.6, { pos: V3(0, 1.7, 3.0), look: V3(-.8, 1.6, -2.2), fov: 44 }, { pos: V3(-1.3, 1.9, .6), look: d, fov: 40 });
  }, { sfx: [[3.0, 'ding', .6]], overlay: (lt, p, t) => {
    pill('GOBIERNO EN FUNCIONES', W / 2, 470, '#5a3b26', eBack(pr(lt, .2, .5)), 46);
    const [x, y] = project(CA.userData.cal.userData.day(31)); arrowDown(x, y - 110, .8, t, T(/^treinta$/, 1));
  } });
  shot(T(/^como$/), CA, (lt, p, t) => {
    const fl = lt > 1.4 ? (Math.sin(lt * 40) > .3 ? 1 : .25) : 1; CA.userData.lamp.intensity = 4 * fl; CA.userData.bulb.material.emissiveIntensity = fl;
    cNov.at(.3, 0, -.6).pose({ mood: lt > 1.6 ? 'sad' : 'neutral', armL: 14, armR: 14, look: [-.8, 0], blink: blinkAt(lt) });
    camMove(lt / 2.7, { pos: V3(-.9, 1.5, 1.6), look: V3(-1.6, 1.2, -1.6), fov: 46 }, { pos: V3(-1.2, 1.4, 1.0), look: V3(-1.9, 1.3, -1.7), fov: 44 });
  }, { sfx: [[1.4, 'click', .7], [1.8, 'click', .6]], overlay: (lt, p, t) => {
    card(t, T(/^bono$/), 999, W / 2, 560, 820, 380, 'BONO SOCIAL DE LA LUZ', (x, y, w, h, l) => {
      txt('Descuento extra', x + w / 2, y + 50, 44, { color: INK, shadow: false, stroke: 0 });
      txt('42,5 % → 35 %', x + w / 2, y + 120, 54, { color: '#d9262c', shadow: false, stroke: 0 });
      txt('desde el 1 de enero si no se prorroga', x + w / 2, y + 185, 30, { color: '#555', shadow: false, stroke: 0 });
    });
  } });
  shot(T(/^Las$/), CA, (lt) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: 'happy', armL: 14, armR: 120, handR: passHand, blink: blinkAt(lt) });
    camMove(lt / 3.6, { pos: V3(1.2, 1.3, 2.2), look: V3(.4, 1.1, -.6), fov: 38 }, { pos: V3(.9, 1.25, 1.6), look: V3(.35, 1.12, -.6), fov: 34 });
  }, { sfx: [[.4, 'sparkle', .6]], overlay: (lt) => pill('TRANSPORTE: SIGUE EN 2027 ✔', W / 2, 520, '#1e8f3a', eBack(pr(lt, .9, 1.2)), 46) });
  // ===== cierre con votación
  shot(T(/^¿Habrá$/), CA, (lt, p, t) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 3.3), blink: blinkAt(lt) });
    camMove(lt / 5.5, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.6, 3.0), look: V3(.65, 1.1, -1.0), fov: 44 });
  }, { sfx: [[0, 'pop', .7], [.4, 'pop', .7]], overlay: (lt, p, t) => {
    for (const [i, lab, col, x] of [[0, 'SÍ 👍', '#2ecc71', W / 2 - 220], [1, 'NO 👎', '#ff3b30', W / 2 + 220]]) { const q = eBack(pr(lt, .1 + i * .25, .4 + i * .25)); if (q <= 0) continue; ctx.save(); ctx.translate(x, 520); ctx.scale(q, q); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-170, -75, 340, 150, 36); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); txt(lab, 0, 10, 70, { shadow: false }); ctx.restore(); }
    const q = pr(lt, .8, 1.1); if (q > 0) { ctx.globalAlpha = q; txt('¿GOBIERNO ANTES DE NAVIDAD?', W / 2, 680, 50, { color: '#ffd21f', stroke: 12 }); ctx.globalAlpha = 1; }
    endCard(t, S.dur - 2.0);
  } });
  S.shots = shots;
}
