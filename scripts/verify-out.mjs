import fs from 'node:fs';
import path from 'node:path';

const OUT = path.resolve(process.argv[2] ?? 'out');
const SKIP = new Set(['404.html', '_not-found.html', 'inventarizace-drevin.html']);
const failures = [];
const fail = (page, message) => failures.push(`${page}: ${message}`);

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? (entry.name === '_next' ? [] : walk(full)) : [full];
  });

const exists = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  if (clean === '/' || clean === '') return true;
  const target = path.join(OUT, clean);
  return fs.existsSync(target) || fs.existsSync(`${target}.html`);
};

const pages = walk(OUT)
  .filter((file) => file.endsWith('.html'))
  .map((file) => path.relative(OUT, file))
  .filter((file) => !SKIP.has(file));

const disallowed = fs
  .readFileSync(path.join(OUT, 'robots.txt'), 'utf8')
  .split('\n')
  .map((line) => line.match(/^Disallow:\s*(\S+)/)?.[1])
  .filter(Boolean);

const titles = new Map();

for (const page of pages) {
  const html = fs.readFileSync(path.join(OUT, page), 'utf8');
  const all = (regex) => [...html.matchAll(regex)].map((match) => match[1]);

  const h1Count = all(/<h1[\s>]([\s\S]*?)<\/h1>/g).length;
  if (h1Count !== 1) fail(page, `expected one <h1>, found ${h1Count}`);

  const [title] = all(/<title>([^<]*)<\/title>/g);
  if (!title) fail(page, 'missing <title>');
  else if (titles.has(title)) fail(page, `duplicate <title> shared with ${titles.get(title)}`);
  else titles.set(title, page);

  if (!/<meta name="description" content="[^"]{50,}"/.test(html)) fail(page, 'missing or short meta description');
  if (!/<link rel="canonical" href="https:\/\/arbovert\.cz[^"]*"/.test(html)) fail(page, 'missing canonical');

  for (const block of all(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(block);
    } catch {
      fail(page, 'JSON-LD does not parse');
    }
  }
  if (!html.includes('"@type":"LocalBusiness"')) fail(page, 'missing LocalBusiness JSON-LD');

  for (const href of new Set(all(/href="(\/[^"]*)"/g))) {
    if (!href.startsWith('/_next/') && !exists(href)) fail(page, `broken internal link ${href}`);
  }
  for (const asset of new Set(all(/(?:src|href)="(\/[^"]+\.(?:css|js|woff2|jpe?g|png|webp|svg))"/g))) {
    const rule = disallowed.find((prefix) => asset.startsWith(prefix));
    if (rule) fail(page, `robots.txt Disallow ${rule} blocks ${asset}`);
  }
  for (const src of new Set(all(/src="(\/images\/[^"]*)"/g))) {
    if (!exists(src)) fail(page, `missing image ${src}`);
  }

  if (!html.includes('href="tel:+420739969933"')) fail(page, 'no tel: link');
  if (!html.includes('id="poptavka"')) fail(page, 'no quote form section');
  if (!/href="#poptavka"[^>]*>Nezávazná poptávka</.test(html)) fail(page, 'no "Nezávazná poptávka" CTA');
}

const sitemap = fs.readFileSync(path.join(OUT, 'sitemap.xml'), 'utf8');
for (const page of pages) {
  const url = `https://arbovert.cz${page === 'index.html' ? '' : `/${page.replace(/\.html$/, '')}`}`;
  if (!sitemap.includes(`<loc>${url}</loc>`)) fail(page, 'not in sitemap.xml');
}

console.log(`${pages.length} pages checked`);
if (failures.length > 0) {
  console.error(failures.join('\n'));
  process.exit(1);
}
console.log('all checks passed');
