// b4 — SoyBalba (él): "El móvil" — Vera le pide el móvil y ve cómo la tiene guardada. Pareja con g4 (Vera).
import { V3, Actor, camMove, wordT, pr, eIn, eBack, W, H, ctx, txt, thought, flash, speedLines, endCard, talkMouth, blinkAt, emojiPop } from '../core.js';
import { citaSet, twinkle, candle } from '../sets5.js';
import { pill, stamp, dim, vote2 } from './ui4.js';
import { phoneHand, phoneChat, bigTag, povBadge, hearts, chatList, lockScreen } from './ui5.js';
import { BALBA, VERA } from './b1_visto.js';

export const CHATS = (me) => [
  { name: me === 'b' ? 'Los Pringaos 🍻' : 'Los Pringaos 🍻', emoji: '🍻', col: '#ffb000', last: 'Pablo: 😂😂😂 (meme)', time: '22:41', unread: 12 },
  { name: 'Mamá ❤️', emoji: '👩', col: '#ff8fc0', last: '🎤 Audio (3:47)', time: '21:10', unread: 3 },
  { name: 'Vera Tinder 🔥', col: '#ff6fa3', last: 'Ya.', time: '09:02' },
  { name: 'Curro gym', emoji: '💪', col: '#2f9bff', last: '¿Mañana pierna?', time: 'ayer' },
  { name: 'Movistar', emoji: '📶', col: '#00a9e0', last: 'Tu factura ya está…', time: 'ayer' },
];

