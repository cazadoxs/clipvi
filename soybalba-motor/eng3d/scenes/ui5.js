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
