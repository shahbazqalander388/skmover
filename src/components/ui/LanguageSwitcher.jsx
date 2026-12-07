import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../../context/LanguageContext';
import { Globe, ChevronDown, Check } from 'lucide-react';

const languages = [
  { code: 'en', label: 'English', tag: 'EN', native: 'English' },
  { code: 'ar', label: 'Arabic', tag: 'AR', native: 'العربية' },
  { code: 'ur', label: 'Urdu', tag: 'UR', native: 'اردو' },
];

const LanguageSwitcher = ({ mobile = false }) => {
  const { language, changeLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  const current = languages.find((l) => l.code === language);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl transition-all duration-200 font-bold text-xs sm:text-sm cursor-pointer ${
          mobile
            ? 'w-full justify-between text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200'
            : 'text-slate-950 hover:bg-black/10 border border-slate-950/20'
        }`}
        aria-label="Change language"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <Globe className="w-4 h-4 text-slate-900 shrink-0" />
        <span className="flex items-center gap-1.5">
          <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-slate-950 text-amber-300">
            {current?.tag}
          </span>
          <span className="hidden sm:inline">{current?.native}</span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className={`absolute z-50 rounded-xl overflow-hidden shadow-2xl min-w-[160px] bg-white border border-slate-200 ${
              mobile ? 'left-0 top-full mt-1 w-full' : 'right-0 rtl:right-auto rtl:left-0 top-full mt-2'
            }`}
            role="listbox"
            aria-label="Language options"
          >
            {languages.map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  changeLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`flex items-center justify-between gap-3 w-full px-4 py-3 text-sm transition-all duration-150 cursor-pointer ${
                  language === lang.code ? 'bg-amber-50 text-amber-950 font-bold' : 'text-slate-800 hover:bg-slate-50'
                }`}
                role="option"
                aria-selected={language === lang.code}
              >
                <span className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-white">
                    {lang.tag}
                  </span>
                  <div className="text-left rtl:text-right">
                    <div className="font-semibold">{lang.native}</div>
                    <div className="text-xs text-slate-500">{lang.label}</div>
                  </div>
                </span>
                {language === lang.code && (
                  <Check className="w-4 h-4 text-amber-600 shrink-0" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;
