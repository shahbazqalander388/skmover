import { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import {
  Shield,
  Home,
  Building,
  Warehouse,
  Wrench,
  CheckCircle2,
  Phone,
  ArrowRight,
  ChevronRight,
  Layers,
  BadgeDollarSign,
  HelpCircle,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import Layout from '../components/layout/Layout';
import PageSeo from '../seo/PageSeo';
import JsonLd from '../seo/JsonLd';
import ContactCTA from '../components/sections/ContactCTA';
import RiyadhDistrictLinks from '../components/sections/RiyadhDistrictLinks';
import { SERVICES_DATA, getServiceBySlug, getServiceSeo } from '../data/servicesData';
import { serviceDetailSchemas } from '../seo/schemas';
import { useLanguage } from '../context/LanguageContext';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/gtm';

const iconMap = {
  shield: Shield,
  home: Home,
  building: Building,
  warehouse: Warehouse,
  wrench: Wrench,
};

const labelsByLang = {
  en: {
    home: 'Home',
    services: 'Services',
    whatsappBtn: 'Book via WhatsApp',
    callBtn: 'Call +966 54 746 9226',
    highlightsTitle: 'What Is Included',
    processBadge: 'Step-by-Step',
    processTitle: 'How This Service Works',
    pricingBadge: 'Transparent Estimates',
    pricingTitle: 'Estimated Pricing in Riyadh (SAR)',
    pricingNote: 'Final fixed quote depends on floor level, packing volume, and distance.',
    faqTitle: 'Service FAQs',
    otherServicesTitle: 'Explore Other Riyadh Moving Services',
    viewService: 'View Details',
  },
  ar: {
    home: 'الرئيسية',
    services: 'الخدمات',
    whatsappBtn: 'احجز عبر واتساب',
    callBtn: 'اتصل 9226 746 54 966+',
    highlightsTitle: 'مميزات الخدمة',
    processBadge: 'خطوات التنفيذ',
    processTitle: 'كيف ننفذ الخدمة خطوة بخطوة',
    pricingBadge: 'أسعار تقديرية شفافة',
    pricingTitle: 'الأسعار التقديرية في الرياض (ريال سعودي)',
    pricingNote: 'يتم تحديد السعر النهائي الثابت بناءً على حجم الأثاث والدور والمسافة.',
    faqTitle: 'الأسئلة الشائعة حول الخدمة',
    otherServicesTitle: 'خدمات نقل عفش أخرى بالرياض',
    viewService: 'عرض التفاصيل',
  },
  ur: {
    home: 'ہوم',
    services: 'سروسز',
    whatsappBtn: 'واٹس ایپ پر بک کریں',
    callBtn: 'کال کریں +966 54 746 9226',
    highlightsTitle: 'اس سروس میں کیا شامل ہے',
    processBadge: 'مرحلہ وار عمل',
    processTitle: 'ہم یہ سروس کیسے فراہم کرتے ہیں',
    pricingBadge: 'شفاف تخمینہ',
    pricingTitle: 'ریاض میں متوقع قیمتیں (SAR)',
    pricingNote: 'حتمی فکسڈ قیمت سامان کی مقدار، منزل اور فاصلے کے مطابق طے ہوتی ہے۔',
    faqTitle: 'اس سروس کے عام سوالات',
    otherServicesTitle: 'ریاض کی دیگر موونگ سروسز دیکھیں',
    viewService: 'تفصیل دیکھیں',
  },
};

const ServiceDetailPage = () => {
  const { serviceSlug } = useParams();
  const { language, dir, localizePath } = useLanguage();
  const service = getServiceBySlug(serviceSlug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceSlug]);

  if (!service) {
    return <Navigate to={localizePath('/services')} replace />;
  }

  const seo = getServiceSeo(service, language);
  const content = service.content[language] || service.content.en;
  const shortName = service.shortName[language] || service.shortName.en;
  const labels = labelsByLang[language] || labelsByLang.en;
  const Icon = iconMap[service.icon] || Layers;
  const otherServices = SERVICES_DATA.filter((item) => item.slug !== service.slug);

  const whatsappUrl = `https://wa.me/966547469226?text=${encodeURIComponent(
    `Hello SK Movers, I would like a quote for ${service.shortName.en} in Riyadh.`
  )}`;

  return (
    <Layout>
      <PageSeo
        title={seo.title}
        description={seo.description}
        path={`/services/${service.slug}`}
        keywords={seo.keywords}
      />
      <JsonLd data={serviceDetailSchemas(service, language)} />

      {/* Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="bg-slate-100 border-b border-slate-200 py-3 px-4 sm:px-8" dir={dir}>
        <div className="max-w-7xl mx-auto flex flex-wrap items-center gap-2 text-xs text-slate-600 font-semibold">
          <Link to={localizePath('/')} className="hover:text-amber-800 transition-colors">
            {labels.home}
          </Link>
          <ChevronRight className={`w-3.5 h-3.5 text-slate-400 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          <Link to={localizePath('/services')} className="hover:text-amber-800 transition-colors">
            {labels.services}
          </Link>
          <ChevronRight className={`w-3.5 h-3.5 text-slate-400 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          <span className="text-amber-700 font-bold">{shortName}</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        dir={dir}
        className="relative py-14 lg:py-20 overflow-hidden bg-gradient-to-b from-amber-50/30 via-white to-slate-50 border-b border-slate-200"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 mb-5">
            <Icon className="w-3.5 h-3.5 text-amber-700" />
            <span>{content.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 leading-tight mb-5 tracking-tight">
            {content.h1}
          </h1>

          <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-7 max-w-3xl mx-auto font-medium">
            {content.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(`service_${service.slug}`, service.shortName.en)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-lg transition-all hover:scale-105"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>{labels.whatsappBtn}</span>
            </a>

            <a
              href="tel:+966547469226"
              onClick={() => trackPhoneClick(`service_${service.slug}`)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl font-bold text-white bg-slate-950 hover:bg-slate-900 shadow-lg transition-all hover:scale-105"
            >
              <Phone className="w-5 h-5 text-amber-300" />
              <span dir="ltr">{labels.callBtn}</span>
            </a>
          </div>

          {/* Overview & Highlights */}
          <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8 text-start">
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-medium mb-6">
              {content.overview}
            </p>
            <h2 className="text-sm font-black text-slate-950 uppercase tracking-wider mb-3">
              {labels.highlightsTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {content.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm font-semibold text-slate-800"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Process */}
      <section dir={dir} className="py-14 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="section-badge mx-auto mb-3 bg-amber-100 text-amber-900 border-amber-300 font-bold">
              {labels.processBadge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              {labels.processTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {content.processSteps.map((step) => (
              <div
                key={step.step}
                className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-300 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-950 text-amber-300 font-black text-sm flex items-center justify-center mb-4">
                  {step.step}
                </div>
                <h3 className="text-base font-bold text-slate-950 mb-2">{step.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Estimates */}
      <section dir={dir} className="py-14 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="section-badge mx-auto mb-3 bg-emerald-50 text-emerald-800 border-emerald-200 font-bold">
              <BadgeDollarSign className="w-3.5 h-3.5 text-emerald-700" />
              <span>{labels.pricingBadge}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mb-2">
              {labels.pricingTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">{labels.pricingNote}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-base font-bold text-slate-900 mb-2">{tier.name}</h3>
                  <div className="text-2xl font-black text-amber-700 mb-3">{tier.rangeSar}</div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
                    {tier.scope}
                  </p>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-slate-950 hover:bg-slate-800 transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-emerald-400" />
                  <span>{labels.whatsappBtn}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service FAQs */}
      <section dir={dir} className="py-14 lg:py-18 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <HelpCircle className="w-8 h-8 text-amber-600 mx-auto mb-2" />
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              {labels.faqTitle}
            </h2>
          </div>

          <div className="space-y-4">
            {content.faqs.map((faq) => (
              <div key={faq.q} className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <h3 className="text-base font-bold text-slate-950 mb-2">{faq.q}</h3>
                <p className="text-sm text-slate-700 leading-relaxed font-medium">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Services Internal Links */}
      <section dir={dir} className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl sm:text-2xl font-black text-slate-950 mb-6 tracking-tight">
            {labels.otherServicesTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                to={localizePath(`/services/${item.slug}`)}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 hover:shadow-md transition-all flex items-center justify-between gap-3 group"
              >
                <div>
                  <div className="text-sm font-bold text-slate-950 group-hover:text-amber-800 transition-colors">
                    {item.shortName[language] || item.shortName.en}
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{labels.viewService}</div>
                </div>
                <ArrowRight
                  className={`w-4 h-4 text-slate-400 group-hover:text-amber-700 shrink-0 ${
                    dir === 'rtl' ? 'rotate-180' : ''
                  }`}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RiyadhDistrictLinks />
      <ContactCTA />
    </Layout>
  );
};

export default ServiceDetailPage;
