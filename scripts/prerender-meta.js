/**
 * scripts/prerender-meta.js
 * Zero-headless-browser static SEO HTML pre-renderer for Vercel & social crawlers.
 *
 * Reads dist/index.html after `vite build` and writes route-specific HTML files
 * with localized <html lang dir>, <title>, meta description/keywords, canonical URL,
 * hreflang links, Open Graph, Twitter Card tags, and JSON-LD structured data.
 */

import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';
import {
  BASE_URL,
  SITE_NAME,
  OG_IMAGE_META,
  getPageSeo,
} from '../src/seo/seoConfig.js';
import {
  homeSchemas,
  aboutSchemas,
  servicesSchemas,
  serviceDetailSchemas,
  processSchemas,
  serviceAreasSchemas,
  gallerySchemas,
  whyChooseUsSchemas,
  testimonialsSchemas,
  faqSchemas,
  contactSchemas,
  reviewsSchemas,
  districtSchemas,
} from '../src/seo/schemas.js';
import { SERVICES_DATA, getServiceSeo } from '../src/data/servicesData.js';
import { RIYADH_DISTRICTS } from '../src/data/riyadhDistricts.js';
import {
  SUPPORTED_LANGS,
  buildLocalizedPath,
  getCanonicalAndAlternates,
} from '../src/utils/i18nRouting.js';
import en from '../src/i18n/en.js';
import ar from '../src/i18n/ar.js';
import ur from '../src/i18n/ur.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');

const translationsByLang = { en, ar, ur };

