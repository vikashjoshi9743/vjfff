import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToReadableStream } from 'react-dom/server';
import { createServer } from 'vite';
import type { SEOMeta } from '../src/utils/seo';

const DIST_DIR = path.resolve(import.meta.dirname, '..', 'dist');
const PUBLIC_DIR = path.resolve(import.meta.dirname, '..', 'public');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function renderAppHtml(
  AppComponent: React.ComponentType<{ initialPath?: string }>,
  routePath: string
): Promise<string> {
  const stream = await renderToReadableStream(
    React.createElement(AppComponent, { initialPath: routePath })
  );
  await stream.allReady;
  return await new Response(stream).text();
}

function buildAssetMap(): Map<string, string> {
  const assetsDir = path.join(DIST_DIR, 'assets');
  const srcImagesDir = path.resolve(import.meta.dirname, '..', 'src', 'assets', 'images');
  const map = new Map<string, string>();
  if (!fs.existsSync(assetsDir)) return map;

  const srcFilenames = fs.existsSync(srcImagesDir)
    ? fs.readdirSync(srcImagesDir).sort((a, b) => b.length - a.length)
    : [];

  for (const file of fs.readdirSync(assetsDir)) {
    const ext = path.extname(file);
    if (!/\.(jpg|jpeg|png|webp|avif|svg)$/i.test(ext)) continue;

    // Match against actual source image filenames first so hashes containing '-' never break mapping
    const matchedSrc = srcFilenames.find((srcName) => {
      const srcExt = path.extname(srcName);
      const srcBase = path.basename(srcName, srcExt);
      return (
        srcExt.toLowerCase() === ext.toLowerCase() &&
        file.startsWith(`${srcBase}-`) &&
        file.endsWith(ext)
      );
    });

    if (matchedSrc) {
      map.set(matchedSrc, `/assets/${file}`);
      continue;
    }

    // Fallback: Vite's 8-character content hash pattern
    const match = file.match(/^(.+)-[A-Za-z0-9_-]{8}\.(jpg|jpeg|png|webp|avif|svg)$/i);
    if (match) {
      map.set(`${match[1]}.${match[2]}`, `/assets/${file}`);
    }
  }
  return map;
}

function rewriteAssetPaths(str: string, assetMap: Map<string, string>): string {
  return str.replace(/\/src\/assets\/images\/([^"'()\s>\\]+)/g, (full, filename) => {
    return assetMap.get(filename) || full;
  });
}

function toAbsoluteAssetUrl(url: string, baseUrl: string, assetMap: Map<string, string>): string {
  const rewritten = rewriteAssetPaths(url, assetMap);
  if (rewritten.startsWith('http://') || rewritten.startsWith('https://')) {
    return rewritten;
  }
  return `${baseUrl}${rewritten.startsWith('/') ? '' : '/'}${rewritten}`;
}

function stripExcessiveImagePreloads(html: string): string {
  // React 19 renderToReadableStream hoists <link rel="preload" as="image"> for every rendered <img>,
  // including below-the-fold lazy images. Remove them so loading="lazy" works properly on mobile.
  return html.replace(
    /<link\s+rel="preload"\s+as="image"[^>]*\/?>/gi,
    ''
  );
}

function injectMetadata(
  html: string,
  meta: SEOMeta,
  appHtml: string,
  baseUrl: string,
  assetMap: Map<string, string>
): string {
  const robotsContent = meta.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const absoluteOgImage = meta.ogImage
    ? toAbsoluteAssetUrl(meta.ogImage, baseUrl, assetMap)
    : undefined;

  let out = stripExcessiveImagePreloads(html);

  // Title
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);
  // Description
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`
  );
  // Robots
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${robotsContent}" />`
  );
  // Canonical
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(meta.canonicalUrl)}" />`
  );
  // Open Graph
  out = out.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${meta.ogType || 'website'}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(meta.canonicalUrl)}" />`
  );
  if (absoluteOgImage) {
    out = out.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeHtml(absoluteOgImage)}" />`
    );
  }
  // Twitter
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
  );
  if (absoluteOgImage) {
    out = out.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeHtml(absoluteOgImage)}" />`
    );
  }
  // JSON-LD (rewrite any /src/assets/images/... inside image fields to absolute URLs)
  if (meta.structuredData) {
    const rawJson = JSON.stringify(meta.structuredData);
    const rewrittenJson = rewriteAssetPaths(rawJson, assetMap).replace(
      /"image":"(\/assets\/[^"]+)"/g,
      `"image":"${baseUrl}$1"`
    );
    out = out.replace(
      /<script\s+type="application\/ld\+json"\s+id="structured-data-jsonld">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" id="structured-data-jsonld">${rewrittenJson}</script>`
    );
  }

  // Inject real rendered React HTML inside #root
  out = out.replace(
    /<div\s+id="root"[^>]*><\/div>/i,
    `<div id="root" class="w-full min-h-screen">${appHtml}</div>`
  );
  // Strip React 19 hoisted image preloads (injected inside appHtml by renderToReadableStream)
  out = stripExcessiveImagePreloads(out);
  return out;
}

function writeRouteHtml(routePath: string, html: string): void {
  if (routePath === '/') {
    fs.writeFileSync(path.join(DIST_DIR, 'index.html'), html, 'utf-8');
    return;
  }
  if (routePath === '/404') {
    fs.writeFileSync(path.join(DIST_DIR, '404.html'), html, 'utf-8');
    return;
  }
  const clean = routePath.replace(/^\/+|\/+$/g, '');
  const targetDir = path.join(DIST_DIR, clean);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
}

const ALIAS_SERVICE_SLUGS = new Set(['promotion', 'kundli-matching']);

