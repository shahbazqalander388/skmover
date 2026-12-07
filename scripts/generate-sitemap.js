import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { RIYADH_DISTRICTS } from '../src/data/riyadhDistricts.js';
import { SERVICES_DATA } from '../src/data/servicesData.js';
import {
  BASE_URL,
  SUPPORTED_LANGS,
  buildLocalizedPath,
  getCanonicalAndAlternates,
} from '../src/utils/i18nRouting.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const TODAY = new Date().toISOString().split('T')[0];

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  { path: '/process', priority: '0.8', changefreq: 'monthly' },
  { path: '/service-areas', priority: '0.8', changefreq: 'monthly' },
  { path: '/why-choose-us', priority: '0.8', changefreq: 'monthly' },
  { path: '/gallery', priority: '0.7', changefreq: 'monthly' },
  { path: '/testimonials', priority: '0.8', changefreq: 'monthly' },
  { path: '/faq', priority: '0.8', changefreq: 'monthly' },
  { path: '/contact', priority: '0.8', changefreq: 'monthly' },
  { path: '/reviews', priority: '0.9', changefreq: 'weekly' },
];

const serviceRoutes = SERVICES_DATA.map((service) => ({
  path: `/services/${service.slug}`,
  priority: '0.9',
  changefreq: 'monthly',
}));

const districtRoutes = RIYADH_DISTRICTS.map((district) => ({
  path: `/riyadh/${district.slug}`,
  priority: '0.9',
  changefreq: 'weekly',
}));

const allBaseRoutes = [...staticRoutes, ...serviceRoutes, ...districtRoutes];

function generateSitemap() {
  const urls = [];

  for (const route of allBaseRoutes) {
    for (const lang of SUPPORTED_LANGS) {
      const localizedPath = buildLocalizedPath(route.path, lang);
      const { canonicalUrl, alternates } = getCanonicalAndAlternates(localizedPath, BASE_URL);

      urls.push(`  <url>
    <loc>${canonicalUrl}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${alternates.en}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${alternates.ar}" />
    <xhtml:link rel="alternate" hreflang="ur" href="${alternates.ur}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${alternates.xDefault}" />
  </url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  const publicOutput = path.resolve(__dirname, '../public/sitemap.xml');
  fs.writeFileSync(publicOutput, xml, 'utf8');

  const distDir = path.resolve(__dirname, '../dist');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');
  }

  console.log(`✅ Sitemap successfully generated with ${urls.length} URLs at: ${publicOutput}`);
}

generateSitemap();
