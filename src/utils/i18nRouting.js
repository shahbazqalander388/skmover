/**
 * src/utils/i18nRouting.js
 * Pure ES module helpers for multilingual URL routing (/ , /ar/* , /ur/*),
 * canonical URL resolution, and hreflang alternate mapping.
 * Shared across React components and Node build scripts.
 */

export const BASE_URL = 'https://www.skmovers.business';
export const SUPPORTED_LANGS = ['en', 'ar', 'ur'];
export const DEFAULT_LANG = 'en';

export function normalizePathname(pathname = '/') {
  if (!pathname) return '/';
  const [withoutHash] = pathname.split('#');
  const [clean] = withoutHash.split('?');
  if (!clean || clean === '/') return '/';
  return clean.endsWith('/') && clean.length > 1 ? clean.slice(0, -1) : clean;
}

export function isAdminPathname(pathname = '/') {
  const clean = normalizePathname(pathname);
  return clean === '/admin' || clean.startsWith('/admin/');
}

export function getLangFromPathname(pathname = '/') {
  const clean = normalizePathname(pathname);
  if (isAdminPathname(clean)) return DEFAULT_LANG;
  if (clean === '/ar' || clean.startsWith('/ar/')) return 'ar';
  if (clean === '/ur' || clean.startsWith('/ur/')) return 'ur';
  return DEFAULT_LANG;
}

export function stripLangPrefix(pathname = '/') {
  const clean = normalizePathname(pathname);
  if (clean === '/ar' || clean === '/ur') return '/';
  if (clean.startsWith('/ar/')) return clean.slice(3) || '/';
  if (clean.startsWith('/ur/')) return clean.slice(3) || '/';
  return clean;
}

export function normalizeCanonicalBasePath(basePath = '/') {
  const clean = stripLangPrefix(basePath);
  if (clean === '/home') return '/';
  return clean;
}

export function buildLocalizedPath(path = '/', lang = DEFAULT_LANG) {
  const targetLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
  if (!path) return targetLang === DEFAULT_LANG ? '/' : `/${targetLang}`;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;

  const hashIndex = path.indexOf('#');
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : '';
  const pathPart = hashIndex >= 0 ? path.slice(0, hashIndex) : path;

  const queryIndex = pathPart.indexOf('?');
  const search = queryIndex >= 0 ? pathPart.slice(queryIndex) : '';
  const rawPathname = queryIndex >= 0 ? pathPart.slice(0, queryIndex) : pathPart;

  if (isAdminPathname(rawPathname)) {
    return `${normalizePathname(rawPathname)}${search}${hash}`;
  }

  const basePath = normalizeCanonicalBasePath(rawPathname || '/');

  if (targetLang === DEFAULT_LANG) {
    return `${basePath}${search}${hash}`;
  }
  if (basePath === '/') {
    return `/${targetLang}${search}${hash}`;
  }
  return `/${targetLang}${basePath}${search}${hash}`;
}

export function getCanonicalAndAlternates(pathname = '/', baseUrl = BASE_URL) {
  const lang = getLangFromPathname(pathname);
  const canonicalBasePath = normalizeCanonicalBasePath(pathname);
  const canonicalPath = buildLocalizedPath(canonicalBasePath, lang);

  const enPath = canonicalBasePath === '/' ? '/' : canonicalBasePath;
  const arPath = buildLocalizedPath(canonicalBasePath, 'ar');
  const urPath = buildLocalizedPath(canonicalBasePath, 'ur');

  return {
    lang,
    basePath: canonicalBasePath,
    canonicalPath,
    canonicalUrl: `${baseUrl}${canonicalPath === '/' ? '/' : canonicalPath}`,
    alternates: {
      en: `${baseUrl}${enPath}`,
      ar: `${baseUrl}${arPath}`,
      ur: `${baseUrl}${urPath}`,
      xDefault: `${baseUrl}${enPath}`,
    },
  };
}