async function run(): Promise<void> {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Template not found at ${TEMPLATE_PATH}. Run vite build first.`);
  }
  const template = fs.readFileSync(TEMPLATE_PATH, 'utf-8');
  const assetMap = buildAssetMap();

  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const seoMod = await vite.ssrLoadModule('/src/utils/seo.ts');
    const servicesMod = await vite.ssrLoadModule('/src/data/serviceDetailsData.ts');
    const blogMod = await vite.ssrLoadModule('/src/data/blogData.ts');
    const appMod = await vite.ssrLoadModule('/src/App.tsx');

    const { BASE_URL, STATIC_ROUTE_METADATA, getServiceDetailSEO, getBlogDetailSEO } = seoMod;
    const { SERVICE_DETAILS_MAP } = servicesMod;
    const { BLOG_POSTS_MAP } = blogMod;
    const AppComponent = appMod.default;

  const staticRouteMap: Array<{ key: string; path: string; h1: string; priority: string; changefreq: string }> = [
    { key: 'home', path: '/', h1: 'आपकी जन्म कुंडली, आपकी कहानी', priority: '1.0', changefreq: 'daily' },    { key: 'about', path: '/about', h1: 'पंडित सरवन जी — हरिद्वार', priority: '0.9', changefreq: 'monthly' },
    { key: 'services', path: '/services', h1: 'ज्योतिषीय परामर्श सेवाएँ', priority: '0.9', changefreq: 'weekly' },
    { key: 'kundli', path: '/kundli', h1: 'कुंडली विश्लेषण एवं 36 गुण मिलान', priority: '0.9', changefreq: 'weekly' },
    { key: 'rashifal', path: '/rashifal', h1: 'वैदिक राशिफल 2026', priority: '0.9', changefreq: 'daily' },
    { key: 'consultation', path: '/consultation', h1: 'परामर्श शुरू करें', priority: '0.9', changefreq: 'weekly' },
    { key: 'blog', path: '/blog', h1: 'वैदिक ज्योतिष एवं वास्तु ब्लॉग', priority: '0.8', changefreq: 'daily' },
    { key: 'testimonials', path: '/testimonials', h1: 'जातक अनुभव एवं समीक्षाएं', priority: '0.8', changefreq: 'weekly' },
    { key: 'contact', path: '/contact', h1: 'पंडित सरवन जी से संपर्क करें', priority: '0.8', changefreq: 'monthly' },
    { key: 'privacy', path: '/privacy', h1: 'Privacy Policy — Love Astro Guide', priority: '0.3', changefreq: 'yearly' },
    { key: 'terms', path: '/terms', h1: 'Terms of Service — Love Astro Guide', priority: '0.3', changefreq: 'yearly' },
    { key: 'consultation-success', path: '/consultation-success', h1: 'Consultation Confirmation', priority: '0.0', changefreq: 'yearly' },
    { key: 'not-found', path: '/404', h1: 'Page Not Found (404)', priority: '0.0', changefreq: 'yearly' },
  ];

  const sitemapEntries: Array<{ loc: string; changefreq: string; priority: string }> = [];
  let prerenderedCount = 0;

  // 1. Static routes
  for (const r of staticRouteMap) {
    const meta = STATIC_ROUTE_METADATA[r.key];
    if (!meta) continue;
    const appHtml = rewriteAssetPaths(await renderAppHtml(AppComponent, r.path), assetMap);
    const html = injectMetadata(template, meta, appHtml, BASE_URL, assetMap);
    writeRouteHtml(r.path, html);
    prerenderedCount++;
    if (!meta.noindex) {
      sitemapEntries.push({ loc: `${BASE_URL}${r.path}`, changefreq: r.changefreq, priority: r.priority });
    }
  }

  // 2. Service detail routes (exclude duplicate alias slugs from sitemap & prerender)
  const serviceSlugs = Object.keys(SERVICE_DETAILS_MAP);
  for (const slug of serviceSlugs) {
    if (ALIAS_SERVICE_SLUGS.has(slug)) continue;
    const meta = getServiceDetailSEO(slug);
    const routePath = `/services/${slug}`;
    const appHtml = rewriteAssetPaths(await renderAppHtml(AppComponent, routePath), assetMap);
    const html = injectMetadata(template, meta, appHtml, BASE_URL, assetMap);
    writeRouteHtml(routePath, html);
    prerenderedCount++;
    if (!meta.noindex) {
      sitemapEntries.push({ loc: `${BASE_URL}${routePath}`, changefreq: 'weekly', priority: '0.8' });
    }
  }

  // 3. Blog detail routes
  const blogSlugs = Object.keys(BLOG_POSTS_MAP);
  for (const slug of blogSlugs) {
    const meta = getBlogDetailSEO(slug);
    const routePath = `/blog/${slug}`;
    const appHtml = rewriteAssetPaths(await renderAppHtml(AppComponent, routePath), assetMap);
    const html = injectMetadata(template, meta, appHtml, BASE_URL, assetMap);
    writeRouteHtml(routePath, html);
    prerenderedCount++;
    if (!meta.noindex) {
      sitemapEntries.push({ loc: `${BASE_URL}${routePath}`, changefreq: 'monthly', priority: '0.7' });
    }
  }

  // 4. Generate sitemap.xml in both dist/ and public/
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries
    .map(
      (e) =>
        `  <url>\n    <loc>${e.loc}</loc>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    )
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf-8');

  console.log(`Prerendered ${prerenderedCount} routes and generated sitemap.xml with ${sitemapEntries.length} indexable URLs.`);
  } finally {
    await vite.close();
  }
}

run();
