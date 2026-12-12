// v6 — La medusa inmortal: estudio en Cell (dic-2026) explica cómo rejuvenece ("transmorfosis"). Estilo rápido v4.
import { THREE, S, V3, Actor, camLook, camMove, project, wordT, clamp, lerp, pr, eOut, eIn, eIO, eBack, hash, W, H, ctx,
  txt, puff, arrowDown, card, thought, flash, speedLines, endCard, talkMouth, blinkAt, INK, emojiPop } from '../core.js';
import { casaSet } from '../sets3.js';
import { marSet, labSet } from '../sets4.js';
import { pill, bigNum, stamp, dim, newsChrome, vote2 } from './ui4.js';

const NOV = { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' };
const SCI = { body: '#f4f4f6', hair: 'grey', buttons: true };
function rewindFx(t, a = 1) { // efecto "rebobinar" tipo VHS
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = .18 * a; for (let y = (t * 900) % 40; y < H; y += 40) { ctx.fillStyle = '#ffffff'; ctx.fillRect(0, y, W, 6); } ctx.restore();
  ctx.globalAlpha = a; txt('◀◀', 140, 300, 90, { color: '#ffffff', stroke: 12, weight: 900 }); ctx.globalAlpha = 1;
}
export function build(S) {
  S.fx = true;
  const T = (re, n = 0) => wordT(re, n);
  S.keyColor = (w) => /medusa|inmortal|transmorfosis|Turritopsis/i.test(w) ? '#ff8fb0' : /Cell|cáncer/.test(w) ? '#6fe3d8' : null;
  const MA = marSet(), LA = labSet(), CA = casaSet();
  const J = MA.userData.jelly, PO = MA.userData.polyps.position;
  const cNov = new Actor(CA, NOV), sci = new Actor(LA, SCI);
  const posePlain = (a, lt, o = {}) => a.pose(Object.assign({ mood: 'neutral', armL: 14, armR: 14, blink: blinkAt(lt, a.root.position.x) }, o));
  const clock = (sc, t) => { const h = sc.userData.reloj.userData.h; h[1].rotation.z = -t * 2; h[0].rotation.z = -t * .2; };
  const jelly = (t, x = 0, y = 2.2, z = 0, s = .6) => { J.visible = true; J.position.set(x, y + Math.sin(t * 3.2) * .08, z); J.scale.setScalar(s); J.rotation.z = Math.sin(t * .9) * .12; J.userData.anim(t); };
  const sea = (t) => { MA.userData.life(t); MA.userData.polyps.visible = true; };
  const shots = [];
  const shot = (t0, scene, update, o = {}) => shots.push(Object.assign({ t0, scene, update }, o));
  S.hits = [[T(/^diez$/), 1], [T(/^inmortal!/), 1.1], [T(/^uña/), .7], [T(/^muere/), .9], [T(/^atrás/), .8], [T(/^pólipo/), .7], [T(/^crecer/), .6], [T(/^bucle/), .7],
    [T(/^¡por$/), 1.2], [T(/^Cell$/), .8], [T(/^identidad/), .8], [T(/^transmorfosis/), 1], [T(/^cáncer/), .9], [T(/^no:$/), .9], [T(/^envejecimiento/), .6], [T(/^volverías/), .8]];

  // ===== GANCHO: volver a tener diez años
  shot(0, CA, (lt, p, t) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: lt > 1.2 ? 'shock' : 'happy', armL: lt > 1.2 ? 140 : 14, armR: lt > 1.2 ? 140 : 14, blink: blinkAt(lt) });
    camMove(lt / 3, { pos: V3(.3, 1.4, 3.2), look: V3(.3, 1.1, -.6), fov: 40 }, { pos: V3(.3, 1.2, 1.3), look: V3(.3, 1.12, -.6), fov: 32 }, eOut);
  }, { whip: false, sfx: [[.3, 'rise', .7]], overlay: (lt, p, t) => { rewindFx(t, pr(lt, .2, .4) * (1 - pr(lt, 2.6, 2.9))); bigNum(t, .25, 10, '#ffd21f', 640, { from: 40, label: 'AÑOS', size: 300 }); emojiPop(t, T(/^diez$/), '⏪', W / 2 + 320, 950, 160); } });
  shot(T(/^¿lo$/), CA, (lt) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 100, look: [.4, -.2], blink: blinkAt(lt) });
    camLook(V3(lerp(.9, .7, lt), 1.3, lerp(1.4, 1.1, lt)), V3(.3, 1.12, -.6), 30, -.08);
  }, { sfx: [[.1, 'pop', .5]], overlay: (lt, p, t) => { thought(lt, .05, 99, W / 2 + 220, 620, 150, (x, y, w, h) => { txt('🤔', x + w / 2, y + h / 2 + 20, 130, { stroke: 0, shadow: false }); }); } });
  shot(T(/^Hay$/), MA, (lt, p, t) => {
    sea(t); jelly(t, 0, lerp(.6, 2.3, eOut(pr(lt, 0, 1.8))), 0, .6);
    camMove(lt / 2, { pos: V3(0, 1.4, 8), look: V3(0, 2, 0), fov: 48 }, { pos: V3(0, 1.8, 5), look: V3(0, 2.1, 0), fov: 44 });
  }, { blur: 2, sfx: [[0, 'bubble', .7], [.5, 'bubble', .5]], overlay: (lt, p, t) => { stamp(t, T(/^verdad/), 'EXISTE DE VERDAD', '#ffffff', 520, 84); emojiPop(t, T(/^animal/), '🌊', W / 2 - 320, 760, 150); } });
  shot(T(/^Se$/, 0), MA, (lt, p, t) => {
    sea(t); jelly(t);
    camMove(lt / 3.3, { pos: V3(-1.4, 2.6, 3.2), look: V3(0, 2.2, 0), fov: 40 }, { pos: V3(-.4, 2.4, 1.9), look: V3(0, 2.1, 0), fov: 36 });
  }, { sfx: [[1.4, 'sparkle', .7]], overlay: (lt, p, t) => { pill('TURRITOPSIS DOHRNII', W / 2, 480, '#a3285f', eBack(pr(lt, .4, .65)), 54); stamp(t, T(/^medusa$/), 'LA MEDUSA INMORTAL', '#ff8fb0', 640, 88); emojiPop(t, T(/^inmortal!/), '♾️', W / 2 + 320, 820, 170); } });
  shot(T(/^Y$/, 0), MA, (lt, p, t) => {
    sea(t); jelly(t);
    camMove(lt / 1.9, { pos: V3(.6, 2.3, 1.6), look: V3(0, 2.15, 0), fov: 36 }, { pos: V3(.3, 2.25, 1.2), look: V3(0, 2.15, 0), fov: 32 });
  }, { overlay: (lt, p, t) => { card(t, T(/^pequeña/), 999, W / 2, 560, 780, 300, 'MÁS PEQUEÑA QUE UNA UÑA', (x, y, w, h) => { txt('👆', x + 150, y + h / 2 + 10, 120, { stroke: 0, shadow: false }); txt('>', x + w / 2, y + h / 2 + 10, 100, { color: INK, stroke: 0, shadow: false }); txt('≈ 5 mm', x + w - 170, y + h / 2 + 10, 70, { color: '#a3285f', stroke: 0, shadow: false }); }); } });
  shot(T(/^Cuando$/), MA, (lt, p, t) => {
    sea(t); jelly(t, lerp(-.3, .3, lt / 2.3), 2.2 - lt * .15, 0, .6); J.rotation.z = .3 + Math.sin(t) * .1;
    camMove(lt / 2.3, { pos: V3(2.2, 2.6, 3.4), look: V3(0, 2.0, 0), fov: 42 }, { pos: V3(1.3, 2.3, 2.4), look: V3(0, 1.9, 0), fov: 38 });
  }, { overlay: (lt, p, t) => { ctx.fillStyle = 'rgba(40,30,20,.2)'; ctx.fillRect(0, 0, W, H); emojiPop(t, T(/^mayor/), '👵', W / 2 - 300, 560, 150); emojiPop(t, T(/^hiere/), '🩹', W / 2 + 300, 620, 150); emojiPop(t, T(/^hambre/), '🍽️', W / 2, 760, 150); } });
  shot(T(/^no$/), MA, (lt, p, t) => {
    sea(t); const q = eIO(pr(t, T(/^atrás/), T(/^atrás/) + 1.0)); jelly(t, lerp(0, PO.x, q), lerp(2.1, PO.y + .5, q), lerp(0, PO.z, q), lerp(.6, .12, q));
    camMove(lt / 2, { pos: V3(.4, 2.2, 3.0), look: V3(0, 2.0, 0), fov: 40 }, { pos: V3(1.6, 1.6, 2.4), look: V3(1.2, 1.2, -.8), fov: 40 });
  }, { blur: 2, sfx: [[.5, 'rise', .6]], overlay: (lt, p, t) => { stamp(t, T(/^muere/), 'NO MUERE', '#ffd21f', 480, 120); rewindFx(t, pr(t, T(/^da$/), T(/^da$/) + .2)); stamp(t, T(/^atrás/), 'MARCHA ATRÁS', '#ffffff', 640, 92); } });
  shot(T(/^Se$/, 1), MA, (lt, p, t) => {
    sea(t); J.visible = false;
    camMove(lt / 3.3, { pos: V3(PO.x - 1.4, 1.5, PO.z + 2.6), look: V3(PO.x, 1.0, PO.z), fov: 40 }, { pos: V3(PO.x - .6, 1.25, PO.z + 1.4), look: V3(PO.x, 1.05, PO.z), fov: 34 });
  }, { overlay: (lt, p, t) => { const [x, y] = project(V3(PO.x, 1.6, PO.z)); arrowDown(x, y - 120, 1, t, T(/^pólipo/)); pill('PÓLIPO', W / 2, 480, '#a3285f', eBack(pr(t, T(/^pólipo/), T(/^pólipo/) + .25)), 70); emojiPop(t, T(/^bebé/), '👶', W / 2 + 320, 700, 160); } });
  shot(T(/^y$/, 0), MA, (lt, p, t) => {
    sea(t); const q = eOut(pr(lt, .1, 1.1)); jelly(t, lerp(PO.x, 0, q), lerp(PO.y + .5, 2.2, q), lerp(PO.z, 0, q), lerp(.1, .6, q));
    camMove(lt / 1.3, { pos: V3(1.2, 1.8, 3.2), look: V3(.9, 1.5, -.6), fov: 44 }, { pos: V3(.6, 2.2, 3.6), look: V3(.3, 2.0, 0), fov: 44 });
  }, { blur: 2, sfx: [[.1, 'sparkle', .7]], overlay: (lt, p, t) => { stamp(t, T(/^crecer/), 'VUELVE A CRECER', '#2ecc71', 520, 92); } });
  shot(T(/^Y$/, 1), MA, (lt, p, t) => {
    sea(t); jelly(t);
    camMove(lt / 1.5, { pos: V3(0, 2.6, 6), look: V3(.6, 1.6, -.6), fov: 46 }, { pos: V3(0, 2.4, 4.5), look: V3(.6, 1.6, -.6), fov: 46 });
  }, { overlay: (lt, p, t) => {
    const q = eBack(pr(lt, .05, .35)); if (q <= 0) return; ctx.save(); ctx.translate(W / 2, 640); ctx.scale(q, q); ctx.rotate(lt * 2);
    ctx.lineWidth = 22; ctx.strokeStyle = '#ffd21f'; ctx.beginPath(); ctx.arc(0, 0, 200, .3, Math.PI * 1.7); ctx.stroke(); ctx.fillStyle = '#ffd21f'; ctx.beginPath(); ctx.moveTo(200 * Math.cos(.3) + 40, 200 * Math.sin(.3) - 10); ctx.lineTo(200 * Math.cos(.3) - 40, 200 * Math.sin(.3) - 10); ctx.lineTo(200 * Math.cos(.3), 200 * Math.sin(.3) + 50); ctx.fill(); ctx.restore();
    txt('MEDUSA', W / 2, 560, 54, { color: '#ff8fb0', stroke: 12 }); txt('⇅', W / 2, 650, 70, { stroke: 10 }); txt('PÓLIPO', W / 2, 740, 54, { color: '#ffffff', stroke: 12 }); stamp(t, T(/^bucle/), 'EN BUCLE', '#ffd21f', 1000, 100);
  } });

  // ===== 2º GANCHO
  shot(T(/^Pero$/, 0), CA, (lt) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 100, look: [.3, -.1], talk: talkMouth(lt, lt < 1.4), blink: blinkAt(lt) });
    camMove(lt / 2.2, { pos: V3(.6, 1.2, 1.5), look: V3(.3, 1.08, -.6), fov: 32 }, { pos: V3(.35, 1.15, .75), look: V3(.3, 1.1, -.6), fov: 26 });
  }, { sfx: [[0, 'bubble', .4]], overlay: (lt, p, t) => { dim(.3); stamp(t, T(/^semana/), 'ESTA SEMANA', '#ffd21f', 560, 84); emojiPop(t, T(/^alucinante/), '🤯', W / 2 + 300, 760, 160); } });
  shot(T(/^¡por$/), LA, (lt, p, t) => {
    clock(LA, t); LA.userData.miniJelly.userData.anim(t);
    posePlain(sci, lt, { mood: 'happy', armL: 130 + Math.sin(lt * 10) * 15, armR: 130 + Math.sin(lt * 10 + 1) * 15 }); sci.at(-1.4, 0, -.7);
    camMove(lt / 2, { pos: V3(0, 2.4, 4.6), look: V3(0, 1.3, -1.4), fov: 46 }, { pos: V3(-.6, 1.7, 2.4), look: V3(-1.0, 1.3, -1.2), fov: 40 }, eOut);
  }, { blur: 3, sfx: [[0, 'ding', .8]], overlay: (lt, p, t) => { flash(lt, 0, .22); if (lt < .8) speedLines(lt, .5 * (1 - lt)); stamp(t, T(/^fin$/), '¡POR FIN!', '#ffd21f', 480, 140); emojiPop(t, T(/^sabemos/), '🔬', W / 2 + 320, 760, 160); } });
  shot(T(/^Un$/), LA, (lt, p, t) => {
    clock(LA, t); LA.userData.miniJelly.userData.anim(t);
    posePlain(sci, lt, { armR: 60 + Math.sin(lt * 5) * 8, talk: talkMouth(lt) }); sci.at(-1.4, 0, -.7);
    camMove(lt / 2.8, { pos: V3(1.8, 1.6, 2.4), look: V3(-.6, 1.2, -1.4), fov: 44 }, { pos: V3(1.0, 1.5, 1.4), look: V3(-.8, 1.2, -1.4), fov: 40 });
  }, { overlay: (lt, p, t) => { card(t, T(/^revista$/), 999, W / 2, 520, 700, 240, 'ESTUDIO PUBLICADO EN', (x, y, w, h) => { txt('CELL', x + w / 2, y + h / 2 + 30, 110, { color: '#1b6f6a', stroke: 0, shadow: false }); }); emojiPop(t, T(/^estudio/), '📄', W / 2 - 320, 820, 150); } });
  shot(T(/^sus$/), LA, (lt, p, t) => {
    clock(LA, t); const SC = V3(1.0, 1.75, -2.05);
    camMove(lt / 4.5, { pos: V3(1.0, 1.8, -.4), look: SC, fov: 44 }, { pos: V3(1.0, 1.76, -1.0), look: SC, fov: 40 });
  }, { overlay: (lt, p, t) => { stamp(t, T(/^identidad/), 'CAMBIAN DE IDENTIDAD', '#ffd21f', 470, 84); pill('TIPO A', W / 2 - 220, 1180, '#1b6f6a', eBack(pr(t, T(/^tipo$/), T(/^tipo$/) + .25)), 56); pill('TIPO B', W / 2 + 220, 1180, '#a3285f', eBack(pr(t, T(/^otro/), T(/^otro/) + .25)), 56); } });
  shot(T(/^Los$/), MA, (lt, p, t) => {
    sea(t); jelly(t);
    camMove(lt / 2.5, { pos: V3(0, 2.0, 3.6), look: V3(0, 2.2, 0), fov: 44 }, { pos: V3(0, 2.15, 2.0), look: V3(0, 2.2, 0), fov: 40 });
  }, { blur: 2, sfx: [[1.0, 'sparkle', .7]], overlay: (lt, p, t) => { pill('LOS CIENTÍFICOS LO LLAMAN…', W / 2, 470, '#16141c', eBack(pr(lt, .05, .3)), 46); stamp(t, T(/^transmorfosis/), 'TRANSMORFOSIS', '#ff8fb0', 640, 110); emojiPop(t, T(/^transmorfosis/) + .15, '🧬', W / 2 + 320, 820, 160); } });
  shot(T(/^Y$/, 2), LA, (lt, p, t) => {
    clock(LA, t); LA.userData.miniJelly.userData.anim(t);
    const B = LA.userData.bottle.position; LA.userData.bottle.rotation.z = Math.sin(lt * 2) * .05;
    camMove(lt / 4.8, { pos: V3(B.x - 2.2, 1.9, B.z + 2.8), look: V3(B.x - .8, 1.15, B.z), fov: 42 }, { pos: V3(B.x - 1.2, 1.6, B.z + 1.8), look: V3(B.x - .3, 1.2, B.z), fov: 38 });
  }, { overlay: (lt, p, t) => { pill('EN EL LABORATORIO', W / 2, 470, '#264653', eBack(pr(lt, .05, .3)), 54); stamp(t, T(/^reinicio/), 'REINICIO ACTIVADO', '#2ecc71', 600, 84); stamp(t, T(/^cáncer/), 'CON UN FÁRMACO ANTICÁNCER', '#ffd21f', 740, 64); emojiPop(t, T(/^fármaco/), '💊', W / 2 - 320, 880, 150); } });

  // ===== ¿Y NOSOTROS?
  shot(T(/^¿Significa/), CA, (lt) => {
    cNov.at(.3, 0, -.6).pose({ mood: 'happy', armL: 14, armR: 130 + Math.sin(lt * 8) * 10, look: [0, 0], talk: talkMouth(lt), blink: blinkAt(lt) });
    camMove(lt / 2.6, { pos: V3(1.0, 1.3, 2.2), look: V3(.3, 1.1, -.6), fov: 38 }, { pos: V3(.5, 1.2, 1.2), look: V3(.3, 1.12, -.6), fov: 32 });
  }, { overlay: (lt, p, t) => { pill('¿Y LOS HUMANOS?', W / 2, 470, '#5a3b26', eBack(pr(lt, .05, .3)), 60); stamp(t, T(/^rejuvenecer/), '¿REJUVENECER?', '#ffd21f', 620, 96); emojiPop(t, T(/^humanos/), '🧓', W / 2 - 320, 780, 150); emojiPop(t, T(/^rejuvenecer/) + .1, '👶', W / 2 + 320, 780, 150); } });
  shot(T(/^Todavía/), LA, (lt, p, t) => {
    clock(LA, t); LA.userData.miniJelly.userData.anim(t); const D = LA.userData.dish.position;
    posePlain(sci, lt, { mood: 'neutral', armL: 14, armR: 14, look: [.5, -.3] }); sci.at(-1.4, 0, -.7);
    camMove(lt / 3.3, { pos: V3(D.x + .3, 1.7, D.z + .9), look: V3(D.x, 1.05, D.z), fov: 40 }, { pos: V3(D.x + .1, 1.45, D.z + .5), look: V3(D.x, 1.05, D.z), fov: 32 });
  }, { overlay: (lt, p, t) => { stamp(t, T(/^Todavía/) + .05, 'TODAVÍA NO', '#ff3b30', 480, 130); stamp(t, T(/^lejos/), 'ES UNA MEDUSA · MUY LEJOS', '#ffffff', 640, 62); emojiPop(t, T(/^no:$/), '❌', W / 2 + 320, 820, 150); } });
  shot(T(/^Pero$/, 1), MA, (lt, p, t) => {
    sea(t); jelly(t, lerp(-.3, .3, lt / 2.4));
    camMove(lt / 2.4, { pos: V3(0, 1.2, 9), look: V3(0, 2.2, 0), fov: 50 }, { pos: V3(0, 1.6, 6.5), look: V3(0, 2.3, 0), fov: 46 });
  }, { overlay: (lt, p, t) => { pill('PISTAS NUEVAS', W / 2, 470, '#1b6f6a', eBack(pr(lt, .1, .35)), 60); stamp(t, T(/^envejecimiento/), 'SOBRE EL ENVEJECIMIENTO', '#ffd21f', 620, 70); emojiPop(t, T(/^pistas/), '💡', W / 2 + 320, 780, 150); } });
  shot(T(/^Si$/, 1), CA, (lt, p, t) => {
    CA.userData.lamp.intensity = 4; CA.userData.bulb.material.emissiveIntensity = 1;
    cNov.at(.3, 0, -.6).pose({ mood: 'smug', armL: 14, armR: 14, look: [0, 0], talk: talkMouth(lt, lt < 2.4), blink: blinkAt(lt) });
    camMove(lt / 4, { pos: V3(.9, 1.7, 3.6), look: V3(.7, 1.1, -1.0), fov: 46 }, { pos: V3(.8, 1.5, 2.6), look: V3(.65, 1.1, -1.0), fov: 42 });
  }, { sfx: [[0, 'pop', .7], [.3, 'pop', .7]], overlay: (lt, p, t) => { vote2(lt, 'A LOS 10', 'A LOS 20', '¿A QUÉ EDAD VOLVERÍAS?'); emojiPop(t, T(/^comentarios/), '💬', W / 2 - 330, 880, 150); endCard(t, S.dur - 2.0); } });
  S.shots = shots;
  S.post = newsChrome('CIENCIA  ●  LA MEDUSA INMORTAL  ●  ESTUDIO EN CELL  ●  «TRANSMORFOSIS»  ●  REJUVENECE Y VUELVE A EMPEZAR  ●  ', 'CIENCIA', 'LO QUE PASA AHORA', '#1b6f6a');
}
