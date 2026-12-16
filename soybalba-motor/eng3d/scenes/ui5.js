// Piezas 2D para los vídeos de ligar: móvil con chat, historia, reloj que salta, móvil en la mano.
import { S, W, H, ctx, txt, pr, eOut, eIn, eBack, INK, clamp, hash } from '../core.js';

// móvil en la mano del personaje (item de bean)
export const phoneHand = (glow = 1) => (g) => { g.save(); g.rotate(-.12); g.fillStyle = '#1b1b22'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-34, -128, 68, 128, 12); g.fill(); g.stroke(); g.fillStyle = `rgba(150,215,255,${.6 + .4 * glow})`; g.beginPath(); g.roundRect(-27, -118, 54, 106, 7); g.fill(); g.restore(); };

function bubble(x, y, maxW, text, mine, q, ticks) {
  ctx.font = '600 40px Baloo'; const lines = []; let cur = '';
  for (const w of text.split(' ')) { const tr = cur ? cur + ' ' + w : w; if (ctx.measureText(tr).width > maxW - 60 && cur) { lines.push(cur); cur = w; } else cur = tr; } lines.push(cur);
  const bw = Math.min(maxW, Math.max(...lines.map(l => ctx.measureText(l).width)) + 60 + (mine ? 60 : 0)), bh = lines.length * 46 + 34;
  const bx = mine ? x + maxW - bw : x;
  ctx.save(); ctx.translate(bx + (mine ? bw : 0), y); ctx.scale(q, q); ctx.translate(-(mine ? bw : 0), 0);
  ctx.fillStyle = mine ? '#d6f7c4' : '#ffffff'; ctx.shadowColor = 'rgba(0,0,0,.18)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
  ctx.beginPath(); ctx.roundRect(0, 0, bw, bh, 22); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#1b1b22'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; lines.forEach((l, i) => ctx.fillText(l, 28, 50 + i * 46));
  if (mine && ticks) { const col = ticks === 'read' ? '#2f9bff' : '#9aa0a6'; ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (const dx of [0, 14]) { ctx.beginPath(); ctx.moveTo(bw - 62 + dx, bh - 26); ctx.lineTo(bw - 54 + dx, bh - 18); ctx.lineTo(bw - 40 + dx, bh - 34); ctx.stroke(); } }
  ctx.restore(); return bh;
}
// o = { name, avatar, status(t)->string, msgs:[{me, text, t, read}], typing:{t0,t1,del,text} , tIn, tOut, x, y, s, rot }
export function phoneChat(t, o) {
  const qi = eBack(pr(t, o.tIn, o.tIn + .35)), qo = o.tOut ? eIn(pr(t, o.tOut - .25, o.tOut)) : 0; if (qi <= 0 || qo >= 1) return;
  const PW = 640, PH = 1180, sc = (o.s || 1) * qi * (1 - qo);
  ctx.save(); ctx.translate(o.x ?? W / 2, (o.y ?? 860) + (1 - qi) * 200); ctx.rotate(o.rot ?? -.04); ctx.scale(sc, sc); ctx.translate(-PW / 2, -PH / 2);
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 25; ctx.fillStyle = '#16141c'; ctx.beginPath(); ctx.roundRect(-22, -22, PW + 44, PH + 44, 70); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, PW, PH, 52); ctx.clip();
  ctx.fillStyle = '#efe6da'; ctx.fillRect(0, 0, PW, PH);
  ctx.globalAlpha = .07; for (let i = 0; i < 30; i++) { ctx.font = '50px "Noto Color Emoji"'; ctx.fillText(['💬', '❤️', '😂', '🙈'][i % 4], hash(i) * PW, 200 + hash(i * 3) * PH); } ctx.globalAlpha = 1;
  // cabecera
  ctx.fillStyle = '#1f6f5c'; ctx.fillRect(0, 0, PW, 190);
  ctx.fillStyle = o.avatar || '#ff6fa3'; ctx.beginPath(); ctx.arc(110, 115, 48, 0, 7); ctx.fill(); ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(110, 100, 20, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(110, 150, 32, 20, 0, Math.PI, 0); ctx.fill();
  txt(o.name, 180, 100, 50, { align: 'left', stroke: 0, shadow: false, weight: 800 });
  const st = o.status ? o.status(t) : ''; if (st) txt(st, 180, 152, 34, { align: 'left', stroke: 0, shadow: false, color: st.includes('escrib') ? '#9dffb0' : '#d6efe8', weight: 700 });
  txt('‹', 40, 120, 80, { stroke: 0, shadow: false });
  // mensajes (de abajo arriba)
  const vis = o.msgs.filter(m => t >= m.t);
  let y = PH - 170 - (o.typingBox !== false ? 0 : -110);
  for (let i = vis.length - 1; i >= 0; i--) {
    const m = vis[i]; ctx.font = '600 40px Baloo'; const est = Math.ceil(ctx.measureText(m.text).width / 420) * 46 + 34; y -= est + 22; if (y < 200) break;
    bubble(30, y, PW - 60, m.text, m.me, eBack(pr(t, m.t, m.t + .25)), m.me ? (m.read != null && t >= m.read ? 'read' : 'sent') : null);
  }
  // caja de escribir
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.roundRect(24, PH - 130, PW - 150, 96, 48); ctx.fill();
  ctx.fillStyle = '#1f6f5c'; ctx.beginPath(); ctx.arc(PW - 70, PH - 82, 46, 0, 7); ctx.fill(); txt('➤', PW - 66, PH - 78, 44, { stroke: 0, shadow: false });
  let typed = ''; const ty = o.typing; if (ty && t >= ty.t0) { const n = ty.text.length; let k = Math.floor(n * clamp((t - ty.t0) / Math.max(.01, ty.t1 - ty.t0))); if (ty.del && t > ty.del) k = Math.max(0, n - Math.floor((t - ty.del) * 28)); typed = ty.text.slice(0, k); }
  ctx.font = '600 40px Baloo'; ctx.textAlign = 'left'; ctx.fillStyle = typed ? '#1b1b22' : '#9aa0a6'; ctx.fillText(typed || 'Mensaje', 60, PH - 70);
  if (typed && (t * 2.5) % 1 < .5) { const cw = ctx.measureText(typed).width; ctx.fillRect(62 + cw, PH - 104, 4, 44); }
  ctx.restore(); ctx.restore();
}
// aviso de historia subida (anillo degradado)
export function storyPop(t, t0, name, col = '#ff6fa3', x = W / 2, y = 560, d = 2.2) {
  const q = eBack(pr(t, t0, t0 + .3)), qo = pr(t, t0 + d - .25, t0 + d); if (q <= 0 || qo >= 1) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(q * (1 - qo), q * (1 - qo));
  const g = ctx.createLinearGradient(-110, 110, 110, -110); g.addColorStop(0, '#ffb000'); g.addColorStop(.5, '#ff2a6d'); g.addColorStop(1, '#8a3cff');
  ctx.lineWidth = 18; ctx.strokeStyle = g; ctx.beginPath(); ctx.arc(0, 0, 110 + Math.sin((t - t0) * 8) * 4, 0, 7); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 0, 92, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -18, 34, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 52, 52, 34, 0, Math.PI, 0); ctx.fill();
  txt(name, 0, 175, 50, { stroke: 12, weight: 900 }); txt('HA SUBIDO UNA HISTORIA', 0, 232, 38, { color: '#ffd21f', stroke: 10, weight: 900 });
  ctx.restore();
}
// reloj que avanza rápido con rótulo (+1 HORA)
export function clockJump(t, t0, label, x = W / 2, y = 620, d = 1.6, hours = 1) {
  const q = eBack(pr(t, t0, t0 + .25)), qo = pr(t, t0 + d - .2, t0 + d); if (q <= 0 || qo >= 1) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(q * (1 - qo), q * (1 - qo));
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(Math.sin(a) * 100, -Math.cos(a) * 100); ctx.lineTo(Math.sin(a) * 115, -Math.cos(a) * 115); ctx.stroke(); }
  const sp = eOut(pr(t, t0, t0 + d * .8)) * hours; const am = sp * Math.PI * 2, ah = (10 + sp) / 12 * Math.PI * 2;
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ah) * 60, -Math.cos(ah) * 60); ctx.stroke();
  ctx.strokeStyle = '#e8262e'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(am) * 95, -Math.cos(am) * 95); ctx.stroke();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 0, 12, 0, 7); ctx.fill();
  txt(label, 0, 210, 90, { color: '#ffd21f', stroke: 20, weight: 900 });
  ctx.restore();
}
// contador grande con rebote (p.ej. "x40")
export function bigTag(t, t0, s, col, x, y, size = 120, rot = -.08) { const q = eBack(pr(t, t0, t0 + .22)); if (q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(q, q); txt(s, 0, 0, size, { color: col, stroke: 22, weight: 900 }); ctx.restore(); }
// marco "ÉL" / "ELLA" (punto de vista) arriba a la izquierda
export function povBadge(t, label, col) { if (t > S.dur - 2.1) return; ctx.save(); ctx.translate(40, 70); ctx.font = '900 40px Baloo'; const bw = ctx.measureText(label).width + 64; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(0, 0, bw, 66, 16); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); txt(label, bw / 2, 35, 40, { stroke: 0, shadow: false, weight: 900 }); ctx.restore(); }
// corazones que flotan
export function hearts(t, t0, n = 10, d = 1.6) { const q = t - t0; if (q < 0 || q > d) return; ctx.save(); ctx.font = '90px "Noto Color Emoji"'; ctx.textAlign = 'center'; for (let i = 0; i < n; i++) { const x = 120 + hash(i) * (W - 240), y = 1300 - q * (300 + hash(i * 3) * 400); ctx.globalAlpha = 1 - q / d; ctx.fillText(i % 3 ? '💗' : '💔', x + Math.sin(q * 4 + i) * 30, y); } ctx.restore(); }
// cartera en la mano (item de bean)
export const walletHand = (open = 0) => (g) => { g.save(); g.rotate(-.1); g.fillStyle = '#5a3420'; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(-46, -70 - open * 20, 92, 64, 10); g.fill(); g.stroke(); if (open > 0) { g.fillStyle = '#9be05a'; g.fillRect(-36, -96 - open * 26, 60, 30); g.strokeRect(-36, -96 - open * 26, 60, 30); } g.restore(); };
// ticket de la cuenta, grande, en pantalla. total se cuenta hacia arriba.
export function ticket(t, t0, x, y, total = 58, d = 2.6, s = 1) {
  const q = eBack(pr(t, t0, t0 + .3)); if (q <= 0 || t > t0 + d) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-.05); ctx.scale(q * s, q * s);
  const w = 440, h = 560; ctx.fillStyle = '#ffffff'; ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 18; ctx.beginPath();
  ctx.moveTo(-w / 2, -h / 2); for (let i = 0; i <= 11; i++) ctx.lineTo(-w / 2 + i * w / 11, h / 2 - (i % 2 ? 16 : 0)); ctx.lineTo(w / 2, -h / 2); ctx.closePath(); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#1b1b22'; ctx.font = '700 40px Baloo'; ctx.textAlign = 'center'; ctx.fillText('LA CUENTA', 0, -h / 2 + 70);
  ctx.font = '600 34px Baloo'; ctx.textAlign = 'left';
  [['2 cócteles', '22,00'], ['Nachos', '11,50'], ['Principal', '16,50'], ['Postre', '8,00']].forEach(([a, b], i) => { ctx.fillText(a, -w / 2 + 40, -h / 2 + 150 + i * 56); ctx.textAlign = 'right'; ctx.fillText(b, w / 2 - 40, -h / 2 + 150 + i * 56); ctx.textAlign = 'left'; });
  ctx.strokeStyle = '#1b1b22'; ctx.setLineDash([10, 8]); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-w / 2 + 30, 130); ctx.lineTo(w / 2 - 30, 130); ctx.stroke(); ctx.setLineDash([]);
  const n = Math.round(total * eOut(pr(t, t0 + .3, t0 + 1.2)));
  ctx.font = '900 64px Baloo'; ctx.fillStyle = '#e8262e'; ctx.textAlign = 'center'; ctx.fillText(`TOTAL ${n},00 €`, 0, 210);
  ctx.restore();
}

