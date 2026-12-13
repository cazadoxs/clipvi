// g2 — Vera (ella): "La primera cita: ¿quién paga?" — su versión. Pareja con b2 (Balba).
import { V3, Actor, camMove, wordT, pr, eIn, eBack, W, H, ctx, txt, thought, flash, speedLines, endCard, talkMouth, blinkAt, emojiPop } from '../core.js';
import { dormitorioSet, citaSet, twinkle, candle } from '../sets5.js';
import { pill, stamp, dim, vote2 } from './ui4.js';
import { phoneHand, clockJump, bigTag, povBadge, hearts, walletHand, ticket } from './ui5.js';
import { BALBA, VERA } from './b1_visto.js';

export function build(S) {
  S.fx = true; S.handle = '@SOYVERA'; S.endText = 'SÍGUEME · MAÑANA OTRA';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /CUENTA|MEDIAS|FATAL|RARÍSIMA|TARDE|OFENDO/.test(w) ? '#ff5a5a' : /BALBA/.test(w) ? '#ffb347' : null;
  const DG = dormitorioSet({ wall: '#c46a9a', wallLine: '#b85f8e', duvet: '#ff9ec4', accent: '#ffd21f', poster: 'SELF\nLOVE' }), C = citaSet();
  const vd = new Actor(DG, VERA), b = new Actor(C, BALBA), v = new Actor(C, VERA);
  const seatB = (lt, o = {}) => b.at(-.45, .38, -1.1).pose(Object.assign({ legsHidden: true, mood: 'happy', armL: 20, armR: 20, look: [.4, 0], blink: blinkAt(lt) }, o));
  const seatV = (lt, o = {}) => { v.visible = true; v.at(.45, .38, -1.1).pose(Object.assign({ legsHidden: true, mood: 'happy', armL: 20, armR: 20, look: [-.4, 0], blink: blinkAt(lt, 2) }, o)); };
  const camWide = (p) => camMove(p, { pos: V3(0, 1.85, 3.0), look: V3(0, 1.3, -.8), fov: 44 }, { pos: V3(0, 1.75, 2.3), look: V3(0, 1.35, -.8), fov: 40 });
  const camB = (p) => camMove(p, { pos: V3(-.2, 1.75, 1.5), look: V3(-.45, 1.55, -1.1), fov: 38 }, { pos: V3(-.3, 1.72, 1.0), look: V3(-.45, 1.57, -1.1), fov: 34 });
  const camV = (p) => camMove(p, { pos: V3(.2, 1.75, 1.5), look: V3(.45, 1.6, -1.1), fov: 38 }, { pos: V3(.3, 1.72, 1.0), look: V3(.45, 1.62, -1.1), fov: 34 });
  const camTop = (p) => camMove(p, { pos: V3(0, 3.0, 1.5), look: V3(0, .8, -.5), fov: 42 }, { pos: V3(0, 2.7, 1.1), look: V3(0, .8, -.5), fov: 40 });
  const camRoom = (p) => camMove(p, { pos: V3(1.6, 1.7, 2.6), look: V3(.4, 1.1, -.6), fov: 44 }, { pos: V3(1.1, 1.6, 1.8), look: V3(.4, 1.15, -.6), fov: 40 });
  const upd = (t) => { candle(C, t); twinkle(C, t); C.userData.bill.visible = t > T(/^llega$/) && t < T(/^Le$/); C.userData.dessert.visible = t > T(/^hambre,/); };
  const shots = []; const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  const outfits = ['#ff6fa3', '#7fd3ff', '#b28cff', '#ff6fa3'];
  S.hits = [[T(/^ti\./), 1], [T(/^ropa!/), .8], [T(/^mono\./), .6], [T(/^vale\./), .7], [T(/^medio\./), .9], [T(/^juro!/), .9], [T(/^paga\./), 1.1], [T(/^rarísima\./), .9], [T(/^fatal\?/), 1]];

  // ===== GANCHO: la cuenta en medio y ella sin saber qué hacer
  shot(0, C, (lt, p, t) => { upd(t); C.userData.bill.visible = true; seatV(lt, { mood: 'shock', armR: 150, handR: phoneHand(1), sweat: .6, look: [-.2, .6] }); seatB(lt, { mood: 'neutral', look: [.2, .6] }); camWide(lt / 4.4); },
    { whip: false, sfx: [[.2, 'pop', .6]], overlay: (lt, p, t) => { ticket(t, .15, W / 2, 470, 58, 4.1, .75); stamp(t, T(/^ti\./), '¿Y AHORA QUÉ? 😬', '#ffd21f', 1150, 90); } });
  // ===== PREPARÁNDOSE (tarde por la ropa)
  shot(T(/^Primera$/), DG, (lt, p, t) => { twinkle(DG, t); const k = Math.min(3, Math.floor(Math.max(0, t - T(/^¡pero/)) / .45)); vd.at(.4, 0, -.6).pose({ mood: k < 3 ? 'neutral' : 'happy', armL: 40, armR: 140, body: outfits[k], look: [0, 0], blink: blinkAt(lt), talk: talkMouth(lt) }); camRoom(lt / 4.3); },
    { overlay: (lt, p, t) => { pill('PRIMERA CITA CON BALBA 🕯️', W / 2, 460, '#8c2f39', eBack(pr(lt, .05, .3)), 52); clockJump(t, T(/^Llego$/), '+20 MIN', W / 2, 640, .9, 1); const k = Math.max(0, t - T(/^¡pero/)); if (k > 0) { flash(k % .45, 0, .12); bigTag(t, T(/^tres$/), 'x3 👗', '#ffd21f', W / 2, 820, 130); } } });
  shot(T(/^Él$/), C, (lt, p, t) => { upd(t); v.visible = false; seatB(lt, { mood: 'smug', armL: 120, look: [0, 0] }); camB(lt / 2.7); },
    { overlay: (lt, p, t) => { emojiPop(t, T(/^camisa/), '👔', W / 2 + 300, 520, 130); pill('QUÉ MONO 🥹', W / 2, 460, '#ff6fa3', eBack(pr(t, T(/^Qué$/), T(/^Qué$/) + .25)), 60); hearts(t, T(/^mono\./), 8); } });
  // ===== PEDIR
  shot(T(/^Pido$/), C, (lt, p, t) => { upd(t); seatB(lt); seatV(lt, { mood: t > T(/^y$/, 0) ? 'laugh' : 'neutral', talk: talkMouth(lt), sweat: t < T(/^y$/, 0) ? .4 : 0 }); camV(lt / 3.5); },
    { overlay: (lt, p, t) => { pill('ALGO LIGERITO 🥗', W / 2, 460, '#2ecc71', eBack(pr(t, T(/^ligerito,/), T(/^ligerito,/) + .25)), 56); emojiPop(t, T(/^nerviosa…/), '😅', W / 2 + 300, 640, 130); emojiPop(t, T(/^hambre,/), '🌮', W / 2 - 300, 620, 130); emojiPop(t, T(/^hambre,/) + .25, '🍰', W / 2 - 120, 560, 130); stamp(t, T(/^vale\./), 'VALE 🙈', '#ffd21f', 1150, 100); } });
  // ===== 2º GANCHO: la cuenta
  shot(T(/^Y$/, 0), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'neutral', look: [.2, .7] }); seatV(lt, { mood: 'shock', look: [-.2, .7] }); t < T(/^Justo/) ? camMove(lt / 1.2, { pos: V3(0, 1.8, 2.6), look: V3(0, 1.2, -.7), fov: 44 }, { pos: V3(0, 1.5, 1.2), look: V3(0, 1.1, -.6), fov: 36 }, eIn) : camTop((t - T(/^Justo/)) / 1.2); },
    { sfx: [[0, 'rise', .7]], overlay: (lt, p, t) => { speedLines(lt, .4); stamp(t, T(/^Justo/), 'JUSTO EN MEDIO 😬', '#ff5a5a', 1150, 90); } });
  shot(T(/^Yo$/), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'neutral', look: [.2, .6] }); seatV(lt, { mood: t > T(/^Pero$/) ? 'tired' : 'angry', armL: t < T(/^Pero$/) ? 150 : 20, talk: talkMouth(lt), handR: t > T(/^saco$/) ? walletHand(0) : null, armR: t > T(/^saco$/) ? 150 : 20 }); camV(lt / 4.7); },
    { overlay: (lt, p, t) => { pill('A MEDIAS 🤝', W / 2, 460, '#2ecc71', eBack(pr(t, T(/^medias,/), T(/^medias,/) + .25)), 60); stamp(t, T(/^juro!/), '¡LO JURO!', '#ffd21f', 640, 110); if (t > T(/^Pero$/)) { dim(.3); thought(t - T(/^Pero$/), .1, 99, W / 2 + 220, 560, 140, (x, y, w, h) => { txt('😟', x + w / 2, y + h / 2 + 30, 120, { stroke: 0, shadow: false }); }); pill('¿Y SI LE OFENDO?', W / 2, 1150, '#8c2f39', eBack(pr(t, T(/^ofendo\./), T(/^ofendo\./) + .25)), 52); } } });
  shot(T(/^Así$/), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'neutral', look: [.3, .5], sweat: .5 }); seatV(lt, { mood: 'neutral', armR: 150, handR: phoneHand(1), look: [-.3, .5] }); camWide(.3 + lt / 6); },
    { overlay: (lt, p, t) => { pill('MODO MÓVIL 📱', W / 2, 460, '#ff6fa3', eBack(pr(lt, .05, .3)), 56); pill('¿QUÉ HARÁ ÉL? 👀', W / 2, 600, '#14183a', eBack(pr(t, T(/^qué$/, 1), T(/^qué$/, 1) + .25)), 52); } });
  shot(T(/^Y$/, 1), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'neutral', armR: 150, handR: walletHand(1), look: [.5, 0] }); seatV(lt, { mood: 'shock', look: [-.6, 0] }); camB(lt / 2); },
    { sfx: [[.1, 'ding', .6]], overlay: (lt, p, t) => { stamp(t, T(/^paga\./), 'Y PAGA 💸', '#2ecc71', 520, 130); pill('SIN DECIR NADA', W / 2, 1150, '#14183a', eBack(pr(t, T(/^Sin$/), T(/^Sin$/) + .25)), 54); } });
  shot(T(/^Le$/), C, (lt, p, t) => { upd(t); seatB(lt, { mood: t > T(/^pone$/) ? 'shock' : 'neutral', look: [.5, 0] }); seatV(lt, { mood: 'happy', talk: talkMouth(lt, t < T(/^yo»…/) + .3), look: [-.5, 0] }); t < T(/^pone$/) ? camV(lt / 1.8) : camB((t - T(/^pone$/)) / 1.6); },
    { overlay: (lt, p, t) => { pill('«LA PRÓXIMA INVITO YO» 😊', W / 2, 460, '#ff6fa3', eBack(pr(t, T(/^«La/), T(/^«La/) + .25)), 50); stamp(t, T(/^rarísima\./), 'CARA RARÍSIMA 😳', '#ffd21f', 1150, 90); } });
  shot(T(/^¿He/), C, (lt, p, t) => { upd(t); seatB(lt); seatV(lt, { mood: 'sad', talk: talkMouth(lt), look: [0, 0] }); camV(.5 + lt / 2); },
    { overlay: (lt, p, t) => { ctx.fillStyle = 'rgba(200,0,0,.15)'; ctx.fillRect(0, 0, W, H); bigTag(t, T(/^fatal\?/), '¿HE QUEDADO FATAL? 😩', '#ff5a5a', W / 2, 560, 90); } });
  // ===== SU VERSIÓN + VOTO
  shot(T(/^¿Y$/), C, (lt, p, t) => { upd(t); seatV(lt); seatB(lt, { mood: 'smug', look: [-.2, -.2] }); camMove(lt / 2.9, { pos: V3(-.3, 1.75, 1.3), look: V3(-.45, 1.55, -1.1), fov: 36 }, { pos: V3(-.4, 1.72, .8), look: V3(-.45, 1.57, -1.1), fov: 32 }); },
    { overlay: (lt, p, t) => { thought(lt, .1, 99, W / 2 + 230, 600, 150, (x, y, w, h) => { txt('?', x + w / 2, y + h / 2 + 40, 190, { color: '#f28a1e', stroke: 0, shadow: false }); }); pill('SU VERSIÓN 👉 @SOYBALBA', W / 2, 1150, '#f28a1e', eBack(pr(t, T(/^Balba$/), T(/^Balba$/) + .3)), 52); } });
  shot(T(/^tú:/), C, (lt, p, t) => { upd(t); seatV(lt, { mood: 'smug', look: [0, 0], talk: talkMouth(lt, lt < 2.4) }); seatB(lt); camV(.2 + lt / 6); },
    { sfx: [[.1, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'A MEDIAS 🤝', 'INVITA ÉL 💸', '¿Y TÚ? COMENTA 👇'); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = (t) => povBadge(t, 'ELLA · VERA', '#ff6fa3');
}
