import { Link } from 'react-router-dom';
import { CheckCircle2, Award, ShieldCheck, Clock, Sparkles } from 'lucide-react';
import { FaTruckFast, FaBoxesPacking, FaHouse, FaBuilding, FaStar } from 'react-icons/fa6';
import { useLanguage } from '../../context/LanguageContext';

const About = () => {
  const { t, dir, language, localizePath } = useLanguage();

  const isAr = language === 'ar';
  const isUr = language === 'ur';

  const features = [
    { icon: CheckCircle2, text: t.about.feature1, color: '#2563eb' },
    { icon: CheckCircle2, text: t.about.feature2, color: '#d97706' },
    { icon: CheckCircle2, text: t.about.feature3, color: '#059669' },
    { icon: CheckCircle2, text: t.about.feature4, color: '#7c3aed' },
  ];

  const trustHighlights = [
    { icon: ShieldCheck, title: isAr ? 'ضمان شامل' : isUr ? 'مکمل حفاظت' : 'Full Protection', desc: isAr ? 'حماية تامة للأثاث' : isUr ? 'سامان کی گارنٹی' : 'Zero Breakage' },
    { icon: Clock, title: isAr ? 'التزام بالمواعيد' : isUr ? 'وقت کی پابندی' : 'Punctual Dispatch', desc: isAr ? 'وصول بالوقت المحدد' : isUr ? 'بر وقت ترسیل' : 'On-Time Delivery' },
    { icon: Sparkles, title: isAr ? 'فنيون محترفون' : isUr ? 'ماہر کارپینٹرز' : 'Expert Crew', desc: isAr ? 'نجارون متخصصون' : isUr ? 'تربیت یافتہ ٹیم' : 'Skilled Handlers' },
  ];

  const serviceHighlights = [
    { icon: FaTruckFast, label: isAr ? 'نقل سريع' : isUr ? 'منتقلی' : 'Fast Moving', color: '#2563eb' },
    { icon: FaBoxesPacking, label: isAr ? 'تغليف آمن' : isUr ? 'پیکنگ' : 'Safe Packing', color: '#d97706' },
    { icon: FaHouse, label: isAr ? 'نقل منازل' : isUr ? 'گھر کی شفٹنگ' : 'House Shifting', color: '#059669' },
    { icon: FaBuilding, label: isAr ? 'نقل مكاتب' : isUr ? 'دفتر کی منتقلی' : 'Office Moving', color: '#7c3aed' },
  ];

  return (
    <section
      id="about"
      dir={dir}
      className="relative py-14 lg:py-20 overflow-hidden bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Visual Side */}
          <div data-aos="fade-right" data-aos-duration="800" className="relative">
            {/* Main visual card */}
            <div className="relative rounded-3xl overflow-hidden p-6 sm:p-8 bg-slate-50 border border-slate-200 shadow-xl">
              {/* Icon grid */}
              <div className="grid grid-cols-2 gap-3.5 mb-6">
                {serviceHighlights.map(({ icon: Icon, label, color }) => (
                  <div
                    key={label}
                    className="flex flex-col items-center gap-2.5 p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-all hover:scale-102 cursor-default shadow-xs group"
                  >
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110"
                      style={{
                        background: `rgba(${
                          color === '#2563eb' ? '37,99,235' : color === '#d97706' ? '217,119,6' : color === '#059669' ? '5,150,105' : '124,58,237'
                        },0.12)`,
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color }} />
                    </div>
                    <span className="text-xs text-slate-900 font-bold text-center">{label}</span>
                  </div>
                ))}
              </div>

              {/* Trust highlights */}
              <div className="grid grid-cols-3 gap-2.5">
                {trustHighlights.map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="text-center p-3 rounded-xl bg-white border border-slate-200 shadow-xs"
                  >
                    <Icon className="w-4 h-4 text-amber-600 mx-auto mb-1.5" />
                    <div className="text-xs font-bold text-slate-900 mb-0.5">{title}</div>
                    <div className="text-[10px] text-slate-600 font-medium leading-tight">{desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div
              className="absolute -top-3.5 -right-2 rtl:-right-auto rtl:-left-2 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-bold text-slate-950 shadow-lg flex items-center gap-1.5 border border-amber-300"
              style={{
                background: 'linear-gradient(135deg, #dfb743 0%, #f6d860 100%)',
              }}
            >
              <FaStar className="w-3.5 h-3.5 text-amber-900" />
              <span>Saudi Arabia's #1 Movers</span>
            </div>
          </div>

          {/* Content Side */}
          <div data-aos="fade-left" data-aos-duration="800">
            <div className="section-badge mb-3.5 bg-amber-100 text-amber-900 border-amber-300 font-bold">
              <Award className="w-3.5 h-3.5 text-amber-700" />
              <span>{t.about.badge}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mb-5 leading-tight">
              {t.about.title}{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #b45309 0%, #d97706 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {t.about.titleHighlight}
              </span>
            </h2>

            <p className="text-slate-700 text-base leading-relaxed mb-4 font-medium">
              {t.about.description1}
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6 font-medium">
              {t.about.description2}
            </p>

            {/* Features grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
              {features.map(({ icon: Icon, text, color }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 font-semibold"
                >
                  <Icon className="w-4 h-4 shrink-0" style={{ color }} />
                  <span className="text-xs sm:text-sm">{text}</span>
                </div>
              ))}
            </div>

            <Link
              to={localizePath('/about')}
              className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-bold text-sm text-white bg-slate-950 hover:bg-slate-900 shadow-md transition-all hover:scale-105"
            >
              {t.about.learnMore}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
