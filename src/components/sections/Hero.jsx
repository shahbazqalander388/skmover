import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, Truck, ShieldCheck, Clock, 
  ChevronDown, Sparkles, ArrowRight, ArrowLeft,
  ChevronRight
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { useLanguage } from '../../context/LanguageContext';
import { trackPhoneClick, trackWhatsAppClick, trackQuoteSubmission } from '../../utils/gtm';
import TrustpilotBadge from '../ui/TrustpilotBadge';

const Hero = () => {
  const { t, dir, language } = useLanguage();

  const isAr = language === 'ar';
  const isUr = language === 'ur';

  // Multi-step quote form state
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    pickup: '',
    dropoff: '',
    name: '',
    phone: '',
    date: '',
    moveSize: '2bhk',
    notes: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleMoveSizeSelect = (sizeId) => {
    setFormData((prev) => ({ ...prev, moveSize: sizeId }));
  };

  const validateStep1 = () => {
    const newErrors = {};
    if (!formData.pickup.trim()) {
      newErrors.pickup = isAr ? 'يرجى تحديد موقع الاستلام' : isUr ? 'پک اپ کا مقام درج کریں' : 'Pickup location is required';
    }
    if (!formData.dropoff.trim()) {
      newErrors.dropoff = isAr ? 'يرجى تحديد موقع التوصيل' : isUr ? 'ڈراپ آف کا مقام درج کریں' : 'Drop-off location is required';
    }
    if (!formData.name.trim()) {
      newErrors.name = isAr ? 'يرجى إدخال الاسم الكامل' : isUr ? 'اپنا نام درج کریں' : 'Full name is required';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = isAr ? 'يرجى إدخال رقم الجوال' : isUr ? 'فون نمبر درج کریں' : 'Phone number is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleBack = () => {
    setStep(1);
  };

  const handleQuickWhatsAppSubmit = (e) => {
    if (e) e.preventDefault();

    // Check step 1 validation first
    if (!formData.pickup.trim() && !formData.dropoff.trim() && !formData.phone.trim()) {
      validateStep1();
      return;
    }

    sendQuoteToWhatsApp();
  };

  const handleStep2Submit = (e) => {
    e.preventDefault();
    sendQuoteToWhatsApp();
  };

  const sendQuoteToWhatsApp = () => {
    const pickupText = formData.pickup.trim() || (isAr ? 'الرياض' : 'Riyadh');
    const dropoffText = formData.dropoff.trim() || (isAr ? 'داخل / خارج الرياض' : 'Riyadh / Intercity');
    const nameText = formData.name.trim() || (isAr ? 'عميل' : 'Customer');
    const phoneText = formData.phone.trim() || (isAr ? 'تم التواصل عبر واتساب' : 'Via WhatsApp');
    const dateText = formData.date.trim() || (isAr ? 'في أقرب وقت ممكن' : 'As soon as possible');

    const moveSizeObj = moveSizes.find((m) => m.id === formData.moveSize);
    const moveSizeLabel = moveSizeObj ? moveSizeObj.label : formData.moveSize;
    const notesText = formData.notes.trim();

    const lines = [
      isAr
        ? 'مرحباً شركة SK Movers، أرغب في الحصول على تسعيرة فورية لنقل الأثاث:'
        : isUr
        ? 'السلام علیکم SK Movers، مجھے شفٹنگ کے لیے کوٹیشن درکار ہے:'
        : 'Hello SK Movers! I would like to request an instant moving quote:',
      '',
      `📦 ${isAr ? 'موقع الاستلام' : 'Moving From'}: ${pickupText}`,
      `📍 ${isAr ? 'موقع التوصيل' : 'Moving To'}: ${dropoffText}`,
      `👤 ${isAr ? 'الاسم' : 'Name'}: ${nameText}`,
      `📱 ${isAr ? 'رقم الجوال' : 'Phone'}: ${phoneText}`,
      `📅 ${isAr ? 'تاريخ النقل' : 'Moving Date'}: ${dateText}`,
      `🏠 ${isAr ? 'نوع وحجم النقل' : 'Move Size'}: ${moveSizeLabel}`,
    ];

    if (notesText) {
      lines.push(`📝 ${isAr ? 'ملاحظات إضافية' : 'Notes'}: ${notesText}`);
    }

    lines.push('');
    lines.push(isAr ? 'يرجى تزويدي بأفضل تسعيرة متاحة. شكراً لكم.' : 'Please provide me with your best rate. Thank you.');

    trackQuoteSubmission({
      name: nameText,
      phone: phoneText,
      service: `Moving from ${pickupText} to ${dropoffText} (${moveSizeLabel})`,
      city: pickupText,
    });

    trackWhatsAppClick('hero_plan_move_quote', `Quote Request: ${pickupText} to ${dropoffText}`);

    const message = lines.join('\n');
    const waUrl = `https://wa.me/966547469226?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const moveSizes = [
    { id: '1bhk', label: isAr ? 'استوديو / 1 غرفة' : isUr ? '1 کمرہ / اسٹوڈیو' : 'Studio / 1 BHK' },
    { id: '2bhk', label: isAr ? 'شقة 2-3 غرف' : isUr ? '2-3 کمرے کا اپارٹمنٹ' : '2-3 BHK Apartment' },
    { id: 'villa', label: isAr ? 'فيلا / منزل كبير' : isUr ? 'ولا / بڑا مکان' : 'Villa / Large House' },
    { id: 'office', label: isAr ? 'مكتب / شركة' : isUr ? 'دفتر / کمرشل' : 'Office / Commercial' },
    { id: 'items', label: isAr ? 'قطع أثاث محددة' : isUr ? 'چند اشیاء / فرنیچر' : 'Few Items / Furniture' },
  ];

  const bulletPoints = isAr
    ? [
        'تغليف احترافي ونقل آمن 100٪',
        'تخليص ونقل سلس بين جميع المدن',
        'خدمة شاملة من الباب إلى الباب',
      ]
    : isUr
    ? [
        'معیاری پیکنگ اور 100٪ محفوظ ترسیل',
        'تمام شہروں میں ہموار شفٹنگ سروس',
        'ڈور ٹو ڈور مکمل سروس',
      ]
    : [
        'Expert Packing & Secure Shipping',
        'Seamless Customs Clearance & Relocation',
        'Door-to-Door Service',
      ];

  const formText = {
    title: isAr
      ? 'خطط لنقلك مع SK Movers'
      : isUr
      ? 'SK Movers کے ساتھ شفٹنگ پلان کریں'
      : 'Plan Your Move with SK Movers',
    step1Title: isAr ? 'الخطوة 1: تفاصيل النقل' : isUr ? 'مرحلہ 1: بنیادی تفصیلات' : 'Step 1: Relocation Details',
    step2Title: isAr ? 'الخطوة 2: الموعد وحجم النقل' : isUr ? 'مرحلہ 2: سامان کی نوعیت اور تاریخ' : 'Step 2: Move Schedule & Size',
    fromLabel: isAr ? 'موقع الاستلام *' : isUr ? 'پک اپ کا مقام *' : "I'm Moving From*",
    fromPlaceholder: isAr ? 'الموقع' : isUr ? 'مقام' : 'Location',
    toLabel: isAr ? 'موقع التوصيل *' : isUr ? 'ڈراپ آف کا مقام *' : 'Moving To*',
    toPlaceholder: isAr ? 'الموقع' : isUr ? 'مقام' : 'Location',
    nameLabel: isAr ? 'الاسم *' : isUr ? 'نام *' : 'Name*',
    namePlaceholder: isAr ? 'الاسم الكامل' : isUr ? 'پورا نام' : 'Full Name',
    phoneLabel: isAr ? 'رقم الجوال *' : isUr ? 'فون نمبر *' : 'Phone*',
    phonePlaceholder: isAr ? 'رقم الجوال' : isUr ? 'فون نمبر' : 'Phone',
    nextBtn: isAr ? 'التالي' : isUr ? 'اگلا مرحلہ' : 'Next',
    backBtn: isAr ? 'رجوع' : isUr ? 'واپس' : 'Back',
    dateLabel: isAr ? 'تاريخ النقل *' : isUr ? 'منتقلی کی تاریخ *' : 'Moving Date*',
    datePlaceholder: isAr ? 'اختر التاريخ أو في أقرب وقت' : isUr ? 'تاریخ منتخب کریں' : 'Preferred date (or ASAP)',
    moveSizeLabel: isAr ? 'حجم النقل / نوع العقار *' : isUr ? 'سامان یا گھر کی نوعیت *' : 'Move Size / Property Type*',
    notesLabel: isAr ? 'ملاحظات إضافية (اختياري)' : isUr ? 'اضافی ضروریات (اختیاری)' : 'Additional Notes (Optional)',
    notesPlaceholder: isAr ? 'مثال: نحتاج فك وتركيب غرف نوم، وتغليف...' : isUr ? 'مثال: فرنیچر کی کھولائی اور فٹنگ...' : 'e.g., Need packing, furniture assembly, etc.',
    submitBtn: isAr ? 'احصل على التسعيرة عبر واتساب' : isUr ? 'واٹس ایپ پر کوٹیشن لیں' : 'Get Quote on WhatsApp',
    quickSubmitLink: isAr ? 'أو اطلب التسعيرة السريعة مباشرة عبر واتساب ←' : isUr ? 'یا واٹس ایپ پر فوری کوٹیشن لیں ←' : 'Or get quick quote directly on WhatsApp →',
    trustNote: isAr ? 'استشارة مجانية • بدون رسوم خفية • ضمان الأمان' : isUr ? 'مفت مشاورت • 100٪ محفوظ سروس' : 'Free Instant Quote • 100% Safe Transit Guarantee • Certified Movers',
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-8 sm:py-12 lg:py-20 text-white"
      style={{
        backgroundImage: 'linear-gradient(rgba(15, 23, 42, 0.82), rgba(15, 23, 42, 0.90)), url(/riyadh-night.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'scroll',
      }}
      dir={dir}
      aria-label="Hero section"
    >
      {/* Subtle night bokeh glow */}
      <div className="absolute inset-0 pointer-events-none bg-radial from-amber-500/10 via-transparent to-transparent opacity-60" />

      {/* Main Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 w-full">
        
        {/* MOBILE VIEW ONLY: Compact Top Header & Bullets & Trustpilot Badge (Matching Screenshot) */}
        <div className="block lg:hidden text-center mb-5">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 mb-2.5">
            <span className="section-badge bg-amber-500/20 text-amber-300 border-amber-400/40 text-[11px] font-bold backdrop-blur-xs shadow-xs py-0.5 px-3">
              <Truck className="w-3 h-3 text-amber-400" />
              {t.hero?.badge || 'Trusted Movers in Saudi Arabia'}
            </span>
          </div>

          {/* Mobile Main H1 */}
          <h1 className="text-xl sm:text-2xl font-black text-white leading-tight tracking-tight mb-3">
            SK Movers –{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #60a5fa 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Riyadh &amp; Jeddah
            </span>
          </h1>

          {/* 3 Prominent Bullets matching the reference image */}
          <div className="space-y-1.5 max-w-xs mx-auto mb-4 text-left rtl:text-right">
            {bulletPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2.5 text-white text-xs sm:text-sm font-bold drop-shadow-xs"
              >
                <span className="w-2 h-2 rounded-full bg-white shrink-0 shadow-xs" />
                <span className="leading-snug">{point}</span>
              </div>
            ))}
          </div>

          {/* Trustpilot Badge (Positioned right above the quote card on mobile) */}
          <div className="mb-4 flex justify-center">
            <TrustpilotBadge />
          </div>
        </div>

        {/* 2-Column Grid on Desktop / Form + Secondary Info on Mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* DESKTOP LEFT COLUMN (Hidden on mobile to keep mobile ultra-compact & focused) */}
          <div className="hidden lg:block lg:col-span-7 text-left rtl:text-right">
            
            {/* Top Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-4"
            >
              <span className="section-badge bg-amber-500/20 text-amber-300 border-amber-400/40 font-bold backdrop-blur-xs shadow-xs">
                <Truck className="w-3.5 h-3.5 text-amber-400" />
                {t.hero?.badge || 'Trusted Movers in Saudi Arabia'}
              </span>
            </motion.div>

            {/* Strict SEO Preserved H1 with High-Contrast Typography */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-black text-white leading-[1.15] tracking-tight mb-4"
            >
              SK Movers –{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #60a5fa 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Trusted Furniture Moving &amp; House Shifting in Riyadh &amp; Jeddah
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mb-6 font-medium"
            >
              {t.hero?.subtitle || 'Professional furniture moving, house shifting, office relocation, packing, and storage services across Saudi Arabia. Trusted, safe, and on time.'}
            </motion.p>

            {/* 3 Prominent Bullet Points */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="space-y-2.5 max-w-xl mb-6"
            >
              {bulletPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 text-white text-base font-bold drop-shadow-xs"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-white shrink-0 shadow-xs" />
                  <span>{point}</span>
                </div>
              ))}
            </motion.div>

            {/* Trustpilot Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mb-8 flex justify-start"
            >
              <TrustpilotBadge />
            </motion.div>

            {/* Primary Action Buttons: WhatsApp & Phone Call */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4 }}
              className="flex items-center gap-3.5 mb-6"
            >
              <a
                href="https://wa.me/966547469226"
                onClick={() => trackWhatsAppClick('hero_cta', 'Hero Primary WhatsApp Inquiry')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-emerald-700/30 bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/40"
              >
                <FaWhatsapp className="w-5 h-5 text-white" />
                <span>{t.hero?.whatsapp || 'WhatsApp'}</span>
              </a>

              <a
                href="tel:+966547469226"
                onClick={() => trackPhoneClick('hero_cta')}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-sm sm:text-base font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl shadow-black/25 bg-slate-900/90 hover:bg-slate-900 border border-slate-700 backdrop-blur-xs"
              >
                <Phone className="w-5 h-5 text-amber-400" />
                <span>{t.hero?.callNow || 'Call Now'}</span>
              </a>
            </motion.div>

            {/* Trust Mini-Stats Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex items-center gap-4 text-xs text-slate-300 font-bold"
            >
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>100% Safe Transit</span>
              </div>
              <span className="text-slate-500">•</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-400" />
                <span>30-Min Dispatch</span>
              </div>
              <span className="text-slate-500">•</span>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Zero Hidden Fees</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT / MAIN COLUMN: "Plan Your Move with SK Movers" Frosted Quote Form Card */}
          <div className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none" id="quote-form">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 bg-white/95 backdrop-blur-md border border-white/60 shadow-2xl text-slate-900 w-full"
            >
              {/* Form Title matching screenshot */}
              <div className="text-center mb-4 sm:mb-5">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  {formText.title}
                </h2>
                <div className="w-10 sm:w-12 h-1 bg-[#ff7a00] rounded-full mx-auto mt-2" />
              </div>

              {/* Multi-step Form Body */}
              <AnimatePresence mode="wait">
                {step === 1 ? (
                  /* Step 1: Matching Screenshot Inputs */
                  <motion.form
                    key="step1"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleNext}
                    className="space-y-3 sm:space-y-4"
                  >
                    {/* I'm Moving From* */}
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                        {formText.fromLabel}
                      </label>
                      <input
                        type="text"
                        name="pickup"
                        value={formData.pickup}
                        onChange={handleChange}
                        placeholder={formText.fromPlaceholder}
                        className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm sm:text-base bg-white border ${
                          errors.pickup ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:border-[#ff7a00] focus:ring-[#ff7a00]/30'
                        } rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 shadow-2xs transition-all`}
                      />
                      {errors.pickup && (
                        <p className="text-[11px] sm:text-xs text-rose-600 mt-1 font-medium">{errors.pickup}</p>
                      )}
                    </div>

                    {/* Moving To* */}
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                        {formText.toLabel}
                      </label>
                      <input
                        type="text"
                        name="dropoff"
                        value={formData.dropoff}
                        onChange={handleChange}
                        placeholder={formText.toPlaceholder}
                        className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm sm:text-base bg-white border ${
                          errors.dropoff ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:border-[#ff7a00] focus:ring-[#ff7a00]/30'
                        } rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 shadow-2xs transition-all`}
                      />
                      {errors.dropoff && (
                        <p className="text-[11px] sm:text-xs text-rose-600 mt-1 font-medium">{errors.dropoff}</p>
                      )}
                    </div>

                    {/* Name* */}
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                        {formText.nameLabel}
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder={formText.namePlaceholder}
                        className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm sm:text-base bg-white border ${
                          errors.name ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:border-[#ff7a00] focus:ring-[#ff7a00]/30'
                        } rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 shadow-2xs transition-all`}
                      />
                      {errors.name && (
                        <p className="text-[11px] sm:text-xs text-rose-600 mt-1 font-medium">{errors.name}</p>
                      )}
                    </div>

                    {/* Phone* */}
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                        {formText.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        dir="ltr"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder={formText.phonePlaceholder}
                        className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm sm:text-base bg-white border ${
                          errors.phone ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-300 focus:border-[#ff7a00] focus:ring-[#ff7a00]/30'
                        } rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 shadow-2xs transition-all`}
                      />
                      {errors.phone && (
                        <p className="text-[11px] sm:text-xs text-rose-600 mt-1 font-medium">{errors.phone}</p>
                      )}
                    </div>

                    {/* Action: Next Button aligned to the right (matching screenshot) */}
                    <div className="pt-2 flex flex-col items-end gap-2">
                      <button
                        type="submit"
                        className="px-7 sm:px-8 py-2.5 sm:py-3 rounded-lg bg-[#ff7a00] hover:bg-[#ea6a00] active:scale-95 text-white font-bold text-sm sm:text-base shadow-md transition-all cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <span>{formText.nextBtn}</span>
                        {dir === 'rtl' ? (
                          <ArrowLeft className="w-4 h-4" />
                        ) : (
                          <ArrowRight className="w-4 h-4" />
                        )}
                      </button>

                      {/* Quick instant WhatsApp inquiry shortcut */}
                      <button
                        type="button"
                        onClick={handleQuickWhatsAppSubmit}
                        className="text-[11px] sm:text-xs text-emerald-700 hover:text-emerald-800 font-semibold cursor-pointer underline decoration-dotted transition-colors"
                      >
                        {formText.quickSubmitLink}
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  /* Step 2: Date, Move Size & Instant Submission */
                  <motion.form
                    key="step2"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.25 }}
                    onSubmit={handleStep2Submit}
                    className="space-y-3 sm:space-y-4"
                  >
                    {/* Header with Back button */}
                    <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer transition-colors"
                      >
                        {dir === 'rtl' ? <ChevronRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                        <span>{formText.backBtn}</span>
                      </button>
                      <span className="text-[11px] font-bold text-[#ff7a00] bg-orange-50 px-2 py-0.5 rounded-full border border-orange-200">
                        {formText.step2Title}
                      </span>
                    </div>

                    {/* Moving Date* */}
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                        {formText.dateLabel}
                      </label>
                      <input
                        type="text"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        placeholder={formText.datePlaceholder}
                        className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ff7a00] focus:ring-2 focus:ring-[#ff7a00]/30 shadow-2xs transition-all"
                      />
                    </div>

                    {/* Move Size / Property Type Chips */}
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1.5">
                        {formText.moveSizeLabel}
                      </label>
                      <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                        {moveSizes.map((size) => {
                          const isSelected = formData.moveSize === size.id;
                          return (
                            <button
                              key={size.id}
                              type="button"
                              onClick={() => handleMoveSizeSelect(size.id)}
                              className={`py-2 px-1.5 sm:px-2.5 text-[11px] sm:text-xs font-bold rounded-lg border text-center transition-all cursor-pointer truncate ${
                                isSelected
                                  ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              {size.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Additional Notes (Optional) */}
                    <div>
                      <label className="block text-xs sm:text-sm font-semibold text-slate-700 mb-1">
                        {formText.notesLabel}
                      </label>
                      <textarea
                        rows={2}
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder={formText.notesPlaceholder}
                        className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ff7a00] focus:ring-2 focus:ring-[#ff7a00]/30 shadow-2xs transition-all resize-none"
                      />
                    </div>

                    {/* Final Action: Submit via WhatsApp */}
                    <div className="pt-1.5">
                      <button
                        type="submit"
                        className="w-full py-3 px-4 rounded-xl text-sm sm:text-base font-bold text-white bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] transition-all shadow-lg shadow-emerald-700/20 border border-emerald-400/30 cursor-pointer flex items-center justify-center gap-2"
                      >
                        <FaWhatsapp className="w-5 h-5 text-white" />
                        <span>{formText.submitBtn}</span>
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Bottom Guarantee */}
              <div className="mt-3.5 pt-2.5 border-t border-slate-100 text-center">
                <p className="text-[10px] sm:text-[11px] text-slate-500 font-semibold leading-tight">
                  {formText.trustNote}
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* MOBILE VIEW ONLY: CTAs & Trust Badges Below Form Card */}
        <div className="block lg:hidden mt-6 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-5 max-w-sm mx-auto">
            <a
              href="https://wa.me/966547469226"
              onClick={() => trackWhatsAppClick('hero_mobile_cta', 'Hero Mobile WhatsApp')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-5 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-md flex items-center justify-center gap-2"
            >
              <FaWhatsapp className="w-4 h-4 text-white" />
              <span>{t.hero?.whatsapp || 'WhatsApp'}</span>
            </a>

            <a
              href="tel:+966547469226"
              onClick={() => trackPhoneClick('hero_mobile_cta')}
              className="w-full py-3 px-5 rounded-xl text-sm font-bold text-white bg-slate-900 border border-slate-700 shadow-md flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>{t.hero?.callNow || 'Call Now'}</span>
            </a>
          </div>

          {/* Mini Trust Stats */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-300 font-semibold">
            <span>🛡️ 100% Safe Transit</span>
            <span>•</span>
            <span>⏱️ 30-Min Dispatch</span>
            <span>•</span>
            <span>✨ Zero Hidden Fees</span>
          </div>
        </div>

      </div>

      {/* Subtle Scroll Down Indicator */}
      <div
        className="absolute bottom-2 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1 cursor-pointer opacity-70 hover:opacity-100 transition-opacity"
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown className="w-4 h-4 text-white animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
