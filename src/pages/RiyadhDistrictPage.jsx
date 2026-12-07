import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  Truck,
  Shield,
  Clock,
  MapPin,
  Phone,
  CheckCircle2,
  ArrowRight,
  Box,
  Wrench,
  Home,
  Building,
  ChevronRight,
  Route,
  Landmark,
  Lightbulb,
  Star,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import Layout from '../components/layout/Layout';
import PageSeo from '../seo/PageSeo';
import JsonLd from '../seo/JsonLd';
import { districtSchemas } from '../seo/schemas';
import {
  getDistrictBySlug,
  resolveDistrictAlias,
  getNearbyDistricts,
} from '../data/riyadhDistricts';
import { SERVICES_DATA } from '../data/servicesData';
import { useLanguage } from '../context/LanguageContext';
import useReviewSummary from '../hooks/useReviewSummary';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/gtm';

const uiCopy = {
  en: {
    home: 'Home',
    riyadh: 'Riyadh',
    dispatchBanner: (name, time) =>
      `Local moving crew operating in ${name} with ${time} average dispatch time.`,
    whatsappCta: (name) => `WhatsApp Quote in ${name}`,
    callCta: 'Call +966 54 746 9226',
    micro: ['100% Insured Moves', 'Carpenter On Crew', 'Multi-Layer Packing', '24/7 Availability'],
    localSectionTitle: (name, ar) => `Comprehensive Moving Solutions in ${name} (${ar})`,
    localSectionSub: (name) =>
      `Tailored residential and corporate relocation engineered for homes, villas, and apartments in ${name}, Riyadh.`,
    propertyTitle: (name) => `Property Profile & Access Logistics in ${name}`,
    roadsTitle: 'Major Roads & Highway Access',
    landmarksTitle: 'Nearby Landmarks & Hubs',
    tipsBadge: 'Neighborhood Advice',
    tipsTitle: (name) => `Local Moving Tips for ${name}`,
    dispatcherTitle: (name) => `Ready to Move in ${name}?`,
    dispatcherDesc:
      'Get an instant quote and book your local moving truck today. Professional movers, guaranteed pricing, and safe transport.',
    dispatcherBtn: (name) => `Chat with ${name} Dispatcher`,
    reviewsTitle: (name) => `Customer Reviews Near ${name}, Riyadh`,
    reviewsSub: 'Verified feedback from moving clients across Riyadh',
    seeAllReviews: 'View All Reviews',
    faqTitle: (name) => `Frequently Asked Questions for ${name} Moving`,
    faqSub: (name) => `Answers to common moving queries in ${name}, Riyadh.`,
    nearbyTitle: (zone) => `Movers in Nearby Riyadh Districts (${zone})`,
    nearbySub: 'Explore our dedicated moving teams in adjacent neighborhoods',
    viewAll18: 'View All 18 Districts',
  },
  ar: {
    home: 'الرئيسية',
    riyadh: 'الرياض',
    dispatchBanner: (name, time) =>
      `فريق نقل عفش متمركز في ${name} بمتوسط وصول ${time}.`,
    whatsappCta: (name) => `تسعيرة واتساب في ${name}`,
    callCta: 'اتصل +966 54 746 9226',
    micro: ['نقل مؤمّن 100%', 'نجارون محترفون', 'تغليف ثلاثي الطبقات', 'متاح 24/7'],
    localSectionTitle: (name, ar) => `حلول نقل العفش المتكاملة في ${ar} (${name})`,
    localSectionSub: (name) =>
      `خدمات نقل مخصصة للفلل والشقق والمكاتب في ${name} بالرياض بأعلى معايير الأمان.`,
    propertyTitle: (name) => `طبيعة العقارات ومواقف التحميل في ${name}`,
    roadsTitle: 'أهم الطرق والمخارج الرئيسية',
    landmarksTitle: 'المعالم والمراكز القريبة',
    tipsBadge: 'إرشادات محلية',
    tipsTitle: (name) => `نصائح نقل الأثاث في ${name}`,
    dispatcherTitle: (name) => `جاهز للانتقال في ${name}؟`,
    dispatcherDesc:
      'احصل على تسعيرة فورية واحجز شاحنة الدينا اليوم مع نجارين محترفين وأسعار ثابتة.',
    dispatcherBtn: (name) => `تحدث مع منسق ${name}`,
    reviewsTitle: (name) => `تقييمات العملاء في ${name} والرياض`,
    reviewsSub: 'آراء حقيقية من عملاء النقل في أنحاء الرياض',
    seeAllReviews: 'عرض جميع التقييمات',
    faqTitle: (name) => `الأسئلة الشائعة حول نقل العفش في ${name}`,
    faqSub: (name) => `إجابات سريعة حول النقل في ${name}، الرياض.`,
    nearbyTitle: (zone) => `شركات نقل عفش في الأحياء المجاورة (${zone})`,
    nearbySub: 'استكشف فرقنا المتمركزة في الأحياء القريبة منك',
    viewAll18: 'عرض الـ 18 حي بالرياض',
  },
  ur: {
    home: 'ہوم',
    riyadh: 'ریاض',
    dispatchBanner: (name, time) =>
      `${name} میں مقامی موونگ ٹیم ${time} کے اندر روانگی کے لیے دستیاب ہے۔`,
    whatsappCta: (name) => `${name} میں واٹس ایپ کوٹیشن`,
    callCta: 'کال کریں +966 54 746 9226',
    micro: ['100% محفوظ شفٹنگ', 'ماہر کارپینٹرز', 'ملٹی لیئر پیکنگ', '24/7 سروس'],
    localSectionTitle: (name, ar) => `${name}، ریاض (${ar}) میں مکمل موونگ سروسز`,
    localSectionSub: (name) =>
      `${name} میں ولاز، اپارٹمنٹس اور دفاتر کے لیے خصوصی ڈیزائن کردہ محفوظ شفٹنگ سروسز۔`,
    propertyTitle: (name) => `${name} میں عمارات اور لوڈنگ لاجسٹکس`,
    roadsTitle: 'اہم سڑکیں اور ہائی وے ایگزٹس',
    landmarksTitle: 'قریبی مشہور مقامات',
    tipsBadge: 'مقامی رہنمائی',
    tipsTitle: (name) => `${name} میں شفٹنگ کے اہم مشورے`,
    dispatcherTitle: (name) => `${name} میں شفٹ ہونے کے لیے تیار ہیں؟`,
    dispatcherDesc:
      'آج ہی فوری کوٹیشن لیں اور مقامی موونگ ٹرک بک کریں۔ پروفیشنل موورز اور شفاف ریٹس۔',
    dispatcherBtn: (name) => `${name} ڈسپیچر سے بات کریں`,
    reviewsTitle: (name) => `${name} اور ریاض میں صارفین کے ریویوز`,
    reviewsSub: 'ریاض بھر کے مطمئن کسٹمرز کے حقیقی تجربات',
    seeAllReviews: 'تمام ریویوز دیکھیں',
    faqTitle: (name) => `${name} میں شفٹنگ کے عام سوالات`,
    faqSub: (name) => `${name}، ریاض میں موونگ سے متعلق اہم معلومات۔`,
    nearbyTitle: (zone) => `قریبی ریاض اضلاع میں موورز (${zone})`,
    nearbySub: 'ملحقہ محلوں میں ہماری قریبی ٹیمیں دیکھیں',
    viewAll18: 'تمام 18 اضلاع دیکھیں',
  },
};

