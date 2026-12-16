// b3 — SoyBalba (él): "El like a la ex" — su versión. Pareja con g3 (Vera). Final con votación que decide el cap. 4.
import { V3, Actor, camMove, wordT, pr, eIn, eBack, W, H, ctx, txt, thought, flash, speedLines, endCard, talkMouth, blinkAt, emojiPop } from '../core.js';
import { dormitorioSet, twinkle } from '../sets5.js';
import { pill, stamp, dim, vote2 } from './ui4.js';
import { phoneHand, phoneChat, clockJump, bigTag, povBadge, hearts, igGrid, igPost, notifBanner } from './ui5.js';
import { BALBA } from './b1_visto.js';

export function build(S) {
  S.fx = true; S.handle = '@SOYBALBA'; S.endText = 'SÍGUEME · TÚ DECIDES EL CAP. 4';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /EX|DIECINUEVE|DOS|LIKE|DOBLE|ROJO|TARDE|PUNTO|YA/.test(w) ? '#ff5a5a' : /VERA/.test(w) ? '#ff8fc0' : null;
  const DB = dormitorioSet({ wall: '#4f63a8', wallLine: '#475b9e', duvet: '#e2a82b', accent: '#2f9bff', poster: 'GYM' });
  const b = new Actor(DB, BALBA);
  const sit = (lt, o = {}) => { b.at(-1.2, .12, -.45); b.pose(Object.assign({ legsHidden: true, mood: 'neutral', armL: 14, armR: 150, handR: phoneHand(1), look: [.3, .4], blink: blinkAt(lt) }, o)); };
  const camBed = (p, k = 0) => camMove(p, { pos: V3(.5 - k, 1.7, 2.9), look: V3(-1.1, 1.0, -.6), fov: 44 }, { pos: V3(-.1 - k * .5, 1.5, 1.9), look: V3(-1.15, 1.05, -.5), fov: 40 });
  const camFace = (p) => camMove(p, { pos: V3(-.5, 1.45, 2.0), look: V3(-1.2, 1.2, -.45), fov: 40 }, { pos: V3(-.75, 1.4, 1.4), look: V3(-1.2, 1.22, -.45), fov: 36 });
  const camHigh = (p) => camMove(p, { pos: V3(-1.0, 3.0, 1.2), look: V3(-1.2, .9, -.5), fov: 44 }, { pos: V3(-1.1, 2.6, .8), look: V3(-1.2, .9, -.5), fov: 40 });
  const shots = []; const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  const ex = { user: 'marta.sz', avatar: '#8a5cc2' };
  const tDoble = T(/^¡Doble/), tQuito = T(/^Lo$/);
  S.hits = [[T(/^ex\./), 1], [T(/^diecinueve\./), .9], [T(/^mañana\./), .8], [T(/^dedo\./), .9], [tDoble, 1.3], [T(/^rojo\./), .9], [T(/^tarde\./), .9], [T(/^ex\?/), .9], [T(/^punto\./), 1.1]];

  // ===== GANCHO: el corazón rojo en la foto de 2019
  shot(0, DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: t > T(/^ex\./) ? 'shock' : 'neutral', sweat: pr(t, T(/^diecinueve\./), T(/^diecinueve\./) + .5) }); camBed(lt / 4); },
    { whip: false, sfx: [[.25, 'heart', .7]], overlay: (lt, p, t) => { igPost(t, Object.assign({ tIn: .05, x: W / 2 + 120, y: 900, s: .78, rot: .05, likeT: .3, kind: 'playa', banner: '❤️ Le has dado me gusta' }, ex)); stamp(t, T(/^diecinueve\./), 'DE 2019 😱', '#ffd21f', 330, 110); clockJump(t, T(/^dos$/, 1), '2:00 AM', 250, 560, 1.3, .2); } });
  shot(T(/^Y$/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'tired', look: [0, 0], talk: talkMouth(lt) }); camFace(lt / 1.6); },
    { overlay: (lt, p, t) => { dim(.25); pill('NO FUE QUERIENDO 🙈', W / 2, 470, '#14183a', eBack(pr(lt, .05, .3)), 56); } });
  // ===== CÓMO PASÓ: en la cama mirando su perfil
  shot(T(/^Estaba$/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'neutral', look: [.3, .5] }); camHigh(lt / 3); },
    { overlay: (lt, p, t) => { pill('SIN SUEÑO 😶', W / 2, 400, '#2f5fa8', eBack(pr(lt, .05, .3)), 54); thought(lt, T(/^mirar$/) - T(/^Estaba$/), 99, W / 2 + 200, 560, 150, (x, y, w, h) => { txt('👀', x + w / 2, y + h / 2 + 10, 130, { stroke: 0, shadow: false }); }); if (t > T(/^Solo$/)) pill('SOLO MIRAR…', W / 2, 1200, '#14183a', eBack(pr(t, T(/^Solo$/), T(/^Solo$/) + .25)), 54); } });
  shot(T(/^Bajo,/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'smug', look: [.3, .5] }); camFace(lt / 3); },
    { blur: 1.5, sfx: [[0, 'whoosh', .4], [.5, 'whoosh', .4], [1.0, 'whoosh', .4]], overlay: (lt, p, t) => {
      igGrid(t, Object.assign({ tIn: T(/^Bajo,/), x: W / 2, y: 860, s: .9, tiles: ['📸', '🍕', '🎉', '🐱', '🌅', '🍹', 'perro', '🏔️', 'tarta', 'playa', '🚗', '🎸'], scroll: (t) => pr(t, T(/^Bajo,/), T(/^playa,/)) }, ex));
      emojiPop(t, T(/^playa,/), '🏖️', 200, 420, 120); emojiPop(t, T(/^perro,/), '🐶', W / 2, 380, 120); emojiPop(t, T(/^tarta/), '🎂', W - 200, 420, 120); if (t > T(/^dedo\./)) stamp(t, T(/^dedo\./), 'EL DEDO… ☝️', '#ff5a5a', 1180, 110); } });
  // ===== 2º GANCHO: el doble toque
  shot(tDoble, DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'shock', sweat: 1, armL: 150 }); camFace(.5 + lt / 3); },
    { sfx: [[0, 'pop', .8], [.15, 'heart', .9]], overlay: (lt, p, t) => { flash(lt, 0, .25, '255,40,80'); igPost(t, Object.assign({ tIn: tDoble - .05, x: W / 2, y: 860, s: .9, likeT: tDoble + .1, kind: 'playa', shot: true }, ex)); bigTag(t, tDoble, '¡DOBLE TOQUE!', '#ffd21f', W / 2, 330, 120); hearts(t, T(/^rojo\./), 12); } });
  shot(tQuito, DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: t > T(/^Pero$/) ? 'tired' : 'shock', armL: 120 }); camBed(.4 + lt / 5); },
    { blur: 2, sfx: [[0, 'whoosh', .6]], overlay: (lt, p, t) => { igPost(t, Object.assign({ tIn: tQuito - .4, x: W / 2, y: 860, s: .9, likeT: tDoble + .1, unlikeT: tQuito + .2, kind: 'playa' }, ex)); stamp(t, tQuito + .2, 'QUITADO EN 0,5 s ⚡', '#2ecc71', 330, 90); if (t > T(/^Pero$/)) { dim(.45); stamp(t, T(/^tarde\./), 'DEMASIADO TARDE', '#ff5a5a', 1150, 100); } } });
  // ===== A LA MAÑANA: Vera escribe
  shot(T(/^A$/, 1), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: t > T(/^«¿Qué/) ? 'shock' : 'sleep', look: [.3, .5] }); camBed(lt / 3, .3); },
    { sfx: [[.2, 'ding', .6]], overlay: (lt, p, t) => { clockJump(t, T(/^A$/, 1), '9:00 AM', W / 2, 360, 1.3, 7); notifBanner(t, T(/^Vera$/), '💬', 'Vera 💗', 'Nuevo mensaje', 1.6);
      phoneChat(t, { name: 'Vera 💗', avatar: '#ff6fa3', x: W / 2, y: 880, s: .78, tIn: T(/^escribe\./), status: () => 'en línea', msgs: [{ me: false, text: '¿Qué tal la playa de 2019? 🙂', t: T(/^«¿Qué/) }] }); } });
  shot(T(/^¿Cómo/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'shock', sweat: 1, armL: 150, talk: talkMouth(lt) }); camFace(lt / 2.5); },
    { sfx: [[0, 'boing', .5]], overlay: (lt, p, t) => { bigTag(t, T(/^¿Cómo/), '¿CÓMO LO SABE?', '#ffd21f', W / 2, 420, 100); bigTag(t, T(/^¿La$/), '¿LA SIGUE? 🤨', '#ff8fc0', W / 2, 620, 100, .06); bigTag(t, T(/^¿Se$/), '¿SE LO DIJO MI EX? 😱', '#ff5a5a', W / 2, 820, 90); } });
  shot(T(/^Le$/, 1), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: t > T(/^«Ya»\./) ? 'tired' : 'neutral', look: [.3, .5] }); camBed(.5 + lt / 5); },
    { overlay: (lt, p, t) => { phoneChat(t, { name: 'Vera 💗', avatar: '#ff6fa3', x: W / 2, y: 880, s: .8, tIn: T(/^Le$/, 1), status: () => 'en línea', msgs: [{ me: false, text: '¿Qué tal la playa de 2019? 🙂', t: 0 }, { me: true, text: 'Fue sin querer, te lo juro 🙏', t: T(/^querer\./), read: T(/^contesta,/) }, { me: false, text: 'Ya.', t: T(/^«Ya»\./) }] }); stamp(t, T(/^punto\./), 'CON PUNTO. 💀', '#ff5a5a', 340, 110); } });
  // ===== VOTO + SEGUIR
  shot(T(/^¿Tú$/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'smug', look: [0, 0], armR: 20, handR: null, talk: talkMouth(lt, t < T(/^Comenta\./)) }); camFace(.3 + lt / 8); },
    { sfx: [[.1, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'SIN QUERER 🙈', 'SE PASÓ 🚩', '¿Y TÚ? COMENTA 👇'); if (t > T(/^Lo$/, 1)) pill('LO MÁS VOTADO = CAP. 4 👀', W / 2, 1180, '#14183a', eBack(pr(t, T(/^Lo$/, 1), T(/^Lo$/, 1) + .25)), 50); if (t > T(/^Vera\.$/)) pill('SU VERSIÓN 👉 @SOYVERA', W / 2, 1290, '#ff6fa3', eBack(pr(t, T(/^Vera\.$/), T(/^Vera\.$/) + .25)), 50); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = (t) => povBadge(t, 'ÉL · SOYBALBA', '#f28a1e');
}
