// b1 — SoyBalba (él): "Me dejó en visto" — su versión. Pareja con g1 (Vera, la versión de ella).
import { THREE, S, V3, Actor, camMove, wordT, clamp, lerp, pr, eOut, eIn, eIO, eBack, hash, W, H, ctx,
  txt, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { dormitorioSet, barSet, twinkle } from '../sets5.js';
import { pill, stamp, dim, vote2 } from './ui4.js';
import { phoneHand, phoneChat, storyPop, clockJump, bigTag, povBadge, hearts } from './ui5.js';

export const BALBA = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
export const VERA = { body: '#ff6fa3', hair: 'long', hairColor: '#5a2e1c', lashes: true, bow: '#ffd21f' };
export const AMIGAS = [{ body: '#8a5cc2', hair: 'long', hairColor: '#1d1a24', lashes: true }, { body: '#3aa6a0', hair: 'long', hairColor: '#e8b65a', lashes: true }, { body: '#e2b52b', hair: 'long', hairColor: '#7a3a1a', lashes: true }];

export function build(S) {
  S.fx = true; S.handle = '@SOYBALBA'; S.endText = 'SÍGUEME · MAÑANA OTRA';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /VISTO|HORAS?|BORRADO|MENTIRA|CUARENTA|DOBLE/.test(w) ? '#ff5a5a' : /VERA/.test(w) ? '#ff8fc0' : null;
  const DB = dormitorioSet({ wall: '#4f63a8', wallLine: '#475b9e', duvet: '#e2a82b', accent: '#2f9bff', poster: 'GYM' }), BAR = barSet();
  const b = new Actor(DB, BALBA), v = new Actor(BAR, VERA), am = AMIGAS.map(st => new Actor(BAR, st));
  const bedPos = () => b.at(-1.2, .12, -.45);
  const sit = (lt, o = {}) => { bedPos(); b.pose(Object.assign({ legsHidden: true, mood: 'neutral', armL: 14, armR: 150, handR: phoneHand(1), look: [.3, .4], blink: blinkAt(lt) }, o)); };
  const party = (lt, o = {}) => { v.at(0, 0, -1.0).pose(Object.assign({ mood: 'laugh', armL: 14, armR: 160, handR: phoneHand(1), blink: blinkAt(lt) }, o)); am.forEach((a, i) => a.at([1.25, .65, 1.75][i], 0, [-1.1, -1.5, -.4][i]).pose({ mood: i % 2 ? 'laugh' : 'happy', armL: 30 + Math.sin(lt * 9 + i) * 25, armR: 90 + Math.sin(lt * 8 + i * 2) * 30, talk: talkMouth(lt + i), blink: blinkAt(lt, i) })); };
  const chatBase = { name: 'Vera 💗', avatar: '#ff6fa3', x: W / 2, y: 860 };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^visto…/), .9], [T(/^Visto\./), 1.1], [T(/^historias!/), .8], [T(/^borrado\./), .7], [T(/^borrado\./, 1), .7], [T(/^¡Tres/), 1.2], [T(/^Mentira\./), 1], [T(/^cuarenta/), .8], [T(/^doble\./), .9], [T(/^guerra/), .8], [T(/^Vera$/), .7]];
  const camBed = (p, k = 0) => camMove(p, { pos: V3(.5 - k, 1.7, 2.9), look: V3(-1.1, 1.0, -.6), fov: 44 }, { pos: V3(-.1 - k * .5, 1.5, 1.9), look: V3(-1.15, 1.05, -.5), fov: 40 });
  const camFace = (p) => camMove(p, { pos: V3(-.6, 1.35, 1.45), look: V3(-1.2, 1.15, -.45), fov: 38 }, { pos: V3(-.85, 1.3, .95), look: V3(-1.2, 1.18, -.45), fov: 34 });
  const camBar = (p) => camMove(p, { pos: V3(-.6, 1.55, 3.2), look: V3(.6, 1.05, -.8), fov: 44 }, { pos: V3(.1, 1.4, 2.0), look: V3(.3, 1.15, -.9), fov: 38 });

  // ===== GANCHO (0-4 s): el visto en pantalla
  shot(0, DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: t > T(/^visto…/) ? 'shock' : 'neutral', sweat: pr(t, T(/^línea…/), T(/^línea…/) + .5) }); camBed(lt / 3.8); },
    { whip: false, sfx: [[.25, 'pop', .6]], overlay: (lt, p, t) => {
      phoneChat(t, Object.assign({}, chatBase, { tIn: .15, tOut: T(/^esto$/), s: .8, y: 700, status: (t) => t > T(/^línea…/) - .2 ? 'en línea' : 'últ. vez hoy 21:58', msgs: [{ me: true, text: '¿Qué tal tu día? 😊', t: .2, read: T(/^visto…/) }] }));
      stamp(t, T(/^visto…/), 'VISTO 👀', '#ff5a5a', 1290, 120); stamp(t, T(/^línea…/), '…Y EN LÍNEA', '#ffd21f', 1150, 90);
    } });
  shot(T(/^esto$/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'shock', look: [0, 0], armR: 120, talk: talkMouth(lt, lt < .9) }); camFace(lt / 1.3); },
    { overlay: (lt, p, t) => { pill('ESTO TE INTERESA', W / 2, 520, '#e8262e', eBack(pr(lt, .05, .3)), 60); emojiPop(t, T(/^interesa/), '👀', W / 2 + 300, 760, 150); } });

  // ===== EL SÁBADO
  shot(T(/^Me$/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'happy', talk: talkMouth(lt) }); camMove(lt / 1.1, { pos: V3(2.4, 2.4, 3.2), look: V3(-.6, 1.0, -1.2), fov: 48 }, { pos: V3(1.6, 2.0, 2.4), look: V3(-.8, 1.0, -1.2), fov: 46 }); },
    { sfx: [[.1, 'ding', .4]], overlay: (lt, p, t) => { pill('SÁBADO · 22:00', W / 2, 500, '#14183a', eBack(pr(lt, .05, .3)), 64); emojiPop(t, T(/^sábado/), '🌙', W / 2 + 320, 700, 140); } });
  shot(T(/^Le$/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: t > T(/^Visto\./) ? 'shock' : 'happy' }); camBed(.4 + lt / 6); },
    { overlay: (lt, p, t) => {
      dim(.25); phoneChat(t, Object.assign({}, chatBase, { tIn: lt < 9 ? t - lt : 0, s: .9, y: 760, status: () => 'en línea', typing: { t0: T(/^Le$/), t1: T(/^«¿Qué/) - .05, text: '¿Qué tal tu día? 😊' }, msgs: [{ me: true, text: '¿Qué tal tu día? 😊', t: T(/^«¿Qué/), read: T(/^Visto\./) }] }));
      stamp(t, T(/^Visto\./), 'VISTO', '#ff5a5a', 420, 150);
    } });
  shot(T(/^Una$/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'tired', armR: 120, look: [.3, .5], squash: Math.sin(lt * 3) * .01 }); camMove(lt / 1.6, { pos: V3(-2.6, 2.9, 1.6), look: V3(-1.2, .95, -.45), fov: 44 }, { pos: V3(-2.2, 2.5, .9), look: V3(-1.2, .95, -.45), fov: 40 }); },
    { blur: 2, sfx: [[0, 'tick', .5], [.8, 'tick', .5], [1.4, 'tick', .5]], overlay: (lt, p, t) => { clockJump(t, T(/^Una$/), '+1 HORA', W / 2, 360, .8, 1); clockJump(t, T(/^Dos$/), '+2 HORAS', W / 2, 360, .75, 2); } });

  // ===== ELLA, DE FIESTA
  shot(T(/^Y$/, 0), BAR, (lt, p, t) => { twinkle(BAR, t); party(lt); camBar(lt / 1.9); },
    { sfx: [[.2, 'click', .7], [.5, 'sparkle', .6]], overlay: (lt, p, t) => { flash(lt, .3, .2); storyPop(t, T(/^historias!/) - .2, 'VERA', '#ff6fa3', W / 2, 560, 1.6); stamp(t, T(/^historias!/), '¡SUBIENDO HISTORIAS!', '#ffd21f', 1180, 80); } });
  shot(T(/^Yo,$/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'sad', look: [.2, .5], armR: 140 }); camFace(lt / 2.2); },
    { overlay: (lt, p, t) => { pill('COMO UN PRINGADO', W / 2, 500, '#5a3b26', eBack(pr(t, T(/^pringado/), T(/^pringado/) + .25)), 58); emojiPop(t, T(/^pringado/) + .1, '🤡', W / 2 + 310, 720, 150); } });
  shot(T(/^Escribo$/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'tired', armR: 150 }); camBed(.7 + lt / 10, .4); },
    { overlay: (lt, p, t) => {
      dim(.3); phoneChat(t, Object.assign({}, chatBase, { tIn: t - lt, s: .9, y: 760, status: (t) => t > T(/^«Bueno/) ? 'escribiendo…' : 'en línea', msgs: [{ me: true, text: '¿Qué tal tu día? 😊', t: 0, read: 0 }],
        typing: t < T(/^«Bueno/) ? { t0: T(/^Escribo$/) + .2, t1: T(/^«jaja»/) + .3, del: T(/^borrado\./) - .1, text: 'jajaja' } : { t0: T(/^«Bueno/), t1: T(/^nada»/) + .3, del: T(/^borrado\./, 1) - .1, text: 'Bueno, nada…' } }));
      stamp(t, T(/^borrado\./), 'BORRADO ❌', '#ff5a5a', 420, 110); if (t > T(/^borrado\./, 1)) stamp(t, T(/^borrado\./, 1), 'BORRADO OTRA VEZ ❌', '#ff5a5a', 560, 90);
    } });
  shot(T(/^Al$/), DB, (lt, p, t) => { twinkle(DB, t); bedPos(); b.root.position.y = .2 - eOut(pr(lt, 0, .6)) * .25; b.pose({ legsHidden: true, mood: 'sleep', armL: 60, armR: 60, lean: -10 * eOut(pr(lt, 0, .6)) }); camMove(lt / 1.5, { pos: V3(-1.2, 3.0, 1.4), look: V3(-1.2, .8, -.45), fov: 40 }, { pos: V3(-1.2, 2.7, 1.0), look: V3(-1.2, .8, -.45), fov: 36 }); },
    { overlay: (lt, p, t) => { dim(.45); pill('AL FINAL… NADA', W / 2, 520, '#14183a', eBack(pr(lt, .1, .35)), 60); emojiPop(t, T(/^nada\./), '🫠', W / 2 + 300, 760, 150); } });

  // ===== 2º GANCHO: la respuesta
  shot(T(/^Y$/, 1), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'shock', armR: 150, sweat: .8 }); camMove(lt / 1.3, { pos: V3(-.2, 1.3, 1.2), look: V3(-1.2, 1.15, -.45), fov: 40 }, { pos: V3(-.6, 1.35, .3), look: V3(-1.2, 1.2, -.45), fov: 30 }, eIn); },
    { sfx: [[0, 'rise', .7]], overlay: (lt, p, t) => { speedLines(lt, .5); stamp(t, T(/^bueno\./), 'AQUÍ VIENE LO BUENO', '#ffd21f', 520, 80); } });
  shot(T(/^A$/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'shock', armR: 150 }); camBed(.2 + lt / 8); },
    { sfx: [[.4, 'bubble', .6]], overlay: (lt, p, t) => {
      clockJump(t, T(/^A$/), '+3 HORAS', W / 2, 560, 1.0, 3);
      phoneChat(t, Object.assign({}, chatBase, { tIn: T(/^A$/) + 1.0, s: .8, y: 860, status: (t) => t < T(/^«Perdona/) ? 'escribiendo…' : 'en línea', msgs: [{ me: true, text: '¿Qué tal tu día? 😊', t: 0, read: 0 }, { me: false, text: 'Perdona, estaba con mis amigas 🙈', t: T(/^«Perdona/) }] }));
    } });
  shot(T(/^¡Tres/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'angry', armL: 120 + Math.sin(lt * 20) * 10, talk: talkMouth(lt) }); camFace(lt); },
    { overlay: (lt, p, t) => { ctx.fillStyle = 'rgba(200,0,0,.18)'; ctx.fillRect(0, 0, W, H); bigTag(t, T(/^¡Tres/), '¡3 HORAS!', '#ff5a5a', W / 2, 560, 150); } });
  shot(T(/^Y$/, 2), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'smug', armR: 150 }); camBed(.5 + lt / 8, .3); },
    { overlay: (lt, p, t) => {
      pill('MODO DIGNO 😎', W / 2, 400, '#14183a', eBack(pr(t, T(/^digno/), T(/^digno/) + .25)), 56);
      phoneChat(t, Object.assign({}, chatBase, { tIn: t - lt + .1, s: .8, y: 860, status: () => 'en línea', msgs: [{ me: false, text: 'Perdona, estaba con mis amigas 🙈', t: 0 }, { me: true, text: 'Tranqui, ni me había dado cuenta 😌', t: T(/^cuenta»/) + .2, read: T(/^cuenta»/) + .6 }],
        typing: t < T(/^cuenta»/) + .2 ? { t0: T(/^«Tranqui/), t1: T(/^cuenta»/), text: 'Tranqui, ni me había dado cuenta 😌' } : null }));
    } });
  shot(T(/^Mentira\./), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'laugh', armR: 150, lean: Math.sin(lt * 12) * 3 }); camMove(lt / 2.4, { pos: V3(.5, 1.5, 1.8), look: V3(-1.2, 1.1, -.45), fov: 40 }, { pos: V3(-.3, 1.4, .8), look: V3(-1.2, 1.15, -.45), fov: 34 }); },
    { sfx: [[0, 'boing', .5]], overlay: (lt, p, t) => { stamp(t, T(/^Mentira\./), 'MENTIRA', '#ff5a5a', 500, 140); bigTag(t, T(/^cuarenta/), 'x40 👀', '#ffd21f', W / 2, 760, 140); } });
  shot(T(/^Y$/, 3), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'tired', armR: 100, look: [0, 0], talk: talkMouth(lt) }); camFace(lt / 1.4); },
    { overlay: (lt, p, t) => { dim(.35); pill('LO PEOR…', W / 2, 520, '#14183a', eBack(pr(lt, .05, .3)), 64); } });
  shot(T(/^Lo$/, 1), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'smug', armR: t > T(/^yo$/) ? 30 : 150, handR: t > T(/^yo$/) ? null : phoneHand(1), armL: t > T(/^yo$/) ? 30 : 14 }); camBed(.3 + lt / 6); },
    { overlay: (lt, p, t) => { pill('ELLA TARDA ⏳', W / 2, 460, '#ff6fa3', eBack(pr(t, T(/^tarda,/), T(/^tarda,/) + .25)), 58); pill('YO, EL DOBLE ⏳⏳', W / 2, 600, '#f28a1e', eBack(pr(t, T(/^doble\./), T(/^doble\./) + .25)), 58); } });
  shot(T(/^Es$/), DB, (lt, p, t) => { twinkle(DB, t); sit(lt, { mood: 'angry', armR: 150 }); camMove(lt / 1.8, { pos: V3(-3.2, 1.6, 2.6), look: V3(-1.2, 1.1, -.45), fov: 40 }, { pos: V3(-2.4, 1.5, 1.6), look: V3(-1.2, 1.15, -.45), fov: 36 }); },
    { sfx: [[.2, 'whoosh', .5]], overlay: (lt, p, t) => {
      ctx.fillStyle = 'rgba(120,200,255,.25)'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 60; i++) { const x = (hash(i) * W + lt * 40 * (hash(i * 2) - .5)) % W, y = (hash(i * 3) * H + lt * (200 + hash(i * 5) * 300)) % H; ctx.beginPath(); ctx.arc(x, y, 4 + hash(i * 7) * 6, 0, 7); ctx.fill(); }
      stamp(t, T(/^guerra/), 'GUERRA FRÍA', '#bfe9ff', 520, 120); emojiPop(t, T(/^WhatsApp/), '🥶', W / 2 + 300, 760, 150);
    } });

  // ===== EL OTRO PUNTO DE VISTA + CIERRE
  shot(T(/^¿Y$/), BAR, (lt, p, t) => { twinkle(BAR, t); party(lt, { mood: 'smug', armR: 14, handR: null, look: [.4, -.2] }); camMove(lt / 3.1, { pos: V3(-.2, 1.4, 1.2), look: V3(0, 1.25, -1.0), fov: 38 }, { pos: V3(-.1, 1.35, .3), look: V3(0, 1.3, -1.0), fov: 32 }); },
    { overlay: (lt, p, t) => {
      thought(lt, .1, 99, W / 2 + 230, 600, 150, (x, y, w, h) => { txt('?', x + w / 2, y + h / 2 + 40, 190, { color: '#ff6fa3', stroke: 0, shadow: false }); });
      pill('SU VERSIÓN 👉 @SOYVERA', W / 2, 1150, '#ff6fa3', eBack(pr(t, T(/^Vera$/), T(/^Vera$/) + .3)), 52);
    } });
  shot(T(/^Y$/, 4), DB, (lt, p, t) => { twinkle(DB, t); b.at(.6, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 3), blink: blinkAt(lt) }); camMove(lt / 4, { pos: V3(.6, 1.45, 2.6), look: V3(.6, 1.15, -.6), fov: 42 }, { pos: V3(.6, 1.4, 1.9), look: V3(.6, 1.15, -.6), fov: 40 }); },
    { sfx: [[.1, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'RÁPIDO ⚡', 'ESPERAR ⏳', '¿Y TÚ? COMENTA 👇'); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = (t) => povBadge(t, 'ÉL · SOYBALBA', '#f28a1e');
}
