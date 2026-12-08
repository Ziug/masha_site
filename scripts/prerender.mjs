import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(scriptDir, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const ssrDir = path.join(rootDir, '.ssr-tmp');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function replaceMetaByName(html, name, content) {
  const regex = new RegExp(`<meta\\s+[^>]*name="${name}"[^>]*\\/?>`, 'i');
  return html.replace(regex, `<meta name="${name}" content="${escapeHtmlAttr(content)}" />`);
}

function replaceMetaByProperty(html, property, content) {
  const regex = new RegExp(`<meta\\s+[^>]*property="${property}"[^>]*\\/?>`, 'i');
  return html.replace(
    regex,
    `<meta property="${property}" content="${escapeHtmlAttr(content)}" />`
  );
}

const CANONICAL_PREFIX = 'https://mashkettattoo.ru/';

function assertValidCanonical(route) {
  if (
    typeof route.canonical !== 'string' ||
    !route.canonical.startsWith(CANONICAL_PREFIX) ||
    !route.canonical.endsWith('/')
  ) {
    throw new Error(
      `Invalid canonical URL for route "${route.id}" (${route.path}): "${route.canonical}"`
    );
  }
}

function applyRouteHead(template, route) {
  assertValidCanonical(route);
  let html = template;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(route.title)}</title>`
  );

  html = replaceMetaByName(html, 'description', route.description);

  const canonicalTag = `<link rel="canonical" href="${escapeHtmlAttr(route.canonical)}" />`;
  const canonicalRegex = /<link\s+[^>]*rel="canonical"[^>]*\/?>/i;
  if (!canonicalRegex.test(html)) {
    throw new Error('Could not find <link rel="canonical" ...> placeholder in dist/index.html');
  }
  html = html.replace(canonicalRegex, canonicalTag);

  html = replaceMetaByProperty(html, 'og:url', route.canonical);
  html = replaceMetaByProperty(html, 'og:title', route.ogTitle);
  html = replaceMetaByProperty(html, 'og:description', route.ogDescription);

  html = replaceMetaByName(html, 'twitter:title', route.ogTitle);
  html = replaceMetaByName(html, 'twitter:description', route.ogDescription);

  const jsonLd = JSON.stringify(route.buildJsonLd(), null, 2);
  const safeJsonLd = jsonLd.replace(/<\/script/gi, '<\\/script');
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script type="application/ld+json">\n${safeJsonLd}\n    </script>`
  );

  return html;
}

function buildSitemapXml(routes) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const entries = routes
    .map(
      (route) => `  <url>
    <loc>${route.canonical}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function build404Html(template) {
  let html = template;
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    '<title>Страница не найдена — Машкет</title>'
  );
  html = replaceMetaByName(
    html,
    'description',
    'Страница не найдена. Перейдите на главную страницу портфолио тату-мастера Маши в Санкт-Петербурге.'
  );
  html = html.replace(
    /<link\s+[^>]*rel="canonical"[^>]*\/?>/i,
    '<meta name="robots" content="noindex, follow" />'
  );
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    ''
  );

  const notFoundMarkup = `
    <div style="min-height:100svh;display:flex;align-items:center;justify-content:center;padding:2rem;background:#131B16;color:#E8E0D2;font-family:'Golos Text',-apple-system,sans-serif;">
      <main style="max-width:34rem;width:100%;border:1px solid rgba(181,149,99,0.28);background:#231B16;padding:2.5rem 2rem;text-align:center;">
        <p style="margin:0;font-size:0.75rem;letter-spacing:0.14em;text-transform:uppercase;color:#B59563;">404</p>
        <h1 style="margin:0.75rem 0 1rem;font-family:'Viaoda Libre',Georgia,serif;font-weight:400;font-size:2.25rem;line-height:1.1;color:#E8E0D2;">Страница не найдена</h1>
        <p style="margin:0 0 2rem;font-size:0.9375rem;line-height:1.6;color:#B8B0A1;">Возможно, ссылка устарела или адрес введён с опечаткой.</p>
        <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.75rem;">
          <a href="/" style="display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 1.5rem;background:#E8E0D2;color:#131B16;text-decoration:none;font-size:0.75rem;font-weight:500;letter-spacing:0.12em;text-transform:uppercase;">На главную</a>
          <a href="/works/" style="display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 1.5rem;border:1px solid rgba(181,149,99,0.45);color:#E8E0D2;text-decoration:none;font-size:0.75rem;font-weight:500;letter-spacing:0.12em;text-transform:uppercase;">Работы</a>
        </div>
      </main>
    </div>
  `.trim();

  // Strip the SPA module script on 404 so it stays a clean static 404 page
  html = html.replace(/<script\s+type="module"[^>]*><\/script>/i, '');
  html = html.replace('<div id="root"></div>', `<div id="root">${notFoundMarkup}</div>`);
  return html;
}

try {
  const entryPath = path.join(ssrDir, 'entry-server.js');
  const { render, ROUTES } = await import(pathToFileURL(entryPath).href);

  const indexPath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(indexPath, 'utf-8');
  const marker = '<div id="root"></div>';

  if (!template.includes(marker)) {
    throw new Error('Could not find <div id="root"></div> in dist/index.html');
  }

  for (const route of ROUTES) {
    const appHtml = render(route.path);
    const withHead = applyRouteHead(template, route);
    const prerendered = withHead.replace(marker, `<div id="root">${appHtml}</div>`);

    const outPath =
      route.path === '/'
        ? indexPath
        : path.join(distDir, route.path.replace(/^\/|\/$/g, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, prerendered, 'utf-8');
    console.log(
      `Prerendered ${path.relative(rootDir, outPath)} (${appHtml.length} bytes HTML)`
    );
  }

  const sitemapXml = buildSitemapXml(ROUTES);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`Generated sitemap.xml (${ROUTES.length} routes) in dist/ and public/`);

  const notFoundHtml = build404Html(template);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
  console.log('Generated dist/404.html');
} finally {
  fs.rmSync(ssrDir, { recursive: true, force: true });
}
