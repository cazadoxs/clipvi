// g4 — Vera (ella): "El móvil" — su versión. Pareja con b4 (Balba).
import { V3, Actor, camMove, wordT, pr, eIn, eBack, W, H, ctx, txt, thought, flash, endCard, talkMouth, blinkAt, emojiPop } from '../core.js';
import { citaSet, twinkle, candle } from '../sets5.js';
import { pill, stamp, dim, vote2 } from './ui4.js';
import { phoneHand, phoneChat, bigTag, povBadge, chatList, lockScreen } from './ui5.js';
import { BALBA, VERA } from './b1_visto.js';
import { CHATS } from './b4_movil.js';

export function build(S) {
  S.fx = true; S.handle = '@SOYVERA'; S.endText = 'SÍGUEME · TÚ DECIDES EL CAP. 5';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /MÓVIL|TINDER|FUEGUITO|INTERESANTE|MES|CONFUNDIR|MOSQUEAR/.test(w) ? '#ff5a5a' : /BALBA/.test(w) ? '#f28a1e' : null;
  const C = citaSet(), b = new Actor(C, BALBA), v = new Actor(C, VERA);
  const seatB = (lt, o = {}) => b.at(-.45, .38, -1.1).pose(Object.assign({ legsHidden: true, mood: 'neutral', armL: 20, armR: 20, look: [.4, 0], blink: blinkAt(lt) }, o));
  const seatV = (lt, o = {}) => v.at(.45, .38, -1.1).pose(Object.assign({ legsHidden: true, mood: 'neutral', armL: 20, armR: 20, look: [-.4, 0], blink: blinkAt(lt, 2) }, o));
  const camWide = (p) => camMove(p, { pos: V3(0, 1.85, 3.0), look: V3(0, 1.3, -.8), fov: 44 }, { pos: V3(0, 1.75, 2.3), look: V3(0, 1.35, -.8), fov: 40 });
  const camB = (p) => camMove(p, { pos: V3(-.2, 1.75, 1.5), look: V3(-.45, 1.55, -1.1), fov: 38 }, { pos: V3(-.3, 1.72, 1.0), look: V3(-.45, 1.57, -1.1), fov: 34 });
  const camV = (p) => camMove(p, { pos: V3(.2, 1.75, 1.5), look: V3(.45, 1.6, -1.1), fov: 38 }, { pos: V3(.3, 1.72, 1.0), look: V3(.45, 1.62, -1.1), fov: 34 });
  const camTop = (p) => camMove(p, { pos: V3(.3, 3.0, 1.5), look: V3(.2, .8, -.5), fov: 42 }, { pos: V3(.3, 2.7, 1.1), look: V3(.2, .8, -.5), fov: 40 });
  const upd = (t) => { candle(C, t); twinkle(C, t); C.userData.bill.visible = false; C.userData.dessert.visible = false; };
  const shots = []; const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  const tPero = T(/^Pero$/), tMe = T(/^Me$/), tGrupo = T(/^grupo$/), tHasta = T(/^Hasta$/), tTinder = T(/^Tinder/), tLlev = T(/^Llevamos$/), tDice = T(/^Dice$/), tConf = T(/^¿Confundirme/), tDejo = T(/^Dejo$/), tInt = T(/Interesante/), tVote = T(/^¿Tú$/);
  S.hits = [[T(/^Balba\./), 1], [T(/^decir\./), .7], [tTinder, 1.3], [T(/^fueguito\./), .9], [T(/^mes\.$/), 1], [tConf, 1], [tInt, 1.2]];
  const rows = CHATS('v');
  const vPhone = (t) => t >= tMe && t < tDejo + .4;

  // ===== GANCHO: le pedí el móvil
  shot(0, C, (lt, p, t) => { upd(t); seatV(lt, { mood: 'smug', armR: 75, talk: talkMouth(lt) }); seatB(lt, { mood: t > T(/^Balba\./) ? 'shock' : 'neutral', armR: 120, handR: phoneHand(1) }); camWide(lt / 4); },
    { whip: false, sfx: [[.2, 'pop', .6]], overlay: (lt, p, t) => { pill('«DÉJAME TU MÓVIL» 📱', W / 2, 430, '#ff6fa3', eBack(pr(lt, .1, .35)), 60); if (t > T(/^Y$/)) bigTag(t, T(/^Y$/), 'YA, YA… 🙄', '#ffd21f', W / 2, 1180, 90); } });
  shot(tPero, C, (lt, p, t) => { upd(t); seatV(lt, { mood: 'angry', armR: 75, talk: talkMouth(lt) }); seatB(lt, { mood: 'tired', armR: 120, handR: phoneHand(1) }); camV(lt / 3); },
    { overlay: (lt, p, t) => { pill('DESPUÉS DEL LIKE ❤️', W / 2, 420, '#14183a', eBack(pr(lt, .05, .3)), 56); thought(lt, .3, 99, W / 2 + 180, 600, 140, (x, y, w, h) => { txt('🏖️', x + w / 2, y + h / 2 + 12, 110, { stroke: 0, shadow: false }); }); if (t > T(/^Solo$/)) bigTag(t, T(/^Solo$/), 'SOLO UNA COSA ☝️', '#ffd21f', W / 2, 1180, 80); } });
  // ===== ME LO DA
  shot(tMe, C, (lt, p, t) => { upd(t); seatV(lt, { mood: 'happy', armR: 150, handR: phoneHand(1), look: [0, .4] }); seatB(lt, { mood: 'happy', armR: 20 }); camTop(lt / 3); },
    { sfx: [[0, 'whoosh', .5]], overlay: (lt, p, t) => { if (t < tGrupo) { lockScreen(t, { tIn: tMe, t0: tMe + .3, x: W / 2, y: 880, s: .78, rot: .03 }); if (t > T(/^Buena$/)) pill('BUENA SEÑAL ✅', W / 2, 400, '#2ecc71', eBack(pr(t, T(/^Buena$/), T(/^Buena$/) + .25)), 56); } } });
  shot(tGrupo, C, (lt, p, t) => { upd(t); seatV(lt, { mood: 'neutral', armR: 150, handR: phoneHand(1), look: [0, .4] }); seatB(lt, { mood: 'happy' }); camV(.3 + lt / 4); },
    { overlay: (lt, p, t) => { chatList(t, { tIn: tGrupo - .3, x: W / 2, y: 880, s: .84, rot: .02, rows, hi: [{ i: 0, t: tGrupo }, { i: 1, t: T(/^madre/) }] });
      emojiPop(t, T(/^memes/i), '😂', 170, 420, 130); emojiPop(t, T(/^audios/i), '🎤', W - 170, 420, 130); if (t > T(/^Todo$/)) pill('TODO NORMAL ✅', W / 2, 1520, '#2ecc71', eBack(pr(t, T(/^Todo$/), T(/^Todo$/) + .25)), 60); } });
  // ===== 2º GANCHO: nuestro chat
  shot(tHasta, C, (lt, p, t) => { upd(t); seatV(lt, { mood: t > tTinder ? 'angry' : 'neutral', armR: 150, handR: phoneHand(1), look: [0, .4] }); seatB(lt, { mood: 'shock', sweat: t > tTinder ? 1 : 0 }); camV(.5 + lt / 3); },
    { blur: 1, sfx: [[0, 'whoosh', .5]], overlay: (lt, p, t) => {
      if (t < tTinder) { dim(.3); chatList(t, { tIn: tHasta - .2, x: W / 2, y: 880, s: .84, rows, hi: [{ i: 2, t: T(/^abro$/) }], circle: { i: 2, t: T(/^chat\./) } }); }
      else { phoneChat(t, { name: 'Vera Tinder 🔥', avatar: '#ff6fa3', x: W / 2, y: 900, s: .8, tIn: tTinder - .05, status: () => 'en línea', msgs: [{ me: false, text: '¿Qué tal la playa de 2019? 🙂', t: 0 }, { me: true, text: 'Fue sin querer, te lo juro 🙏', t: 0, read: 0 }, { me: false, text: 'Ya.', t: 0 }] }); flash(t - tTinder, 0, .2, '255,80,40'); bigTag(t, tTinder, '«VERA TINDER» 🔥', '#ff5a5a', W / 2, 330, 110); emojiPop(t, T(/^fueguito\./), '🔥', W - 180, 560, 150); } } });
  shot(tLlev, C, (lt, p, t) => { upd(t); seatV(lt, { mood: 'angry', armR: 150, handR: phoneHand(1), look: [0, 0], talk: talkMouth(lt) }); seatB(lt, { mood: 'tired', sweat: .8 }); camV(lt / 3); },
    { overlay: (lt, p, t) => { bigTag(t, tLlev + .1, 'UN MES 📅', '#ffd21f', W / 2, 420, 120); if (t > T(/^sigo$/)) pill('…Y SIGO SIENDO «LA DE TINDER»', W / 2, 1250, '#ff3b30', eBack(pr(t, T(/^sigo$/), T(/^sigo$/) + .25)), 46); } });
  shot(tDice, C, (lt, p, t) => { upd(t); seatV(lt, { mood: t > tConf ? 'angry' : 'smug', armR: 150, handR: phoneHand(1), talk: talkMouth(lt) }); seatB(lt, { mood: 'shock', sweat: 1 }); camB(lt / 3); },
    { overlay: (lt, p, t) => { pill('«PARA NO CONFUNDIRTE» 🤡', W / 2, 420, '#2f5fa8', eBack(pr(lt, .05, .3)), 52); bigTag(t, tConf, '¿CON QUIÉN? 🤨', '#ff5a5a', W / 2, 1150, 120); } });
  shot(tDejo, C, (lt, p, t) => { upd(t); const has = vPhone(t); seatV(lt, { mood: t > tInt ? 'smug' : 'angry', armR: has ? 150 : 20, handR: has ? phoneHand(1) : null, talk: talkMouth(lt) }); seatB(lt, { mood: 'shock', sweat: 1 }); camWide(.5 + lt / 4); },
    { sfx: [[0, 'whoosh', .4]], overlay: (lt, p, t) => { emojiPop(t, T(/^mesa$/), '📱', W / 2, 1250, 110); bigTag(t, tInt, '«INTERESANTE.»', '#ffd21f', W / 2, 420, 120); } });
  // ===== VOTO
  shot(tVote, C, (lt, p, t) => { upd(t); seatV(lt, { mood: 'smug', look: [0, 0], talk: talkMouth(lt, t < T(/^Comenta\./)) }); seatB(lt, { mood: 'tired' }); camV(.4 + lt / 8); },
    { sfx: [[.1, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'TONTERÍA 😂', 'MOSQUEO 🚩', '¿Y TÚ? COMENTA 👇'); if (t > T(/^Lo$/)) pill('LO MÁS VOTADO = CAP. 5 👀', W / 2, 1180, '#14183a', eBack(pr(t, T(/^Lo$/), T(/^Lo$/) + .25)), 50); if (t > T(/^Balba\.$/, 1)) pill('SU VERSIÓN 👉 @SOYBALBA', W / 2, 1290, '#f28a1e', eBack(pr(t, T(/^Balba\.$/, 1), T(/^Balba\.$/, 1) + .25)), 50); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = (t) => povBadge(t, 'ELLA · VERA', '#ff6fa3');
}