const RiyadhDistrictPage = () => {
  const { slug } = useParams();
  const { t, language, dir, localizePath } = useLanguage();
  const { reviews: liveReviews } = useReviewSummary();

  const district = getDistrictBySlug(slug);
  const aliasedDistrict = !district ? resolveDistrictAlias(slug) : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!district && aliasedDistrict) {
    return <Navigate to={localizePath(`/riyadh/${aliasedDistrict.slug}`)} replace />;
  }

  if (!district) {
    return <Navigate to={localizePath('/service-areas')} replace />;
  }

  const copy = uiCopy[language] || uiCopy.en;
  const localName =
    language === 'ar'
      ? district.nameAr
      : language === 'ur'
      ? district.nameUr || district.nameEn
      : district.nameEn;

  const localizedSeo =
    language === 'ar' && district.seo?.ar
      ? district.seo.ar
      : language === 'ur' && district.seo?.ur
      ? district.seo.ur
      : {
          title: district.metaTitle,
          description: district.metaDesc,
          keywords: `movers in ${district.nameEn} riyadh, نقل عفش ${district.nameAr}, شركة نقل اثاث ${district.nameAr}, house shifting ${district.nameEn}, best movers ${district.nameEn}`,
        };

  const majorRoads = district.majorRoads?.[language] || district.majorRoads?.en || district.landmarks || [];
  const nearbyLandmarks = district.nearbyLandmarks?.[language] || district.nearbyLandmarks?.en || district.landmarks || [];
  const propertyFocus = district.propertyFocus?.[language] || district.propertyFocus?.en || '';
  const localMovingTips = district.localMovingTips?.[language] || district.localMovingTips?.en || [];

  const nearby = getNearbyDistricts(district.slug, 4);
  const whatsappUrl = `https://wa.me/966547469226?text=${encodeURIComponent(
    `Hello SK Movers, I need moving services in ${district.nameEn} Riyadh`
  )}`;

  // Filter relevant reviews (preferring mentions of district/Riyadh, fallback to newest live or static reviews)
  const fallbackStaticReviews = (t.testimonials?.items || []).slice(0, 3).map((item, idx) => ({
    _id: `static-${idx}`,
    name: item.name,
    rating: item.rating || 5,
    comment: item.text,
    location: item.location,
  }));

  const relevantReviews = (() => {
    if (!Array.isArray(liveReviews) || liveReviews.length === 0) {
      return fallbackStaticReviews;
    }
    const lowerName = district.nameEn.toLowerCase();
    const matching = liveReviews.filter(
      (r) =>
        r.comment?.toLowerCase().includes(lowerName) ||
        r.comment?.toLowerCase().includes('riyadh') ||
        r.comment?.includes(district.nameAr)
    );
    const ordered = [...matching, ...liveReviews.filter((r) => !matching.includes(r))];
    return ordered.slice(0, 3);
  })();

  const districtFaqs = [
    {
      q: `How quickly can your moving trucks arrive in ${district.nameEn}?`,
      qAr: `ما هي سرعة وصول سيارات نقل العفش إلى ${district.nameAr}؟`,
      a: `SK Movers maintains dedicated local crews near ${majorRoads[0] || district.nameEn}, enabling a ${district.dispatchTime} dispatch time across ${district.nameEn} (${district.postalCode}).`,
      aAr: `تمتلك اس كي موفرز فرق عمل متمركزة بالقرب من ${district.nameAr}، مما يتيح الوصول خلال ${district.dispatchTime}.`,
    },
    {
      q: `Do you provide furniture dismantling and assembly in ${district.nameEn}?`,
      qAr: `هل توفرون خدمة فك وتركيب الأثاث في ${district.nameAr}؟`,
      a: `Yes! Our experienced carpenters dismantle, wrap, transport, and reassemble master bedrooms, IKEA PAX wardrobes, kitchens, and curtains in ${district.nameEn}.`,
      aAr: `نعم، نوفر نجارين محترفين لفك وتركيب غرف النوم الرئيسية، دواليب ايكيا، المطابخ، والستائر في ${district.nameAr}.`,
    },
    {
      q: `What moving tips apply specifically to ${district.nameEn}?`,
      qAr: `ما هي أهم نصائح النقل في ${district.nameAr}؟`,
      a: localMovingTips[0] || `We schedule off-peak dispatch windows and bring triple-layer bubble wrap and corner protection tailored to ${district.nameEn} residences.`,
      aAr: district.localMovingTips?.ar?.[0] || `ننسق مواعيد التحميل خارج أوقات الذروة مع توفير تغليف ثلاثي الطبقات لحماية أثاثك.`,
    },
  ];

  return (
    <Layout>
      <PageSeo
        title={localizedSeo.title}
        description={localizedSeo.description}
        path={`/riyadh/${district.slug}`}
        keywords={localizedSeo.keywords}
      />
      <JsonLd data={districtSchemas(district, language)} />

      {/* Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="bg-slate-100 border-b border-slate-200 py-3 px-4 sm:px-8" dir={dir}>
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-xs text-slate-600 font-semibold">
          <Link to={localizePath('/')} className="hover:text-amber-800 transition-colors">
            {copy.home}
          </Link>
          <ChevronRight className={`w-3.5 h-3.5 text-slate-400 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          <Link to={localizePath('/#service-areas')} className="hover:text-amber-800 transition-colors">
            {copy.riyadh}
          </Link>
          <ChevronRight className={`w-3.5 h-3.5 text-slate-400 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          <span className="text-amber-700 font-bold">
            {district.nameEn} ({district.nameAr})
          </span>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="relative py-14 lg:py-20 overflow-hidden bg-gradient-to-b from-amber-50/20 via-white to-slate-50 border-b border-slate-200"
        dir={dir}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 mb-5">
              <MapPin className="w-3.5 h-3.5 text-amber-700" />
              <span>
                {district.zone} • {district.nameAr} • {district.postalCode}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 leading-tight mb-5 tracking-tight">
              {language === 'ar' ? (
                <>
                  نقل عفش في {district.nameAr}، الرياض |{' '}
                  <span className="gradient-text-gold">اس كي موفرز</span>
                </>
              ) : language === 'ur' ? (
                <>
                  {district.nameUr || district.nameEn}، ریاض میں موورز اینڈ پیکرز |{' '}
                  <span className="gradient-text-gold">{district.nameAr}</span>
                </>
              ) : (
                <>
                  Movers &amp; Packers in {district.nameEn}, Riyadh |{' '}
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #b45309 0%, #d97706 60%, #1e40af 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    شركة نقل عفش {district.nameAr}
                  </span>
                </>
              )}
            </h1>

            <div className="inline-block bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 mb-7 text-center shadow-xs">
              <div className="flex items-center justify-center gap-2.5 text-sm sm:text-base font-bold text-amber-950">
                <Clock className="w-5 h-5 text-amber-700 shrink-0" />
                <span>{copy.dispatchBanner(localName, district.dispatchTime)}</span>
              </div>
            </div>

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto font-medium">
              {localizedSeo.description}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick(`district_page_${district.slug}`, district.nameEn)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-700/20 transition-all hover:scale-105 border border-emerald-400/40"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>{copy.whatsappCta(localName)}</span>
              </a>

              <a
                href="tel:+966547469226"
                onClick={() => trackPhoneClick(`district_page_${district.slug}`)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl font-bold text-white bg-slate-950 hover:bg-slate-900 shadow-lg shadow-black/15 transition-all hover:scale-105 border border-slate-800"
              >
                <Phone className="w-5 h-5 text-amber-300" />
                <span dir="ltr">{copy.callCta}</span>
              </a>
            </div>

            {/* Micro Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-800 font-bold">
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-2 justify-center">
                <Shield className="w-4 h-4 text-emerald-600" />
                <span>{copy.micro[0]}</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-2 justify-center">
                <Wrench className="w-4 h-4 text-blue-600" />
                <span>{copy.micro[1]}</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-2 justify-center">
                <Box className="w-4 h-4 text-amber-600" />
                <span>{copy.micro[2]}</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-2 justify-center">
                <Clock className="w-4 h-4 text-sky-600" />
                <span>{copy.micro[3]}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hyper-Local Roads, Landmarks, Property Profile & Tips */}
      <section className="py-14 lg:py-18 bg-white border-b border-slate-200" dir={dir}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Property Focus */}
            <div className="lg:col-span-1 p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center mb-4">
                <Building className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-black text-slate-950 mb-3">
                {copy.propertyTitle(localName)}
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">{propertyFocus}</p>
            </div>

            {/* Major Roads */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-4">
                <Route className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-black text-slate-950 mb-3">{copy.roadsTitle}</h2>
              <ul className="space-y-2.5">
                {majorRoads.map((road) => (
                  <li key={road} className="flex items-start gap-2.5 text-sm font-semibold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{road}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Nearby Landmarks */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
                <Landmark className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-black text-slate-950 mb-3">{copy.landmarksTitle}</h2>
              <ul className="space-y-2.5">
                {nearbyLandmarks.map((landmark) => (
                  <li key={landmark} className="flex items-start gap-2.5 text-sm font-semibold text-slate-800">
                    <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{landmark}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Local Moving Tips & Dispatcher Card */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="p-6 sm:p-8 rounded-3xl bg-amber-50/50 border border-amber-200">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">
                <Lightbulb className="w-4 h-4 text-amber-600" />
                <span>{copy.tipsBadge}</span>
              </div>
              <h2 className="text-2xl font-black text-slate-950 mb-4 tracking-tight">
                {copy.tipsTitle(localName)}
              </h2>
              <ul className="space-y-3 mb-5">
                {localMovingTips.map((tip) => (
                  <li key={tip} className="flex items-start gap-3 text-sm text-slate-800 font-medium leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0 mt-1" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 pt-3 border-t border-amber-200/70">
                {district.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="px-3 py-1 rounded-full text-xs font-bold bg-white text-slate-800 border border-amber-200"
                  >
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 text-center shadow-md">
              <div className="inline-flex p-3 rounded-2xl bg-amber-100 text-amber-800 mb-4">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-2">
                {copy.dispatcherTitle(localName)}
              </h3>
              <p className="text-slate-600 text-sm mb-6 max-w-md mx-auto font-medium">
                {copy.dispatcherDesc}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-3.5 px-7 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-md transition-transform hover:scale-105 text-sm"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>{copy.dispatcherBtn(localName)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Local Services Section */}
      <section className="py-14 lg:py-18 bg-slate-50 border-b border-slate-200" dir={dir}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mb-3 tracking-tight">
              {copy.localSectionTitle(district.nameEn, district.nameAr)}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-medium">
              {copy.localSectionSub(localName)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SERVICES_DATA.map((service) => (
              <Link
                key={service.slug}
                to={localizePath(`/services/${service.slug}`)}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <h3 className="text-slate-950 font-bold text-sm sm:text-base mb-2 group-hover:text-amber-800 transition-colors">
                    {service.shortName[language] || service.shortName.en}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                    {(service.seo[language] || service.seo.en).description}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-amber-700">
                  <Home className="w-3.5 h-3.5" />
                  <span>{district.nameEn}</span>
                  <ArrowRight className={`w-3 h-3 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Customer Reviews */}
      <section className="py-14 bg-white border-b border-slate-200" dir={dir}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
            <div>
              <h2 className="text-2xl font-black text-slate-950 tracking-tight">
                {copy.reviewsTitle(localName)}
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm font-medium mt-1">{copy.reviewsSub}</p>
            </div>
            <Link
              to={localizePath('/reviews')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-700 hover:text-amber-800"
            >
              <span>{copy.seeAllReviews}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relevantReviews.map((review) => (
              <article
                key={review._id}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex gap-0.5 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-4 h-4 ${
                          (review.rating || 5) >= star
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-slate-200 fill-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-slate-700 text-sm italic leading-relaxed font-medium">
                    "{review.comment}"
                  </p>
                </div>
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">{review.name}</span>
                  <span className="text-slate-500 font-medium">{review.location || 'Riyadh'}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* District FAQ Section */}
      <section className="py-14 lg:py-18 bg-slate-50 border-b border-slate-200" dir={dir}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mb-2 tracking-tight">
              {copy.faqTitle(localName)}
            </h2>
            <p className="text-slate-600 text-sm font-medium">{copy.faqSub(localName)}</p>
          </div>

          <div className="space-y-4">
            {districtFaqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <h3 className="text-slate-950 font-bold text-base mb-2">{faq.q}</h3>
                <p className="text-slate-700 text-sm leading-relaxed mb-3 font-medium">{faq.a}</p>
                <div className="pt-3 border-t border-slate-100 text-right" dir="rtl">
                  <span className="text-amber-800 font-bold text-sm block mb-1">{faq.qAr}</span>
                  <span className="text-slate-600 text-xs block leading-relaxed font-medium">
                    {faq.aAr}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Districts Silo Linking Hub */}
      <section className="py-14 bg-white" dir={dir}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                {copy.nearbyTitle(district.zone)}
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1 font-medium">{copy.nearbySub}</p>
            </div>
            <Link
              to={localizePath('/#riyadh-districts')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-700 hover:text-amber-800"
            >
              <span>{copy.viewAll18}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {nearby.map((item) => (
              <Link
                key={item.slug}
                to={localizePath(`/riyadh/${item.slug}`)}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 hover:bg-amber-50/30 transition-all group flex items-center justify-between"
              >
                <div>
                  <div className="text-sm font-bold text-slate-950 group-hover:text-amber-900 transition-colors">
                    {item.nameEn}
                  </div>
                  <div className="text-xs text-slate-500 font-arabic font-semibold">
                    نقل عفش {item.nameAr}
                  </div>
                </div>
                <ArrowRight
                  className={`w-4 h-4 text-slate-400 group-hover:text-amber-700 transition-all ${
                    dir === 'rtl' ? 'rotate-180' : ''
                  }`}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default RiyadhDistrictPage;
