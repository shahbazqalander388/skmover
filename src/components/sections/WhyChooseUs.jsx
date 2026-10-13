import { motion } from 'framer-motion';
import { Users, Shield, DollarSign, Clock, Truck, HeadphonesIcon, ThumbsUp } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const whyIcons = [Users, Shield, DollarSign, Clock, Truck, HeadphonesIcon];
const whyColors = ['#2563eb', '#d97706', '#059669', '#7c3aed', '#b45309', '#0891b2'];

const WhyChooseUs = () => {
  const { t, dir } = useLanguage();

  return (
    <section
      id="why-us"
      dir={dir}
      className="relative py-14 lg:py-20 overflow-hidden bg-slate-50 border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header - Preserved SEO */}
        <div className="text-center mb-12 sm:mb-14" data-aos="fade-up">
          <div className="section-badge mx-auto mb-3.5 bg-amber-100 text-amber-900 border-amber-300 font-bold">
            <ThumbsUp className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.whyUs?.badge || 'Why Choose Us'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mb-4">
            Why Choose SK Movers in Riyadh?
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            {t.whyUs?.subtitle}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.whyUs.items.map((item, index) => {
            const Icon = whyIcons[index % whyIcons.length];
            const color = whyColors[index % whyColors.length];

            return (
              <motion.div
                key={item.title}
                data-aos="fade-up"
                data-aos-delay={index * 60}
                whileHover={{ y: -6 }}
                className="relative p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 hover:border-amber-400 transition-all duration-300 hover:shadow-xl shadow-xs group cursor-default overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Subtle number */}
                  <div
                    className="text-6xl font-black leading-none mb-3 opacity-5 group-hover:opacity-10 transition-opacity select-none absolute top-3 right-4 rtl:right-auto rtl:left-4"
                    style={{ color }}
                  >
                    {index + 1}
                  </div>

                  {/* Icon */}
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: `rgba(${
                        color === '#2563eb'
                          ? '37,99,235'
                          : color === '#d97706'
                          ? '217,119,6'
                          : color === '#059669'
                          ? '5,150,105'
                          : color === '#7c3aed'
                          ? '124,58,237'
                          : color === '#b45309'
                          ? '180,83,9'
                          : '8,145,178'
                      },0.12)`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color }} />
                  </div>

                  <h3 className="text-slate-950 font-bold text-base sm:text-lg mb-2">{item.title}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">{item.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
