import { useState, useEffect, useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, Phone, Mail, Menu, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { useLanguage } from '../../context/LanguageContext';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import { trackPhoneClick, trackWhatsAppClick } from '../../utils/gtm';
import { normalizePathname, stripLangPrefix } from '../../utils/i18nRouting';

const Navbar = () => {
  const { t, dir, localizePath } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const currentPath = normalizePathname(location.pathname);
  const basePath = stripLangPrefix(currentPath);
  const isHomeRoute = basePath === '/' || basePath === '/home';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const homeUrl = localizePath('/');

  const navLinks = useMemo(
    () => [
      { label: t.nav?.home || 'Home', path: homeUrl, sectionId: 'hero' },
      { label: t.nav?.about || 'About', path: localizePath('/about'), sectionId: 'about' },
      { label: t.nav?.services || 'Services', path: localizePath('/services'), sectionId: 'services' },
      { label: t.nav?.process || 'Process', path: localizePath('/process'), sectionId: 'process' },
      { label: t.nav?.whyUs || 'Why Us', path: localizePath('/why-choose-us'), sectionId: 'why-us' },
      { label: t.nav?.serviceAreas || 'Service Areas', path: localizePath('/service-areas'), sectionId: 'service-areas' },
      { label: t.nav?.gallery || 'Gallery', path: localizePath('/gallery'), sectionId: 'gallery' },
      { label: t.nav?.faq || 'FAQ', path: localizePath('/faq'), sectionId: 'faq' },
      { label: t.nav?.contact || 'Contact', path: localizePath('/contact'), sectionId: 'contact' },
      { label: t.nav?.reviews || 'Reviews', path: localizePath('/reviews'), sectionId: 'reviews', directPage: true },
    ],
    [t, homeUrl, localizePath]
  );

  useEffect(() => {
    if (!isHomeRoute) {
      setActiveSection('');
      return;
    }

    let lastUpdatedPath = window.location.pathname;

    const updateUrl = (newPath) => {
      if (window.location.pathname !== newPath && lastUpdatedPath !== newPath) {
        lastUpdatedPath = newPath;
        window.history.replaceState(null, '', newPath);
      }
    };

    const handleScrollSpy = () => {
      if (window.scrollY < 120) {
        setActiveSection('hero');
        updateUrl(homeUrl);
        return;
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        setActiveSection('contact');
        updateUrl(localizePath('/contact'));
        return;
      }

      const scrollTrigger = window.scrollY + Math.min(window.innerHeight * 0.35, 280);

      const sections = navLinks
        .map((link) => {
          const el = document.getElementById(link.sectionId);
          if (!el) return null;
          return {
            id: link.sectionId,
            path: link.path,
            top: el.offsetTop,
          };
        })
        .filter(Boolean)
        .sort((a, b) => a.top - b.top);

      for (let i = sections.length - 1; i >= 0; i--) {
        if (scrollTrigger >= sections[i].top) {
          setActiveSection(sections[i].id);
          updateUrl(sections[i].path);
          return;
        }
      }

      setActiveSection('hero');
      updateUrl(homeUrl);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    const timer = setTimeout(handleScrollSpy, 150);

    return () => {
      window.removeEventListener('scroll', handleScrollSpy);
      clearTimeout(timer);
    };
  }, [isHomeRoute, homeUrl, localizePath, navLinks]);

  const handleNavClick = (e, link) => {
    setMobileOpen(false);

    if (link.directPage) {
      if (currentPath === normalizePathname(link.path)) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (isHomeRoute) {
      e.preventDefault();
      if (link.sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setActiveSection('hero');
        window.history.pushState(null, '', homeUrl);
      } else {
        const element = document.getElementById(link.sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          setActiveSection(link.sectionId);
          window.history.pushState(null, '', link.path);
        } else {
          navigate(link.path);
        }
      }
    }
  };

  const isActive = (link) => {
    if (isHomeRoute) {
      if (link.sectionId === 'hero') {
        return activeSection === 'hero';
      }
      return activeSection === link.sectionId;
    }
    return currentPath === normalizePathname(link.path);
  };

  const callLabel = t.nav?.callNow || t.hero?.callNow || 'Call Now';
  const whatsappLabel = t.nav?.whatsapp || t.hero?.whatsapp || 'WhatsApp';

  return (
    <>
      {/* Luxury Gold Sticky Header */}
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="sticky top-0 left-0 right-0 z-50 transition-all duration-300 w-full"
        style={{
          background: scrolled
            ? 'linear-gradient(135deg, #b8860b 0%, #d4af37 35%, #facc15 65%, #b8860b 100%)'
            : 'linear-gradient(135deg, #c29016 0%, #dfb743 35%, #f6d860 65%, #c29016 100%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.45)',
          boxShadow: '0 4px 20px rgba(184, 134, 11, 0.3)',
        }}
        dir={dir}
        role="banner"
      >
        {/* Top Info Bar: Call Number & Email Display */}
        <div className="border-b border-black/10 py-1 px-3 sm:px-6 lg:px-8 bg-black/[0.04]">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-xs">
            {/* Phone Number Link */}
            <div className="flex items-center gap-3 sm:gap-6 flex-wrap text-[11px] sm:text-xs">
              <a
                href="tel:+966547469226"
                onClick={() => trackPhoneClick('top_navbar')}
                className="inline-flex items-center gap-1.5 text-slate-950 hover:text-black transition-transform active:scale-95 group shrink-0"
                aria-label="Call SK Movers at +966 54 746 9226"
              >
                <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-slate-950 text-amber-300 flex items-center justify-center shrink-0 shadow-xs group-hover:bg-slate-900">
                  <Phone className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </span>
                <span dir="ltr" className="tracking-wide font-black text-slate-950">
                  +966 54 746 9226
                </span>
              </a>

              {/* Email Address - hidden on mobile to prevent wrapping */}
              <a
                href="mailto:skmovers41@gmail.com"
                className="hidden sm:inline-flex items-center gap-1.5 text-slate-950 hover:text-black transition-transform active:scale-95 group shrink-0"
                aria-label="Email SK Movers at skmovers41@gmail.com"
              >
                <span className="w-4.5 h-4.5 sm:w-5 sm:h-5 rounded-full bg-slate-950 text-amber-300 flex items-center justify-center shrink-0 shadow-xs group-hover:bg-slate-900">
                  <Mail className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                </span>
                <span className="font-bold text-slate-950">
                  skmovers41@gmail.com
                </span>
              </a>
            </div>

            {/* 24/7 Service Badge */}
            <div className="flex items-center gap-1.5 text-slate-950 font-bold text-[10px] sm:text-xs shrink-0">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-700 animate-pulse" />
              <span>{dir === 'rtl' ? 'خدمة نقل 24/7' : '24/7 Moving Service'}</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20 gap-3 sm:gap-4">
            {/* Left: Brand Logo */}
            <Link
              to={homeUrl}
              onClick={(e) => {
                if (isHomeRoute) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setActiveSection('hero');
                  window.history.pushState(null, '', homeUrl);
                }
              }}
              className="flex items-center gap-2 sm:gap-3 group shrink-0"
              aria-label="SK Movers Home"
            >
              <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 bg-slate-950 text-amber-300 shadow-md">
                <Truck className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
              </div>
              <div>
                <div className="text-lg sm:text-xl lg:text-2xl font-black text-slate-950 leading-none tracking-tight">
                  SK{' '}
                  <span className="text-amber-950 font-black">
                    Movers
                  </span>
                </div>
                <div className="text-[9px] sm:text-[10px] text-slate-900 font-extrabold tracking-wider uppercase hidden sm:block mt-0.5">
                  We Move With You
                </div>
              </div>
            </Link>

            {/* Center: Clean Navigation Links with High Contrast on Gold */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5" aria-label="Main navigation">
              {navLinks.map((link) => {
                const active = isActive(link);
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`relative px-2.5 xl:px-3 py-1.5 text-xs xl:text-sm rounded-lg transition-all duration-200 whitespace-nowrap ${
                      active
                        ? 'bg-slate-950 text-white font-black shadow-sm'
                        : 'text-slate-950 font-bold hover:text-black hover:bg-black/10'
                    }`}
                    aria-current={active ? 'page' : undefined}
                  >
                    {link.label}
                    {active && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-amber-400"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: High-Contrast CTAs & Language Switcher */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
              <LanguageSwitcher />

              {/* Call Now Button (Deep Slate/Navy Contrast) */}
              <a
                href="tel:+966547469226"
                onClick={() => trackPhoneClick('navbar_desktop')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs xl:text-sm font-bold text-white rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-md shadow-black/25 bg-slate-950 hover:bg-slate-900 border border-slate-800"
                aria-label="Call SK Movers"
              >
                <Phone className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-amber-300" />
                <span>{callLabel}</span>
              </a>

              {/* WhatsApp Button (Emerald Green Contrast) */}
              <a
                href="https://wa.me/966547469226"
                onClick={() => trackWhatsAppClick('navbar_desktop', 'Navbar WhatsApp Header')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs xl:text-sm font-bold text-white rounded-xl transition-all duration-200 hover:scale-105 active:scale-95 shadow-md shadow-emerald-950/20 bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/40"
                aria-label="WhatsApp SK Movers"
              >
                <FaWhatsapp className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-white" />
                <span>{whatsappLabel}</span>
              </a>
            </div>

            {/* Mobile: Language + Hamburger */}
            <div className="flex lg:hidden items-center gap-2">
              <LanguageSwitcher />
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded-xl text-slate-950 hover:bg-black/10 transition-all border border-black/15 font-bold"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />

            {/* Sliding Drawer */}
            <motion.div
              initial={{ x: dir === 'rtl' ? '-100%' : '100%' }}
              animate={{ x: 0 }}
              exit={{ x: dir === 'rtl' ? '-100%' : '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 220 }}
              className={`fixed top-0 ${dir === 'rtl' ? 'left-0' : 'right-0'} bottom-0 w-80 max-w-[85vw] z-50 lg:hidden flex flex-col bg-white shadow-2xl`}
              dir={dir}
            >
              {/* Drawer Gold Header */}
              <div
                className="flex items-center justify-between p-5 border-b border-amber-300"
                style={{
                  background: 'linear-gradient(135deg, #c29016 0%, #dfb743 35%, #f6d860 65%, #c29016 100%)',
                }}
              >
                <Link
                  to={homeUrl}
                  onClick={(e) => {
                    setMobileOpen(false);
                    if (isHomeRoute) {
                      e.preventDefault();
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                      setActiveSection('hero');
                      window.history.pushState(null, '', homeUrl);
                    }
                  }}
                  className="flex items-center gap-2.5"
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-slate-950 text-amber-300">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-black text-slate-950 text-base leading-none">SK Movers</div>
                    <div className="text-[10px] text-slate-900 font-bold mt-0.5 uppercase tracking-wider">
                      We Move With You
                    </div>
                  </div>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-slate-950 hover:bg-black/10 rounded-lg"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Links - Crisp High Contrast on White */}
              <nav className="p-4 space-y-1 overflow-y-auto flex-1 bg-white">
                {navLinks.map((link, i) => {
                  const active = isActive(link);
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: dir === 'rtl' ? -15 : 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                    >
                      <Link
                        to={link.path}
                        onClick={(e) => handleNavClick(e, link)}
                        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                          active
                            ? 'bg-amber-100 text-amber-950 font-black border border-amber-300'
                            : 'text-slate-800 font-bold hover:text-black hover:bg-slate-100'
                        }`}
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Mobile CTAs: Call, Email & WhatsApp */}
              <div className="p-4 space-y-2 border-t border-slate-200 bg-slate-50">
                <a
                  href="tel:+966547469226"
                  onClick={() => trackPhoneClick('navbar_mobile')}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-bold text-white transition-all shadow-md bg-slate-950 hover:bg-slate-900"
                  aria-label="Call SK Movers"
                >
                  <Phone className="w-4 h-4 text-amber-300" />
                  <span dir="ltr">+966 54 746 9226</span>
                </a>
                <a
                  href="mailto:skmovers41@gmail.com"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-xs font-bold text-slate-900 border border-slate-300 bg-white hover:bg-slate-100 transition-all"
                  aria-label="Email SK Movers"
                >
                  <Mail className="w-4 h-4 text-amber-600" />
                  <span>skmovers41@gmail.com</span>
                </a>
                <a
                  href="https://wa.me/966547469226"
                  onClick={() => trackWhatsAppClick('navbar_mobile', 'Mobile Menu Inquiry')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-bold text-white transition-all bg-emerald-600 hover:bg-emerald-500 shadow-md"
                  aria-label="WhatsApp SK Movers"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>{whatsappLabel}</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