// ---------- Instagram en el móvil (episodio 3: el like a la ex) ----------
function phoneFrame(t, o, draw) {
  const qi = eBack(pr(t, o.tIn, o.tIn + .35)), qo = o.tOut ? eIn(pr(t, o.tOut - .25, o.tOut)) : 0; if (qi <= 0 || qo >= 1) return;
  const PW = 640, PH = 1180, sc = (o.s || 1) * qi * (1 - qo);
  ctx.save(); ctx.translate(o.x ?? W / 2, (o.y ?? 860) + (1 - qi) * 200); ctx.rotate(o.rot ?? -.04); ctx.scale(sc, sc); ctx.translate(-PW / 2, -PH / 2);
  ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 50; ctx.shadowOffsetY = 25; ctx.fillStyle = '#16141c'; ctx.beginPath(); ctx.roundRect(-22, -22, PW + 44, PH + 44, 70); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.save(); ctx.beginPath(); ctx.roundRect(0, 0, PW, PH, 52); ctx.clip(); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, PW, PH);
  draw(PW, PH); ctx.restore(); ctx.restore();
}
const IGG = ['#ffb000', '#ff2a6d', '#8a3cff'];
function igAvatar(x, y, r, col) { const g = ctx.createLinearGradient(x - r, y + r, x + r, y - r); IGG.forEach((c, i) => g.addColorStop(i / 2, c)); ctx.lineWidth = r * .18; ctx.strokeStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * .8, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y - r * .15, r * .3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, y + r * .55, r * .45, r * .3, 0, Math.PI, 0); ctx.fill(); }
function heartPath(x, y, s) { ctx.beginPath(); ctx.moveTo(x, y + s * .35); ctx.bezierCurveTo(x - s * .9, y - s * .3, x - s * .45, y - s * .95, x, y - s * .45); ctx.bezierCurveTo(x + s * .45, y - s * .95, x + s * .9, y - s * .3, x, y + s * .35); ctx.closePath(); }
// dibujos de las fotos de la ex (playa, perro, tarta)
export function igPhoto(kind, x, y, w, h) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  if (kind === 'playa') { let g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#7fd3ff'); g.addColorStop(.55, '#c9efff'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#ffd84a'; ctx.beginPath(); ctx.arc(x + w * .8, y + h * .2, w * .09, 0, 7); ctx.fill(); ctx.fillStyle = '#2f9bff'; ctx.fillRect(x, y + h * .5, w, h * .2); ctx.fillStyle = '#f4d58d'; ctx.fillRect(x, y + h * .7, w, h * .3);
    // la ex: alubia morada con sombrero y gafas
    const cx = x + w * .45, cy = y + h * .62; ctx.fillStyle = '#8a5cc2'; ctx.strokeStyle = INK; ctx.lineWidth = w * .012; ctx.beginPath(); ctx.ellipse(cx, cy, w * .11, h * .2, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e8c07a'; ctx.beginPath(); ctx.ellipse(cx, cy - h * .19, w * .16, h * .035, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, cy - h * .22, w * .07, h * .05, 0, Math.PI, 0); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.fillRect(cx - w * .07, cy - h * .12, w * .06, h * .03); ctx.fillRect(cx + w * .01, cy - h * .12, w * .06, h * .03); ctx.beginPath(); ctx.arc(cx, cy - h * .04, w * .03, 0, Math.PI); ctx.stroke();
    ctx.font = `${w * .13}px "Noto Color Emoji"`; ctx.textAlign = 'center'; ctx.fillText('⛱️', x + w * .2, y + h * .78); }
  else { ctx.fillStyle = kind === 'perro' ? '#b9e4a0' : kind === 'tarta' ? '#ffd1e3' : '#e6e0ff'; ctx.fillRect(x, y, w, h); ctx.font = `${w * .5}px "Noto Color Emoji"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(kind === 'perro' ? '🐶' : kind === 'tarta' ? '🎂' : kind, x + w / 2, y + h / 2 + w * .04); ctx.textBaseline = 'alphabetic'; }
  ctx.restore();
}
// perfil con rejilla que baja (scroll 0..1 a lo largo del tiempo)
// o = { user, avatar, tIn, tOut, x, y, s, rot, scroll(t)->0..1, tiles:[kind...] }
export function igGrid(t, o) {
  phoneFrame(t, o, (PW, PH) => {
    const tiles = o.tiles, tw = PW / 3, top = 330, off = (o.scroll ? o.scroll(t) : 0) * Math.max(0, Math.ceil(tiles.length / 3) * tw - (PH - top));
    tiles.forEach((k, i) => { const x = (i % 3) * tw, y = top + Math.floor(i / 3) * tw - off; if (y > PH || y + tw < top) return; igPhoto(k, x + 2, y + 2, tw - 4, tw - 4); });
    ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, PW, top);
    txt(o.user, PW / 2, 70, 40, { color: '#111', stroke: 0, shadow: false, weight: 800 });
    igAvatar(110, 190, 70, o.avatar || '#8a5cc2');
    [['148', 'publicaciones'], ['1.204', 'seguidores'], ['390', 'seguidos']].forEach(([n, l], i) => { txt(n, 270 + i * 130, 180, 38, { color: '#111', stroke: 0, shadow: false, weight: 800 }); txt(l, 270 + i * 130, 220, 22, { color: '#555', stroke: 0, shadow: false, weight: 600 }); });
    ctx.fillStyle = '#ddd'; ctx.fillRect(0, top - 4, PW, 4);
  });
}
// una publicación con corazón: likeT (se pone rojo + corazón grande), unlikeT (se quita). o.banner = texto bajo los iconos
export function igPost(t, o) {
  phoneFrame(t, o, (PW, PH) => {
    igAvatar(70, 70, 36, o.avatar || '#8a5cc2'); txt(o.user, 130, 72, 34, { color: '#111', stroke: 0, shadow: false, weight: 800, align: 'left' }); txt('•••', PW - 60, 66, 34, { color: '#111', stroke: 0, shadow: false });
    igPhoto(o.kind || 'playa', 0, 130, PW, PW * 1.15);
    const yI = 130 + PW * 1.15 + 70, liked = t >= (o.likeT ?? 1e9) && t < (o.unlikeT ?? 1e9);
    ctx.save(); const hq = liked ? eBack(pr(t, o.likeT, o.likeT + .25)) : 1; ctx.translate(60, yI); ctx.scale(hq, hq); heartPath(0, 0, 50); if (liked) { ctx.fillStyle = '#ff2a4d'; ctx.fill(); } else { ctx.lineWidth = 6; ctx.strokeStyle = '#111'; ctx.stroke(); } ctx.restore();
    txt('💬', 150, yI + 14, 46, { stroke: 0, shadow: false }); txt('➤', 230, yI + 14, 46, { color: '#111', stroke: 0, shadow: false });
    txt(o.date || '14 de agosto de 2019', 30, yI + 80, 30, { color: '#777', stroke: 0, shadow: false, weight: 600, align: 'left' });
    if (o.banner && liked) txt(o.banner, 30, yI + 130, 32, { color: '#111', stroke: 0, shadow: false, weight: 800, align: 'left' });
    // corazón grande del doble toque
    const bq = t - (o.likeT ?? 1e9); if (bq >= 0 && bq < .8) { ctx.save(); ctx.translate(PW / 2, 130 + PW * .55); const s = eBack(Math.min(1, bq / .25)) * (1 - Math.max(0, bq - .55) / .25); ctx.scale(s, s); heartPath(0, 0, 220); ctx.fillStyle = '#ffffff'; ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 30; ctx.fill(); ctx.restore(); }
    if (o.shot) { ctx.strokeStyle = '#ff2a4d'; ctx.lineWidth = 10; ctx.beginPath(); ctx.ellipse(60, yI, 70, 60, 0, 0, 7); ctx.stroke(); }
  });
}
// banner de notificación arriba (como las del móvil)
export function notifBanner(t, t0, icon, title, text, d = 2.2, y = 230) {
  const q = eOut(pr(t, t0, t0 + .3)), qo = pr(t, t0 + d - .3, t0 + d); if (q <= 0 || qo >= 1) return;
  ctx.save(); ctx.translate(W / 2, y - (1 - q) * 300 - qo * 300); const w = 900, h = 170;
  ctx.fillStyle = 'rgba(250,250,252,.97)'; ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 40); ctx.fill(); ctx.shadowColor = 'transparent';
  txt(icon, -w / 2 + 80, 18, 70, { stroke: 0, shadow: false }); txt(title, -w / 2 + 150, -18, 38, { color: '#111', stroke: 0, shadow: false, weight: 900, align: 'left' }); txt(text, -w / 2 + 150, 36, 36, { color: '#333', stroke: 0, shadow: false, weight: 600, align: 'left' });
  ctx.restore();
}

// ---------- lista de chats (episodio 4: el móvil) ----------
// o = { tIn, tOut, x, y, s, rot, rows:[{name, col, last, time, unread}], hi:[{i, t}] (fila resaltada desde t), circle:{i, t} }
export function chatList(t, o) {
  phoneFrame(t, o, (PW, PH) => {
    ctx.fillStyle = '#1f6f5c'; ctx.fillRect(0, 0, PW, 190); txt('Chats', 40, 120, 60, { align: 'left', stroke: 0, shadow: false, weight: 900 }); txt('🔍', PW - 70, 120, 46, { stroke: 0, shadow: false });
    let hi = -1; for (const h of (o.hi || [])) if (t >= h.t) hi = h.i;
    o.rows.forEach((r, i) => {
      const y = 200 + i * 150; if (i === hi) { ctx.fillStyle = '#fff3b0'; ctx.fillRect(0, y, PW, 150); }
      ctx.fillStyle = r.col || '#9aa0a6'; ctx.beginPath(); ctx.arc(85, y + 75, 50, 0, 7); ctx.fill();
      if (r.emoji) txt(r.emoji, 85, y + 92, 52, { stroke: 0, shadow: false }); else { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(85, y + 60, 20, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(85, y + 108, 32, 20, 0, Math.PI, 0); ctx.fill(); }
      txt(r.name, 160, y + 62, 40, { color: '#111', align: 'left', stroke: 0, shadow: false, weight: 800 });
      txt(r.last, 160, y + 112, 32, { color: '#667', align: 'left', stroke: 0, shadow: false, weight: 600 });
      txt(r.time || '', PW - 40, y + 58, 26, { color: r.unread ? '#25d366' : '#999', align: 'right', stroke: 0, shadow: false, weight: 700 });
      if (r.unread) { ctx.fillStyle = '#25d366'; ctx.beginPath(); ctx.arc(PW - 62, y + 105, 22, 0, 7); ctx.fill(); txt(String(r.unread), PW - 62, y + 115, 26, { stroke: 0, shadow: false, weight: 900 }); }
      ctx.fillStyle = '#eee'; ctx.fillRect(160, y + 148, PW, 2);
    });
    const c = o.circle; if (c && t >= c.t) { const y = 200 + c.i * 150, q = eBack(pr(t, c.t, c.t + .3)); ctx.save(); ctx.translate(PW / 2, y + 75); ctx.scale(q, q); ctx.strokeStyle = '#ff2a4d'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(0, 0, PW * .48, 85, -.03, 0, 7); ctx.stroke(); ctx.restore(); }
  });
}
// pantalla de bloqueo con código (puntos que se rellenan)
export function lockScreen(t, o) {
  phoneFrame(t, o, (PW, PH) => {
    const g = ctx.createLinearGradient(0, 0, 0, PH); g.addColorStop(0, '#3a2a6a'); g.addColorStop(1, '#ff7a59'); ctx.fillStyle = g; ctx.fillRect(0, 0, PW, PH);
    txt('🔒', PW / 2, 220, 80, { stroke: 0, shadow: false }); txt('Introduce el código', PW / 2, 330, 40, { stroke: 0, shadow: false, weight: 800 });
    const n = Math.min(4, Math.floor(Math.max(0, t - (o.t0 ?? o.tIn)) / .22));
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(PW / 2 - 105 + i * 70, 430, 20, 0, 7); ctx.lineWidth = 5; ctx.strokeStyle = '#fff'; ctx.stroke(); if (i < n) { ctx.fillStyle = '#fff'; ctx.fill(); } }
    for (let k = 0; k < 9; k++) { const x = PW / 2 + ((k % 3) - 1) * 170, y = 600 + Math.floor(k / 3) * 160; ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.arc(x, y, 64, 0, 7); ctx.fill(); txt(String(k + 1), x, y + 18, 56, { stroke: 0, shadow: false, weight: 800 }); }
  });
}
