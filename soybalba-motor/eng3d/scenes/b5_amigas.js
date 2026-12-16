// b5 — SoyBalba (él): "Las amigas de Vera" — el interrogatorio. Pareja con g5 (Vera).
import { V3, Actor, camMove, wordT, pr, eIn, eBack, W, H, ctx, txt, thought, flash, endCard, talkMouth, blinkAt, emojiPop } from '../core.js';
import { barSet, twinkle } from '../sets5.js';
import { pill, stamp, dim, vote2 } from './ui4.js';
import { phoneHand, phoneChat, bigTag, povBadge } from './ui5.js';
import { BALBA, VERA, AMIGAS } from './b1_visto.js';

// foco de interrogatorio: oscurece todo menos un círculo
export function spot(x, y, r, a = .6) { ctx.save(); const g = ctx.createRadialGradient(x, y, r * .55, x, y, r * 1.25); g.addColorStop(0, 'rgba(0,0,20,0)'); g.addColorStop(1, `rgba(0,0,20,${a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
// bocadillo de pregunta con la amiga que habla
export function askCard(t, t0, who, col, text, y = 380, d = 99) { const q = eBack(pr(t, t0, t0 + .25)); if (q <= 0 || t > t0 + d) return; ctx.save(); ctx.translate(W / 2, y); ctx.scale(q, q); ctx.font = '800 52px Baloo'; const w = Math.max(560, ctx.measureText(text).width + 120); ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 24; ctx.beginPath(); ctx.roundRect(-w / 2, -70, w, 150, 40); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2 + 30, -100, 220, 56, 28); ctx.fill(); txt(who, -w / 2 + 140, -64, 34, { stroke: 0, shadow: false, weight: 900 }); txt(text, 0, 30, 52, { color: '#1b1b22', stroke: 0, shadow: false, weight: 800 }); ctx.restore(); }
export const NAMES = ['LUCÍA', 'CARLA', 'NOE'];
export const AMCOL = AMIGAS.map(a => a.body);
export function mesa(BAR, BALBAc, VERAc) {
  const b = new Actor(BAR, BALBAc), v = new Actor(BAR, VERAc), am = AMIGAS.map(st => new Actor(BAR, st));
  const place = (lt, ob = {}, ov = {}, oa = {}, vAway = false) => {
    b.at(.6, 0, -1.45).pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, look: [0, 0], blink: blinkAt(lt) }, ob));
    v.visible = !vAway; if (!vAway) v.at(-.35, 0, -1.6).pose(Object.assign({ mood: 'happy', armL: 14, armR: 14, look: [.4, 0], blink: blinkAt(lt, 2) }, ov));
    am.forEach((a, i) => a.at([-.45, 1.65, 1.5][i], 0, [-.75, -.75, -1.7][i]).pose(Object.assign({ mood: 'smug', armL: 20, armR: 20, look: [[.4, 0], [-.4, 0], [-.4, 0]][i], blink: blinkAt(lt, i + 3) }, (oa[i] || oa.all || {}))));
  };
  return { b, v, am, place };
}

export function build(S) {
  S.fx = true; S.handle = '@SOYBALBA'; S.endText = 'SÍGUEME · TÚ DECIDES EL CAP. 6';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /TRES|INTERROGATORIO|EX|TINDER|CAPTURA|SEMANA|SUSPENDIDO/.test(w) ? '#ff5a5a' : /VERA|LUCÍA/.test(w) ? '#ff8fc0' : null;
  const BAR = barSet(); const { place } = mesa(BAR, BALBA, VERA);
  const camWide = (p) => camMove(p, { pos: V3(.6, 1.5, 3.4), look: V3(.6, 1.2, -1.1), fov: 46 }, { pos: V3(.6, 1.45, 2.6), look: V3(.6, 1.22, -1.1), fov: 42 });
  const camB = (p) => camMove(p, { pos: V3(.6, 1.5, 1.4), look: V3(.6, 1.25, -1.35), fov: 38 }, { pos: V3(.6, 1.45, .85), look: V3(.6, 1.27, -1.35), fov: 34 });
  const camAm = (i, p) => { const x = [-.45, 1.65, 1.5][i], z = [-.75, -.75, -1.7][i]; camMove(p, { pos: V3(x + (i ? -.5 : .5), 1.55, z + 2.4), look: V3(x, 1.2, z), fov: 38 }, { pos: V3(x + (i ? -.4 : .4), 1.5, z + 1.8), look: V3(x, 1.22, z), fov: 35 }); };
  const camTop = (p) => camMove(p, { pos: V3(-1.6, 1.6, 2.4), look: V3(.6, 1.2, -1.2), fov: 44 }, { pos: V3(-1.1, 1.55, 1.8), look: V3(.6, 1.22, -1.2), fov: 40 });
  const shots = []; const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  const tQ1 = T(/^Primera$/), tQ2 = T(/^Segunda/), tQ3 = T(/^Tercera/), tSe = T(/^Se$/), tBroma = T(/^Intento$/), tBano = T(/^baño,/), tSem = T(/semana/), tPara = T(/^¿Una$/), tVote = T(/^¿Tú$/);
  S.hits = [[T(/^Tres\./), 1], [T(/^solo\./), .7], [T(/^interrogatorio\./), .9], [T(/^ex/), .9], [tQ3, 1], [T(/^Tinder/), 1.2], [T(/^captura\./), 1], [tSem, 1.3]];
  const tw = (lt) => twinkle(BAR, lt);

  // ===== GANCHO: tres amigas, yo solo
  shot(0, BAR, (lt, p, t) => { tw(t); place(lt, { mood: t > T(/^Tres\./) ? 'shock' : 'happy', sweat: pr(t, T(/^solo\./), T(/^solo\./) + .4) }, {}, { all: { mood: 'smug' } }); camWide(lt / 4); },
    { whip: false, sfx: [[.2, 'pop', .6]], overlay: (lt, p, t) => { pill('LAS AMIGAS DE VERA 👯‍♀️', W / 2, 420, '#8a5cc2', eBack(pr(lt, .1, .35)), 56); bigTag(t, T(/^Tres\./), '3 VS 1 😰', '#ffd21f', W / 2, 1180, 120); } });
  shot(T(/^Me$/), BAR, (lt, p, t) => { tw(t); place(lt, { mood: 'tired', sweat: .7 }, { mood: 'happy' }, { all: { mood: 'angry' } }); camTop(lt / 3); },
    { sfx: [[0, 'boing', .4]], overlay: (lt, p, t) => { spot(W / 2, 900, 380, .65); stamp(t, T(/^interrogatorio\./), 'INTERROGATORIO 🔦', '#ff5a5a', 420, 96); } });
  // ===== LAS PREGUNTAS
  shot(tQ1, BAR, (lt, p, t) => { tw(t); place(lt, { mood: t > T(/^Fácil\./) ? 'smug' : 'neutral', talk: t > T(/^Fácil\./) ? talkMouth(lt) : 0 }, {}, { 0: { talk: talkMouth(lt) } }); camAm(0, lt / 3); },
    { overlay: (lt, p, t) => { askCard(t, tQ1 + .1, 'LUCÍA', AMCOL[0], '¿A qué te dedicas?'); if (t > T(/^Fácil\./)) pill('FÁCIL 😎', W / 2, 1220, '#2ecc71', eBack(pr(t, T(/^Fácil\./), T(/^Fácil\./) + .25)), 60); } });
  shot(tQ2, BAR, (lt, p, t) => { tw(t); place(lt, { mood: 'shock', sweat: .8 }, {}, { 1: { talk: talkMouth(lt), mood: 'smug' } }); camAm(1, lt / 3); },
    { sfx: [[0, 'whoosh', .4]], overlay: (lt, p, t) => { askCard(t, tQ2 + .1, 'CARLA', AMCOL[1], '¿Y tu ex? 👀'); if (t > T(/^Menos$/)) pill('MENOS FÁCIL 😬', W / 2, 1220, '#ff9f1a', eBack(pr(t, T(/^Menos$/), T(/^Menos$/) + .25)), 60); } });
  // ===== 2º GANCHO: Vera Tinder
  shot(tQ3, BAR, (lt, p, t) => { tw(t); place(lt, { mood: 'shock', sweat: 1 }, { mood: 'laugh' }, { 2: { talk: talkMouth(lt), mood: 'smug', armR: 150, handR: phoneHand(1) } }); camAm(2, .3 + lt / 2); },
    { sfx: [[0, 'pop', .8]], overlay: (lt, p, t) => { flash(lt, 0, .2, '255,80,40'); askCard(t, tQ3 + .1, 'NOE', AMCOL[2], '¿Y lo de «Vera Tinder»? 🔥'); } });
  shot(tSe, BAR, (lt, p, t) => { tw(t); place(lt, { mood: 'shock', sweat: 1, armL: 150, armR: 150 }, { mood: 'smug' }, { all: { mood: 'laugh' } }); camB(lt / 2); },
    { overlay: (lt, p, t) => { dim(.3); bigTag(t, tSe, 'SE LO HABÍA CONTADO', '#ffd21f', W / 2, 400, 86); bigTag(t, T(/^todas\./), 'A TODAS 😱', '#ff8fc0', W / 2, 560, 110, .06);
      if (t > T(/^captura\./)) phoneChat(t, { name: 'Las de siempre 💅', avatar: '#8a5cc2', x: W / 2, y: 1150, s: .55, rot: .05, tIn: T(/^captura\./), status: () => 'Vera, Lucía, Carla, Noe', msgs: [{ me: false, text: '📸 Captura: «Vera Tinder 🔥»', t: T(/^captura\./) }, { me: false, text: 'JAJAJAJA 💀', t: T(/^captura\./) + .4 }] }); } });
  // ===== LA BROMA
  shot(tBroma, BAR, (lt, p, t) => { tw(t); place(lt, { mood: t > T(/^Nadie$/) ? 'tired' : 'laugh', talk: t < T(/^Nadie$/) ? talkMouth(lt) : 0 }, { mood: 'neutral' }, { all: { mood: 'neutral' }, 0: { mood: 'neutral', armR: 150, handR: phoneHand(1) } }); camWide(.5 + lt / 4); },
    { overlay: (lt, p, t) => { pill('UNA BROMA 🤡', W / 2, 420, '#14183a', eBack(pr(lt, .05, .3)), 56); if (t > T(/^Nadie$/)) { emojiPop(t, T(/^Nadie$/), '🦗', W - 200, 700, 130); stamp(t, T(/^ríe\./), '0 RISAS', '#ff5a5a', 600, 90); }
      if (t > T(/^Lucía$/)) { const q = eBack(pr(t, T(/^Lucía$/), T(/^Lucía$/) + .25)); ctx.save(); ctx.translate(W / 2, 1180); ctx.rotate(-.04); ctx.scale(q, q); ctx.fillStyle = '#fff8c4'; ctx.beginPath(); ctx.roundRect(-330, -120, 660, 240, 20); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#1b1b22'; ctx.stroke(); txt('📝 NOTAS DE LUCÍA', 0, -60, 40, { color: '#8a5cc2', stroke: 0, shadow: false, weight: 900 }); txt('Balba: humor 2/10', 0, 10, 44, { color: '#1b1b22', stroke: 0, shadow: false, weight: 800 }); txt('Ex: sospechoso ⚠️', 0, 70, 44, { color: '#e8262e', stroke: 0, shadow: false, weight: 800 }); ctx.restore(); } } });
  // ===== VERA AL BAÑO: «tienes una semana»
  shot(tBano - .6, BAR, (lt, p, t) => { tw(t); const away = t > tBano + .3; place(lt, { mood: t > tSem ? 'shock' : 'neutral', sweat: t > tSem ? 1 : 0 }, { mood: 'happy' }, { all: { mood: 'angry', look: [0, 0], talk: t > T(/^dicen/) ? talkMouth(lt) : 0 } }, away); camTop(.4 + lt / 3); },
    { blur: 1, sfx: [[0, 'whoosh', .5]], overlay: (lt, p, t) => { if (t > tBano) emojiPop(t, tBano, '🚻', 180, 520, 120); if (t > T(/^miran/)) spot(W / 2, 900, 340, .7); bigTag(t, tSem - .2, '«TIENES UNA SEMANA»', '#ff5a5a', W / 2, 420, 96); } });
  shot(tPara, BAR, (lt, p, t) => { tw(t); place(lt, { mood: 'shock', sweat: 1, talk: talkMouth(lt) }, {}, { all: { mood: 'smug' } }, true); camB(lt / 2.5); },
    { overlay: (lt, p, t) => { thought(lt, .1, 99, W / 2 + 220, 560, 150, (x, y, w, h) => { txt('⏳❓', x + w / 2, y + h / 2 + 12, 90, { stroke: 0, shadow: false }); }); if (t > T(/^No$/)) stamp(t, T(/^No$/), 'NO ME LO HAN DICHO 😶', '#ffd21f', 1150, 80); } });
  // ===== VOTO
  shot(tVote, BAR, (lt, p, t) => { tw(t); place(lt, { mood: 'smug', look: [0, 0], talk: talkMouth(lt, t < T(/^Comenta\./)) }, {}, { all: { mood: 'neutral' } }); camB(.3 + lt / 8); },
    { sfx: [[.1, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'APROBADO ✅', 'SUSPENDIDO ❌', '¿Y TÚ? COMENTA 👇'); if (t > T(/^Lo$/)) pill('LO MÁS VOTADO = CAP. 6 👀', W / 2, 800, '#14183a', eBack(pr(t, T(/^Lo$/), T(/^Lo$/) + .25)), 50); if (t > T(/^Vera\.$/, 1)) pill('SU VERSIÓN 👉 @SOYVERA', W / 2, 910, '#ff6fa3', eBack(pr(t, T(/^Vera\.$/, 1), T(/^Vera\.$/, 1) + .25)), 50); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = (t) => povBadge(t, 'ÉL · SOYBALBA', '#f28a1e');
}
