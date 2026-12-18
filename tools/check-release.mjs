// Fails when the built site still holds a placeholder (legal notice, contact)
// or misses a file GitHub Pages needs. Run after `npm run build`.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const PLACEHOLDER = 'À COMPLÉTER';
const problems = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (path.endsWith('.html')) {
      const html = readFileSync(path, 'utf8');
      if (html.includes(PLACEHOLDER)) problems.push(`« ${PLACEHOLDER} » reste dans ${path}`);
      // The CSP silently drops style="" attributes in production (not in dev).
      if (/<[^>]*\sstyle=/.test(html)) problems.push(`attribut style="" bloqué par la CSP dans ${path}`);
    }
  }
}

if (!existsSync(DIST)) problems.push('dist/ absent : lancer npm run build');
else {
  walk(DIST);
  for (const file of ['CNAME', 'robots.txt', 'sitemap-index.xml', '404.html']) {
    if (!existsSync(join(DIST, file))) problems.push(`${file} absent de dist/`);
  }
}

if (problems.length) {
  console.error('Site non publiable :\n- ' + problems.join('\n- '));
  if (problems.some((p) => p.includes(PLACEHOLDER))) console.error('Mentions à compléter : src/data/site.ts (identité de l’éditeur, e-mail de contact).');
  process.exit(1);
}
console.log('Site publiable : aucune mention à compléter, aucun style bloqué.');
