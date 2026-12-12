// node make.js → out/*.png (foto y banner de SoyBalba y Vera)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const NM = path.join(__dirname, '..', 'eng', 'node_modules');
const font = 'data:font/woff2;base64,' + fs.readFileSync(path.join(NM, '@fontsource/lilita-one/files/lilita-one-latin-400-normal.woff2')).toString('base64');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.setContent(`<style>@font-face{font-family:Lilita;src:url(${font})}</style><canvas id=c></canvas><script>${fs.readFileSync(path.join(__dirname, '..', 'eng3d', 'bean.js'), 'utf8')}</script><script>${fs.readFileSync(path.join(__dirname, 'perfil_draw.js'), 'utf8')}</script>`);
  await p.evaluate(() => document.fonts.load('40px Lilita'));
  fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true });
  for (const who of ['balba', 'vera']) for (const kind of ['avatar', 'banner']) {
    const d = await p.evaluate(([w, k]) => drawPerfil(document.getElementById('c'), w, k).toDataURL('image/png'), [who, kind]);
    fs.writeFileSync(path.join(__dirname, 'out', `${who}_${kind}.png`), Buffer.from(d.split(',')[1], 'base64'));
  }
  await b.close();
})();
