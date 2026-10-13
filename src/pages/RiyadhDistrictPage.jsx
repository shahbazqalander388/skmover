import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  Truck, Shield, Clock, MapPin, Phone, CheckCircle2, 
  ArrowRight, Box, Wrench, Home, Building, ChevronRight
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import Layout from '../components/layout/Layout';
import PageSeo from '../seo/PageSeo';
import JsonLd from '../seo/JsonLd';
import { districtSchemas } from '../seo/schemas';
import { getDistrictBySlug, getNearbyDistricts } from '../data/riyadhDistricts';
import { useLanguage } from '../context/LanguageContext';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/gtm';

const RiyadhDistrictPage = () => {
  const { slug } = useParams();
  const { dir } = useLanguage();
  const district = getDistrictBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!district) {
    return <Navigate to="/service-areas" replace />;
  }

  const nearby = getNearbyDistricts(district.slug, 4);
  const whatsappUrl = `https://wa.me/966547469226?text=Hello%20SK%20Movers,%20I%20need%20moving%20services%20in%20${encodeURIComponent(district.nameEn)}%20Riyadh`;

  const districtFaqs = [
    {
      q: `How quickly can your moving trucks arrive in ${district.nameEn}?`,
      qAr: `ما هي سرعة وصول سيارات نقل العفش إلى ${district.nameAr}؟`,
      a: `SK Movers maintains dedicated local crews and enclosed moving trucks stationed around ${district.nameEn}, enabling a rapid 30-45 minute dispatch time across all streets and residential blocks.`,
      aAr: `تمتلك اس كي موفرز فرق عمل وسيارات دينا متمركزة بالقرب من ${district.nameAr}، مما يتيح لنا الوصول إلى موقعكم خلال 30 إلى 45 دقيقة فقط من تأكيد الطلب.`,
    },
    {
      q: `Do you provide furniture dismantling and assembly in ${district.nameEn}?`,
      qAr: `هل توفرون خدمة فك وتركيب الأثاث في ${district.nameAr}؟`,
      a: `Yes! Our experienced carpenters expertly dismantle, package, transport, and reassemble master bedrooms, modular kitchens, closets, televisions, and curtain fixtures with total precision.`,
      aAr: `نعم، نوفر نجارين محترفين لفك وتركيب غرف النوم الرئيسية، المطابخ، الخزائن، الشاشات، والستائر بأعلى معايير الدقة والضمان.`,
    },
    {
      q: `What packing materials are used for moves in ${district.nameEn}?`,
      qAr: `ما هي خامات التغليف المستخدمة لنقل الأثاث في ${district.nameAr}؟`,
      a: `We utilize export-grade triple-layer bubble wrap, heavy-duty corrugated cartons, heavy stretch film, and thick moving blankets to protect delicate and high-value furniture against scratches and road vibrations.`,
      aAr: `نستخدم أفضل خامات التغليف العالمية من بلاستيك الفقاعات ثلاثي الطبقات، والكراتين المقواة، والنايلون الحراري، وبطانيات الأثاث لحماية جميع المنقولات من الخدوش والصدمات.`,
    },
  ];

  return (
    <Layout>
      <PageSeo
        title={district.metaTitle}
        description={district.metaDesc}
        path={`/riyadh/${district.slug}`}
        keywords={`movers in ${district.nameEn} riyadh, نقل عفش ${district.nameAr}, شركة نقل اثاث ${district.nameAr}, house shifting ${district.nameEn}, best movers ${district.nameEn}`}
      />
      <JsonLd data={districtSchemas(district)} />

      {/* Breadcrumb Bar */}
      <nav aria-label="Breadcrumb" className="bg-slate-100 border-b border-slate-200 py-3 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs text-slate-600 font-semibold">
          <Link to="/" className="hover:text-amber-800 transition-colors">Home</Link>
          <ChevronRight className={`w-3.5 h-3.5 text-slate-400 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          <Link to="/#service-areas" className="hover:text-amber-800 transition-colors">Riyadh</Link>
          <ChevronRight className={`w-3.5 h-3.5 text-slate-400 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
          <span className="text-amber-700 font-bold">{district.nameEn} ({district.nameAr})</span>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-14 lg:py-20 overflow-hidden bg-gradient-to-b from-amber-50/20 via-white to-slate-50 border-b border-slate-200" dir={dir}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            
            {/* Zone Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-900 bg-amber-100 border border-amber-300 mb-5">
              <MapPin className="w-3.5 h-3.5 text-amber-700" />
              <span>{district.zone} • {district.nameAr}</span>
            </div>

            {/* Dynamic H1 */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 leading-tight mb-5 tracking-tight">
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
            </h1>

            {/* Location Context Banner */}
            <div className="inline-block bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 mb-7 text-left sm:text-center shadow-xs">
              <div className="flex items-center justify-center gap-2.5 text-sm sm:text-base font-bold text-amber-950">
                <Clock className="w-5 h-5 text-amber-700 shrink-0" />
                <span>Local moving crew operating in {district.nameEn} with 30-45 minute dispatch time.</span>
              </div>
            </div>

            <p className="text-slate-700 text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto font-medium">
              {district.metaDesc}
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
                <span>WhatsApp Quote in {district.nameEn}</span>
              </a>

              <a
                href="tel:+966547469226"
                onClick={() => trackPhoneClick(`district_page_${district.slug}`)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 py-3.5 px-7 rounded-xl font-bold text-white bg-slate-950 hover:bg-slate-900 shadow-lg shadow-black/15 transition-all hover:scale-105 border border-slate-800"
              >
                <Phone className="w-5 h-5 text-amber-300" />
                <span>Call +966 54 746 9226</span>
              </a>
            </div>

            {/* Micro Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-slate-800 font-bold">
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-2 justify-center">
                <Shield className="w-4 h-4 text-emerald-600" />
                <span>100% Insured Moves</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-2 justify-center">
                <Wrench className="w-4 h-4 text-blue-600" />
                <span>Carpenter On Crew</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-2 justify-center">
                <Box className="w-4 h-4 text-amber-600" />
                <span>Multi-Layer Packing</span>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs flex items-center gap-2 justify-center">
                <Clock className="w-4 h-4 text-sky-600" />
                <span>24/7 Availability</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Local Services Section */}
      <section className="py-14 lg:py-20 bg-slate-50 border-t border-slate-200" dir={dir}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mb-3 tracking-tight">
              Comprehensive Moving Solutions in {district.nameEn} ({district.nameAr})
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-medium">
              Tailored residential and corporate relocation services engineered for homes, villas, and apartments in {district.nameEn}, Riyadh.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 mb-4">
                <Home className="w-6 h-6" />
              </div>
              <h3 className="text-slate-950 font-bold text-lg mb-2">Residential House Shifting</h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                Full-service villa and apartment moving across {district.nameEn} with furniture disassembly, padded wrapping, and safe placement.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-4">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="text-slate-950 font-bold text-lg mb-2">Furniture Dismantling &amp; Assembly</h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                Expert carpenters handle IKEA, Turkish, Italian, and custom furniture setups in {district.nameEn} with factory accuracy.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-4">
                <Box className="w-6 h-6" />
              </div>
              <h3 className="text-slate-950 font-bold text-lg mb-2">Triple-Layer Packing</h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                Corrugated cartons, bubble wrap, stretch film, and wardrobe boxes for delicate glassware, porcelain, and apparel.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 shadow-xs hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 mb-4">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="text-slate-950 font-bold text-lg mb-2">Commercial &amp; Office Moves</h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">
                Fast, organized relocation for corporate offices, IT servers, and commercial workstations in {district.nameEn} with zero disruption.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* District Context & Landmarks */}
      <section className="py-14 lg:py-18 bg-white border-t border-slate-200" dir={dir}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">Local Coverage</span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mt-1 mb-4 tracking-tight">
                Serving All Areas Around {district.nameEn}
              </h2>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-6 font-medium">
                Our moving fleet regularly services major thoroughfares and neighborhoods surrounding {district.nameEn}. Whether you reside near {district.landmarks?.join(' or ')}, our local moving trucks are always within minutes of your doorstep.
              </p>
              <div className="space-y-3">
                {district.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-slate-800 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-slate-50 border border-slate-200 text-center shadow-md">
              <div className="inline-flex p-3 rounded-2xl bg-amber-100 text-amber-800 mb-4">
                <Truck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-2">Ready to Move in {district.nameEn}?</h3>
              <p className="text-slate-600 text-sm mb-6 max-w-md mx-auto font-medium">
                Get an instant quote and book your local moving truck today. Professional movers, guaranteed pricing, and safe transport.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-3.5 px-7 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-500 shadow-md transition-transform hover:scale-105 text-sm"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Chat with {district.nameEn} Dispatcher</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* District FAQ Section */}
      <section className="py-14 lg:py-20 bg-slate-50 border-t border-slate-200" dir={dir}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mb-2 tracking-tight">
              Frequently Asked Questions for {district.nameEn} Moving
            </h2>
            <p className="text-slate-600 text-sm font-medium">
              Answers to common moving queries in {district.nameEn}, Riyadh.
            </p>
          </div>

          <div className="space-y-4">
            {districtFaqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <h3 className="text-slate-950 font-bold text-base mb-2">{faq.q}</h3>
                <p className="text-slate-700 text-sm leading-relaxed mb-3 font-medium">{faq.a}</p>
                <div className="pt-3 border-t border-slate-100 text-right" dir="rtl">
                  <span className="text-amber-800 font-bold text-sm block mb-1">{faq.qAr}</span>
                  <span className="text-slate-600 text-xs block leading-relaxed font-medium">{faq.aAr}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Districts Silo Linking Hub */}
      <section className="py-14 bg-white border-t border-slate-200" dir={dir}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-950 tracking-tight">
                Movers in Nearby Riyadh Districts ({district.zone})
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-1 font-medium">
                Explore our dedicated moving teams in adjacent neighborhoods
              </p>
            </div>
            <Link
              to="/#riyadh-districts"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-700 hover:text-amber-800"
            >
              <span>View All 18 Districts</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {nearby.map((item) => (
              <Link
                key={item.slug}
                to={`/riyadh/${item.slug}`}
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
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-700 group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default RiyadhDistrictPage;