export function build(S) {
  S.fx = true; S.handle = '@SOYBALBA'; S.endText = 'SÍGUEME · TÚ DECIDES EL CAP. 5';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /MÓVIL|TINDER|FUEGUITO|INTERESANTE|CÓDIGO|ESCONDER|PROBLEMA/.test(w) ? '#ff5a5a' : /VERA/.test(w) ? '#ff8fc0' : null;
  const C = citaSet(), b = new Actor(C, BALBA), v = new Actor(C, VERA);
  const seatB = (lt, o = {}) => b.at(-.45, .38, -1.1).pose(Object.assign({ legsHidden: true, mood: 'neutral', armL: 20, armR: 20, look: [.4, 0], blink: blinkAt(lt) }, o));
  const seatV = (lt, o = {}) => v.at(.45, .38, -1.1).pose(Object.assign({ legsHidden: true, mood: 'neutral', armL: 20, armR: 20, look: [-.4, 0], blink: blinkAt(lt, 2) }, o));
  const camWide = (p) => camMove(p, { pos: V3(0, 1.85, 3.0), look: V3(0, 1.3, -.8), fov: 44 }, { pos: V3(0, 1.75, 2.3), look: V3(0, 1.35, -.8), fov: 40 });
  const camB = (p) => camMove(p, { pos: V3(-.2, 1.75, 1.5), look: V3(-.45, 1.55, -1.1), fov: 38 }, { pos: V3(-.3, 1.72, 1.0), look: V3(-.45, 1.57, -1.1), fov: 34 });
  const camV = (p) => camMove(p, { pos: V3(.2, 1.75, 1.5), look: V3(.45, 1.6, -1.1), fov: 38 }, { pos: V3(.3, 1.72, 1.0), look: V3(.45, 1.62, -1.1), fov: 34 });
  const camTop = (p) => camMove(p, { pos: V3(0, 3.0, 1.5), look: V3(0, .8, -.5), fov: 42 }, { pos: V3(0, 2.7, 1.1), look: V3(0, .8, -.5), fov: 40 });
  const upd = (t) => { candle(C, t); twinkle(C, t); C.userData.bill.visible = false; C.userData.dessert.visible = false; };
  const shots = []; const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  const tGive = T(/^Se$/), tAbre = T(/^Abre$/), tGrupo = T(/^grupo$/), tEnt = T(/^entonces$/), tProp = T(/^propio$/), tTinder = T(/^Tinder/), tPuse = T(/^puse$/), tMira = T(/^mira\./), tInt = T(/Interesante/), tVote = T(/^¿Tú$/);
  const vHas = (t) => t >= tGive && t < T(/^Deja$/) + .4; // Vera tiene el móvil
  S.hits = [[T(/^móvil\./), 1], [T(/^cena\./), .8], [T(/^creo\./i), .8], [T(/^ve\./), 1.1], [tTinder, 1.3], [T(/^fueguito\./), .9], [tInt, 1.2]];
  const rows = CHATS('b');

  // ===== GANCHO: «déjame tu móvil»
  shot(0, C, (lt, p, t) => { upd(t); seatB(lt, { mood: t > T(/^móvil\./) ? 'shock' : 'neutral', sweat: pr(t, T(/^cena\./), T(/^cena\./) + .5), armR: 120, handR: phoneHand(1) }); seatV(lt, { mood: 'smug', armR: 75 }); camWide(lt / 4); },
    { whip: false, sfx: [[.2, 'pop', .6]], overlay: (lt, p, t) => { pill('«DÉJAME TU MÓVIL» 📱', W / 2, 430, '#ff6fa3', eBack(pr(lt, .1, .35)), 60); stamp(t, T(/^cena\./), 'EN PLENA CENA 🍝', '#ffd21f', 1150, 90); if (t > T(/^Delante/)) emojiPop(t, T(/^Delante/), '🤵', W - 170, 760, 130); } });
  // ===== POR QUÉ: después del like
  shot(T(/^Después/), C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'tired', armR: 120, handR: phoneHand(1) }); seatV(lt, { mood: 'smug', armR: 75, talk: talkMouth(lt) }); camV(lt / 3); },
    { overlay: (lt, p, t) => { pill('DESPUÉS DEL LIKE ❤️', W / 2, 420, '#14183a', eBack(pr(lt, .05, .3)), 56); thought(lt, .3, 99, W / 2 - 180, 600, 140, (x, y, w, h) => { txt('❤️', x + w / 2, y + h / 2 + 12, 110, { stroke: 0, shadow: false }); }); if (t > T(/^Solo$/)) bigTag(t, T(/^Solo$/), 'SOLO UN MOMENTO 🙂', '#ffd21f', W / 2, 1180, 80); } });
  shot(T(/^Y$/, 0), C, (lt, p, t) => { upd(t); seatB(lt, { mood: t > T(/^creo\./i) ? 'shock' : 'smug', sweat: t > T(/^creo\./i) ? 1 : 0, armR: 120, handR: phoneHand(1), talk: talkMouth(lt) }); seatV(lt, { mood: 'neutral', armR: 75 }); camB(lt / 2.5); },
    { overlay: (lt, p, t) => { pill('NADA QUE ESCONDER 😎', W / 2, 430, '#2ecc71', eBack(pr(lt, .05, .3)), 56); stamp(t, T(/^creo\./i), '…¿CREO? 😅', '#ff5a5a', 1150, 110); } });
  // ===== LE DA EL MÓVIL: código y chats
  shot(tGive, C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'tired', armR: 20 }); seatV(lt, { mood: 'neutral', armR: 150, handR: phoneHand(1), look: [0, .4] }); camTop(lt / 3); },
    { sfx: [[0, 'whoosh', .5]], overlay: (lt, p, t) => {
      if (t < tAbre) lockScreen(t, { tIn: T(/^Pone$/) - .1, t0: T(/^código\./) - .6, x: W / 2, y: 880, s: .78, rot: .03 });
      else chatList(t, { tIn: tAbre, x: W / 2, y: 880, s: .8, rot: .03, rows }); } });
  shot(tGrupo, C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'happy', armR: 20 }); seatV(lt, { mood: 'neutral', armR: 150, handR: phoneHand(1), look: [0, .4] }); camV(.3 + lt / 4); },
    { overlay: (lt, p, t) => { chatList(t, { tIn: tGrupo - .5, x: W / 2, y: 880, s: .84, rot: .02, rows, hi: [{ i: 0, t: tGrupo }, { i: 1, t: T(/^madre/) }] });
      emojiPop(t, T(/^memes/i), '😂', 170, 420, 130); emojiPop(t, T(/^audios/i), '🎤', W - 170, 420, 130); if (t > T(/^Todo$/)) pill('TODO BIEN ✅', W / 2, 1520, '#2ecc71', eBack(pr(t, T(/^Todo$/), T(/^Todo$/) + .25)), 60); } });
  // ===== 2º GANCHO: lo ve
  shot(tEnt, C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'shock', sweat: 1, armR: 20 }); seatV(lt, { mood: t > T(/^ve\./) ? 'angry' : 'neutral', armR: 150, handR: phoneHand(1), look: [0, .4] }); camV(.6 + lt / 2); },
    { sfx: [[0, 'boing', .5]], overlay: (lt, p, t) => { dim(.4); bigTag(t, tEnt, 'Y ENTONCES…', '#ffd21f', W / 2, 520, 120); } });
  shot(tProp, C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'shock', sweat: 1 }); seatV(lt, { mood: 'angry', armR: 150, handR: phoneHand(1) }); camTop(.5 + lt / 4); },
    { blur: 1.5, sfx: [[0, 'whoosh', .6]], overlay: (lt, p, t) => {
      if (t < tTinder) chatList(t, { tIn: tProp - .3, x: W / 2, y: 880, s: .84, rows, hi: [{ i: 2, t: tProp }], circle: { i: 2, t: tProp + .3 } });
      else { phoneChat(t, { name: 'Vera Tinder 🔥', avatar: '#ff6fa3', x: W / 2, y: 900, s: .8, tIn: tTinder - .05, status: () => 'en línea', msgs: [{ me: false, text: '¿Qué tal la playa de 2019? 🙂', t: 0 }, { me: true, text: 'Fue sin querer, te lo juro 🙏', t: 0, read: 0 }, { me: false, text: 'Ya.', t: 0 }] }); flash(t - tTinder, 0, .2, '255,80,40'); bigTag(t, tTinder, '«VERA TINDER» 🔥', '#ff5a5a', W / 2, 330, 110); emojiPop(t, T(/^fueguito\./), '🔥', W - 180, 560, 150); } } });
  // ===== EXCUSA
  shot(tPuse, C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'tired', sweat: .6, armL: 60, armR: 60, talk: talkMouth(lt) }); seatV(lt, { mood: 'angry', armR: 150, handR: phoneHand(1) }); camB(lt / 3); },
    { overlay: (lt, p, t) => { pill('SEMANA 1 📅', W / 2, 420, '#2f5fa8', eBack(pr(lt, .05, .3)), 56); if (t > T(/^confundirla/)) stamp(t, T(/^confundirla/), '«PARA NO CONFUNDIRLA» 🤡', '#ffd21f', 1120, 76); if (t > T(/^Nunca$/)) pill('NUNCA LO CAMBIÓ 💀', W / 2, 1300, '#ff3b30', eBack(pr(t, T(/^Nunca$/), T(/^Nunca$/) + .25)), 54); } });
  shot(tMira, C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'shock', sweat: 1 }); const has = vHas(t); seatV(lt, { mood: t > tInt ? 'smug' : 'angry', look: [-.4, 0], armR: has ? 150 : 20, handR: has ? phoneHand(1) : null, talk: t > T(/^dice/) && t < tInt + .8 ? talkMouth(lt) : 0 }); camV(lt / 3); },
    { sfx: [[0, 'whoosh', .4]], overlay: (lt, p, t) => { if (t > T(/^Deja$/)) emojiPop(t, T(/^mesa\./), '📱', W / 2, 1250, 110); bigTag(t, tInt, '«INTERESANTE.»', '#ffd21f', W / 2, 420, 120); if (t > tInt) stamp(t, tInt + .6, 'ESTOY MUERTO 💀', '#ff5a5a', 1150, 90); } });
  // ===== VOTO + SEGUIR
  shot(tVote, C, (lt, p, t) => { upd(t); seatB(lt, { mood: 'smug', look: [0, 0], talk: talkMouth(lt, t < T(/^Comenta\./)) }); seatV(lt, { mood: 'neutral' }); camB(.4 + lt / 8); },
    { sfx: [[.1, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'TONTERÍA 😂', 'PROBLEMA 🚩', '¿Y TÚ? COMENTA 👇'); if (t > T(/^Lo$/)) pill('LO MÁS VOTADO = CAP. 5 👀', W / 2, 1180, '#14183a', eBack(pr(t, T(/^Lo$/), T(/^Lo$/) + .25)), 50); if (t > T(/^Vera\.$/)) pill('SU VERSIÓN 👉 @SOYVERA', W / 2, 1290, '#ff6fa3', eBack(pr(t, T(/^Vera\.$/), T(/^Vera\.$/) + .25)), 50); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = (t) => povBadge(t, 'ÉL · SOYBALBA', '#f28a1e');
}
