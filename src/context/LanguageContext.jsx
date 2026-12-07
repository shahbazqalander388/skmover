import { createContext, useContext, useEffect, useCallback, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import en from '../i18n/en';
import ar from '../i18n/ar';
import ur from '../i18n/ur';
import {
  buildLocalizedPath,
  getLangFromPathname,
  isAdminPathname,
  stripLangPrefix,
} from '../utils/i18nRouting';

const translations = { en, ar, ur };

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const language = getLangFromPathname(location.pathname);
  const t = translations[language] || translations.en;

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('lang', t.lang);
    html.setAttribute('dir', t.dir);
    if (language === 'ar') {
      document.body.style.fontFamily = "'Noto Sans Arabic', Arial, sans-serif";
    } else if (language === 'ur') {
      document.body.style.fontFamily = "'Noto Nastaliq Urdu', serif";
    } else {
      document.body.style.fontFamily = "'Inter', system-ui, sans-serif";
    }
  }, [language, t]);

  const changeLanguage = useCallback(
    (lang) => {
      if (!translations[lang]) return;
      if (isAdminPathname(location.pathname)) return;
      const basePath = stripLangPrefix(location.pathname);
      const targetPath = buildLocalizedPath(basePath, lang);
      const targetUrl = `${targetPath}${location.search || ''}${location.hash || ''}`;
      navigate(targetUrl);
    },
    [location.pathname, location.search, location.hash, navigate]
  );

  const localizePath = useCallback(
    (path) => buildLocalizedPath(path, language),
    [language]
  );

  const value = useMemo(
    () => ({ language, changeLanguage, localizePath, t, dir: t.dir }),
    [language, changeLanguage, localizePath, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};

export default LanguageContext;
