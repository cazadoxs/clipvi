// Foto de perfil y banner de SoyBalba (él) y Vera (ella). Necesita drawBean (bean.js) cargado antes.
// drawPerfil(canvas, who, kind)  who: 'balba' | 'vera'   kind: 'avatar' (800x800) | 'banner' (2560x1440)
function drawPerfil(cv, who, kind) {
  const B = who === 'balba';
  const st = B ? { body: '#f28a1e', hair: 'flat', hairColor: '#1d1a24' } : { body: '#ff6fa3', hair: 'long', hairColor: '#5a2e1c', lashes: true, bow: '#ffd21f' };
  const c1 = B ? '#2f9bff' : '#ff5fa2', c2 = B ? '#14183a' : '#5b1e6e', acc = B ? '#ffd21f' : '#ffe14d';
  const F = '"Lilita One", Lilita, "Arial Black", Impact, sans-serif';
  const ink = '#16141c';
  const bean = document.createElement('canvas'); bean.width = 512; bean.height = 1024;
  const g = cv.getContext('2d');
  const heart = (x, y, s, col, rot = 0) => { g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.fillStyle = col; g.strokeStyle = ink; g.lineWidth = 6 / s * s; g.beginPath(); g.moveTo(0, 30); g.bezierCurveTo(-60, -10, -30, -60, 0, -28); g.bezierCurveTo(30, -60, 60, -10, 0, 30); g.fill(); g.lineWidth = 7; g.stroke(); g.restore(); };
  const phone = (bg) => { bg.save(); bg.rotate(-.12); bg.fillStyle = '#1b1b22'; bg.strokeStyle = ink; bg.lineWidth = 6; bg.beginPath(); bg.roundRect(-34, -128, 68, 128, 12); bg.fill(); bg.stroke(); bg.fillStyle = '#9fd2ff'; bg.beginPath(); bg.roundRect(-27, -118, 54, 106, 7); bg.fill(); bg.fillStyle = '#ff4f7a'; bg.font = '40px sans-serif'; bg.textAlign = 'center'; bg.fillText('♥', 0, -50); bg.restore(); };
  const bg = (w, h) => { const gr = g.createLinearGradient(0, 0, w * .4, h); gr.addColorStop(0, c1); gr.addColorStop(1, c2); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.save(); g.globalAlpha = .12; for (let i = 0; i < 40; i++) { const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * w, y = (Math.sin(i * 78.233) * 12345.678 % 1 + 1) % 1 * h; heart(x, y, .6 + (i % 4) * .25, '#ffffff', (i % 7) * .3 - 1); } g.restore(); };
  const bctx = bean.getContext('2d');
  if (kind === 'avatar') {
    const S = cv.width = cv.height = 800; bg(S, S);
    g.fillStyle = 'rgba(255,255,255,.16)'; g.beginPath(); g.arc(S / 2, S / 2 + 40, 330, 0, 7); g.fill();
    drawBean(bctx, Object.assign({}, st, { mood: 'smug', armL: 14, armR: 150, handR: phone, look: [0, 0] }));
    g.drawImage(bean, S / 2 - 310, -60, 620, 1240);
    heart(S - 150, 170, 1.4, '#ff3b6b', .25);
    return cv;
  }
  const W = cv.width = 2560, H = cv.height = 1440; bg(W, H);
  // zona segura (todas las pantallas): 1546x423 centrada
  const cx = W / 2, cy = H / 2;
  g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.roundRect(cx - 760, cy - 200, 1520, 400, 60); g.fill();
  drawBean(bctx, Object.assign({}, st, { mood: 'laugh', armL: 40, armR: 150, handR: phone }));
  g.drawImage(bean, cx - 760 + 10, cy - 260, 240, 480);
  const txt = (s, x, y, size, col, stroke = size * .16, align = 'left') => { g.font = `${size}px ${F}`; g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = stroke; g.strokeStyle = ink; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y); };
  txt(B ? 'SOYBALBA' : 'SOYVERA', cx - 470, cy - 70, 170, '#ffffff');
  txt(B ? 'Ligar, citas y líos de pareja… contado por ÉL' : 'Ligar, citas y líos de pareja… contado por ELLA', cx - 470, cy + 55, 54, acc, 12);
  g.font = `46px ${F}`; const tag = B ? 'Su versión 👉 SoyVera' : 'Su versión 👉 SoyBalba'; const tw = g.measureText(tag).width + 70;
  g.fillStyle = B ? '#ff6fa3' : '#f28a1e'; g.beginPath(); g.roundRect(cx - 470, cy + 105, tw, 80, 40); g.fill(); g.lineWidth = 7; g.strokeStyle = ink; g.stroke();
  txt(tag, cx - 470 + 35, cy + 147, 46, '#ffffff', 0);
  heart(cx + 680, cy - 120, 1.6, '#ff3b6b', .3); heart(cx + 700, cy + 130, 1.0, '#ffffff', -.3);
  return cv;
}
if (typeof module !== 'undefined') module.exports = { drawPerfil };
