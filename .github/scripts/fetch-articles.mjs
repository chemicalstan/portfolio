// Save both public feeds as a static file for GitHub Pages.
// Zero dependencies; requires Node 18+ (built-in fetch).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const MEDIUM = 'https://medium.com/feed/@chemicalstan15';
const SUBSTACK = 'https://chemicalstan.substack.com/feed';

// The same article can have different titles on each site.
// Add public LinkedIn discussions by hand, without account tokens.
const crossPosts = [
  {
    mediumId: '14f3becdf73a',
    substack: 'https://chemicalstan.substack.com/p/stablecoin-banks-vs-traditional-payment',
    discussion: 'https://www.linkedin.com/posts/chemicalstan_stablecoin-banks-vs-traditional-payment-activity-7354513139712806912-TIYV'
  }
];

const OUT_FILE = 'articles.json';
const MAX_ARTICLES = 6;

function textBetween(block, tag) {
  const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  if (!m) return '';
  return m[1].replace(/^<!\[CDATA\[/, '').replace(/\]\]>$/, '').trim();
}

function stripHtml(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#39;|&#039;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

async function readFeed(url, articlePrefix) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
    signal: AbortSignal.timeout(15000)
  });
  if (!res.ok) throw new Error(`Feed fetch failed for ${url} (HTTP ${res.status})`);
  const xml = await res.text();
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  return items.map((item) => {
    return {
      title: stripHtml(textBetween(item, 'title')),
      link: textBetween(item, 'link').split('?')[0],
      pubDate: new Date(textBetween(item, 'pubDate')).toISOString(),
    };
  })
    .filter((a) => a.title && a.link.startsWith(articlePrefix));
}

// A feed may block a GitHub runner even when visitors can open its articles.
const cache = existsSync(OUT_FILE) ? JSON.parse(readFileSync(OUT_FILE, 'utf8')) : null;
const cached = Array.isArray(cache?.articles) ? cache.articles : [];

async function refreshFeed(url, articlePrefix) {
  try {
    const articles = await readFeed(url, articlePrefix);
    if (!articles.length) throw new Error('Empty feed');
    return articles;
  } catch (error) {
    if (!cached.length) throw error;
    console.warn(`::warning::Using saved articles for ${url}. ${error.message}`);
    // Rebuild both editions of cross-posts before merging the two sources again.
    const saved = [];
    for (const { title, link, pubDate, substack } of cached) {
      if (link.startsWith(articlePrefix)) saved.push({ title, link, pubDate });
      if (substack?.startsWith(articlePrefix)) saved.push({ title, link: substack, pubDate });
    }
    return saved;
  }
}

const [medium, substack] = await Promise.all([
  refreshFeed(MEDIUM, 'https://medium.com/@chemicalstan15/'),
  refreshFeed(SUBSTACK, 'https://chemicalstan.substack.com/p/')
]);

for (const post of crossPosts) {
  const original = medium.find(article => article.link.endsWith('-' + post.mediumId));
  const other = substack.find(article => article.link === post.substack);
  if (original && other) {
    original.substack = other.link;
    substack.splice(substack.indexOf(other), 1);
  }
  const article = original || other;
  if (article) article.discussion = post.discussion;
}

const articles = medium.concat(substack)
  .sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate))
  .slice(0, MAX_ARTICLES);

// A refresh with identical content should not create a commit just for the time.
if (!articles.length) throw new Error('No usable articles. Leaving articles.json untouched.');
if (JSON.stringify(cached) === JSON.stringify(articles)) {
  console.log('Articles unchanged.');
  process.exit(0);
}

writeFileSync(
  OUT_FILE,
  JSON.stringify({ updatedAt: new Date().toISOString(), articles }, null, 2) + '\n'
);
console.log(`Wrote ${articles.length} articles to ${OUT_FILE}`);
