import { Link } from 'react-router-dom';
import { Phone, FileText, ArrowRight, Truck } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { useLanguage } from '../../context/LanguageContext';
import { trackPhoneClick, trackWhatsAppClick } from '../../utils/gtm';

const ContactCTA = () => {
  const { t, dir, localizePath } = useLanguage();

  return (
    <section
      dir={dir}
      className="relative py-12 lg:py-16 overflow-hidden bg-white"
    >
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        <div
          data-aos="fade-up"
          className="p-8 sm:p-12 rounded-3xl border border-amber-300 shadow-2xl"
          style={{
            background: 'linear-gradient(135deg, #c29016 0%, #dfb743 35%, #f6d860 65%, #c29016 100%)',
          }}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-slate-950 bg-white/40 border border-white/60 mb-5 shadow-xs">
            <Truck className="w-3.5 h-3.5 text-slate-950" />
            <span>Available 24/7 – Saudi Arabia</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 mb-4 leading-tight tracking-tight">
            {t.cta?.title}
          </h2>
          <p className="text-slate-900 text-sm sm:text-base max-w-2xl mx-auto mb-8 leading-relaxed font-bold">
            {t.cta?.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            {/* Call Now Button */}
            <a
              href="tel:+966547469226"
              onClick={() => trackPhoneClick('contact_cta_banner')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-slate-950 hover:bg-slate-900 shadow-xl transition-all hover:scale-105 active:scale-95"
            >
              <Phone className="w-4 h-4 text-amber-300" />
              <span>{t.cta?.callNow || 'Call Now'}</span>
            </a>

            {/* Emerald Green WhatsApp CTA */}
            <a
              href="https://wa.me/966547469226"
              onClick={() => trackWhatsAppClick('contact_cta_banner', 'Banner Relocation Inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-500 shadow-xl border border-emerald-400/40 transition-all hover:scale-105 active:scale-95"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>{t.cta?.whatsapp || 'WhatsApp'}</span>
            </a>

            {/* Quote Link */}
            <Link
              to={localizePath('/contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-white hover:bg-slate-100 shadow-md transition-all hover:scale-105 active:scale-95"
            >
              <FileText className="w-4 h-4 text-slate-950" />
              <span>{t.cta?.freeQuote || 'Request Quote'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;
