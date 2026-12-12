// node render3d.js <vid> [--preview t1,t2,...] [--from s --to s]
// Renderiza eng3d/scenes/<vid>.js con la voz voz3d/<vid>*.mp3 y sus tiempos voz3d/<vid>_words.json
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const HERE = __dirname, ROOT = path.resolve(HERE, '..');
const vid = process.argv[2];
const args = process.argv.slice(3);
const arg = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
const preview = arg('--preview') ? arg('--preview').split(',').map(Number) : null;
const FPS = 30, WORKERS = +(arg('--workers') || 4), LEAD = .2, TAIL = 2.6;
const NM = path.join(ROOT, 'eng', 'node_modules');
const font = (f) => 'data:font/woff2;base64,' + fs.readFileSync(path.join(NM, '@fontsource', f)).toString('base64');
const words = JSON.parse(fs.readFileSync(path.join(ROOT, 'voz3d', vid + '_words.json'), 'utf8')).words.filter(w => w.type === 'word')
  .map(w => ({ text: w.text, start: +(w.start + LEAD).toFixed(3), end: +(w.end + LEAD).toFixed(3) }));
const dur = +(words[words.length - 1].end + TAIL).toFixed(3);
const html = `<!doctype html><html><head><style>
@font-face{font-family:Lilita;src:url(${font('lilita-one/files/lilita-one-latin-400-normal.woff2')})}
@font-face{font-family:Baloo;font-weight:800;src:url(${font('baloo-2/files/baloo-2-latin-800-normal.woff2')})}
body{margin:0;background:#000}</style>
<script type="importmap">{"imports":{"three":"/three/three.module.js"}}</script></head><body>
<canvas id="gl" width="1080" height="1920" style="display:none"></canvas><canvas id="c" width="1080" height="1920"></canvas>
<script src="/bean.js"></script>
<script type="module">
import { S, buildChunks } from '/core.js';
const d = window.__DATA;
S.words = d.words; S.dur = d.dur; S.chunks = buildChunks(d.words);
await document.fonts.load('40px Lilita'); await document.fonts.load('800 40px Baloo');
const m = await import('/scenes/${vid}.js');
m.build(S);
S.shots.sort((a, b) => a.t0 - b.t0);
for (let i = 0; i < S.shots.length; i++) S.shots[i].t1 = i + 1 < S.shots.length ? S.shots[i + 1].t0 : S.dur;
window.__ready = true;
</script></body></html>`;
const MIME = { '.js': 'text/javascript', '.html': 'text/html' };

async function newPage(browser) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('console', m => { if (m.type() === 'error') console.error('PAGE', m.text()); });
  page.on('pageerror', e => console.error('PAGEERR', e.message));
  await page.route('http://sb.local/**', async (route) => {
    const u = new URL(route.request().url()).pathname;
    if (u === '/') return route.fulfill({ body: html, contentType: 'text/html' });
    let f = u.startsWith('/three/') ? path.join(NM, 'three', 'build', u.slice(7)) : path.join(HERE, u);
    if (!fs.existsSync(f)) return route.fulfill({ status: 404, body: 'nf' });
    route.fulfill({ body: fs.readFileSync(f), contentType: MIME[path.extname(f)] || 'application/octet-stream' });
  });
  await page.addInitScript((d) => { window.__DATA = d; }, { words, dur });
  await page.goto('http://sb.local/');
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
  return page;
}
const grab = (page, t) => page.evaluate((t) => { renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', .92).split(',')[1]; }, t);

(async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  fs.mkdirSync(path.join(ROOT, 'build'), { recursive: true });
  if (preview) {
    const page = await newPage(browser);
    fs.mkdirSync(path.join(ROOT, 'prev'), { recursive: true });
    for (const t of preview) { const t0 = Date.now(); fs.writeFileSync(path.join(ROOT, 'prev', `${vid}_${t}.jpg`), Buffer.from(await grab(page, t), 'base64')); console.log('t', t, Date.now() - t0, 'ms'); }
    await browser.close(); return;
  }
  const N = Math.ceil(dur * FPS);
  const page0 = await newPage(browser);
  const sfx = await page0.evaluate(() => window.sfxList());
  fs.writeFileSync(path.join(ROOT, 'build', vid + '_sfx.json'), JSON.stringify(sfx));
  const pages = [page0]; const extra = []; for (let i = 1; i < WORKERS; i++) { const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); extra.push(br); pages.push(await newPage(br)); }
  const per = Math.ceil(N / WORKERS); const t0 = Date.now();
  await Promise.all(pages.map(async (page, wi) => {
    const a = wi * per, b = Math.min(N, a + per);
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', path.join(ROOT, 'build', `${vid}_part${wi}.mp4`)]);
    for (let f = a; f < b; f++) {
      const buf = Buffer.from(await grab(page, f / FPS), 'base64');
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (wi === 0 && (f - a) % 60 === 0) console.log(`frame ${f - a}/${per} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
  }));
  await browser.close(); for (const br of extra) await br.close();
  const list = path.join(ROOT, 'build', vid + '_parts.txt');
  fs.writeFileSync(list, pages.map((_, i) => `file '${vid}_part${i}.mp4'`).join('\n'));
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', path.join(ROOT, 'build', vid + '_video.mp4')]);
  fs.writeFileSync(path.join(ROOT, 'build', vid + '_meta.json'), JSON.stringify({ dur, lead: LEAD }));
  console.log('video done', ((Date.now() - t0) / 1000).toFixed(0), 's');
})();
