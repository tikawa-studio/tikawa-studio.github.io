// Social network banners and posts, drawn with the site's own stylesheets and rendered by the local Chrome.
//   npm run social            -> brand/social/ (banners, "coming soon" post)
//   npm run social -- doux    -> same in Matin Doux
// The profile photo comes from tools/brand-export.mjs (npm run brand).
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
// shortcut: puppeteer-core comes with lighthouse; add it to devDependencies if lighthouse goes.
import puppeteer from 'puppeteer-core';

const root = new URL('../', import.meta.url);
const url = (path) => new URL(path, root).href;
const file = (path) => fileURLToPath(new URL(path, root));
const proposal = process.argv[2] ?? 'nuit';
if (!['nuit', 'doux'].includes(proposal)) throw new Error('Proposition inconnue : nuit ou doux');
const theme = proposal === 'nuit' ? 'dark' : 'light';
mkdirSync(file('brand/social'), { recursive: true });

// HTML using the site's classes, shot at twice the CSS size.
const css = ['unbounded/latin-700', 'inter/latin-400', 'inter/latin-600', 'inter/latin-700', 'fredoka/latin-600', 'figtree/latin-400', 'figtree/latin-700']
  .map((f) => `node_modules/@fontsource/${f}.css`).concat('src/styles/tokens.css', 'src/styles/global.css');
const img = (path) => `<img src="${url(`src/assets/games/${path}`)}" alt="">`;

const mascotVolume = readFileSync(file('src/assets/brand/mascot-volume.svg'), 'utf8').replace(/<title>.*?<\/title>\s*/s, '')
  .replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const volume = (cls, viewBox = '0 0 256 256') => `<svg class="${cls}" viewBox="${viewBox}">${mascotVolume}</svg>`;

const stage = (zoom) => `<div class="stage" style="zoom:${zoom}">
  <div class="stage__disc"></div>
  <div class="phone phone--a">${img('wild-wings/fr/1_rescue.jpg')}</div>
  <div class="phone phone--b">${img('takitik/fr/1_board.png')}</div>
  <div class="tablet">${img('fish-and-chill/01_02_idle.png')}</div>
  ${volume('mascot')}
  <span class="sticker sticker--1">3 jeux en route</span><span class="sticker sticker--2">Fait main en France</span>
</div>`;

const hero = ({ left, size, zoom, gap = 16, eyebrow = true }) => `<div class="row" style="left:${left}px;gap:${gap}px">
  <div>${eyebrow ? `<p class="eyebrow" style="font-size:${size * 0.3}px">Studio de jeux mobiles</p>` : ''}
    <h1 style="font-size:${size}px">Petits jeux,<br><span class="hl">grands<br>moments.</span></h1></div>
  ${stage(zoom)}
</div>`;

// YouTube on a computer shows the full width but only y 254-466: the side games must fit in that band.
const sides = [['wild-wings/fr/4_lava.jpg', 40, 262, -10], ['takitik/fr/4_tour.png', 150, 276, 6], ['takitik/fr/5_won.png', 1030, 264, -7], ['wild-wings/fr/1_rescue.jpg', 1140, 274, 9]]
  .map(([p, x, y, r]) => `<div class="side" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)"><div class="phone">${img(p)}</div></div>`).join('');

// The footer's crop leaves the steam out.
const post = `<div class="post">
  <p class="eyebrow">Bientôt</p>
  <h1><span class="hl">Takitik</span></h1>
  <p class="display sub">Pions et cartes en équipe.</p>
  <div class="duo"><div class="stage__disc"></div>
    <div class="phone p1">${img('takitik/fr/1_board.png')}</div>
    <div class="phone p2">${img('takitik/fr/5_won.png')}</div>
    <span class="sticker sticker--2">Gros caractères</span></div>
  <ul class="chips"><li class="chip">✓ Jusqu’à 6 joueurs</li><li class="chip">✓ Wi-Fi de la maison</li><li class="chip">✓ Sans compte</li></ul>
  <div class="foot"><span class="lockup lockup--sm">${volume('mascot lockup__mark', '30 64 222 178')}<span class="lockup__name">tikawa<span class="lockup__tag">studio</span></span></span><span class="muted">Google Play · App Store</span></div>
</div>`;

