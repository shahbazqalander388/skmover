import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { BASE_URL, SITE_NAME, OG_IMAGE_META } from './seoConfig';
import { getCanonicalAndAlternates } from '../utils/i18nRouting';

const OG_LOCALES = {
  en: { primary: 'en_US', alternates: ['ar_SA', 'ur_PK'] },
  ar: { primary: 'ar_SA', alternates: ['en_US', 'ur_PK'] },
  ur: { primary: 'ur_PK', alternates: ['en_US', 'ar_SA'] },
};

/**
 * PageSeo — drop-in SEO <head> tags for any page.
 *
 * Renders language-specific canonical URL, hreflang (en/ar/ur/x-default),
 * localized OG locale, Twitter Card, meta-description, keywords, and robots directives.
 */
const PageSeo = ({
  title,
  description,
  path,
  keywords,
  ogType = 'website',
  noIndex = false,
}) => {
  const location = useLocation();
  const targetPathname = location?.pathname || path || '/';
  const { lang, canonicalUrl, alternates } = getCanonicalAndAlternates(targetPathname, BASE_URL);
  const locales = OG_LOCALES[lang] || OG_LOCALES.en;

  const robotsContent = noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  return (
    <Helmet>
      {/* Primary */}
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content={robotsContent} />

      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={OG_IMAGE_META.url} />
      <meta property="og:image:width" content={OG_IMAGE_META.width} />
      <meta property="og:image:height" content={OG_IMAGE_META.height} />
      <meta property="og:image:alt" content={OG_IMAGE_META.alt} />
      <meta property="og:locale" content={locales.primary} />
      {locales.alternates.map((altLocale) => (
        <meta key={altLocale} property="og:locale:alternate" content={altLocale} />
      ))}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={OG_IMAGE_META.url} />
      <meta name="twitter:image:alt" content={OG_IMAGE_META.alt} />

      {/* Hreflang — distinct URLs per language */}
      <link rel="alternate" hrefLang="en" href={alternates.en} />
      <link rel="alternate" hrefLang="ar" href={alternates.ar} />
      <link rel="alternate" hrefLang="ur" href={alternates.ur} />
      <link rel="alternate" hrefLang="x-default" href={alternates.xDefault} />
    </Helmet>
  );
};

export default PageSeo;
