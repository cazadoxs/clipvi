// b2 — SoyBalba (él): "La primera cita: ¿quién paga?" — su versión. Pareja con g2 (Vera).
import { V3, Actor, camMove, wordT, pr, eOut, eIn, eBack, W, H, ctx, txt, thought, flash, speedLines, endCard, talkMouth, blinkAt, emojiPop } from '../core.js';
import { dormitorioSet, citaSet, twinkle, candle } from '../sets5.js';
import { pill, stamp, dim, vote2 } from './ui4.js';
import { phoneHand, phoneChat, clockJump, bigTag, povBadge, hearts, walletHand, ticket } from './ui5.js';
import { BALBA, VERA } from './b1_visto.js';

export function build(S) {
  S.fx = true; S.handle = '@SOYBALBA'; S.endText = 'SÍGUEME · MAÑANA OTRA';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /EUROS|CINCUENTA|OCHO|CUENTA|NADA|LIGERITO|TARDE/.test(w) ? '#ff5a5a' : /VERA/.test(w) ? '#ff8fc0' : null;
  const DB = dormitorioSet({ wall: '#4f63a8', wallLine: '#475b9e', duvet: '#e2a82b', accent: '#2f9bff', poster: 'GYM' }), C = citaSet();
  const bd = new Actor(DB, BALBA), b = new Actor(C, BALBA), v = new Actor(C, VERA);
  const seatB = (lt, o = {}) => b.at(-.45, .38, -1.1).pose(Object.assign({ legsHidden: true, mood: 'neutral', armL: 20, armR: 20, look: [.4, 0], blink: blinkAt(lt) }, o));
  const seatV = (lt, o = {}) => { v.visible = true; v.at(.45, .38, -1.1).pose(Object.assign({ legsHidden: true, mood: 'happy', armL: 20, armR: 20, look: [-.4, 0], blink: blinkAt(lt, 2) }, o)); };
  const noV = () => { v.visible = false; };
  const camWide = (p) => camMove(p, { pos: V3(0, 1.85, 3.0), look: V3(0, 1.3, -.8), fov: 44 }, { pos: V3(0, 1.75, 2.3), look: V3(0, 1.35, -.8), fov: 40 });
  const camB = (p) => camMove(p, { pos: V3(-.2, 1.75, 1.5), look: V3(-.45, 1.55, -1.1), fov: 38 }, { pos: V3(-.3, 1.72, 1.0), look: V3(-.45, 1.57, -1.1), fov: 34 });
  const camV = (p) => camMove(p, { pos: V3(.2, 1.75, 1.5), look: V3(.45, 1.6, -1.1), fov: 38 }, { pos: V3(.3, 1.72, 1.0), look: V3(.45, 1.62, -1.1), fov: 34 });
  const camTop = (p) => camMove(p, { pos: V3(0, 3.0, 1.5), look: V3(0, .8, -.5), fov: 42 }, { pos: V3(0, 2.7, 1.1), look: V3(0, .8, -.5), fov: 40 });
  const upd = (t) => { candle(C, t); twinkle(C, t); C.userData.bill.visible = t > T(/^camarero/) && t < T(/^Y$/, 2); C.userData.dessert.visible = t > T(/^postre\./); };
  const shots = []; const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^doler\./), 1], [T(/^tarde\./), .8], [T(/^Ligerito\./), .9], [T(/^momento\./), .8], [T(/^medio\./), .9], [T(/^¡Cincuenta/), 1.3], [T(/^Nada\./), .7], [T(/^yo\.$/), 1], [T(/^¿Hay/), 1]];

  // ===== GANCHO: la cuenta de 58 €
  shot(0, C, (lt, p, t) => { upd(t); C.userData.bill.visible = true; seatB(lt, { mood: t > T(/^doler\./) ? 'shock' : 'tired', armR: 150, handR: walletHand(pr(lt, 1.5, 2.5)), sweat: .7 }); seatV(lt, { mood: 'smug', armR: 150, handR: phoneHand(1) }); camWide(lt / 4.3); },
    { whip: false, sfx: [[.2, 'pop', .6]], overlay: (lt, p, t) => { ticket(t, .15, W / 2, 470, 58, 3.9, .75); stamp(t, T(/^doler\./), 'PRIMERA CITA 💸', '#ffd21f', 1150, 90); } });
  // ===== QUEDAMOS
  shot(T(/^Al$/), DB, (lt, p, t) => { twinkle(DB, t); bd.at(-1.2, .12, -.45).pose({ legsHidden: true, mood: 'laugh', armL: 14, armR: 150, handR: phoneHand(1), blink: blinkAt(lt) }); camMove(lt / 2, { pos: V3(.5, 1.7, 2.9), look: V3(-1.1, 1.0, -.6), fov: 44 }, { pos: V3(-.1, 1.5, 1.9), look: V3(-1.15, 1.05, -.5), fov: 40 }); },
    { overlay: (lt, p, t) => { phoneChat(t, { name: 'Vera 💗', avatar: '#ff6fa3', x: W / 2, y: 800, s: .8, tIn: T(/^Al$/), status: () => 'en línea', msgs: [{ me: true, text: '¿Cenamos el viernes? 😊', t: T(/^Al$/) + .1, read: T(/^Vera$/) }, { me: false, text: '¡Vale! 💗', t: T(/^quedamos\./) }] }); pill('¡POR FIN! 🙌', W / 2, 420, '#2ecc71', eBack(pr(t, T(/^quedamos\./), T(/^quedamos\./) + .25)), 60); hearts(t, T(/^quedamos\./), 8); } });
  shot(T(/^Primera$/), C, (lt, p, t) => { upd(t); noV(); seatB(lt, { mood: 'happy', look: [0, 0] }); camMove(lt / 1, { pos: V3(2.4, 2.2, 3.0), look: V3(0, 1.0, -.6), fov: 46 }, { pos: V3(1.6, 1.9, 2.3), look: V3(0, 1.0, -.6), fov: 44 }); },
    { sfx: [[.1, 'ding', .4]], overlay: (lt, p, t) => { pill('PRIMERA CITA 🕯️', W / 2, 480, '#8c2f39', eBack(pr(lt, .05, .3)), 64); } });
  shot(T(/^Llego$/), C, (lt, p, t) => { upd(t); noV(); seatB(lt, { mood: 'smug', armL: 120, armR: 20, look: [0, 0] }); camB(lt / 3.5); },
    { overlay: (lt, p, t) => { clockJump(t, T(/^Llego$/), '15 MIN ANTES', W / 2, 380, .9, 1); emojiPop(t, T(/^perfume/), '🧴', W / 2 - 300, 760, 130); emojiPop(t, T(/^camisa/), '👔', W / 2 + 300, 760, 130); } });
  shot(T(/^Ella$/), C, (lt, p, t) => { upd(t); noV(); seatB(lt, { mood: 'tired', armR: 150, handR: phoneHand(1), look: [.3, .4] }); camMove(lt / 1.6, { pos: V3(-1.5, 2.1, 2.2), look: V3(-.45, 1.3, -1.1), fov: 44 }, { pos: V3(-1.2, 1.95, 1.6), look: V3(-.45, 1.35, -1.1), fov: 40 }); },
    { blur: 2, sfx: [[0, 'tick', .5], [.6, 'tick', .5], [1.1, 'tick', .5]], overlay: (lt, p, t) => { clockJump(t, T(/^Ella$/), '+20 MIN', W / 2, 380, .9, 1); stamp(t, T(/^tarde\./), 'TARDE ⏰', '#ff5a5a', 1150, 100); } });
  shot(T(/^Tranquilo,/), C, (lt, p, t) => { upd(t); noV(); seatB(lt, { mood: 'sleep', armL: 60, armR: 60, look: [0, 0] }); camB(.5 + lt / 3); },
    { overlay: (lt, p, t) => { dim(.25); pill('TRANQUILO, BALBA… 😮‍💨', W / 2, 500, '#14183a', eBack(pr(lt, .05, .3)), 54); } });
  // ===== PEDIMOS
  shot(T(/^Pedimos\./), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'happy' }); seatV(lt, { mood: 'happy', talk: t > T(/^«Yo/) ? talkMouth(lt) : 0, armR: 100 }); t < T(/^«Yo/) ? camWide(lt / 2) : camV((t - T(/^«Yo/)) / 1.5); },
    { overlay: (lt, p, t) => { pill('«ALGO LIGERITO» 🥗', W / 2, 460, '#ff6fa3', eBack(pr(t, T(/^ligerito»/), T(/^ligerito»/) + .25)), 58); } });
  shot(T(/^Ligerito\./), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'smug', look: [.6, 0], talk: talkMouth(lt, lt < .6) }); seatV(lt); camB(lt); },
    { sfx: [[0, 'boing', .5]], overlay: (lt, p, t) => { stamp(t, T(/^Ligerito\./), 'LIGERITO 🤨', '#ffd21f', 520, 120); } });
  shot(T(/^Dos$/), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'shock', look: [.3, .6] }); seatV(lt, { mood: 'laugh', armR: 120 + Math.sin(lt * 9) * 20 }); camTop(lt / 1.9); },
    { overlay: (lt, p, t) => { emojiPop(t, T(/^Dos$/), '🍹', W / 2 - 300, 520, 130); emojiPop(t, T(/^cócteles,/), '🍹', W / 2 - 120, 480, 130); emojiPop(t, T(/^nachos/), '🌮', W / 2 + 120, 500, 130); emojiPop(t, T(/^postre\./), '🍰', W / 2 + 300, 520, 130); } });
  // ===== 2º GANCHO: llega la cuenta
  shot(T(/^entonces/), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'neutral', look: [0, 0] }); seatV(lt, { mood: 'neutral' }); camMove(lt / 1.7, { pos: V3(0, 1.8, 2.6), look: V3(0, 1.2, -.7), fov: 44 }, { pos: V3(0, 1.5, 1.2), look: V3(0, 1.1, -.6), fov: 36 }, eIn); },
    { sfx: [[0, 'rise', .7]], overlay: (lt, p, t) => { speedLines(lt, .5); stamp(t, T(/^momento\./), 'EL MOMENTO…', '#ffd21f', 520, 100); } });
  shot(T(/^El$/), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'shock', look: [.2, .7] }); seatV(lt, { mood: 'shock', look: [-.2, .7] }); camTop(.3 + lt / 4); },
    { sfx: [[.4, 'pop', .6]], overlay: (lt, p, t) => { stamp(t, T(/^justo/), 'JUSTO EN MEDIO 😬', '#ff5a5a', 1150, 90); } });
  shot(T(/^Silencio\./), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'neutral', look: [.2, .6], sweat: .5 }); seatV(lt, { mood: 'neutral', armR: 150, handR: phoneHand(1), look: [.3, .5] }); t < T(/^Yo$/) ? camV(lt / 1.5) : camB((t - T(/^Yo$/)) / 1.2); },
    { overlay: (lt, p, t) => { dim(.35); pill('SILENCIO…', W / 2, 460, '#14183a', eBack(pr(lt, .05, .3)), 62); if (t < T(/^Yo$/)) pill('ELLA: 📱', W / 2, 600, '#ff6fa3', eBack(pr(t, T(/^Ella$/, 1), T(/^Ella$/, 1) + .25)), 52); else pill('YO: 🧾', W / 2, 600, '#f28a1e', eBack(pr(t, T(/^Yo$/), T(/^Yo$/) + .25)), 52); } });
  shot(T(/^¡Cincuenta/), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'shock', sweat: 1, armL: 150, armR: 150 }); seatV(lt, { mood: 'neutral', armR: 150, handR: phoneHand(1) }); camB(.6 + lt / 4); },
    { sfx: [[0, 'boing', .4]], overlay: (lt, p, t) => { flash(lt, 0, .2, '255,60,60'); ticket(t, T(/^¡Cincuenta/), W / 2, 520, 58, 1.7, .85); } });
  shot(T(/^Saco$/), C, (lt, p, t) => { upd(t); seatB(lt, { mood: t > T(/^Nada\./) ? 'tired' : 'neutral', armR: 150, handR: walletHand(pr(t, T(/^Pago$/), T(/^Pago$/) + .3)), look: [.5, 0] }); seatV(lt, { mood: 'neutral', armR: 150, handR: phoneHand(1), look: [.3, .5] }); t < T(/^Nada\./) ? camWide(.4 + lt / 6) : camB((t - T(/^Nada\./)) / 1.2); },
    { overlay: (lt, p, t) => { pill('DESPACIO… 🐢', W / 2, 460, '#5a3b26', eBack(pr(t, T(/^despacio,/), T(/^despacio,/) + .25)), 54); if (t > T(/^Nada\./)) pill('NADA.', W / 2, 600, '#14183a', eBack(pr(t, T(/^Nada\./), T(/^Nada\./) + .2)), 70); stamp(t, T(/^yo\.$/), 'PAGO YO 💸', '#ff5a5a', 1150, 120); } });
  shot(T(/^Y$/, 2), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'neutral' }); seatV(lt, { mood: 'happy', talk: t > T(/^«La/) ? talkMouth(lt, t < T(/^yo»\./) + .2) : 0, armL: 60, look: [-.5, 0] }); camV(lt / 2.6); },
    { overlay: (lt, p, t) => { pill('«LA PRÓXIMA INVITO YO» 😊', W / 2, 460, '#ff6fa3', eBack(pr(t, T(/^«La/), T(/^«La/) + .25)), 50); } });
  shot(T(/^¿La$/), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'shock', look: [.5, 0], talk: talkMouth(lt) }); seatV(lt); camB(lt / 2); },
    { overlay: (lt, p, t) => { bigTag(t, T(/^¿La$/), '¿LA PRÓXIMA?', '#ffd21f', W / 2, 520, 110); bigTag(t, T(/^¿Hay/), '¿HAY PRÓXIMA? 😳', '#ff5a5a', W / 2, 720, 110, .06); hearts(t, T(/^¿Hay/), 10); } });
  // ===== SU VERSIÓN + VOTO
  shot(T(/^¿Y$/), C, (lt, p, t) => { upd(t); seatB(lt); seatV(lt, { mood: 'smug', look: [.4, -.2] }); camMove(lt / 4, { pos: V3(.3, 1.75, 1.3), look: V3(.45, 1.6, -1.1), fov: 36 }, { pos: V3(.4, 1.72, .8), look: V3(.45, 1.62, -1.1), fov: 32 }); },
    { overlay: (lt, p, t) => { thought(lt, .1, 99, W / 2 + 230, 600, 150, (x, y, w, h) => { txt('?', x + w / 2, y + h / 2 + 40, 190, { color: '#ff6fa3', stroke: 0, shadow: false }); }); pill('SU VERSIÓN 👉 @SOYVERA', W / 2, 1150, '#ff6fa3', eBack(pr(t, T(/^Vera$/, 1), T(/^Vera$/, 1) + .3)), 52); } });
  shot(T(/^tú:/), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'smug', look: [0, 0], talk: talkMouth(lt, lt < 2.4) }); seatV(lt); camB(.2 + lt / 6); },
    { sfx: [[.1, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'A MEDIAS 🤝', 'INVITA ÉL 💸', '¿Y TÚ? COMENTA 👇'); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = (t) => povBadge(t, 'ÉL · SOYBALBA', '#f28a1e');
}
