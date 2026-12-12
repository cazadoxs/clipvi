// node cover.js <bg.jpg> <out.png> "<LÍNEA 1>|<LÍNEA 2>" [colorLinea2] [chip]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [bg, out, title, col2 = '#ffd21f', chip = ''] = process.argv.slice(2);
const font = fs.readFileSync(path.join(__dirname, '../eng/node_modules/@fontsource/lilita-one/files/lilita-one-latin-ext-400-normal.woff2')).toString('base64');
const font2 = fs.readFileSync(path.join(__dirname, '../eng/node_modules/@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2')).toString('base64');
const img = fs.readFileSync(bg).toString('base64');
const [l1, l2] = title.split('|');
const html = `<html><head><style>
@font-face{font-family:L;src:url(data:font/woff2;base64,${font2})}@font-face{font-family:L;src:url(data:font/woff2;base64,${font});unicode-range:U+0100-024F}
body{margin:0;width:1080px;height:1920px;overflow:hidden;font-family:L;background:url(data:image/jpeg;base64,${img}) center/cover}
.g{position:absolute;left:0;right:0;bottom:0;height:1100px;background:linear-gradient(transparent,rgba(5,8,20,.92) 45%)}
.t{position:absolute;left:50px;right:50px;bottom:330px;text-align:center;color:#fff;font-size:118px;line-height:1.02;text-transform:uppercase;-webkit-text-stroke:10px #16141c;paint-order:stroke fill;text-shadow:0 10px 0 rgba(0,0,0,.35)}
.t b{display:block;color:${col2};font-weight:400;font-size:138px;transform:rotate(-2deg)}
.c{position:absolute;top:120px;left:50%;transform:translateX(-50%) rotate(-3deg);background:#e8262e;color:#fff;font-size:64px;padding:14px 40px;border:7px solid #16141c;border-radius:24px}
.w{position:absolute;bottom:200px;width:100%;text-align:center;color:#ffd21f;font-size:52px;-webkit-text-stroke:6px #16141c;paint-order:stroke fill}
</style></head><body><div class="g"></div>${chip ? `<div class="c">${chip}</div>` : ''}<div class="t">${l1}<b>${l2 || ''}</b></div><div class="w">@SOYBALBA</div></body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); await p.setContent(html); await p.waitForTimeout(400); await p.screenshot({ path: out }); await b.close(); })();
