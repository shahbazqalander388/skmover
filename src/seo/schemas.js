// ============================================================
// SK Movers – Per-page JSON-LD Schema builders (EN / AR / UR)
// ============================================================
import {
  BASE_URL,
  SITE_NAME,
  BUSINESS_LD,
  PAGES,
  DEFAULT_AGGREGATE_RATING,
  buildUrl,
  getPageSeo,
} from './seoConfig.js';
import { buildLocalizedPath } from '../utils/i18nRouting.js';
import { getServiceSeo } from '../data/servicesData.js';

// ── Shared helpers ───────────────────────────────────────────
const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: item.url,
  })),
});

const getHomeCrumb = (lang = 'en') => ({
  name: lang === 'ar' ? 'الرئيسية' : lang === 'ur' ? 'ہوم' : 'Home',
  url: buildUrl(buildLocalizedPath('/', lang)),
});

export function buildAggregateRating(summary) {
  const numericRating = Number(summary?.ratingValue);
  const numericCount = Number(summary?.reviewCount);

  return {
    '@type': 'AggregateRating',
    ratingValue:
      Number.isFinite(numericRating) && numericRating > 0
        ? numericRating.toFixed(1)
        : DEFAULT_AGGREGATE_RATING.ratingValue,
    reviewCount:
      Number.isFinite(numericCount) && numericCount > 0
        ? String(Math.round(numericCount))
        : DEFAULT_AGGREGATE_RATING.reviewCount,
    bestRating: '5',
    worstRating: '1',
  };
}

// ── Home ─────────────────────────────────────────────────────
export const homeSchemas = (ratingSummary = null, lang = 'en') => {
  const homeUrl = buildUrl(buildLocalizedPath('/', lang));

  return [
    // MovingCompany Schema with AggregateRating
    {
      ...BUSINESS_LD,
      url: homeUrl,
      aggregateRating: buildAggregateRating(ratingSummary),
    },
    // Bilingual FAQPage Schema
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What moving services does SK Movers offer in Riyadh?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'SK Movers offers residential house shifting, office moves, furniture disassembly and reassembly, packing, unpacking, and safe transport across all Riyadh districts.',
          },
        },
        {
          '@type': 'Question',
          name: 'كيف يمكنني حجز خدمة نقل العفش مع اس كي موفرز بالرياض؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'يمكنك التواصل معنا مباشرة عبر الاتصال أو الواتساب على الرقم 9226 746 54 966+ للحصول على معاينة مجانية وعرض سعر فوري ومناسب.',
          },
        },
        {
          '@type': 'Question',
          name: 'Do you provide packing boxes and materials in Riyadh?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes, we supply heavy-duty corrugated cartons, bubble wrap, stretch film, and furniture blankets to ensure total protection during the move.',
          },
        },
      ],
    },
    // WebSite Schema
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${BASE_URL}/#website`,
      name: SITE_NAME,
      url: homeUrl,
      publisher: { '@id': `${BASE_URL}/#business` },
      inLanguage: ['en', 'ar', 'ur'],
    },
  ];
};

// ── Reviews Page ─────────────────────────────────────────────
export const reviewsSchemas = (ratingSummary = null, lang = 'en') => {
  const seo = getPageSeo('reviews', lang);
  const reviewsUrl = buildUrl(buildLocalizedPath('/reviews', lang));

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': reviewsUrl,
      name: seo.title,
      description: seo.description,
      url: reviewsUrl,
      mainEntity: { '@id': `${BASE_URL}/#business` },
    },
    {
      ...BUSINESS_LD,
      url: reviewsUrl,
      aggregateRating: buildAggregateRating(ratingSummary),
    },
    breadcrumb([
      getHomeCrumb(lang),
      {
        name: lang === 'ar' ? 'التقييمات' : lang === 'ur' ? 'ریویوز' : 'Reviews',
        url: reviewsUrl,
      },
    ]),
  ];
};

