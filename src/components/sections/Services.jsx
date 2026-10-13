import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sofa, Home, Building, Package, PackageOpen, Wrench,
  Truck, Shield, Warehouse, Settings, ArrowRight, Layers
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { useLanguage } from '../../context/LanguageContext';
import { trackWhatsAppClick } from '../../utils/gtm';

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
  const { t, dir, language } = useLanguage();

  const isAr = language === 'ar';
  const isUr = language === 'ur';

  const servicesList = [
    {
      title: 'Residential Shifting',
      titleDisplay: isAr ? 'نقل اثاث سكني (Residential Shifting)' : 'Residential Shifting',
      desc: isAr ? 'خدمات نقل متكاملة للمنازل والشقق والفلل في الرياض مع فك وتركيب وتغليف.' : 'Complete residential house and apartment relocation across all Riyadh neighborhoods with full protection.',
      icon: 'home',
      isSubService: true,
    },
    {
      title: 'Furniture Dismantling & Assembly',
      titleDisplay: isAr ? 'فك وتركيب الأثاث (Dismantling & Assembly)' : 'Furniture Dismantling & Assembly',
      desc: isAr ? 'نجارون محترفون لفك وتركيب غرف النوم، المطابخ، والستائر بكل دقة وأمان.' : 'Skilled carpenters for precise dismantling and reassembly of bedrooms, wardrobes, and modular kitchens.',
      icon: 'wrench',
      isSubService: true,
    },
    {
      title: 'Packing & Unpacking',
      titleDisplay: isAr ? 'تغليف وتفريغ العفش (Packing & Unpacking)' : 'Packing & Unpacking',
      desc: isAr ? 'استخدام أجود خامات التغليف من نايلون فقاعي، كراتين مقواة، وشرائط لاصقة.' : 'Heavy-duty multi-layer packing using bubble wrap, corrugated boxes, stretch film, and moving blankets.',
      icon: 'package',
      isSubService: true,
    },
    {
      title: 'Office Relocation',
      titleDisplay: isAr ? 'نقل مكاتب وشركات (Office Relocation)' : 'Office Relocation',
      desc: isAr ? 'نقل مقرات الشركات والمؤسسات والمكاتب بأسرع وقت لضمان عدم توقف العمل.' : 'Seamless commercial moving and IT equipment handling with minimal downtime and dedicated project supervisors.',
      icon: 'building',
      isSubService: true,
    },
    {
      title: 'Loading & Unloading',
      titleDisplay: isAr ? 'تحميل وتنزيل العفش' : 'Loading & Unloading',
      desc: isAr ? 'عمالة مدربة على رفع وتنزيل الأوزان الثقيلة والحساسة بأحدث المعدات.' : 'Trained movers with hydraulic lifters, ramps, and heavy-duty straps for safe transit.',
      icon: 'truck',
      isSubService: false,
    },
    {
      title: 'Safe Fleet Transportation',
      titleDisplay: isAr ? 'دينا نقل عفش مجهزة' : 'Safe Fleet Transportation',
      desc: isAr ? 'أسطول شاحنات دينا مغلقة ومجهزة لنقل الأثاث بأمان تام في شوارع الرياض.' : 'Fleet of enclosed, GPS-tracked moving trucks operating 24/7 across Riyadh districts.',
      icon: 'truck',
      isSubService: false,
    },
    {
      title: 'Short & Long-Term Storage',
      titleDisplay: isAr ? 'مستودعات تخزين آمنة' : 'Short & Long-Term Storage',
      desc: isAr ? 'مستودعات نظيفة ومكيفة ومراقبة بالكاميرات على مدار 24 ساعة في الرياض.' : 'Secure, climate-controlled storage facilities with 24/7 surveillance in Riyadh.',
      icon: 'warehouse',
      isSubService: false,
    },
    {
      title: 'Villa Shifting & Relocation',
      titleDisplay: isAr ? 'نقل الفلل والقصور' : 'Villa Shifting & Relocation',
      desc: isAr ? 'خدمة مميزة وشاملة لنقل الفلل والقصور بالرياض مع فريق عمل كامل ومختص.' : 'Complete luxury villa moving with dedicated moving coordinator and specialized fragile-item handlers.',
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
                    to="/services"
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

        {/* View All CTA */}
        <div className="text-center mt-12" data-aos="fade-up">
          <Link
            to="/services"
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
