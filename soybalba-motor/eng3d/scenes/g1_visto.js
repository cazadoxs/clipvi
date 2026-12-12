// g1 — Vera (ella): "Le dejé en visto" — su versión. Pareja con b1 (SoyBalba, la versión de él).
import { THREE, S, V3, Actor, camMove, wordT, clamp, lerp, pr, eOut, eIn, eIO, eBack, hash, W, H, ctx,
  txt, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { dormitorioSet, barSet, twinkle } from '../sets5.js';
import { pill, stamp, dim, vote2 } from './ui4.js';
import { phoneHand, phoneChat, storyPop, clockJump, bigTag, povBadge, hearts } from './ui5.js';
import { BALBA, VERA, AMIGAS } from './b1_visto.js';

export function build(S) {
  S.fx = true; S.handle = '@SOYVERA'; S.endText = 'SÍGUEME · MAÑANA OTRA';
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /VISTO|HORAS|CINCO|DOBLE|MINUTOS/.test(w) ? '#ff5a5a' : /BALBA/.test(w) ? '#ffb15a' : null;
  const BAR = barSet(), DG = dormitorioSet({ wall: '#d67aa8', wallLine: '#cc6f9e', duvet: '#8a5cc2', accent: '#ff6fa3', poster: 'SELF LOVE' }), DB = dormitorioSet({ wall: '#4f63a8', wallLine: '#475b9e', duvet: '#e2a82b', accent: '#2f9bff', poster: 'GYM' });
  const v = new Actor(BAR, VERA), am = AMIGAS.map(st => new Actor(BAR, st)), vh = new Actor(DG, VERA), b = new Actor(DB, BALBA);
  const party = (lt, o = {}, ao = {}) => { v.at(0, 0, -1.0).pose(Object.assign({ mood: 'laugh', armL: 14, armR: 150, handR: phoneHand(1), blink: blinkAt(lt) }, o)); am.forEach((a, i) => a.at([1.25, .65, 1.75][i], 0, [-1.1, -1.5, -.4][i]).pose(Object.assign({ mood: i % 2 ? 'laugh' : 'happy', armL: 30 + Math.sin(lt * 9 + i) * 25, armR: 90 + Math.sin(lt * 8 + i * 2) * 30, talk: talkMouth(lt + i), blink: blinkAt(lt, i) }, ao))); };
  const sitH = (lt, o = {}) => { vh.at(-1.2, .12, -.45).pose(Object.assign({ legsHidden: true, mood: 'neutral', armL: 14, armR: 150, handR: phoneHand(1), look: [-.3, .4], blink: blinkAt(lt) }, o)); };
  const chatBase = { name: 'Balba 🧡', avatar: '#f28a1e', x: W / 2, y: 760, s: .85 };
  const camBar = (p) => camMove(p, { pos: V3(-.6, 1.55, 3.2), look: V3(.6, 1.05, -.8), fov: 44 }, { pos: V3(.1, 1.4, 2.0), look: V3(.3, 1.15, -.9), fov: 38 });
  const camV = (p) => camMove(p, { pos: V3(-.25, 1.4, 1.7), look: V3(0, 1.2, -1.0), fov: 38 }, { pos: V3(-.15, 1.36, 1.15), look: V3(0, 1.22, -1.0), fov: 35 });
  const camHome = (p) => camMove(p, { pos: V3(.5, 1.7, 2.9), look: V3(-1.1, 1.0, -.6), fov: 44 }, { pos: V3(-.1, 1.5, 1.9), look: V3(-1.15, 1.05, -.5), fov: 40 });
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^Visto\./), 1.1], [T(/^sabe\./), .8], [T(/^¡Ni$/), 1], [T(/^viva\./), .7], [T(/^¿Ni$/), 1.1], [T(/^minutos\./), .9], [T(/^cinco$/), .8], [T(/^doble\./), .9], [T(/^competición/), .9], [T(/^Balba$/), .7]];

  // ===== GANCHO
  shot(0, BAR, (lt, p, t) => { twinkle(BAR, t); party(lt, { mood: t > T(/^día\?/) ? 'shock' : 'laugh', armR: 140 }); camBar(.3 + lt / 8); },
    { whip: false, sfx: [[.2, 'bubble', .6]], overlay: (lt, p, t) => {
      dim(.25); phoneChat(t, Object.assign({}, chatBase, { tIn: .15, tOut: T(/^Esto$/), y: 700, s: .8, status: () => 'en línea', msgs: [{ me: false, text: '¿Qué tal tu día? 😊', t: T(/^¿Qué/) }] }));
      pill('SÁBADO NOCHE 🌙', W / 2, 1240, '#14183a', eBack(pr(t, T(/^sábado/), T(/^sábado/) + .25)), 54);
    } });
  shot(T(/^Esto$/), BAR, (lt, p, t) => { twinkle(BAR, t); party(lt, { mood: 'smug', armR: 14, handR: null, look: [0, 0], talk: talkMouth(lt, lt < .9) }); camV(lt / 1.2); },
    { overlay: (lt, p, t) => { pill('ESTO VA POR TI', W / 2, 520, '#ff6fa3', eBack(pr(lt, .05, .3)), 60); emojiPop(t, T(/^ti\./), '💅', W / 2 + 300, 760, 150); } });
  shot(T(/^Estoy$/), BAR, (lt, p, t) => { twinkle(BAR, t); party(lt, { armR: 100, handR: null }); camMove(lt / 1.1, { pos: V3(3.2, 2.6, 3.0), look: V3(.6, 1.0, -.8), fov: 48 }, { pos: V3(2.4, 2.1, 2.2), look: V3(.6, 1.05, -.8), fov: 46 }); },
    { sfx: [[.1, 'sparkle', .5]], overlay: (lt, p, t) => { pill('CON MIS AMIGAS 🥂', W / 2, 500, '#8a5cc2', eBack(pr(lt, .05, .3)), 58); } });
  shot(T(/^el$/), BAR, (lt, p, t) => { twinkle(BAR, t); party(lt, { mood: 'shock', armR: 150, lean: Math.sin(lt * 40) * 2 * (lt < .8) }); camV(lt / 1.7); },
    { sfx: [[0, 'alarm', .3]], overlay: (lt, p, t) => {
      emojiPop(t, T(/^vibra/), '📳', W / 2 + 300, 700, 150);
      const q = eBack(pr(t, T(/^él$/), T(/^él$/) + .25)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 330); ctx.scale(q, q); ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.roundRect(-420, -80, 840, 160, 40); ctx.fill(); ctx.fillStyle = '#f28a1e'; ctx.beginPath(); ctx.arc(-330, 0, 50, 0, 7); ctx.fill(); txt('Balba 🧡', -250, -24, 44, { align: 'left', color: '#1b1b22', stroke: 0, shadow: false }); txt('¿Qué tal tu día? 😊', -250, 30, 38, { align: 'left', color: '#555', stroke: 0, shadow: false, weight: 600 }); ctx.restore(); }
    } });
  shot(T(/^y$/), BAR, (lt, p, t) => { twinkle(BAR, t); party(lt, { mood: t > T(/^Visto\./) ? 'shock' : 'neutral' }); camBar(.6 + lt / 6); },
    { overlay: (lt, p, t) => {
      dim(.3); phoneChat(t, Object.assign({}, chatBase, { tIn: t - lt, status: () => 'en línea', msgs: [{ me: false, text: '¿Qué tal tu día? 😊', t: 0 }] }));
      stamp(t, T(/^Visto\./), '¡ABIERTO SIN QUERER!', '#ff5a5a', 1290, 76); bigTag(t, T(/^Visto\./), 'VISTO 👀', '#ffd21f', W / 2, 300, 120);
    } });
  shot(T(/^Ya$/), BAR, (lt, p, t) => { twinkle(BAR, t); party(lt, { mood: 'shock', armR: 150, sweat: 1, armL: 90 }); camMove(lt / 1.6, { pos: V3(-.1, 1.35, 1.4), look: V3(0, 1.25, -1.0), fov: 36 }, { pos: V3(0, 1.3, .9), look: V3(0, 1.27, -1.0), fov: 32 }, eIn); },
    { overlay: (lt, p, t) => { speedLines(lt, .35); stamp(t, T(/^sabe\./), 'YA LO SABE 😱', '#ffd21f', 480, 110); } });
  shot(T(/^Y$/, 0), BAR, (lt, p, t) => { twinkle(BAR, t); party(lt, { mood: 'neutral', armR: 150 }, { mood: 'angry', armR: 120 + Math.sin(lt * 14) * 20, talk: talkMouth(lt) }); camMove(lt / 3.6, { pos: V3(2.6, 1.5, 1.6), look: V3(1.0, 1.2, -1.0), fov: 42 }, { pos: V3(1.9, 1.4, .8), look: V3(1.0, 1.25, -1.1), fov: 38 }); },
    { overlay: (lt, p, t) => { stamp(t, T(/^¡Ni$/), '¡NI SE TE OCURRA!', '#ff5a5a', 460, 100); pill('QUE PAREZCAS OCUPADA', W / 2, 620, '#8a5cc2', eBack(pr(t, T(/^parezcas/), T(/^parezcas/) + .25)), 54); emojiPop(t, T(/^ocupada/), '🙅‍♀️', W / 2 + 300, 820, 150); } });
  shot(T(/^Así$/), BAR, (lt, p, t) => { twinkle(BAR, t); party(lt, { mood: 'happy', armR: 175, armL: 60 }, { mood: 'happy', armR: 150 }); camBar(lt / 2.5); },
    { sfx: [[.7, 'click', .8], [.9, 'sparkle', .6]], overlay: (lt, p, t) => { flash(t, T(/^historia$/) + .3, .25); storyPop(t, T(/^historia$/) + .4, 'VERA', '#ff6fa3', W / 2, 520, 1.5); stamp(t, T(/^viva\./), 'PRUEBA DE VIDA 📸', '#ffd21f', 1180, 84); } });
  shot(T(/^Pasan$/), DG, (lt, p, t) => { twinkle(DG, t); sitH(lt, { mood: 'tired' }); camHome(lt / 1.2); },
    { sfx: [[0, 'tick', .5], [.5, 'tick', .5]], overlay: (lt, p, t) => { clockJump(t, T(/^Pasan$/), '+3 HORAS', W / 2, 380, 1.2, 3); } });
  shot(T(/^Le$/), DG, (lt, p, t) => { twinkle(DG, t); sitH(lt, { mood: t > T(/^Tranqui/) ? 'smug' : 'happy' }); camHome(.5 + lt / 10); },
    { overlay: (lt, p, t) => {
      dim(.25); phoneChat(t, Object.assign({}, chatBase, { tIn: t - lt, status: (t) => t > T(/^suelta/) - .6 && t < T(/^Tranqui/) ? 'escribiendo…' : 'en línea',
        typing: t < T(/^amigas\./) + .2 ? { t0: T(/^Le$/) + .2, t1: T(/^amigas\./), text: 'Perdona, estaba con mis amigas 🙈' } : null,
        msgs: [{ me: false, text: '¿Qué tal tu día? 😊', t: 0 }, { me: true, text: 'Perdona, estaba con mis amigas 🙈', t: T(/^amigas\./) + .2, read: T(/^amigas\./) + .5 }, { me: false, text: 'Tranqui, ni me había dado cuenta 😌', t: T(/^Tranqui/) }] }));
    } });
  shot(T(/^¿Ni$/), DG, (lt, p, t) => { twinkle(DG, t); sitH(lt, { mood: 'angry', armL: 110 + Math.sin(lt * 18) * 12, talk: talkMouth(lt) }); camMove(lt / 3.6, { pos: V3(-.6, 1.35, 1.45), look: V3(-1.2, 1.15, -.45), fov: 38 }, { pos: V3(-.85, 1.3, .95), look: V3(-1.2, 1.18, -.45), fov: 34 }); },
    { overlay: (lt, p, t) => {
      ctx.fillStyle = 'rgba(200,0,60,.15)'; ctx.fillRect(0, 0, W, H); stamp(t, T(/^¿Ni$/), '¿PERDONA?', '#ff5a5a', 440, 120);
      const q = eBack(pr(t, T(/^viste/), T(/^viste/) + .3)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 700); ctx.scale(q, q); ctx.fillStyle = 'rgba(20,20,30,.92)'; ctx.beginPath(); ctx.roundRect(-380, -90, 760, 180, 34); ctx.fill(); txt('👁 VISTO POR', -330, -30, 44, { align: 'left', stroke: 0, shadow: false, color: '#bbb' }); ctx.fillStyle = '#f28a1e'; ctx.beginPath(); ctx.arc(-290, 40, 34, 0, 7); ctx.fill(); txt('balba · hace 2 min', -240, 42, 46, { align: 'left', stroke: 0, shadow: false }); ctx.restore(); }
      bigTag(t, T(/^minutos\./), '¡A LOS 2 MIN!', '#ffd21f', W / 2, 960, 110);
    } });
  // ===== 2º GANCHO: lo que él no sabe
  shot(T(/^Lo$/, 0), DG, (lt, p, t) => { twinkle(DG, t); sitH(lt, { mood: 'sad', armR: 150 }); camHome(.3 + lt / 8); },
    { overlay: (lt, p, t) => {
      dim(.4); pill('LO QUE ÉL NO SABE…', W / 2, 330, '#14183a', eBack(pr(lt, .05, .3)), 56);
      const k = Math.floor(clamp((t - T(/^escribí/)) / (T(/^cinco$/) - T(/^escribí/))) * 4.99);
      phoneChat(t, Object.assign({}, chatBase, { tIn: T(/^escribí/) - .3, y: 860, s: .75, status: () => 'en línea', msgs: [{ me: false, text: '¿Qué tal tu día? 😊', t: 0 }],
        typing: { t0: T(/^escribí/) + k * .4, t1: T(/^escribí/) + k * .4 + .25, del: T(/^escribí/) + k * .4 + .3, text: ['Holaa 😊', 'Bien y tú?', 'Jajaja perdona', 'Uf qué día', 'Hey!'][k] } }));
      bigTag(t, T(/^cinco$/), 'x5 ✍️❌', '#ff5a5a', W / 2, 1250, 120);
    } });
  shot(T(/^Y$/, 2), DG, (lt, p, t) => { twinkle(DG, t); sitH(lt, { mood: 'smug', armR: t > T(/^él$/, 3) ? 150 : 30, handR: t > T(/^él$/, 3) ? phoneHand(1) : null }); camMove(lt / 2.7, { pos: V3(-2.8, 2.4, 1.8), look: V3(-1.2, 1.0, -.45), fov: 44 }, { pos: V3(-2.2, 2.0, 1.1), look: V3(-1.2, 1.05, -.45), fov: 40 }); },
    { overlay: (lt, p, t) => { pill('YO TARDO ⏳', W / 2, 460, '#ff6fa3', eBack(pr(t, T(/^tardo,/), T(/^tardo,/) + .25)), 58); pill('ÉL, EL DOBLE ⏳⏳', W / 2, 600, '#f28a1e', eBack(pr(t, T(/^doble\./), T(/^doble\./) + .25)), 58); } });
  shot(T(/^Esto$/, 1), DG, (lt, p, t) => { twinkle(DG, t); sitH(lt, { mood: 'angry', armR: 150, armL: 100 }); camHome(.8 + lt / 8); },
    { sfx: [[.4, 'ding', .6]], overlay: (lt, p, t) => {
      stamp(t, T(/^competición/), 'COMPETICIÓN 🏆', '#ffd21f', 440, 110);
      const q = eBack(pr(t, T(/^competición/) + .2, T(/^competición/) + .45)); if (q > 0) { ctx.save(); ctx.translate(W / 2, 700); ctx.scale(q, q); ctx.fillStyle = '#16141c'; ctx.beginPath(); ctx.roundRect(-360, -90, 720, 180, 30); ctx.fill(); txt('ÉL', -200, -20, 60, { color: '#f28a1e', stroke: 0 }); txt('ELLA', 200, -20, 60, { color: '#ff6fa3', stroke: 0 }); txt('3h', -200, 45, 60, { stroke: 0 }); txt('6h', 200, 45, 60, { stroke: 0 }); txt('VS', 0, 10, 54, { color: '#ffd21f', stroke: 0 }); ctx.restore(); }
    } });
  // ===== SU VERSIÓN + CIERRE
  shot(T(/^¿Qué$/, 1), DB, (lt, p, t) => { twinkle(DB, t); b.at(-1.2, .12, -.45).pose({ legsHidden: true, mood: 'tired', armL: 14, armR: 150, handR: phoneHand(1), look: [.3, .4], blink: blinkAt(lt) }); camMove(lt / 3, { pos: V3(-.6, 1.35, 1.45), look: V3(-1.2, 1.15, -.45), fov: 38 }, { pos: V3(-.85, 1.3, .95), look: V3(-1.2, 1.18, -.45), fov: 34 }); },
    { overlay: (lt, p, t) => {
      thought(lt, .1, 99, W / 2 + 230, 560, 150, (x, y, w, h) => { txt('?', x + w / 2, y + h / 2 + 40, 190, { color: '#f28a1e', stroke: 0, shadow: false }); });
      pill('SU VERSIÓN 👉 @SOYBALBA', W / 2, 1150, '#f28a1e', eBack(pr(t, T(/^Balba$/), T(/^Balba$/) + .3)), 52);
    } });
  shot(T(/^¿Y$/), DG, (lt, p, t) => { twinkle(DG, t); vh.at(.6, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 3), blink: blinkAt(lt) }); camMove(lt / 4, { pos: V3(.6, 1.45, 2.6), look: V3(.6, 1.15, -.6), fov: 42 }, { pos: V3(.6, 1.4, 1.9), look: V3(.6, 1.15, -.6), fov: 40 }); },
    { sfx: [[.1, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'RÁPIDO ⚡', 'ESPERAR ⏳', '¿Y TÚ? COMENTA 👇'); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = (t) => povBadge(t, 'ELLA · VERA', '#ff6fa3');
}
