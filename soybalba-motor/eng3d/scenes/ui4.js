// Piezas de rótulo comunes para los vídeos rápidos (v5+): pastillas, números que cuentan, sellos y rótulo de noticias.
import { S, W, H, ctx, txt, pr, eOut, eBack, INK, project, V3 } from '../core.js';

export function pill(s, x, y, bg, q = 1, size = 52, fg = '#ffffff') {
  if (q <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.font = `${size}px Lilita`; const w = ctx.measureText(s).width + size * 1.1, h = size * 1.6;
  ctx.shadowColor = 'rgba(0,0,0,.4)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  txt(s, 0, 4, size, { color: fg, stroke: 0, shadow: false, font: 'Lilita', weight: 400 }); ctx.restore();
}
export function tag(actor, s, bg, q = 1, dy = 1.62) { const p = actor.root.position; const [x, y] = project(V3(p.x, p.y + dy, p.z)); pill(s, x, y - 30, bg, q, 40); }
export const fmt = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
// número que cuenta hacia arriba con rebote; o = {pre, post, size, label, from}
export function bigNum(t, t0, n, col, y = 820, o = {}) {
  const q = eBack(pr(t, t0, t0 + .25)); if (q <= 0) return; const from = o.from ?? 0; const v = Math.round(from + (n - from) * eOut(pr(t, t0, t0 + .7)));
  ctx.save(); ctx.translate(W / 2, y); ctx.scale(q, q); ctx.rotate(-.04);
  txt((o.pre || '') + (o.raw ? String(v) : fmt(v)) + (o.post || ''), 0, 0, o.size || 230, { color: col, stroke: 26, weight: 900 });
  if (o.label) txt(o.label, 0, (o.size || 230) * .6, 64, { color: '#fff', stroke: 14, weight: 900 }); ctx.restore();
}
export function stamp(t, t0, s, col = '#ff3b30', y = 560, size = 86) { const q = eBack(pr(t, t0, t0 + .22)); if (q <= 0) return; ctx.save(); ctx.translate(W / 2, y); ctx.rotate(-.07); ctx.scale(q * (1 + .4 * (1 - q)), q * (1 + .4 * (1 - q))); txt(s, 0, 0, size, { color: col, stroke: 18, weight: 900 }); ctx.restore(); }
export function dim(a = .28) { ctx.fillStyle = `rgba(0,0,30,${a})`; ctx.fillRect(0, 0, W, H); }
// rótulo de noticias fijo abajo + sello de cabecera
export function newsChrome(tick, chip, badge = 'LO QUE PASA AHORA', chipCol = '#c8102e') {
  return (t) => {
    if (t > S.dur - 2.1) return;
    const y = 1740, h = 74; ctx.font = '900 52px Baloo'; const cw = Math.max(250, ctx.measureText(chip).width + 60);
    ctx.fillStyle = chipCol; ctx.fillRect(0, y, cw, h); txt(chip, cw / 2, y + h / 2 + 2, 48, { stroke: 0, weight: 900, shadow: false });
    ctx.fillStyle = 'rgba(15,15,22,.9)'; ctx.fillRect(cw, y, W - cw, h);
    ctx.save(); ctx.beginPath(); ctx.rect(cw, y, W - cw, h); ctx.clip(); ctx.font = '900 40px Baloo'; const tw = ctx.measureText(tick).width;
    const off = (t * 260) % tw; for (let k = 0; k < 3; k++) txt(tick, cw + 20 - off + k * tw, y + h / 2 + 2, 40, { align: 'left', stroke: 0, shadow: false, color: '#ffd21f', weight: 900 });
    ctx.restore();
    ctx.save(); ctx.translate(40, 70); ctx.font = '900 38px Baloo'; const bw = ctx.measureText(badge).width + 60; ctx.fillStyle = '#ffd21f'; ctx.beginPath(); ctx.roundRect(0, 0, bw, 64, 14); ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); txt(badge, bw / 2, 34, 38, { color: INK, stroke: 0, shadow: false, weight: 900 }); ctx.restore();
  };
}
// encuesta final de 2 opciones
export function vote2(lt, a, b, question, y = 520) {
  for (const [i, lab, col, x] of [[0, a, '#2ecc71', W / 2 - 230], [1, b, '#ff3b30', W / 2 + 230]]) { const q = eBack(pr(lt, .05 + i * .2, .3 + i * .2)); if (q <= 0) continue; ctx.save(); ctx.translate(x, y); ctx.scale(q * (1 + Math.sin(lt * 6 + i) * .04), q); ctx.font = '62px Lilita'; const w = Math.max(340, ctx.measureText(lab).width + 80); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-w / 2, -75, w, 150, 36); ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = INK; ctx.stroke(); txt(lab, 0, 10, 62, { shadow: false }); ctx.restore(); }
  const q = pr(lt, .5, .8); if (q > 0 && question) { ctx.globalAlpha = q; txt(question, W / 2, y + 160, 52, { color: '#ffd21f', stroke: 12, weight: 900 }); ctx.globalAlpha = 1; }
}
