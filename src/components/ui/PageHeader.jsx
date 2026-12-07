import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Home } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const PageHeader = ({
  badge,
  badgeIcon: BadgeIcon,
  title,
  titleHighlight,
  subtitle,
  breadcrumbs = [],
}) => {
  const { dir, localizePath } = useLanguage();

  return (
    <section
      dir={dir}
      className="relative pt-24 pb-12 lg:pt-32 lg:pb-16 overflow-hidden bg-gradient-to-b from-amber-50/30 via-white to-slate-50 border-b border-slate-200"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* Breadcrumbs */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold text-slate-700 bg-white border border-slate-200 shadow-xs mb-5"
          aria-label="Breadcrumb"
        >
          <Link
            to={localizePath('/')}
            className="flex items-center gap-1 hover:text-amber-800 transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-slate-600" />
            <span>Home</span>
          </Link>

          {breadcrumbs.map((item, idx) => (
            <span key={item.path || idx} className="flex items-center gap-2">
              <ChevronRight className={`w-3 h-3 text-slate-400 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
              {item.path ? (
                <Link to={localizePath(item.path)} className="hover:text-amber-800 transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-amber-700 font-bold">{item.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        {/* Badge */}
        {badge && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex justify-center mb-4"
          >
            <div className="section-badge bg-amber-100 text-amber-900 border-amber-300 font-bold">
              {BadgeIcon && <BadgeIcon className="w-3.5 h-3.5 text-amber-700" />}
              {badge}
            </div>
          </motion.div>
        )}

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="section-title text-slate-950 font-black mb-4 tracking-tight"
          style={{ fontSize: 'clamp(2.2rem, 5vw, 3.8rem)' }}
        >
          {title}{' '}
          {titleHighlight && (
            <span
              style={{
                background: 'linear-gradient(135deg, #b45309 0%, #d97706 60%, #1e40af 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {titleHighlight}
            </span>
          )}
        </motion.h1>

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="section-subtitle mx-auto max-w-2xl text-slate-600 text-base sm:text-lg font-medium leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default PageHeader;
