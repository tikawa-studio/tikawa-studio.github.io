// Exports the logo for the web and social networks, from src/assets/brand/.
//   npm run brand            -> public/ (favicon, Apple icon, share images) and brand/ (logos, social kit),
//                               in the colours and wordmark font of Nuit Torréfiée
// Text is turned into outlines (opentype.js), so the files show the same everywhere.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';
import opentype from 'opentype.js';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const out = (path, data) => {
  const url = new URL(path, root);
  mkdirSync(new URL('.', url), { recursive: true });
  writeFileSync(url, data);
  console.log(path);
};
const png = (svg, path, w, h = w) =>
  sharp(Buffer.from(svg), { density: 300 }).resize(w, h).png({ compressionLevel: 9 }).toBuffer().then((b) => out(path, b));

const fonts = ['unbounded/files/unbounded-latin-700-normal.woff', 'inter/files/inter-latin-600-normal.woff'];
const font = (f) => {
  const raw = readFileSync(new URL(`node_modules/@fontsource/${f}`, root));
  return opentype.parse(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength));
};
const [display, body] = fonts.map(font);

// Path data written here: opentype.js's toPathData() puts NaN in some coordinates at some sizes.
const num = (n) => +n.toFixed(2);
const pathData = (path) => path.commands.map((c) => c.type + ({ M: [c.x, c.y], L: [c.x, c.y], Q: [c.x1, c.y1, c.x, c.y], C: [c.x1, c.y1, c.x2, c.y2, c.x, c.y], Z: [] })[c.type].map(num).join(' ')).join('');

/** Text as an SVG path; returns { d, width } for the given size, letter-spacing in em. */
function text(f, str, size, x, y, spacing = 0) {
  let cursor = x;
  const parts = [];
  for (const ch of str) {
    const glyph = f.charToGlyph(ch);
    parts.push(pathData(glyph.getPath(cursor, y, size)));
    cursor += (glyph.advanceWidth / f.unitsPerEm) * size + spacing * size;
  }
  return { d: parts.join(''), width: cursor - x - spacing * size };
}

const C = { ink: '#22140E', cream: '#FFF4E4', night: '#0E0A09' };
const mascot = read('src/assets/brand/mascot.svg').replace(/<title>.*?<\/title>\s*/s, '');
const gamer = read('src/assets/brand/mascot-gamer.svg').replace(/<title>.*?<\/title>\s*/s, '');
const inner = (svg) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const cupOnly = (svg) => svg.replace(/<path class="m-steam"[^>]*\/>\s*/, '').replace(/<g class="m-shine"[^>]*>.*?<\/g>\s*/s, '');
/** The mascot placed in a box (x, y, size) on a 256 grid. */
const place = (body, x, y, size, grid = 256) => `<g transform="translate(${x} ${y}) scale(${size / grid})">${body}</g>`;
/** Colours of the share image and banners, from src/styles/tokens.css (dark mode). */
const P = { bg: C.night, ink: '#FBEFE3', halo: ['#FF6E3C', '#A594FF'], bar: ['#FFB547', '#FF5B35'], dark: true };
const onDark = (svg) => svg.replace(/stroke="#22140E" stroke-width="(16|34|10)"/g, `stroke="${C.cream}" stroke-width="$1"`);

