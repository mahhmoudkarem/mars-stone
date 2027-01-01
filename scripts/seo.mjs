// Runs after the build: adds canonical and social-image links and writes sitemap.xml and robots.txt.
// The domain comes from Vercel at build time, so a new domain needs no code change (SITE_URL overrides it).
import { readFile, writeFile, readdir } from 'node:fs/promises';
import { join, relative, dirname, sep } from 'node:path';

const out = 'dist/mars-stone/browser';
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (!host) {
  console.log('seo: no SITE_URL, skipping sitemap (normal on your own machine)');
  process.exit(0);
}
const base = `https://${host.replace(/^https?:\/\//, '').replace(/\/$/, '')}`;
const urls = [];
for (const file of await readdir(out, { recursive: true })) {
  if (!file.endsWith('index.html')) continue;
  const path = relative(out, join(out, dirname(file))).split(sep).join('/');
  const url = `${base}/${path}`;
  const html = await readFile(join(out, file), 'utf8');
  if (!html.includes('content="noindex"')) urls.push(url);
  await writeFile(join(out, file), html.replace('</head>',
    `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${base}/images/hero.jpg"></head>`));
}
await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.sort().map((u) => `<url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`);
await writeFile(join(out, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
console.log(`seo: ${urls.length} pages in sitemap for ${base}`);
