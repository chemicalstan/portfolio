// Save Medium articles and their LinkedIn discussions for GitHub Pages.
// Zero dependencies; requires Node 18+ (built-in fetch).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const MEDIUM = 'https://medium.com/feed/@chemicalstan15';
const ARTICLE_PREFIX = 'https://medium.com/@chemicalstan15/';
const OUT_FILE = 'articles.json';
const MAX_ARTICLES = 6;

// Map each Medium story ID to its public LinkedIn discussion.
const discussions = {
  '14f3becdf73a': 'https://www.linkedin.com/posts/chemicalstan_stablecoin-banks-vs-traditional-payment-activity-7354513139712806912-TIYV'
};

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

function isMediumArticle(article) {
  return typeof article?.title === 'string' && article.title.trim() &&
    typeof article.link === 'string' && article.link.startsWith(ARTICLE_PREFIX);
}

async function readFeed() {
  const res = await fetch(MEDIUM, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
    signal: AbortSignal.timeout(15000)
  });
  if (!res.ok) throw new Error(`Medium returned HTTP ${res.status}`);
  const xml = await res.text();
  const items = xml.match(/<item>[\s\S]*?<\/item>/g) || [];
  return items.map((item) => {
    return {
      title: stripHtml(textBetween(item, 'title')),
      link: textBetween(item, 'link').split('?')[0],
      pubDate: new Date(textBetween(item, 'pubDate')).toISOString(),
    };
  }).filter(isMediumArticle);
}

// A feed may block a GitHub runner even when visitors can open its articles.
const cache = existsSync(OUT_FILE) ? JSON.parse(readFileSync(OUT_FILE, 'utf8')) : null;
const cached = Array.isArray(cache?.articles) ? cache.articles : [];

async function refreshFeed() {
  try {
    const articles = await readFeed();
    if (!articles.length) throw new Error('Empty feed');
    return articles;
  } catch (error) {
    const saved = cached.filter(isMediumArticle);
    if (!saved.length) throw error;
    console.warn(`::warning::Using saved Medium articles. ${error.message}`);
    return saved.map(({ title, link, pubDate }) => ({ title, link, pubDate }));
  }
}

const articles = (await refreshFeed())
  .sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate))
  .slice(0, MAX_ARTICLES);

for (const article of articles) {
  const id = article.link.split('-').pop();
  if (Object.hasOwn(discussions, id)) article.discussion = discussions[id];
}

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