// 1. Favicon and app icons
out('public/favicon.svg', cupOnly(mascot).replace('viewBox="0 0 256 256"', 'viewBox="28 46 226 226"').replace(/\srole="img" aria-label="Tikawa"/, ''));
await png(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="28 46 226 226">${inner(cupOnly(mascot))}</svg>`, 'public/favicon-32.png', 32);
// App icons and the studio's social profile photo: the volume mascot on the night glow.
const volume = read('src/assets/brand/mascot-volume.svg').replace(/<title>.*?<\/title>\s*/s, '');
const appIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256"><defs><radialGradient id="g"><stop offset="0" stop-color="#ff8c46" stop-opacity=".55"/><stop offset=".55" stop-color="#a594ff" stop-opacity=".22"/><stop offset="1" stop-color="#a594ff" stop-opacity="0"/></radialGradient></defs><rect width="256" height="256" fill="${C.night}"/><circle cx="128" cy="122" r="128" fill="url(#g)"/><g transform="translate(25.9 39.9) scale(.74)">${volume.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</g></svg>`;
await png(appIcon, 'public/apple-touch-icon.png', 180);
await png(appIcon, 'public/icon-512.png', 512);

// 2. Share images (1200 x 630), French and English: halo and underline in the theme's colours
const defs = `<defs><radialGradient id="halo"><stop offset="0" stop-color="${P.halo[0]}" stop-opacity=".75"/><stop offset=".55" stop-color="${P.halo[1]}" stop-opacity=".35"/><stop offset="1" stop-color="${P.halo[1]}" stop-opacity="0"/></radialGradient><linearGradient id="bar"><stop offset="0" stop-color="${P.bar[0]}"/><stop offset="1" stop-color="${P.bar[1]}"/></linearGradient></defs>`;
function share(tagline, file) {
  const W = 1200, H = 630;
  // The name keeps clear of the mascot whatever the font's width.
  let name = text(display, 'tikawa', 190, 80, 330, -0.045);
  if (name.width > 660) name = text(display, 'tikawa', (190 * 660) / name.width, 80, 330, -0.045);
  const tag = text(body, 'STUDIO', 34, 88, 395, 0.3);
  const line = text(display, tagline, 46, 80, 520, -0.02);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
    ${defs}<rect width="${W}" height="${H}" fill="${P.bg}"/>
    <circle cx="985" cy="330" r="300" fill="url(#halo)"/>
    ${place(inner(P.dark ? onDark(mascot) : mascot), 790, 118, 400)}
    <path d="${name.d}" fill="${P.ink}"/><path d="${tag.d}" fill="${P.ink}" fill-opacity=".6"/>
    <path d="${line.d}" fill="${P.ink}"/>
    <rect x="80" y="545" width="${Math.min(line.width, 640)}" height="12" rx="6" fill="url(#bar)"/>
  </svg>`;
  return png(svg, file, W, H);
}
await share('Petits jeux, grands moments.', 'public/og-default.png');
await share('Small games, big moments.', 'public/og-default-en.png');

// 3. Logos (brand/logos): mascot, cup, gamer, and the two lockups with the name in outlines
// The volume mascot, as on the site. On light backgrounds the pale steam is darkened and its glow dropped (src/styles/global.css).
const onLight = (svg) => svg.replace(/<path class="m-glow"[^>]*\/>\s*/, '').replace('stroke="#ffe3c4"', 'stroke="#9a4a2e"');
const noSteam = (svg) => svg.replace(/<path class="m-(glow|vapor)"[^>]*\/>\s*/g, '');
out('brand/logos/tikawa-mascotte.svg', onLight(volume));
out('brand/logos/tikawa-tasse.svg', noSteam(volume).replace('viewBox="0 0 256 256"', 'viewBox="28 46 226 226"'));
out('brand/logos/tikawa-games-mascotte.svg', gamer);
function lockup(kind, dark) {
  const ink = dark ? C.cream : C.ink;
  const name = text(display, 'tikawa', 150, 300, 170, -0.045);
  const tag = text(body, kind === 'games' ? 'GAMES' : 'STUDIO', 30, 306, 228, 0.32);
  const W = Math.ceil(300 + Math.max(name.width, tag.width) + 40);
  const art = kind === 'games' ? gamer : volume;
  const mark = place(inner(dark ? art : onLight(art)), 10, 0, 256);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 270" role="img" aria-label="Tikawa ${kind === 'games' ? 'Games' : 'Studio'}">${mark}<path d="${name.d}" fill="${ink}"/><path d="${tag.d}" fill="${ink}" fill-opacity=".65"/></svg>`;
}
for (const kind of ['studio', 'games']) {
  out(`brand/logos/tikawa-${kind}-nuit.svg`, lockup(kind, false));
  out(`brand/logos/tikawa-${kind}-nuit-sombre.svg`, lockup(kind, true));
}

// 4. Social kit (brand/social): profile photos (crop to a circle by the networks).
// Banners and posts: tools/social-export.mjs (npm run social).
await png(appIcon, 'brand/social/photo-de-profil.png', 1080);
await png(appIcon.replace(volume.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''), inner(gamer)), 'brand/social/avatar-tikawa-games.png', 1080);
