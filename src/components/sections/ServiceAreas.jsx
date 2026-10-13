import { motion } from 'framer-motion';
import { MapPin, Phone, Truck, Route } from 'lucide-react';
import { FaCity, FaWater, FaIndustry, FaMosque, FaWarehouse, FaSun, FaWhatsapp } from 'react-icons/fa6';
import { useLanguage } from '../../context/LanguageContext';
import { trackPhoneClick, trackWhatsAppClick } from '../../utils/gtm';

const cityData = [
  { name: 'Riyadh', ar: 'الرياض', ur: 'ریاض', Icon: FaCity, isCapital: true },
  { name: 'Jeddah', ar: 'جدة', ur: 'جدہ', Icon: FaWater, isCapital: false },
  { name: 'Dammam', ar: 'الدمام', ur: 'دمام', Icon: FaIndustry, isCapital: false },
  { name: 'Medina', ar: 'المدينة المنورة', ur: 'مدینہ منورہ', Icon: FaMosque, isCapital: false },
  { name: 'Jubail', ar: 'الجبيل', ur: 'جبیل', Icon: FaWarehouse, isCapital: false },
  { name: 'Khobar', ar: 'الخبر', ur: 'خبر', Icon: FaSun, isCapital: false },
];

const intercityRoutes = [
  { en: 'Riyadh ⇄ Dammam', ar: 'الرياض ⇄ الدمام', ur: 'ریاض ⇄ دمام', time: 'Daily Dispatch' },
  { en: 'Riyadh ⇄ Jeddah', ar: 'الرياض ⇄ جدة', ur: 'ریاض ⇄ جدہ', time: 'Express Transit' },
  { en: 'Riyadh ⇄ Makkah', ar: 'الرياض ⇄ مكة المكرمة', ur: 'ریاض ⇄ مکہ مکرمہ', time: 'Scheduled Routes' },
  { en: 'Riyadh ⇄ Medina', ar: 'الرياض ⇄ المدينة المنورة', ur: 'ریاض ⇄ مدینہ منورہ', time: 'Safe Delivery' },
  { en: 'Riyadh ⇄ Khobar', ar: 'الرياض ⇄ الخبر', ur: 'ریاض ⇄ خبر', time: 'Daily Dispatch' },
  { en: 'Riyadh ⇄ Jubail', ar: 'الرياض ⇄ الجبيل', ur: 'ریاض ⇄ جبیل', time: 'Commercial & Home' },
  { en: 'Riyadh ⇄ Qassim', ar: 'الرياض ⇄ القصيم وبريدة', ur: 'ریاض ⇄ قصیم', time: 'Direct Truck' },
  { en: 'Riyadh ⇄ Taif', ar: 'الرياض ⇄ الطائف', ur: 'ریاض ⇄ طائف', time: 'Express Movers' },
  { en: 'Riyadh ⇄ Tabuk', ar: 'الرياض ⇄ تبوك', ur: 'ریاض ⇄ تبوک', time: 'Long Distance' },
  { en: 'Riyadh ⇄ Abha', ar: 'الرياض ⇄ أبها وخميس مشيط', ur: 'ریاض ⇄ ابہا', time: 'Full Protection' },
];