// ── Service Detail Page ──────────────────────────────────────
export const serviceDetailSchemas = (service, lang = 'en') => {
  if (!service) return [];
  const serviceUrl = buildUrl(buildLocalizedPath(`/services/${service.slug}`, lang));
  const servicesHubUrl = buildUrl(buildLocalizedPath('/services', lang));
  const seo = getServiceSeo(service, lang);
  const content = service.content[lang] || service.content.en;
  const shortName = service.shortName[lang] || service.shortName.en;

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${serviceUrl}#service`,
      name: content.h1,
      serviceType: shortName,
      description: seo.description,
      url: serviceUrl,
      provider: { '@id': `${BASE_URL}/#business` },
      areaServed: BUSINESS_LD.areaServed,
      offers: {
        '@type': 'Offer',
        priceCurrency: 'SAR',
        availability: 'https://schema.org/InStock',
      },
    },
    BUSINESS_LD,
    breadcrumb([
      getHomeCrumb(lang),
      {
        name: lang === 'ar' ? 'الخدمات' : lang === 'ur' ? 'سروسز' : 'Services',
        url: servicesHubUrl,
      },
      { name: shortName, url: serviceUrl },
    ]),
  ];

  if (Array.isArray(content.faqs) && content.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${serviceUrl}#faq`,
      url: serviceUrl,
      mainEntity: content.faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }

  return schemas;
};

// ── Hyper-Local District Schemas ────────────────────────────
export const districtSchemas = (district, lang = 'en') => {
  if (!district) return [];
  const districtUrl = buildUrl(buildLocalizedPath(`/riyadh/${district.slug}`, lang));
  const areasUrl = buildUrl(buildLocalizedPath('/service-areas', lang));

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'MovingCompany',
      name: `SK Movers - ${district.nameEn} Branch`,
      alternateName: `اس كي موفرز - ${district.nameAr}`,
      url: districtUrl,
      telephone: '+966547469226',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: district.nameEn,
        addressLocality: 'Riyadh',
        addressRegion: 'Riyadh Province',
        addressCountry: 'SA',
        postalCode: district.postalCode || '11564',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: district.geo?.lat || 24.7136,
        longitude: district.geo?.lng || 46.6753,
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: `${district.nameEn}, Riyadh`,
        containedInPlace: {
          '@type': 'City',
          name: 'Riyadh',
        },
      },
      parentOrganization: {
        '@type': 'MovingCompany',
        name: 'SK Movers',
        url: BASE_URL,
      },
    },
    breadcrumb([
      getHomeCrumb(lang),
      {
        name: lang === 'ar' ? 'أحياء الرياض' : lang === 'ur' ? 'ریاض' : 'Riyadh',
        url: areasUrl,
      },
      {
        name: lang === 'ar' ? district.nameAr : district.nameEn,
        url: districtUrl,
      },
    ]),
  ];

  return schemas;
};

// ── About ────────────────────────────────────────────────────
export const aboutSchemas = (lang = 'en') => {
  const seo = getPageSeo('about', lang);
  const url = buildUrl(buildLocalizedPath('/about', lang));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': url,
      name: seo.title,
      description: seo.description,
      url,
      mainEntity: { '@id': `${BASE_URL}/#business` },
    },
    BUSINESS_LD,
    breadcrumb([getHomeCrumb(lang), { name: 'About Us', url }]),
  ];
};

// ── Services ─────────────────────────────────────────────────
export const servicesSchemas = (lang = 'en') => {
  const seo = getPageSeo('services', lang);
  const url = buildUrl(buildLocalizedPath('/services', lang));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      provider: { '@id': `${BASE_URL}/#business` },
      serviceType: BUSINESS_LD.serviceType,
      areaServed: BUSINESS_LD.areaServed,
      name: 'Professional Moving & Packing Services',
      description: seo.description,
      url,
      offers: {
        '@type': 'Offer',
        priceCurrency: 'SAR',
        availability: 'https://schema.org/InStock',
      },
    },
    BUSINESS_LD,
    breadcrumb([getHomeCrumb(lang), { name: 'Services', url }]),
  ];
};

