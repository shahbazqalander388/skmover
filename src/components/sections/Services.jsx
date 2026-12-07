import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sofa, Home, Building, Package, PackageOpen, Wrench,
  Truck, Shield, Warehouse, Settings, ArrowRight, Layers
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { useLanguage } from '../../context/LanguageContext';
import { trackWhatsAppClick } from '../../utils/gtm';
import { SERVICES_DATA } from '../../data/servicesData';

const iconMap = {
  sofa: Sofa,
  home: Home,
  building: Building,
  package: Package,
  packageopen: PackageOpen,
  wrench: Wrench,
  tool: Settings,
  truck: Truck,
  shield: Shield,
  warehouse: Warehouse,
};

const Services = () => {
  const { t, dir, language, localizePath } = useLanguage();

  const isAr = language === 'ar';
  const isUr = language === 'ur';

  const servicesList = [
    {
      title: 'Residential Shifting',
      slug: 'house-shifting-riyadh',
      titleDisplay: isAr ? 'نقل اثاث سكني (Residential Shifting)' : isUr ? 'رہائشی گھر شفٹنگ' : 'Residential Shifting',
      desc: isAr ? 'خدمات نقل متكاملة للمنازل والشقق والفلل في الرياض مع فك وتركيب وتغليف.' : isUr ? 'ریاض بھر میں مکمل پیکنگ اور کارپینٹری کے ساتھ گھر اور اپارٹمنٹ شفٹنگ۔' : 'Complete residential house and apartment relocation across all Riyadh neighborhoods with full protection.',
      icon: 'home',
      isSubService: true,
    },
    {
      title: 'Furniture Dismantling & Assembly',
      slug: 'ikea-furniture-assembly',
      titleDisplay: isAr ? 'فك وتركيب الأثاث (Dismantling & Assembly)' : isUr ? 'فرنیچر ڈس اسمبلی و اسمبلی' : 'Furniture Dismantling & Assembly',
      desc: isAr ? 'نجارون محترفون لفك وتركيب غرف النوم، المطابخ، والستائر بكل دقة وأمان.' : isUr ? 'IKEA، بیڈرومز، الماریوں اور ماڈیولر کچن کے لیے ماہر کارپینٹرز۔' : 'Skilled carpenters for precise dismantling and reassembly of bedrooms, wardrobes, and modular kitchens.',
      icon: 'wrench',
      isSubService: true,
    },
    {
      title: 'Packing & Unpacking',
      slug: 'furniture-packing-storage',
      titleDisplay: isAr ? 'تغليف وتفريغ العفش (Packing & Unpacking)' : isUr ? 'پروفیشنل پیکنگ اور ان پیکنگ' : 'Packing & Unpacking',
      desc: isAr ? 'استخدام أجود خامات التغليف من نايلون فقاعي، كراتين مقواة، وشرائط لاصقة.' : isUr ? 'ببل ریپ، مضبوط کارٹنز، اسٹریچ فلم اور گدے دار کمبلوں کے ساتھ ملٹی لیئر پیکنگ۔' : 'Heavy-duty multi-layer packing using bubble wrap, corrugated boxes, stretch film, and moving blankets.',
      icon: 'package',
      isSubService: true,
    },
    {
      title: 'Office Relocation',
      slug: 'office-relocation-riyadh',
      titleDisplay: isAr ? 'نقل مكاتب وشركات (Office Relocation)' : isUr ? 'آفس اور کارپوریٹ ریلوکیشن' : 'Office Relocation',
      desc: isAr ? 'نقل مقرات الشركات والمؤسسات والمكاتب بأسرع وقت لضمان عدم توقف العمل.' : isUr ? 'آئی ٹی آلات اور ورک اسٹیشنز کی کم سے کم وقت میں منظم کمرشل منتقلی۔' : 'Seamless commercial moving and IT equipment handling with minimal downtime and dedicated project supervisors.',
      icon: 'building',
      isSubService: true,
    },
    {
      title: 'Loading & Unloading',
      slug: 'house-shifting-riyadh',
      titleDisplay: isAr ? 'تحميل وتنزيل العفش' : isUr ? 'محفوظ لوڈنگ اور ان لوڈنگ' : 'Loading & Unloading',
      desc: isAr ? 'عمالة مدربة على رفع وتنزيل الأوزان الثقيلة والحساسة بأحدث المعدات.' : isUr ? 'بھاری اور نازک سامان کے لیے تربیت یافتہ موورز اور محفوظ آلات۔' : 'Trained movers with hydraulic lifters, ramps, and heavy-duty straps for safe transit.',
      icon: 'truck',
      isSubService: false,
    },
    {
      title: 'Safe Fleet Transportation',
      slug: 'villa-moving-riyadh',
      titleDisplay: isAr ? 'دينا نقل عفش مجهزة' : isUr ? 'محفوظ بند ٹرک ٹرانسپورٹ' : 'Safe Fleet Transportation',
      desc: isAr ? 'أسطول شاحنات دينا مغلقة ومجهزة لنقل الأثاث بأمان تام في شوارع الرياض.' : isUr ? 'ریاض کے تمام اضلاع میں 24/7 جی پی ایس ٹریکڈ بند ٹرک سروس۔' : 'Fleet of enclosed, GPS-tracked moving trucks operating 24/7 across Riyadh districts.',
      icon: 'truck',
      isSubService: false,
    },
    {
      title: 'Short & Long-Term Storage',
      slug: 'furniture-packing-storage',
      titleDisplay: isAr ? 'مستودعات تخزين آمنة' : isUr ? 'محفوظ اسٹوریج ویئرہاؤس' : 'Short & Long-Term Storage',
      desc: isAr ? 'مستودعات نظيفة ومكيفة ومراقبة بالكاميرات على مدار 24 ساعة في الرياض.' : isUr ? 'ریاض میں 24/7 کیمرہ سیکیورٹی اور اے سی کلائمیٹ کنٹرولڈ اسٹوریج۔' : 'Secure, climate-controlled storage facilities with 24/7 surveillance in Riyadh.',
      icon: 'warehouse',
      isSubService: false,
    },
    {
      title: 'Villa Shifting & Relocation',
      slug: 'villa-moving-riyadh',
      titleDisplay: isAr ? 'نقل الفلل والقصور' : isUr ? 'ولا شفٹنگ اور ریلوکیشن' : 'Villa Shifting & Relocation',
      desc: isAr ? 'خدمة مميزة وشاملة لنقل الفلل والقصور بالرياض مع فريق عمل كامل ومختص.' : isUr ? 'مکمل لگژری ولا شفٹنگ سروس ماہر سپروائزر اور خصوصی پیکنگ کے ساتھ۔' : 'Complete luxury villa moving with dedicated moving coordinator and specialized fragile-item handlers.',
      icon: 'shield',
      isSubService: false,
    },
  ];

  return (
    <section
      id="services"
      dir={dir}
      className="relative py-14 lg:py-20 overflow-hidden bg-slate-50 border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header with Strict Preserved SEO Text */}
        <div className="text-center mb-12 sm:mb-14" data-aos="fade-up">
          <div className="section-badge mx-auto mb-3.5 bg-amber-100 text-amber-900 border-amber-300 font-bold">
            <Layers className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.services?.badge || 'Our Services'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mb-4">
            Comprehensive Relocation Services in Riyadh
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            {t.services?.subtitle}
          </p>
        </div>

        {/* Modern Elevated White Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {servicesList.map((service, index) => {
            const Icon = iconMap[service.icon] || Truck;

            return (
              <motion.div
                key={service.title}
                data-aos="fade-up"
                data-aos-delay={index * 45}
                whileHover={{ y: -6 }}
                className="group relative p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 transition-all duration-300 hover:shadow-xl shadow-xs flex flex-col justify-between"
                role="article"
                aria-label={service.title}
              >
                <div>
                  {/* Icon & Category Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-amber-50 border border-amber-200 text-amber-700 group-hover:scale-105 group-hover:bg-amber-100 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      Premium
                    </span>
                  </div>

                  {/* Heading - Preserved SEO */}
                  {service.isSubService ? (
                    <h3 className="text-slate-950 font-bold text-base sm:text-lg mb-2.5 leading-snug group-hover:text-amber-800 transition-colors">
                      {service.titleDisplay}
                    </h3>
                  ) : (
                    <h4 className="text-slate-950 font-bold text-base sm:text-lg mb-2.5 leading-snug group-hover:text-amber-800 transition-colors">
                      {service.titleDisplay}
                    </h4>
                  )}

                  {/* Description */}
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                    {service.desc}
                  </p>
                </div>

                {/* Direct Action Links */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={`https://wa.me/966547469226?text=${encodeURIComponent(
                      `Hello SK Movers, I would like to inquire about your ${service.title} service in Riyadh.`
                    )}`}
                    onClick={() => trackWhatsAppClick('service_card', `Inquiry for ${service.title}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 transition-colors"
                  >
                    <FaWhatsapp className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{isAr ? 'احجز عبر واتساب' : isUr ? 'واٹس ایپ پر بک کریں' : 'Book on WhatsApp'}</span>
                  </a>

                  <Link
                    to={localizePath(`/services/${service.slug}`)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-slate-950 transition-colors"
                  >
                    <span>{t.services?.learnMore || 'Details'}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dedicated Riyadh Service Guides */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5" data-aos="fade-up">
          {SERVICES_DATA.map((item) => (
            <Link
              key={item.slug}
              to={localizePath(`/services/${item.slug}`)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-800 bg-white border border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 transition-colors shadow-xs"
            >
              <span>{item.shortName[language] || item.shortName.en}</span>
              <ArrowRight className={`w-3 h-3 text-amber-700 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
            </Link>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-8" data-aos="fade-up">
          <Link
            to={localizePath('/services')}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm text-white bg-slate-950 hover:bg-slate-900 shadow-md transition-all hover:scale-105"
          >
            <span>{t.services?.viewAll || 'View All Services'}</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