const ServiceAreas = () => {
  const { t, dir, language } = useLanguage();

  const isAr = language === 'ar';
  const isUr = language === 'ur';

  return (
    <section
      id="service-areas"
      dir={dir}
      className="relative py-14 lg:py-20 overflow-hidden bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Preserved SEO Section Header */}
        <div className="text-center mb-12 sm:mb-14" data-aos="fade-up">
          <div className="section-badge mx-auto mb-3.5 bg-amber-100 text-amber-900 border-amber-300 font-bold">
            <MapPin className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.areas?.badge || 'Service Areas'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mb-4">
            {t.areas?.title || 'Our'}{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #b45309 0%, #d97706 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t.areas?.titleHighlight || 'Service Areas'}
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            {t.areas?.subtitle}
          </p>
        </div>

        {/* City Cards Grid with Modern Elevated Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {cityData.map((city, index) => {
            const cityName =
              language === 'ar' ? city.ar : language === 'ur' ? city.ur : city.name;
            const CityIcon = city.Icon;

            return (
              <motion.div
                key={city.name}
                data-aos="fade-up"
                data-aos-delay={index * 60}
                whileHover={{ y: -6 }}
                className={`group relative p-6 sm:p-7 rounded-2xl transition-all duration-300 hover:shadow-xl flex flex-col justify-between ${
                  city.isCapital
                    ? 'bg-amber-50/50 border border-amber-300 shadow-sm'
                    : 'bg-slate-50 border border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-800 group-hover:scale-110 transition-transform">
                      <CityIcon className="w-6 h-6" />
                    </div>
                    {city.isCapital && (
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-amber-900 bg-amber-100 border border-amber-300">
                        Primary Hub
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-slate-950 mb-2">{cityName}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm mb-6 leading-relaxed font-medium">
                    {t.areas?.coverage || 'Full moving & packing coverage across'} {cityName} {t.areas?.surrounding || '& surrounding districts'}
                  </p>
                </div>

                <div className="flex gap-2.5 pt-4 border-t border-slate-200">
                  <a
                    href="tel:+966547469226"
                    onClick={() => trackPhoneClick(`city_card_${city.name}`)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-slate-950 hover:bg-slate-900 transition-all shadow-xs"
                    aria-label={`Call for moving services in ${cityName}`}
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-300" />
                    <span>{t.nav?.callNow || 'Call Now'}</span>
                  </a>
                  <a
                    href={`https://wa.me/966547469226?text=${encodeURIComponent(
                      `Hello SK Movers, I need moving services in ${cityName}.`
                    )}`}
                    onClick={() => trackWhatsAppClick(`city_card_${city.name}`, `Moving Inquiry for ${city.name}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-xs"
                    aria-label={`WhatsApp for moving services in ${cityName}`}
                  >
                    <FaWhatsapp className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modern Intercity Routes Pill-Badge Hub */}
        <div
          data-aos="fade-up"
          className="p-6 sm:p-8 rounded-3xl bg-slate-50 border border-slate-200 shadow-md mb-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-800 shrink-0">
                <Route className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-950 leading-tight">
                  {isAr ? 'مسارات نقل العفش بين مدن المملكة' : isUr ? 'شہروں کے درمیان منتقلی کے روٹس' : 'Intercity Moving Routes (Across Saudi Arabia)'}
                </h3>
                <p className="text-xs text-slate-600 font-medium mt-0.5">
                  {isAr ? 'انقر على أي مسار للتواصل المباشر وحجز رحلة النقل عبر واتساب' : isUr ? 'کسی بھی روٹ پر کلک کر کے واٹس ایپ پر فوری کوٹیشن لیں' : 'Click any route to launch an instant WhatsApp inquiry'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-emerald-700 font-bold shrink-0">
              <Truck className="w-4 h-4" />
              <span>Daily Intercity Shifting</span>
            </div>
          </div>

          {/* Pill-Badge Buttons */}
          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {intercityRoutes.map((route) => {
              const routeLabel = isAr ? route.ar : isUr ? route.ur : route.en;
              const whatsappMessage = `Hello SK Movers, I would like to inquire about furniture moving service for the route: ${route.en}. Please share pricing and dispatch schedule.`;

              return (
                <a
                  key={route.en}
                  href={`https://wa.me/966547469226?text=${encodeURIComponent(whatsappMessage)}`}
                  onClick={() => trackWhatsAppClick('intercity_route_pill', `Route: ${route.en}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white border border-slate-300 hover:border-emerald-500 hover:bg-emerald-50 text-slate-800 hover:text-emerald-950 text-xs sm:text-sm font-bold transition-all duration-200 hover:scale-105 shadow-xs"
                  title={`Request moving quote for ${route.en} via WhatsApp`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 group-hover:animate-ping" />
                  <span>{routeLabel}</span>
                  <FaWhatsapp className="w-3.5 h-3.5 text-emerald-600 ml-1 rtl:ml-0 rtl:mr-1 shrink-0" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Coverage Guarantee Note */}
        <div
          data-aos="fade-up"
          className="text-center p-5 rounded-2xl bg-slate-50 border border-slate-200 max-w-2xl mx-auto"
        >
          <p className="text-slate-600 text-xs sm:text-sm font-medium">
            {t.areas?.allKingdom || 'Door-to-door relocation across all provinces and cities of Saudi Arabia with specialized packing and 24/7 coordination.'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ServiceAreas;
