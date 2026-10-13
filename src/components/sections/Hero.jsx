import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Truck, ShieldCheck, Clock, MapPin, Calendar, CheckCircle2, ChevronDown, Sparkles } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { useLanguage } from '../../context/LanguageContext';
import { trackPhoneClick, trackWhatsAppClick } from '../../utils/gtm';

const Hero = () => {
  const { t, dir, language } = useLanguage();

  // Quick Quote Form State
  const [formData, setFormData] = useState({
    pickup: '',
    dropoff: '',
    date: '',
    phone: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleQuickQuoteSubmit = (e) => {
    e.preventDefault();

    const pickupText = formData.pickup.trim() || (language === 'ar' ? 'الرياض' : 'Riyadh');
    const dropoffText = formData.dropoff.trim() || (language === 'ar' ? 'داخل / خارج الرياض' : 'Riyadh / Intercity');
    const dateText = formData.date.trim() || (language === 'ar' ? 'في أقرب وقت' : 'As soon as possible');
    const phoneText = formData.phone.trim() || (language === 'ar' ? 'تم التواصل عبر واتساب' : 'Via WhatsApp');

    const lines = [
      language === 'ar' ? 'مرحباً شركة SK Movers، أرغب في الحصول على تسعيرة فورية لنقل الأثاث:' : 'Hello SK Movers! I would like to request an instant moving quote:',
      '',
      `📦 ${language === 'ar' ? 'موقع الاستلام' : 'Pickup Location'}: ${pickupText}`,
      `📍 ${language === 'ar' ? 'موقع التوصيل' : 'Drop-off Destination'}: ${dropoffText}`,
      `📅 ${language === 'ar' ? 'تاريخ النقل المطلوب' : 'Moving Date'}: ${dateText}`,
      `📱 ${language === 'ar' ? 'رقم التواصل' : 'Phone Number'}: ${phoneText}`,
      '',
      language === 'ar' ? 'يرجى تزويدي بأفضل سعر متوفر. شكراً لكم.' : 'Please provide me with your best rate. Thank you.',
    ];

    trackWhatsAppClick('hero_quick_quote', `Quick Quote Request: ${pickupText} to ${dropoffText}`);

    const message = lines.join('\n');
    const waUrl = `https://wa.me/966547469226?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const isAr = language === 'ar';
  const isUr = language === 'ur';

  const formText = {
    title: isAr ? 'احصل على تسعيرة فورية' : isUr ? 'فوری شفٹنگ کوٹیشن حاصل کریں' : 'Instant Moving Quote',
    subtitle: isAr ? 'رد مباشر وتحديد الموعد عبر واتساب' : isUr ? 'واٹس ایپ پر فوری رابطہ اور ڈسپیچ' : 'Direct dispatch & quote via WhatsApp',
    pickupLabel: isAr ? 'حي / موقع الاستلام' : isUr ? 'پک اپ کا مقام' : 'Pickup Location',
    pickupPlaceholder: isAr ? 'مثال: حي الملقا، الرياض' : isUr ? 'مثال: الملز، ریاض' : 'e.g. Al Malqa, Riyadh',
    dropoffLabel: isAr ? 'حي / موقع التوصيل' : isUr ? 'ڈراپ آف کا مقام' : 'Drop-off Location',
    dropoffPlaceholder: isAr ? 'مثال: حي الياسمين أو جدة' : isUr ? 'مثال: النرجس، ریاض یا جدہ' : 'e.g. Al Yasmin or Jeddah',
    dateLabel: isAr ? 'تاريخ النقل' : isUr ? 'منتقلی کی تاریخ' : 'Moving Date',
    datePlaceholder: isAr ? 'اختر التاريخ أو حدد قريباً' : isUr ? 'تاریخ منتخب کریں' : 'Select preferred date',
    phoneLabel: isAr ? 'رقم الجوال' : isUr ? 'فون نمبر' : 'Phone Number',
    phonePlaceholder: isAr ? '05xxxxxxxx' : isUr ? '05xxxxxxxx' : '+966 5x xxx xxxx',
    btnText: isAr ? 'طلب التسعيرة عبر واتساب' : isUr ? 'واٹس ایپ پر کوٹیشن لیں' : 'Get Quote on WhatsApp',
    trustNote: isAr ? 'استشارة مجانية • بدون رسوم خفية • فريق مدرب وموثوق' : isUr ? 'مفت مشاورت • 100٪ محفوظ سروس' : 'Free Instant Quote • 100% Safe Transit Guarantee • Certified Movers',
  };

  const keyPoints = isAr
    ? ['فك وتركيب غرف النوم والمطابخ', 'تغليف متين ضد الصدمات والخدوش', 'شاحنات دينا مقفلة ومجهزة بالكامل', 'خدمة سريعة في جميع أحياء الرياض والمملكة']
    : isUr
    ? ['فرنیچر کی کھولائی اور فٹنگ', 'ببل ریپ اور معیاری پیکنگ', 'جدید کورڈ ڈیانا ٹرک', 'ریاض اور دیگر شہروں میں تیز رفتار سروس']
    : ['Furniture Dismantling & Assembly', 'Multi-Layer Protective Packing', 'Enclosed GPS-Tracked Moving Trucks', 'Fast Dispatch Across Riyadh & KSA'];

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-amber-50/25 via-white to-slate-50 py-12 lg:py-20 border-b border-slate-200/80"
      dir={dir}
      aria-label="Hero section"
    >
      {/* Background soft pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: 'radial-gradient(circle, #0f172a 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Main 2-Column Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Heading, Value Props, Primary Call & WhatsApp CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left rtl:lg:text-right">
            {/* Top Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <span className="section-badge bg-amber-100 text-amber-900 border-amber-300 font-bold shadow-xs">
                <Truck className="w-3.5 h-3.5 text-amber-700" />
                {t.hero.badge}
              </span>
            </motion.div>

            {/* Strict SEO Preserved H1 with High-Contrast Dark Bold Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black text-slate-950 leading-[1.15] tracking-tight mb-5"
            >
              SK Movers –{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #b45309 0%, #d97706 45%, #1e40af 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Trusted Furniture Moving &amp; House Shifting in Riyadh
              </span>
            </motion.h1>

            {/* Subtitle - High Contrast Dark Slate */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="text-slate-700 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-6 font-medium"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* Feature Points Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-xl mx-auto lg:mx-0 mb-8"
            >
              {keyPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-white border border-slate-200 shadow-xs text-slate-800 text-xs sm:text-sm font-semibold"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="truncate">{point}</span>
                </div>
              ))}
            </motion.div>

            {/* Prominent WhatsApp + Call CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 mb-6"
            >
              {/* Emerald Green WhatsApp CTA */}
              <a
                href="https://wa.me/966547469226"
                onClick={() => trackWhatsAppClick('hero_cta', 'Hero Primary WhatsApp Inquiry')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-emerald-700/20 bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/40"
              >
                <FaWhatsapp className="w-5 h-5 text-white" />
                <span>{t.hero.whatsapp}</span>
              </a>

              {/* Call Now Button (Deep Slate Authority) */}
              <a
                href="tel:+966547469226"
                onClick={() => trackPhoneClick('hero_cta')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-black/15 bg-slate-950 hover:bg-slate-900 border border-slate-800"
              >
                <Phone className="w-5 h-5 text-amber-300" />
                <span>{t.hero.callNow}</span>
              </a>
            </motion.div>

            {/* Trust Mini-Stats Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-600 font-bold"
            >
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>100% Safe Transit</span>
              </div>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-600" />
                <span>30-Min Dispatch</span>
              </div>
              <span className="text-slate-300">•</span>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Zero Hidden Fees</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Clean White "Quick Quote / Request a Callback" Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="relative rounded-3xl p-6 sm:p-7 bg-white border border-slate-200 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-2 mb-5 pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-slate-950 font-black text-lg sm:text-xl leading-tight">
                    {formText.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">{formText.subtitle}</p>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-[11px] font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>24/7 Dispatch</span>
                </div>
              </div>

              {/* Form with Direct WhatsApp Action Trigger */}
              <form onSubmit={handleQuickQuoteSubmit} className="space-y-3.5">
                {/* Pickup Location */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    {formText.pickupLabel}
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-blue-600 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      name="pickup"
                      value={formData.pickup}
                      onChange={handleChange}
                      placeholder={formText.pickupPlaceholder}
                      className="w-full pl-9 pr-3 rtl:pl-3 rtl:pr-9 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Drop-off Location */}
                <div>
                  <label className="block text-xs font-bold text-slate-800 mb-1">
                    {formText.dropoffLabel}
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-amber-600 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      name="dropoff"
                      value={formData.dropoff}
                      onChange={handleChange}
                      placeholder={formText.dropoffPlaceholder}
                      className="w-full pl-9 pr-3 rtl:pl-3 rtl:pr-9 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                    />
                  </div>
                </div>

                {/* Moving Date & Phone Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      {formText.dateLabel}
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-emerald-600 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        placeholder={formText.datePlaceholder}
                        className="w-full pl-9 pr-3 rtl:pl-3 rtl:pr-9 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-800 mb-1">
                      {formText.phoneLabel}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-blue-600 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="tel"
                        name="phone"
                        dir="ltr"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={formText.phonePlaceholder}
                        className="w-full pl-9 pr-3 rtl:pl-3 rtl:pr-9 py-2.5 text-xs sm:text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Direct WhatsApp Action Trigger Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] transition-all shadow-md shadow-emerald-700/20 border border-emerald-400/30 cursor-pointer mt-2"
                >
                  <FaWhatsapp className="w-4 h-4 text-white" />
                  <span>{formText.btnText}</span>
                </button>
              </form>

              {/* Bottom Guarantee */}
              <div className="mt-4 pt-3 border-t border-slate-100 text-center">
                <p className="text-[11px] text-slate-600 font-semibold leading-tight">
                  {formText.trustNote}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Down Indicator */}
      <div
        className="absolute bottom-2 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown className="w-4 h-4 text-slate-500 animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
