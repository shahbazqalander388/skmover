// ============================================================
// SK Movers – Per-page JSON-LD Schema builders
// ============================================================
import {
  BASE_URL, SITE_NAME, BUSINESS_LD, PAGES, buildUrl,
} from './seoConfig.js';

// ── Shared breadcrumb helper ─────────────────────────────────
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

const homeCrumb = { name: 'Home', url: buildUrl('/') };

// ── Home ─────────────────────────────────────────────────────
export const homeSchemas = () => {
  return [
    // MovingCompany Schema
    {
      '@context': 'https://schema.org',
      '@type': 'MovingCompany',
      name: 'SK Movers',
      alternateName: 'شركة اس كي لنقل العفش بالرياض',
      url: 'https://www.skmovers.business',
      logo: 'https://www.skmovers.business/logo.png',
      image: 'https://www.skmovers.business/hero-moving.jpg',
      telephone: '+966547469226',
      email: 'skmovers41@gmail.com',
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'King Fahd Road',
        addressLocality: 'Riyadh',
        addressRegion: 'Riyadh Province',
        addressCountry: 'SA',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 24.7136,
        longitude: 46.6753,
      },
      areaServed: [
        { '@type': 'City', name: 'Riyadh' },
        { '@type': 'AdministrativeArea', name: 'Riyadh Province' },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
      ],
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
      url: `${BASE_URL}/`,
      publisher: { '@id': `${BASE_URL}/#business` },
      inLanguage: ['en', 'ar', 'ur'],
    },
  ];
};

// ── Hyper-Local District Schemas ────────────────────────────
export const districtSchemas = (district) => {
  if (!district) return [];
  const districtUrl = `${BASE_URL}/riyadh/${district.slug}`;

  return [
    // Branch MovingCompany Schema
    {
      '@context': 'https://schema.org',
      '@type': 'MovingCompany',
      name: `SK Movers - ${district.nameEn} Branch`,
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
        url: 'https://www.skmovers.business',
      },
    },
    // BreadcrumbList Schema
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.skmovers.business',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Riyadh',
          item: 'https://www.skmovers.business#service-areas',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: district.nameEn,
          item: districtUrl,
        },
      ],
    },
  ];
};

// ── About ────────────────────────────────────────────────────
export const aboutSchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': buildUrl('/about'),
    name: PAGES.about.title,
    description: PAGES.about.description,
    url: buildUrl('/about'),
    mainEntity: { '@id': `${BASE_URL}/#business` },
  },
  BUSINESS_LD,
  breadcrumb([homeCrumb, { name: 'About Us', url: buildUrl('/about') }]),
];

// ── Services ─────────────────────────────────────────────────
export const servicesSchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    provider: { '@id': `${BASE_URL}/#business` },
    serviceType: BUSINESS_LD.serviceType,
    areaServed: BUSINESS_LD.areaServed,
    name: 'Professional Moving & Packing Services',
    description: PAGES.services.description,
    url: buildUrl('/services'),
    offers: {
      '@type': 'Offer',
      priceCurrency: 'SAR',
      availability: 'https://schema.org/InStock',
    },
  },
  BUSINESS_LD,
  breadcrumb([homeCrumb, { name: 'Services', url: buildUrl('/services') }]),
];

// ── Process ──────────────────────────────────────────────────
export const processSchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': buildUrl('/process'),
    name: PAGES.process.title,
    description: PAGES.process.description,
    url: buildUrl('/process'),
    mainEntity: { '@id': `${BASE_URL}/#business` },
  },
  BUSINESS_LD,
  breadcrumb([homeCrumb, { name: 'How It Works', url: buildUrl('/process') }]),
];

// ── Service Areas ────────────────────────────────────────────
export const serviceAreasSchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': buildUrl('/service-areas'),
    name: PAGES.serviceAreas.title,
    description: PAGES.serviceAreas.description,
    url: buildUrl('/service-areas'),
    mainEntity: { '@id': `${BASE_URL}/#business` },
  },
  BUSINESS_LD,
  breadcrumb([homeCrumb, { name: 'Service Areas', url: buildUrl('/service-areas') }]),
];

// ── Gallery ──────────────────────────────────────────────────
export const gallerySchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name: 'SK Movers – Moving Gallery',
    description: PAGES.gallery.description,
    url: buildUrl('/gallery'),
    publisher: { '@id': `${BASE_URL}/#business` },
  },
  BUSINESS_LD,
  breadcrumb([homeCrumb, { name: 'Gallery', url: buildUrl('/gallery') }]),
];

// ── Why Choose Us ────────────────────────────────────────────
export const whyChooseUsSchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': buildUrl('/why-choose-us'),
    name: PAGES.whyChooseUs.title,
    description: PAGES.whyChooseUs.description,
    url: buildUrl('/why-choose-us'),
    mainEntity: { '@id': `${BASE_URL}/#business` },
  },
  BUSINESS_LD,
  breadcrumb([homeCrumb, { name: 'Why Choose Us', url: buildUrl('/why-choose-us') }]),
];

// ── Testimonials ─────────────────────────────────────────────
export const testimonialsSchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': buildUrl('/testimonials'),
    name: PAGES.testimonials.title,
    description: PAGES.testimonials.description,
    url: buildUrl('/testimonials'),
    mainEntity: { '@id': `${BASE_URL}/#business` },
  },
  BUSINESS_LD,
  breadcrumb([homeCrumb, { name: 'Testimonials', url: buildUrl('/testimonials') }]),
];

// ── FAQ ──────────────────────────────────────────────────────
export const faqSchemas = (faqItems = []) => {
  const schemas = [
    BUSINESS_LD,
    breadcrumb([homeCrumb, { name: 'FAQ', url: buildUrl('/faq') }]),
  ];

  if (faqItems.length > 0) {
    schemas.unshift({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': buildUrl('/faq'),
      name: PAGES.faq.title,
      url: buildUrl('/faq'),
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
export const contactSchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': buildUrl('/contact'),
    name: PAGES.contact.title,
    description: PAGES.contact.description,
    url: buildUrl('/contact'),
    mainEntity: { '@id': `${BASE_URL}/#business` },
  },
  BUSINESS_LD,
  breadcrumb([homeCrumb, { name: 'Contact', url: buildUrl('/contact') }]),
];

// ── 404 ──────────────────────────────────────────────────────
export const notFoundSchemas = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: '404 – Page Not Found | SK Movers',
    description: 'The page you are looking for does not exist.',
    url: BASE_URL,
  },
];