const OG_LOCALES = {
  en: { primary: 'en_US', alternates: ['ar_SA', 'ur_PK'] },
  ar: { primary: 'ar_SA', alternates: ['en_US', 'ur_PK'] },
  ur: { primary: 'ur_PK', alternates: ['en_US', 'ar_SA'] },
};

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function serializeJsonLd(schema) {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

function stripFallbackSeoTags(html) {
  return html
    .replace(/<!--\s*Primary SEO\s*-->/gi, '')
    .replace(/<!--\s*Canonical\s*-->/gi, '')
    .replace(/<!--\s*Hreflang\s*-->/gi, '')
    .replace(/<!--\s*Open Graph\s*-->/gi, '')
    .replace(/<!--\s*Twitter Cards\s*-->/gi, '')
    .replace(/<!--\s*Global Homepage JSON-LD Schema:[^>]*-->/gi, '')
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\s+[^>]*name=["'](?:description|keywords|robots)["'][^>]*\/?>/gi, '')
    .replace(/<meta\s+[^>]*property=["']og:[^"']+["'][^>]*\/?>/gi, '')
    .replace(/<meta\s+[^>]*name=["']twitter:[^"']+["'][^>]*\/?>/gi, '')
    .replace(/<link\s+[^>]*rel=["'](?:canonical|alternate)["'][^>]*\/?>/gi, '')
    .replace(/<script\s+[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi, '');
}

function buildHeadTags({
  routePath,
  lang,
  title,
  description,
  keywords,
  schemas = [],
  noIndex = false,
}) {
  const { canonicalUrl, alternates } = getCanonicalAndAlternates(routePath, BASE_URL);
  const locales = OG_LOCALES[lang] || OG_LOCALES.en;
  const robots = noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const lines = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  ];

  if (keywords) {
    lines.push(`<meta name="keywords" content="${escapeHtml(keywords)}" />`);
  }

  lines.push(`<meta name="robots" content="${robots}" />`);

  if (!noIndex) {
    lines.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
    lines.push(`<link rel="alternate" hreflang="en" href="${escapeHtml(alternates.en)}" />`);
    lines.push(`<link rel="alternate" hreflang="ar" href="${escapeHtml(alternates.ar)}" />`);
    lines.push(`<link rel="alternate" hreflang="ur" href="${escapeHtml(alternates.ur)}" />`);
    lines.push(`<link rel="alternate" hreflang="x-default" href="${escapeHtml(alternates.xDefault)}" />`);
    lines.push(`<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />`);
    lines.push(`<meta property="og:type" content="website" />`);
    lines.push(`<meta property="og:title" content="${escapeHtml(title)}" />`);
    lines.push(`<meta property="og:description" content="${escapeHtml(description)}" />`);
    lines.push(`<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`);
    lines.push(`<meta property="og:image" content="${escapeHtml(OG_IMAGE_META.url)}" />`);
    lines.push(`<meta property="og:image:width" content="${escapeHtml(OG_IMAGE_META.width)}" />`);
    lines.push(`<meta property="og:image:height" content="${escapeHtml(OG_IMAGE_META.height)}" />`);
    lines.push(`<meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_META.alt)}" />`);
    lines.push(`<meta property="og:locale" content="${locales.primary}" />`);
    for (const altLocale of locales.alternates) {
      lines.push(`<meta property="og:locale:alternate" content="${altLocale}" />`);
    }
    lines.push(`<meta name="twitter:card" content="summary_large_image" />`);
    lines.push(`<meta name="twitter:title" content="${escapeHtml(title)}" />`);
    lines.push(`<meta name="twitter:description" content="${escapeHtml(description)}" />`);
    lines.push(`<meta name="twitter:image" content="${escapeHtml(OG_IMAGE_META.url)}" />`);
    lines.push(`<meta name="twitter:image:alt" content="${escapeHtml(OG_IMAGE_META.alt)}" />`);
  }

  for (const schema of schemas) {
    lines.push(`<script type="application/ld+json">${serializeJsonLd(schema)}</script>`);
  }

  return lines.join('\n    ');
}

function renderRouteHtml(templateHtml, routeMeta) {
  const dir = routeMeta.lang === 'ar' || routeMeta.lang === 'ur' ? 'rtl' : 'ltr';
  let html = stripFallbackSeoTags(templateHtml);
  html = html.replace(/<html[^>]*>/i, () => `<html lang="${routeMeta.lang}" dir="${dir}">`);
  const headInjection = buildHeadTags(routeMeta);
  html = html.replace(/<\/head>/i, () => `    ${headInjection}\n  </head>`);
  return html;
}

function writeRouteOutputs(routePath, html) {
  if (routePath === '/') {
    const indexPath = path.join(distDir, 'index.html');
    fs.writeFileSync(indexPath, html, 'utf8');
    const buf = Buffer.from(html, 'utf8');
    fs.writeFileSync(`${indexPath}.br`, zlib.brotliCompressSync(buf));
    fs.writeFileSync(`${indexPath}.gz`, zlib.gzipSync(buf));
    return 1;
  }

  const trimmed = routePath.replace(/^\/+|\/+$/g, '');
  const dirTarget = path.join(distDir, trimmed);
  fs.mkdirSync(dirTarget, { recursive: true });
  fs.writeFileSync(path.join(dirTarget, 'index.html'), html, 'utf8');

  // Also emit extensionless .html alongside directory index so Vercel cleanUrls + trailingSlash:false
  // serves 200 OK directly without 308 redirects.
  const cleanFileTarget = path.join(distDir, `${trimmed}.html`);
  fs.mkdirSync(path.dirname(cleanFileTarget), { recursive: true });
  fs.writeFileSync(cleanFileTarget, html, 'utf8');
  return 1;
}

function buildRouteEntries() {
  const entries = [];

  const staticBuilders = [
    { path: '/', pageKey: 'home', getSchemas: (lang) => homeSchemas(null, lang) },
    { path: '/home', pageKey: 'home', getSchemas: (lang) => homeSchemas(null, lang) },
    { path: '/about', pageKey: 'about', getSchemas: (lang) => aboutSchemas(lang) },
    { path: '/services', pageKey: 'services', getSchemas: (lang) => servicesSchemas(lang) },
    { path: '/process', pageKey: 'process', getSchemas: (lang) => processSchemas(lang) },
    { path: '/service-areas', pageKey: 'serviceAreas', getSchemas: (lang) => serviceAreasSchemas(lang) },
    { path: '/why-choose-us', pageKey: 'whyChooseUs', getSchemas: (lang) => whyChooseUsSchemas(lang) },
    { path: '/gallery', pageKey: 'gallery', getSchemas: (lang) => gallerySchemas(lang) },
    { path: '/testimonials', pageKey: 'testimonials', getSchemas: (lang) => testimonialsSchemas(lang) },
    {
      path: '/faq',
      pageKey: 'faq',
      getSchemas: (lang) => faqSchemas(translationsByLang[lang]?.faq?.items || [], lang),
    },
    { path: '/contact', pageKey: 'contact', getSchemas: (lang) => contactSchemas(lang) },
    { path: '/reviews', pageKey: 'reviews', getSchemas: (lang) => reviewsSchemas(null, lang) },
  ];

  for (const lang of SUPPORTED_LANGS) {
    for (const def of staticBuilders) {
      const routePath =
        def.path === '/home'
          ? lang === 'en'
            ? '/home'
            : `/${lang}/home`
          : buildLocalizedPath(def.path, lang);
      const seo = getPageSeo(def.pageKey, lang);
      entries.push({
        routePath,
        lang,
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        schemas: def.getSchemas(lang),
      });
    }

    for (const service of SERVICES_DATA) {
      const seo = getServiceSeo(service, lang);
      entries.push({
        routePath: buildLocalizedPath(`/services/${service.slug}`, lang),
        lang,
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        schemas: serviceDetailSchemas(service, lang),
      });
    }

    for (const district of RIYADH_DISTRICTS) {
      const seo =
        lang === 'ar' && district.seo?.ar
          ? district.seo.ar
          : lang === 'ur' && district.seo?.ur
          ? district.seo.ur
          : {
              title: district.metaTitle,
              description: district.metaDesc,
              keywords: `movers in ${district.nameEn} riyadh, نقل عفش ${district.nameAr}, شركة نقل اثاث ${district.nameAr}, house shifting ${district.nameEn}`,
            };

      entries.push({
        routePath: buildLocalizedPath(`/riyadh/${district.slug}`, lang),
        lang,
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
        schemas: districtSchemas(district, lang),
      });
    }
  }

  // Isolated noindex admin routes
  entries.push(
    {
      routePath: '/admin',
      lang: 'en',
      title: 'Admin Panel | SK Movers',
      description: 'SK Movers review moderation panel.',
      schemas: [],
      noIndex: true,
    },
    {
      routePath: '/admin/login',
      lang: 'en',
      title: 'Admin Login | SK Movers',
      description: 'SK Movers admin login.',
      schemas: [],
      noIndex: true,
    }
  );

  return entries;
}

function main() {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`dist/index.html not found at ${indexHtmlPath}. Run vite build first.`);
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  const routes = buildRouteEntries();
  let count = 0;

  for (const routeMeta of routes) {
    const rendered = renderRouteHtml(templateHtml, routeMeta);
    count += writeRouteOutputs(routeMeta.routePath, rendered);
  }

  console.log(`✅ Pre-rendered static SEO metadata for ${count} routes into ${distDir}`);
}

main();
