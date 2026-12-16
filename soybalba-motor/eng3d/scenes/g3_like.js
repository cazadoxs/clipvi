// g3 — Vera (ella): "El like a la ex" — su versión. Pareja con b3 (Balba). Final con votación que decide el cap. 4.
import { V3, Actor, camMove, wordT, pr, eBack, W, H, ctx, txt, thought, flash, endCard, talkMouth, blinkAt, emojiPop } from '../core.js';
import { dormitorioSet, twinkle } from '../sets5.js';
import { pill, stamp, dim, vote2 } from './ui4.js';
import { phoneHand, phoneChat, clockJump, bigTag, povBadge, hearts, igPost, notifBanner } from './ui5.js';
import { VERA } from './b1_visto.js';

export function build(S) {
  S.fx = true; S.handle = '@SOYVERA'; S.endText = 'SÍGUEME · TÚ DECIDES EL CAP. 4';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /EX|DIECINUEVE|DOS|LIKE|NOSTALGIA|PUNTO|YA|CUATRO/.test(w) ? '#ff5a5a' : /BALBA|LUCÍA/.test(w) ? '#ffb347' : null;
  const DG = dormitorioSet({ wall: '#c46a9a', wallLine: '#b85f8e', duvet: '#ff9ec4', accent: '#ffd21f', poster: 'SELF\nLOVE' });
  const v = new Actor(DG, VERA);
  const stand = (lt, o = {}) => v.at(.4, 0, -.6).pose(Object.assign({ mood: 'neutral', armL: 20, armR: 150, handR: phoneHand(1), look: [-.2, .4], blink: blinkAt(lt) }, o));
  const camRoom = (p) => camMove(p, { pos: V3(1.6, 1.7, 2.6), look: V3(.4, 1.1, -.6), fov: 44 }, { pos: V3(1.1, 1.6, 1.8), look: V3(.4, 1.15, -.6), fov: 40 });
  const camFace = (p) => camMove(p, { pos: V3(.7, 1.4, 2.0), look: V3(.4, 1.15, -.6), fov: 42 }, { pos: V3(.6, 1.38, 1.5), look: V3(.4, 1.17, -.6), fov: 38 });
  const camLow = (p) => camMove(p, { pos: V3(-.6, .9, 1.8), look: V3(.4, 1.4, -.6), fov: 44 }, { pos: V3(-.3, 1.0, 1.3), look: V3(.4, 1.45, -.6), fov: 40 });
  const shots = []; const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  const ex = { user: 'marta.sz', avatar: '#8a5cc2' };
  const chat = { name: 'Balba 🧡', avatar: '#f28a1e', x: W / 2, y: 880, s: .8 };
  S.hits = [[T(/^ex\./), 1], [T(/^diecinueve\./), .9], [T(/^captura,/), .7], [T(/^esto$/), .9], [T(/^nostalgia\./), 1.1], [T(/^querer»\./), .8], [T(/^punto\./), 1.1]];

  // ===== GANCHO
  shot(0, DG, (lt, p, t) => { twinkle(DG, t); stand(lt, { mood: t > T(/^ex\./) ? 'angry' : 'neutral' }); camRoom(lt / 4.5); },
    { whip: false, sfx: [[.25, 'heart', .7]], overlay: (lt, p, t) => { igPost(t, Object.assign({ tIn: .05, x: W / 2 - 120, y: 900, s: .78, rot: -.05, likeT: .3, kind: 'playa', banner: '❤️ A soybalba le gusta' }, ex)); stamp(t, T(/^diecinueve\./), 'DE 2019 😤', '#ffd21f', 330, 110); clockJump(t, T(/^dos$/, 1), '2:00 AM', W - 250, 560, 1.3, .2); } });
  // ===== DESAYUNO + LUCÍA
  shot(T(/^Me$/), DG, (lt, p, t) => { twinkle(DG, t); stand(lt, { mood: 'happy', armL: 120, armR: 20, handR: null, look: [0, 0] }); camRoom(.3 + lt / 4); },
    { overlay: (lt, p, t) => { clockJump(t, T(/^Me$/), '9:00 AM', W / 2, 380, 1.3, 1); emojiPop(t, T(/^desayunando\./), '☕', W / 2 - 220, 760, 130); emojiPop(t, T(/^desayunando\./) + .15, '🥐', W / 2 + 220, 760, 130); } });
  shot(T(/^Me$/, 1), DG, (lt, p, t) => { twinkle(DG, t); stand(lt, { mood: t > T(/^ex$/) ? 'shock' : 'neutral' }); camFace(lt / 3); },
    { sfx: [[0, 'ding', .6]], overlay: (lt, p, t) => { notifBanner(t, T(/^Me$/, 1), '👯‍♀️', 'Lucía', 'Te ha enviado una foto', 1.6);
      igPost(t, Object.assign({ tIn: T(/^captura,/) - .1, x: W / 2, y: 880, s: .82, likeT: 0, kind: 'playa', banner: '❤️ A soybalba le gusta', shot: true }, ex));
      if (t > T(/^«Tía,/)) { dim(.2); pill('«TÍA, ¿HAS VISTO ESTO?» 👀', W / 2, 380, '#8a5cc2', eBack(pr(t, T(/^«Tía,/), T(/^«Tía,/) + .25)), 48); } } });
  // ===== 2º GANCHO: nostalgia
  shot(T(/^Cuatro$/), DG, (lt, p, t) => { twinkle(DG, t); stand(lt, { mood: 'angry', armL: 60, look: [0, 0], talk: talkMouth(lt) }); camLow(lt / 3.5); },
    { overlay: (lt, p, t) => { bigTag(t, T(/^Cuatro$/), '4 AÑOS SIN HABLARSE', '#ffd21f', W / 2, 380, 90); clockJump(t, T(/^dos$/, 2), '2:00 AM', W / 2, 640, 1.2, .2);
      if (t > T(/^Eso$/)) pill('¿DEDO TORPE? ❌', W / 2, 1120, '#14183a', eBack(pr(t, T(/^Eso$/), T(/^Eso$/) + .25)), 56); stamp(t, T(/^nostalgia\./), 'NOSTALGIA 💭', '#ff5a5a', 1260, 110); } });
  // ===== EL CHAT CON BALBA
  shot(T(/^Así$/), DG, (lt, p, t) => { twinkle(DG, t); stand(lt, { mood: t > T(/^Sin$/) && t < T(/^Le$/) ? 'laugh' : t > T(/^Le$/) ? 'smug' : 'smug' }); camRoom(.5 + lt / 8); },
    { overlay: (lt, p, t) => { phoneChat(t, Object.assign({ tIn: T(/^Así$/), status: () => t > T(/^Y$/) && t < T(/^«Fue/) ? 'escribiendo…' : 'en línea', msgs: [{ me: true, text: '¿Qué tal la playa de 2019? 🙂', t: T(/^«¿Qué/), read: T(/^«¿Qué/) + .6 }, { me: false, text: 'Fue sin querer, te lo juro 🙏', t: T(/^«Fue/) }, { me: true, text: 'Ya.', t: T(/^«Ya\.»/), read: T(/^«Ya\.»/) + .4 }] }, chat));
      if (t > T(/^tranquila\./)) pill('MUY TRANQUILA 🙂', W / 2, 360, '#ff6fa3', eBack(pr(t, T(/^tranquila\./), T(/^tranquila\./) + .25)), 52); stamp(t, T(/^punto\./), 'CON PUNTO. 💅', '#ff5a5a', 360, 110); } });
  // ===== VOTO + SEGUIR
  shot(T(/^¿Tú$/), DG, (lt, p, t) => { twinkle(DG, t); stand(lt, { mood: 'smug', armR: 20, handR: null, look: [0, 0], talk: talkMouth(lt, t < T(/^Comenta\./)) }); camFace(.3 + lt / 8); },
    { sfx: [[.1, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'SIN QUERER 🙈', 'ME PREOCUPO 🚩', '¿Y TÚ? COMENTA 👇'); if (t > T(/^Lo$/)) pill('LO MÁS VOTADO = CAP. 4 👀', W / 2, 1180, '#14183a', eBack(pr(t, T(/^Lo$/), T(/^Lo$/) + .25)), 50); if (t > T(/^Balba\.$/)) pill('SU VERSIÓN 👉 @SOYBALBA', W / 2, 1290, '#f28a1e', eBack(pr(t, T(/^Balba\.$/), T(/^Balba\.$/) + .25)), 50); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = (t) => povBadge(t, 'ELLA · VERA', '#ff6fa3');
}
