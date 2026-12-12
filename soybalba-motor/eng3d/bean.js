// Personaje "bean": cabeza blanca redonda, cuerpo de judía con botones, brazos y piernas de palo.
// Se dibuja en un canvas 2D (512x1024) que luego va como textura de un billboard 3D.
const BW = 512, BH = 1024, INK = '#16141c';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
function shadeHex(c, k) {
  const n = parseInt(c.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255;
  const f = v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
// o: body, hair ('cap'|'flat'|'spiky'|'none'|'blond'), hairColor, hat ('cap'|'helmet'|'military'|null), hatColor,
//    mood ('neutral'|'happy'|'laugh'|'smug'|'shock'|'angry'|'tired'|'sleep'|'sad'), talk 0..1, blink 0..1,
//    look [dx,dy], armL armR (deg, 0 down, + out/up), handL/handR item fn, walk phase|null, run bool,
//    mustache, buttons, lean deg, squash, sweat 0..1, legsHidden
function drawBean(ctx, o) {
  ctx.clearRect(0, 0, BW, BH);
  ctx.save();
  ctx.translate(BW / 2, BH - 30);
  const walk = o.walk;
  const amp = o.run ? 1.6 : 1;
  const sw = walk == null ? 0 : Math.sin(walk * Math.PI * 2);
  const bob = walk == null ? 0 : Math.abs(Math.cos(walk * Math.PI * 2)) * 14 * amp;
  ctx.rotate((o.lean || 0) * Math.PI / 180);
  const sq = o.squash || 0;
  ctx.scale(1 + sq, 1 - sq);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // legs (sticks with little feet)
  const hipY = -300 - bob;
  if (!o.legsHidden) {
    for (const d of [-1, 1]) {
      const ph = d * sw * amp;
      const fx = d * 38 + ph * 55, fy = -8 + (walk != null ? Math.max(0, -ph) * -30 : 0);
      ctx.strokeStyle = INK; ctx.lineWidth = 20;
      ctx.beginPath(); ctx.moveTo(d * 40, hipY + 20); ctx.quadraticCurveTo(d * 44 + ph * 20, (hipY + fy) / 2, fx, fy); ctx.stroke();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(fx + d * 14, fy, 30, 13, 0, 0, Math.PI * 2); ctx.fill();
    }
  }
  // body (bean)
  const body = o.body || '#f28a1e';
  const bw = 210, bh = 290, by = hipY - bh + 60;
  ctx.save();
  ctx.beginPath(); ctx.ellipse(0, by + bh / 2, bw / 2, bh / 2, 0, 0, Math.PI * 2);
  const g = ctx.createLinearGradient(-bw / 2, 0, bw / 2, 0);
  g.addColorStop(0, shadeHex(body, .28)); g.addColorStop(.5, body); g.addColorStop(1, shadeHex(body, -.25));
  ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  ctx.clip();
  // rim shade
  ctx.fillStyle = 'rgba(0,0,0,.13)'; ctx.beginPath(); ctx.ellipse(40, by + bh / 2 + 30, bw / 2, bh / 2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // brillo del cuerpo
  ctx.save(); ctx.beginPath(); ctx.ellipse(0, by + bh / 2, bw / 2 - 6, bh / 2 - 6, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ctx.beginPath(); ctx.ellipse(-48, by + 70, 26, 60, -.25, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  if (o.suit) { // camisa blanca + corbata + solapas
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, by + bh / 2, bw / 2 - 5, bh / 2 - 5, 0, 0, Math.PI * 2); ctx.clip();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(-46, by - 5); ctx.lineTo(46, by - 5); ctx.lineTo(0, by + 150); ctx.closePath(); ctx.fill();
    ctx.fillStyle = o.tie || '#16141c'; ctx.beginPath(); ctx.moveTo(-12, by + 28); ctx.lineTo(12, by + 28); ctx.lineTo(18, by + 118); ctx.lineTo(0, by + 140); ctx.lineTo(-18, by + 118); ctx.closePath(); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = o.tie || '#16141c'; ctx.beginPath(); ctx.moveTo(-14, by + 10); ctx.lineTo(14, by + 10); ctx.lineTo(10, by + 32); ctx.lineTo(-10, by + 32); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = shadeHex(body, -.45); ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-46, by - 5); ctx.lineTo(0, by + 150); ctx.lineTo(46, by - 5); ctx.stroke();
    ctx.fillStyle = shadeHex(body, -.45); ctx.beginPath(); ctx.arc(0, by + 185, 8, 0, 7); ctx.arc(0, by + 225, 8, 0, 7); ctx.fill();
    ctx.restore();
  }
  if (o.buttons !== false && !o.suit) {
    for (let i = 0; i < 4; i++) { ctx.fillStyle = o.buttonColor || shadeHex(body, -.45); ctx.beginPath(); ctx.arc(0, by + 75 + i * 50, 8, 0, Math.PI * 2); ctx.fill(); }
  }
  if (o.bodyExtra) o.bodyExtra(ctx, by, bw, bh);
  // arms
  const shY = by + 70;
  const arm = (d, deg, item) => {
    const a = (deg ?? 12) * Math.PI / 180, L = 175;
    const sx = d * (bw / 2 - 14), ex = sx + d * Math.sin(a) * L, ey = shY + Math.cos(a) * L;
    ctx.strokeStyle = INK; ctx.lineWidth = 18;
    ctx.beginPath(); ctx.moveTo(sx, shY); ctx.quadraticCurveTo(sx + d * Math.sin(a) * L * .5 + d * 12, shY + Math.cos(a) * L * .5 + 8, ex, ey); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(ex, ey, 17, 0, Math.PI * 2); ctx.fill();
    if (item) { ctx.save(); ctx.translate(ex, ey); item(ctx, d); ctx.restore(); }
  };
  const asw = walk != null ? sw * 25 * amp : 0;
  arm(-1, (o.armL ?? 14) + asw, o.handL);
  arm(1, (o.armR ?? 14) - asw, o.handR);
  // head
  const hr = 118, hy = by - hr + 34;
  ctx.save(); ctx.translate(0, hy); ctx.rotate((o.headRot || 0) * Math.PI / 180);
  if (o.hair === 'long') { // melena por detrás de la cabeza
    const hc = o.hairColor || '#4a2a1a'; ctx.fillStyle = hc; ctx.strokeStyle = INK; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(-hr * 1.05, -hr * .2); ctx.quadraticCurveTo(-hr * 1.35, hr * 1.1, -hr * 1.05, hr * 1.75); ctx.quadraticCurveTo(-hr * .5, hr * 1.95, 0, hr * 1.6);
    ctx.quadraticCurveTo(hr * .5, hr * 1.95, hr * 1.05, hr * 1.75); ctx.quadraticCurveTo(hr * 1.35, hr * 1.1, hr * 1.05, -hr * .2); ctx.arc(0, -hr * .2, hr * 1.05, 0, Math.PI, true); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 7; for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * hr * 1.0, hr * .3); ctx.quadraticCurveTo(d * hr * 1.18, hr * .9, d * hr * .95, hr * 1.5); ctx.stroke(); }
  }
  ctx.beginPath(); ctx.arc(0, 0, hr, 0, Math.PI * 2);
  const hg = ctx.createRadialGradient(-40, -45, 10, 0, 0, hr * 1.25);
  hg.addColorStop(0, '#ffffff'); hg.addColorStop(1, '#d9d6e0');
  ctx.fillStyle = hg; ctx.fill();
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(70,60,110,.12)'; ctx.beginPath(); ctx.arc(-22, -24, hr, 0, Math.PI * 2); ctx.arc(0, 0, hr * 1.4, 0, Math.PI * 2, true); ctx.fill('evenodd'); ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, hr, 0, Math.PI * 2); ctx.lineWidth = 10; ctx.strokeStyle = INK; ctx.stroke();
  // mofletes
  ctx.fillStyle = 'rgba(255,120,140,.33)'; for (const d of [-1, 1]) { ctx.beginPath(); ctx.ellipse(d * 72, 34, 22, 13, 0, 0, Math.PI * 2); ctx.fill(); }
  drawHair(ctx, o, hr);
  drawFace2(ctx, o, hr);
  drawHat(ctx, o, hr);
  if (o.sweat) { ctx.globalAlpha = o.sweat; ctx.fillStyle = '#7fd3ff'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
    for (const [x, y, s] of [[hr * .85, -30, 1], [-hr * .9, -10, .8]]) { ctx.beginPath(); ctx.moveTo(x, y - 26 * s); ctx.quadraticCurveTo(x + 16 * s, y + 6 * s, x, y + 14 * s); ctx.quadraticCurveTo(x - 16 * s, y + 6 * s, x, y - 26 * s); ctx.fill(); ctx.stroke(); }
    ctx.globalAlpha = 1; }
  ctx.restore();
  if (o.extra) o.extra(ctx, by, hy);
  ctx.restore();
}
function drawHair(ctx, o, hr) {
  const st = o.hair || 'flat'; if (st === 'none') return;
  const col = o.hairColor || '#1d1a24';
  ctx.save(); ctx.beginPath(); ctx.arc(0, 0, hr - 4, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = col;
  if (st === 'flat') { ctx.beginPath(); ctx.ellipse(-10, -hr * .78, hr * 1.05, hr * .55, -.15, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(-hr * .85, -10, hr * .3, hr * .5, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (st === 'blond') { ctx.fillStyle = col || '#e8b65a'; ctx.beginPath(); ctx.ellipse(0, -hr * .85, hr * 1.05, hr * .5, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (st === 'spiky') { ctx.beginPath(); ctx.moveTo(-hr, -hr * .3); for (let i = 0; i <= 8; i++) { const x = -hr + i * hr / 4; ctx.lineTo(x, i % 2 ? -hr * .75 : -hr * 1.1); } ctx.lineTo(hr, -hr * .3); ctx.quadraticCurveTo(0, -hr * .55, -hr, -hr * .3); ctx.fill(); }
  else if (st === 'long') { ctx.beginPath(); ctx.ellipse(hr * .15, -hr * .82, hr * 1.15, hr * .5, .25, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(-hr * .9, -hr * .1, hr * .28, hr * .75, .1, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.ellipse(hr * .92, -hr * .1, hr * .24, hr * .7, -.1, 0, Math.PI * 2); ctx.fill(); }
  else if (st === 'grey') { ctx.fillStyle = '#cfcfd8'; ctx.beginPath(); ctx.ellipse(-hr * .9, -5, hr * .3, hr * .45, 0, 0, Math.PI * 2); ctx.ellipse(hr * .9, -5, hr * .3, hr * .45, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.restore();
  if (o.bow) { ctx.save(); ctx.translate(hr * .55, -hr * .85); ctx.rotate(.3); ctx.fillStyle = o.bow; ctx.strokeStyle = INK; ctx.lineWidth = 7; for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(d * 46, -26); ctx.lineTo(d * 46, 26); ctx.closePath(); ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.restore(); }
  if (st === 'long') { ctx.strokeStyle = 'rgba(255,255,255,.22)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(10, -hr * .7, 55, Math.PI * 1.1, Math.PI * 1.55); ctx.stroke(); }
  if (st === 'spiky' || st === 'flat') { ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(-20, -hr * .72, 50, Math.PI * 1.1, Math.PI * 1.5); ctx.stroke(); }
}
function drawHat(ctx, o, hr) {
  if (!o.hat) return;
  const c = o.hatColor || '#2b6b2f';
  ctx.lineWidth = 9; ctx.strokeStyle = INK;
  if (o.hat === 'cap') { // gorra de visera
    ctx.beginPath(); ctx.ellipse(0, -hr * .55, hr * .95, hr * .55, 0, Math.PI, 0); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(hr * .55, -hr * .52, hr * .6, hr * .14, -.05, 0, Math.PI * 2); ctx.fillStyle = shadeHex(c, -.25); ctx.fill(); ctx.stroke();
    if (o.hatLogo) { ctx.fillStyle = '#fff'; ctx.font = 'bold 50px Baloo'; ctx.textAlign = 'center'; ctx.fillText(o.hatLogo, 0, -hr * .72); }
  } else if (o.hat === 'helmet') { // casco de moto
    ctx.beginPath(); ctx.arc(0, 0, hr * 1.12, Math.PI * 1.02, Math.PI * 1.98); ctx.lineTo(hr * 1.1, hr * .15); ctx.lineTo(-hr * 1.1, hr * .15); ctx.closePath();
    const g = ctx.createLinearGradient(-hr, -hr, hr, hr); g.addColorStop(0, shadeHex(c, .35)); g.addColorStop(1, shadeHex(c, -.3));
    ctx.fillStyle = g; ctx.fill(); ctx.stroke();
    // rayo
    ctx.fillStyle = '#ffd21f'; ctx.beginPath(); ctx.moveTo(-20, -hr * 1.0); ctx.lineTo(30, -hr * .55); ctx.lineTo(5, -hr * .5); ctx.lineTo(35, -hr * .05); ctx.lineTo(-25, -hr * .55); ctx.lineTo(0, -hr * .6); ctx.closePath(); ctx.fill(); ctx.lineWidth = 6; ctx.stroke();
  } else if (o.hat === 'chef') {
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.rect(-hr * .6, -hr * 1.25, hr * 1.2, hr * .5); ctx.fill(); ctx.stroke();
    for (const [x, y, r] of [[-hr * .45, -hr * 1.35, 55], [0, -hr * 1.5, 65], [hr * .45, -hr * 1.35, 55]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    ctx.beginPath(); ctx.rect(-hr * .58, -hr * 1.2, hr * 1.16, hr * .42); ctx.fill();
  } else if (o.hat === 'hard') { // casco de obra
    ctx.beginPath(); ctx.arc(0, -hr * .35, hr * .85, Math.PI, 0); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -hr * .35, hr * 1.05, hr * .12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
}
function drawFace2(ctx, o, hr) {
  const mood = o.mood || 'neutral';
  const [lx, ly] = o.look || [0, 0];
  const blink = o.blink || 0;
  ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineCap = 'round';
  const ex = 38, ey = -2;
  const fx = (o.faceX || 0);
  ctx.save(); ctx.translate(fx, 0);
  // eyes
  if (mood === 'sleep' || mood === 'laugh' || blink > .8) {
    ctx.lineWidth = 9;
    for (const d of [-1, 1]) { ctx.beginPath(); if (mood === 'laugh') ctx.arc(d * ex, ey + 8, 16, Math.PI * 1.1, Math.PI * 1.9); else ctx.arc(d * ex, ey - 4, 16, Math.PI * .1, Math.PI * .9); ctx.stroke(); }
  } else if (mood === 'shock') {
    for (const d of [-1, 1]) { ctx.lineWidth = 8; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(d * (ex + 4), ey - 6, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(d * (ex + 4) + lx * 8, ey - 6 + ly * 8, 10, 0, Math.PI * 2); ctx.fill(); }
  } else {
    for (const d of [-1, 1]) {
      ctx.save(); ctx.translate(d * ex, ey); ctx.scale(1, 1 - blink);
      ctx.fillStyle = '#ffffff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, 0, 21, 27, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(lx * 7, 3 + ly * 7, 12, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(lx * 7 - 4, ly * 7 - 4, 5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    if (o.lashes) { ctx.lineWidth = 6; for (const d of [-1, 1]) for (const k of [0, 1, 2]) { const ang = -Math.PI / 2 + d * (.35 + k * .32); ctx.beginPath(); ctx.moveTo(d * ex + Math.cos(ang) * 20, ey + Math.sin(ang) * 26 * (1 - blink)); ctx.lineTo(d * ex + Math.cos(ang) * 33, ey + Math.sin(ang) * 38 * (1 - blink)); ctx.stroke(); } }
    // lids for smug/tired
    if (mood === 'smug' || mood === 'tired') { ctx.lineWidth = 9; for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(d * ex - 20, ey - 6); ctx.lineTo(d * ex + 20, ey - 4); ctx.stroke(); } }
  }
  // brows
  ctx.lineWidth = 9;
  const bro = { angry: [16, -1], smug: [-6, 1], shock: [-14, 0], sad: [-10, -1], tired: [0, 0] }[mood] || [0, 0];
  if (mood !== 'sleep') for (const d of [-1, 1]) {
    const by = ey - 40 + (mood === 'shock' ? -12 : 0);
    ctx.beginPath(); ctx.moveTo(d * (ex - 18), by + (mood === 'angry' ? 10 : mood === 'sad' ? -6 : 0)); ctx.lineTo(d * (ex + 18), by + (mood === 'angry' ? -6 : mood === 'sad' ? 8 : 0) + (mood === 'smug' && d > 0 ? -10 : 0)); ctx.stroke();
  }
  // mustache
  if (o.mustache) { ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(-18, 46, 22, 9, .2, 0, Math.PI * 2); ctx.ellipse(18, 46, 22, 9, -.2, 0, Math.PI * 2); ctx.fill(); }
  // mouth
  const talk = clamp(o.talk || 0);
  const my = 58;
  ctx.lineWidth = 8;
  if (mood === 'laugh' || mood === 'happy' && talk > .05 || mood === 'shock' || talk > .05 && mood !== 'sleep') {
    const open = mood === 'laugh' ? 1 : mood === 'shock' ? .9 : talk;
    const w = mood === 'laugh' ? 46 : 30, h = 8 + open * 34;
    ctx.beginPath();
    if (mood === 'laugh' || mood === 'happy') { ctx.moveTo(-w, my - 6); ctx.quadraticCurveTo(0, my - 6 + h * 2, w, my - 6); ctx.closePath(); }
    else ctx.ellipse(0, my + 4, w * .8, h * .6, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#5a1220'; ctx.fill(); ctx.stroke();
    ctx.save(); ctx.clip(); ctx.fillStyle = '#ff7a8a'; ctx.beginPath(); ctx.ellipse(0, my + h, w * .6, h * .45, 0, 0, Math.PI * 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-w, my - 12, w * 2, 10); ctx.restore();
  } else if (mood === 'happy') { ctx.beginPath(); ctx.arc(0, my - 20, 30, Math.PI * .2, Math.PI * .8); ctx.stroke(); }
  else if (mood === 'smug') { ctx.beginPath(); ctx.moveTo(-26, my); ctx.quadraticCurveTo(5, my + 10, 30, my - 10); ctx.stroke(); }
  else if (mood === 'angry' || mood === 'sad' || mood === 'tired') { ctx.beginPath(); ctx.arc(0, my + 22, 26, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); }
  else if (mood === 'sleep') { ctx.beginPath(); ctx.ellipse(0, my, 10, 7, 0, 0, Math.PI * 2); ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-20, my); ctx.lineTo(20, my); ctx.stroke(); }
  ctx.restore();
}
