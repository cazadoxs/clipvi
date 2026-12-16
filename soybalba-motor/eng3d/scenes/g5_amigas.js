// g5 — Vera (ella): "Las amigas" — su versión del interrogatorio. Pareja con b5 (Balba).
import { V3, camMove, wordT, pr, eBack, W, H, ctx, txt, thought, flash, endCard, talkMouth, emojiPop } from '../core.js';
import { barSet, twinkle } from '../sets5.js';
import { pill, stamp, dim, vote2 } from './ui4.js';
import { phoneHand, bigTag, povBadge } from './ui5.js';
import { BALBA, VERA } from './b1_visto.js';
import { spot, askCard, mesa, AMCOL } from './b5_amigas.js';

export function build(S) {
  S.fx = true; S.handle = '@SOYVERA'; S.endText = 'SÍGUEME · TÚ DECIDES EL CAP. 6';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /EXAMEN|SEMANA|EX|ROJO|TINDER|MALÍSIMA|PÁLIDO|CONTROLADO|SUSPENDIDO/.test(w) ? '#ff5a5a' : /BALBA/.test(w) ? '#f28a1e' : /LUCÍA|CARLA|NOE/.test(w) ? '#c9a2ff' : null;
  const BAR = barSet(); const { place } = mesa(BAR, BALBA, VERA);
  const camWide = (p) => camMove(p, { pos: V3(.6, 1.5, 3.4), look: V3(.6, 1.2, -1.1), fov: 46 }, { pos: V3(.6, 1.45, 2.6), look: V3(.6, 1.22, -1.1), fov: 42 });
  const camV = (p) => camMove(p, { pos: V3(.7, 1.55, .9), look: V3(-.35, 1.25, -1.6), fov: 40 }, { pos: V3(.5, 1.5, .4), look: V3(-.35, 1.27, -1.6), fov: 35 });
  const camB = (p) => camMove(p, { pos: V3(.6, 1.5, 1.4), look: V3(.6, 1.25, -1.45), fov: 38 }, { pos: V3(.6, 1.45, .85), look: V3(.6, 1.27, -1.45), fov: 34 });
  const camAm = (i, p) => { const x = [-.45, 1.65, 1.5][i], z = [-.75, -.75, -1.7][i]; camMove(p, { pos: V3(x + (i ? -.5 : .5), 1.55, z + 2.4), look: V3(x, 1.2, z), fov: 38 }, { pos: V3(x + (i ? -.4 : .4), 1.5, z + 1.8), look: V3(x, 1.22, z), fov: 35 }); };
  const camSide = (p) => camMove(p, { pos: V3(2.8, 1.6, 2.0), look: V3(.4, 1.2, -1.2), fov: 44 }, { pos: V3(2.2, 1.55, 1.4), look: V3(.4, 1.22, -1.2), fov: 40 });
  const shots = []; const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  const tLuc = T(/^Lucía,/), tQ1 = T(/^Primera/), tQ2 = T(/^Segunda/), tQ3 = T(/^tercera/i), tEl = T(/^Él$/), tMe = T(/^Me$/), tVol = T(/^volver,/), tLes = T(/^Les$/), tTranq = T(/Tranquila/), tVote = T(/^¿Tú$/);
  S.hits = [[T(/^examen\./), 1], [T(/^preguntas\./), .8], [T(/^rojo\./), .9], [T(/^Tinder/), 1.2], [T(/^Malísima\./), .8], [T(/^p[aá]lid/), 1], [T(/controlado/), 1.3]];
  const tw = (t) => twinkle(BAR, t);
  const notes = (t, t0, lines) => { const q = eBack(pr(t, t0, t0 + .25)); if (q <= 0) return; ctx.save(); ctx.translate(W / 2, 1150); ctx.rotate(.03); ctx.scale(q, q); ctx.fillStyle = '#fff8c4'; ctx.beginPath(); ctx.roundRect(-340, -150, 680, 120 + lines.length * 62, 20); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#1b1b22'; ctx.stroke(); txt('📝 PREGUNTAS PARA BALBA', 0, -95, 38, { color: '#8a5cc2', stroke: 0, shadow: false, weight: 900 }); lines.forEach(([s, tt], i) => { if (t >= tt) txt(s, 0, -30 + i * 62, 42, { color: '#1b1b22', stroke: 0, shadow: false, weight: 800 }); }); ctx.restore(); };

  // ===== GANCHO: fue un examen
  shot(0, BAR, (lt, p, t) => { tw(t); place(lt, { mood: 'happy' }, { mood: 'laugh', talk: talkMouth(lt) }, { all: { mood: 'smug' } }); camWide(lt / 4); },
    { whip: false, sfx: [[.2, 'pop', .6]], overlay: (lt, p, t) => { pill('CONOCE A MIS AMIGAS 👯‍♀️', W / 2, 420, '#8a5cc2', eBack(pr(lt, .1, .35)), 56); stamp(t, T(/^examen\./), 'FUE UN EXAMEN 📝', '#ff5a5a', 1150, 96); } });
  shot(tLuc, BAR, (lt, p, t) => { tw(t); place(lt, { mood: 'neutral' }, { mood: 'smug' }, { all: { mood: 'smug', armR: 150, handR: phoneHand(1) } }); camSide(lt / 3); },
    { overlay: (lt, p, t) => { ['LUCÍA', 'CARLA', 'NOE'].forEach((n, i) => { const tt = [tLuc, T(/^Carla/), T(/^Noe/)][i]; if (t > tt) pill(n, [260, 540, 820][i], 400, AMCOL[i], eBack(pr(t, tt, tt + .25)), 52); }); notes(t, T(/^Llevaban/), [['1. ¿A qué te dedicas?', T(/^Llevaban/) + .3], ['2. ¿Y tu ex? 👀', T(/^Llevaban/) + .7], ['3. Lo de «Vera Tinder» 🔥', T(/^Llevaban/) + 1.1]]); } });
  // ===== LAS PREGUNTAS (resumen rápido)
  shot(tQ1, BAR, (lt, p, t) => { tw(t); place(lt, { mood: t > tQ2 ? 'shock' : 'smug', sweat: t > T(/^rojo\./) ? 1 : 0, blush: t > T(/^rojo\./) }, { mood: 'laugh' }, { 0: { talk: t < tQ2 ? talkMouth(lt) : 0 }, 1: { talk: t > tQ2 ? talkMouth(lt) : 0 } }); camB(lt / 3); },
    { overlay: (lt, p, t) => { if (t < tQ2) askCard(t, tQ1 + .1, 'LUCÍA', AMCOL[0], '¿A qué te dedicas?'); else askCard(t, tQ2 + .05, 'CARLA', AMCOL[1], '¿Y tu ex? 👀'); if (t > T(/^Bien\./) && t < tQ2) pill('BIEN ✅', W / 2, 1220, '#2ecc71', eBack(pr(t, T(/^Bien\./), T(/^Bien\./) + .25)), 60); if (t > T(/^rojo\./)) stamp(t, T(/^rojo\./), 'ROJO COMO UN TOMATE 🍅', '#ff5a5a', 1220, 80); } });
  shot(tQ3, BAR, (lt, p, t) => { tw(t); place(lt, { mood: 'shock', sweat: 1 }, { mood: 'smug' }, { 2: { mood: 'smug', talk: talkMouth(lt), armR: 150, handR: phoneHand(1) } }); camAm(2, .3 + lt / 2); },
    { sfx: [[0, 'pop', .8]], overlay: (lt, p, t) => { if (t > T(/^Tinder/)) { flash(t - T(/^Tinder/), 0, .2, '255,80,40'); askCard(t, T(/^Tinder/), 'NOE', AMCOL[2], '¿Y lo de «Vera Tinder»? 🔥'); } if (t > T(/^Esa$/)) pill('ELEGIDA POR LUCÍA 😈', W / 2, 1220, AMCOL[0], eBack(pr(t, T(/^Esa$/), T(/^Esa$/) + .25)), 54); } });
  // ===== LA BROMA
  shot(tEl, BAR, (lt, p, t) => { tw(t); place(lt, { mood: t > T(/^Malísima/) ? 'tired' : 'laugh', talk: t < T(/^Malísima/) ? talkMouth(lt) : 0 }, { mood: t > T(/^Yo$/) ? 'laugh' : 'neutral' }, { all: { mood: 'neutral' } }); camWide(.4 + lt / 4); },
    { overlay: (lt, p, t) => { pill('UNA BROMA 🤡', W / 2, 420, '#14183a', eBack(pr(lt, .05, .3)), 56); if (t > T(/^Malísima/)) stamp(t, T(/^Malísima/), 'MALÍSIMA 💀', '#ff5a5a', 600, 96); if (t > T(/^Nadie$/)) emojiPop(t, T(/^Nadie$/), '🦗', W - 200, 800, 130); if (t > T(/^Yo$/)) emojiPop(t, T(/^Yo$/), '🤭', 200, 800, 130); } });
  // ===== 2º GANCHO: al volver del baño
  shot(tMe, BAR, (lt, p, t) => { tw(t); const back = t > tVol; place(lt, { mood: back ? 'shock' : 'neutral', sweat: back ? 1 : 0, pale: back }, { mood: 'neutral' }, { all: { mood: back ? 'smug' : 'angry', look: [0, 0], talk: !back ? talkMouth(lt) : 0 } }, !back); camB(.3 + lt / 3); },
    { blur: 1, sfx: [[0, 'whoosh', .5]], overlay: (lt, p, t) => { if (t < tVol) { spot(W / 2, 900, 340, .65); emojiPop(t, tMe + .2, '🚻', 180, 520, 120); pill('2 MINUTOS ⏱️', W / 2, 420, '#14183a', eBack(pr(t, T(/^dos$/), T(/^dos$/) + .25)), 56); } else bigTag(t, T(/^p[aá]lid/), 'PÁLIDO 😶', '#ffd21f', W / 2, 420, 120); } });
  shot(tLes, BAR, (lt, p, t) => { tw(t); place(lt, { mood: 'tired', sweat: .7 }, { mood: t > tTranq ? 'shock' : 'neutral', talk: t < T(/^Y$/, 3) ? talkMouth(lt) : 0 }, { 0: { mood: 'smug', talk: t > tTranq ? talkMouth(lt) : 0 }, all: { mood: 'smug' } }); camAm(0, lt / 3); },
    { overlay: (lt, p, t) => { askCard(t, tLes + .1, 'VERA', '#ff6fa3', '¿Qué le habéis dicho? 🤨', 380, tTranq - tLes - .1); if (t > tTranq) askCard(t, tTranq, 'LUCÍA', AMCOL[0], '«Tranquila. Lo tenemos controlado» 😈', 380); if (t > T(/controlado/)) stamp(t, T(/controlado/) + .3, '¿¿QUÉ HABÉIS HECHO?? 😱', '#ff5a5a', 1180, 80); } });
  // ===== VOTO
  shot(tVote, BAR, (lt, p, t) => { tw(t); place(lt, { mood: 'tired' }, { mood: 'smug', look: [0, 0], talk: talkMouth(lt, t < T(/^Comenta\./)) }, { all: { mood: 'smug' } }); camV(.3 + lt / 8); },
    { sfx: [[.1, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'APROBADO ✅', 'SUSPENDIDO ❌', '¿Y TÚ? COMENTA 👇'); const tl = T(/^votado/) - .4; if (t > tl) pill('LO MÁS VOTADO = CAP. 6 👀', W / 2, 800, '#14183a', eBack(pr(t, tl, tl + .25)), 50); const tb = T(/^Balba\.$/); if (t > tb) pill('SU VERSIÓN 👉 @SOYBALBA', W / 2, 910, '#f28a1e', eBack(pr(t, tb, tb + .25)), 50); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = (t) => povBadge(t, 'ELLA · VERA', '#ff6fa3');
}
