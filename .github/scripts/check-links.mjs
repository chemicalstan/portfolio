// Run from the site root before publishing. Use exact path case as Pages does.
import { readFileSync, readdirSync } from 'node:fs';
import { posix } from 'node:path';

const files = new Set(readdirSync('.', { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => posix.join(entry.parentPath, entry.name)));
const origin = 'https://www.chemicalstan.xyz';
const images = new Set();
const pages = new Map();
for (const path of files) {
  if (path.endsWith('.html')) {
    pages.set(path, readFileSync(path, 'utf8').replace(/<!--[\s\S]*?-->/g, ''));
  }
}

function check(path, link) {
  const url = new URL(link, origin + '/' + path);
  if (url.origin !== origin || link.startsWith('#')) return;
  let target = decodeURIComponent(url.pathname.slice(1));
  if (url.pathname.endsWith('/')) target += 'index.html';
  if (!files.has(target)) {
    console.error(path, 'missing local file', link);
    process.exitCode = 1;
  }
  if (/\.(gif|jpe?g|png|svg|webp|ico)$/i.test(target)) images.add(target);
}

for (const [path, markup] of pages) {
  for (const [, link] of markup.matchAll(/\b(?:src|href)=["']([^"']+)["']/gi)) check(path, link);
}

// These bookmarks and project dialogs must survive changes to the timeline and grid.
const portfolio = pages.get('portfolio/index.html');
const ids = [...portfolio.matchAll(/\bid=["']([^"']+)["']/g)].map(match => match[1]);
const dialogs = [...portfolio.matchAll(/href=["']#(modal-[^"']+)["']/g)].map(match => match[1]);
for (const id of ['about', 'resume', 'experience', 'education', 'portfolio', ...dialogs]) {
  if (ids.filter(value => value === id).length !== 1) {
    console.error('Expected one target for /portfolio/#' + id);
    process.exitCode = 1;
  }
}

for (const path of files) {
  if (!path.endsWith('.css')) continue;
  const css = readFileSync(path, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const [, link] of css.matchAll(/url\(\s*["']?([^"')\s]+)["']?\s*\)/gi)) check(path, link);
}
console.log('Checked local references in', pages.size, 'HTML pages and their stylesheets, including', images.size, 'images.');