// ── Process ──────────────────────────────────────────────────
export const processSchemas = (lang = 'en') => {
  const seo = getPageSeo('process', lang);
  const url = buildUrl(buildLocalizedPath('/process', lang));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url,
      name: seo.title,
      description: seo.description,
      url,
      mainEntity: { '@id': `${BASE_URL}/#business` },
    },
    BUSINESS_LD,
    breadcrumb([getHomeCrumb(lang), { name: 'How It Works', url }]),
  ];
};

// ── Service Areas ────────────────────────────────────────────
export const serviceAreasSchemas = (lang = 'en') => {
  const seo = getPageSeo('serviceAreas', lang);
  const url = buildUrl(buildLocalizedPath('/service-areas', lang));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url,
      name: seo.title,
      description: seo.description,
      url,
      mainEntity: { '@id': `${BASE_URL}/#business` },
    },
    BUSINESS_LD,
    breadcrumb([getHomeCrumb(lang), { name: 'Service Areas', url }]),
  ];
};

// ── Gallery ──────────────────────────────────────────────────
export const gallerySchemas = (lang = 'en') => {
  const seo = getPageSeo('gallery', lang);
  const url = buildUrl(buildLocalizedPath('/gallery', lang));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: 'SK Movers – Moving Gallery',
      description: seo.description,
      url,
      publisher: { '@id': `${BASE_URL}/#business` },
    },
    BUSINESS_LD,
    breadcrumb([getHomeCrumb(lang), { name: 'Gallery', url }]),
  ];
};

// ── Why Choose Us ────────────────────────────────────────────
export const whyChooseUsSchemas = (lang = 'en') => {
  const seo = getPageSeo('whyChooseUs', lang);
  const url = buildUrl(buildLocalizedPath('/why-choose-us', lang));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url,
      name: seo.title,
      description: seo.description,
      url,
      mainEntity: { '@id': `${BASE_URL}/#business` },
    },
    BUSINESS_LD,
    breadcrumb([getHomeCrumb(lang), { name: 'Why Choose Us', url }]),
  ];
};

// ── Testimonials ─────────────────────────────────────────────
export const testimonialsSchemas = (lang = 'en') => {
  const seo = getPageSeo('testimonials', lang);
  const url = buildUrl(buildLocalizedPath('/testimonials', lang));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url,
      name: seo.title,
      description: seo.description,
      url,
      mainEntity: { '@id': `${BASE_URL}/#business` },
    },
    BUSINESS_LD,
    breadcrumb([getHomeCrumb(lang), { name: 'Testimonials', url }]),
  ];
};

// ── FAQ ──────────────────────────────────────────────────────
export const faqSchemas = (faqItems = [], lang = 'en') => {
  const seo = getPageSeo('faq', lang);
  const url = buildUrl(buildLocalizedPath('/faq', lang));
  const schemas = [
    BUSINESS_LD,
    breadcrumb([getHomeCrumb(lang), { name: 'FAQ', url }]),
  ];

  if (faqItems.length > 0) {
    schemas.unshift({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': url,
      name: seo.title,
      url,
      mainEntity: faqItems.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }

  return schemas;
};

// ── Contact ──────────────────────────────────────────────────
export const contactSchemas = (lang = 'en') => {
  const seo = getPageSeo('contact', lang);
  const url = buildUrl(buildLocalizedPath('/contact', lang));
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      '@id': url,
      name: seo.title,
      description: seo.description,
      url,
      mainEntity: { '@id': `${BASE_URL}/#business` },
    },
    BUSINESS_LD,
    breadcrumb([getHomeCrumb(lang), { name: 'Contact', url }]),
  ];
};

// ── 404 ──────────────────────────────────────────────────────
export const notFoundSchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: '404 – Page Not Found | SK Movers',
    description: 'The page you are looking for does not exist.',
    url: PAGES.home ? BASE_URL : BASE_URL,
  },
];