const layout = `
  body { width: 100vw; height: 100vh; overflow: hidden; position: relative; isolation: isolate; line-height: 1.4; }
  h1, p { margin: 0; }
  [data-ds='nuit'] .decor::after { background-image: url('${url('public/grain.svg')}'); }
  .row { position: absolute; top: 0; height: 100%; display: flex; align-items: center; }
  .row h1 { line-height: 1.04; white-space: nowrap; }
  .row .eyebrow { margin-bottom: 8px; }
  .row .eyebrow::before { width: .7em; height: .7em; }
  .stage { width: 480px; flex: none; margin: 0; }
  .sticker { font-size: 17px; }
  .side { position: absolute; width: 84px; opacity: .55; }
  .post { height: 100%; padding: 36px 32px 22px; display: flex; flex-direction: column; align-items: center; text-align: center; }
  .post .eyebrow { margin-bottom: 8px; }
  .post h1 { font-size: 66px; }
  .post .sub { font-size: 21px; margin-top: 8px; }
  .duo { position: relative; width: 400px; flex: 1; margin: 14px 0; }
  .duo .stage__disc { position: absolute; inset: 0; z-index: 0; }
  .duo .phone { position: absolute; width: 172px; }
  .duo .p1 { left: 36px; top: 6px; transform: rotate(-6deg); z-index: 2; }
  .duo .p2 { right: 34px; top: 22px; transform: rotate(7deg); z-index: 1; }
  .duo .sticker { z-index: 3; left: -6px; bottom: 52px; font-size: 15px; }
  .post .chips { justify-content: center; flex-wrap: nowrap; }
  .post .chip { font-size: 12.5px; white-space: nowrap; }
  .foot { width: 100%; display: flex; justify-content: space-between; align-items: center; margin-top: 18px; font-size: 13px; font-weight: 600; }
`;

// [file, CSS width, CSS height, content]. Output is twice that size.
const shots = [
  // Facebook crops 133 px on each side on a phone, and puts the page photo over the bottom left.
  ['banniere-facebook', 820, 312, hero({ left: 142, size: 31, zoom: 0.54, gap: 10 })],
  // X puts the avatar over the bottom left.
  ['banniere-x-bluesky', 750, 250, hero({ left: 196, size: 29, zoom: 0.47, gap: 24 })],
  ['banniere-linkedin', 792, 198, hero({ left: 240, size: 25, zoom: 0.38, gap: 40, eyebrow: false })],
  // YouTube keeps only the central 773 x 212 on every screen.
  ['banniere-youtube', 1280, 720, `${sides}${hero({ left: 368, size: 36, zoom: 0.41, gap: 90 })}`],
  ['post-bientot-takitik', 540, 675, post],
];

const tmp = mkdtempSync(join(tmpdir(), 'tikawa-social-'));
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args: ['--allow-file-access-from-files'],
});
try {
  const page = await browser.newPage();
  for (const [name, width, height, content] of shots) {
    const html = join(tmp, `${name}.html`);
    writeFileSync(html, `<!doctype html><html lang="fr" data-ds="${proposal}" data-theme="${theme}"><meta charset="utf-8">
      ${css.map((f) => `<link rel="stylesheet" href="${url(f)}">`).join('')}<style>${layout}</style><body><div class="decor"></div>${content}</body></html>`);
    await page.setViewport({ width, height, deviceScaleFactor: 2 });
    await page.goto(pathToFileURL(html).href, { waitUntil: 'networkidle0' });
    // A missing picture or font must stop the export, not ship a hole.
    const broken = await page.evaluate(async () => {
      await document.fonts.ready;
      return [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src)
        .concat([...document.fonts].filter((f) => f.status === 'error').map((f) => f.family));
    });
    if (broken.length) throw new Error(`${name} : ressources manquantes ${broken.join(', ')}`);
    await page.screenshot({ path: file(`brand/social/${name}.png`) });
    console.log(`brand/social/${name}.png`);
  }
} finally {
  await browser.close();
  rmSync(tmp, { recursive: true, force: true });
}
