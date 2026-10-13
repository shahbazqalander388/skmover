import { ShieldCheck, Truck, Users, MapPin, Award } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Statistics = () => {
  const { t, dir, language } = useLanguage();

  const isAr = language === 'ar';
  const isUr = language === 'ur';

  // Clean, high-authority static stats with crisp high contrast on light background
  const statCards = [
    {
      value: '2,500+',
      label: isAr ? 'عملية نقل ناجحة' : isUr ? 'کامیاب شفٹنگز' : 'Completed Moves',
      desc: isAr ? 'منازل وفلل ومكاتب في الرياض وباقي المدن' : isUr ? 'ریاض اور دیگر شہروں میں' : 'Homes, villas & offices safely shifted',
      icon: Truck,
      color: 'text-blue-600',
      borderColor: 'hover:border-blue-500',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      value: '10+',
      label: isAr ? 'سنوات خبرة واحتراف' : isUr ? 'سال کا تجربہ' : 'Years Experience',
      desc: isAr ? 'عمالة ماهرة وفنيون معتمدون' : isUr ? 'ماہر اور تربیت یافتہ عملہ' : 'Certified carpenters & moving specialists',
      icon: Award,
      color: 'text-amber-600',
      borderColor: 'hover:border-amber-500',
      badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    {
      value: '100%',
      label: isAr ? 'تسليم آمن وضمان كامل' : isUr ? 'محفوظ ڈیلیوری کی ضمانت' : 'Safe Delivery Guarantee',
      desc: isAr ? 'حماية تامة للأثاث من الخدوش والكسر' : isUr ? 'سامان کی مکمل حفاظت' : 'Damage-free transit & zero breakage',
      icon: ShieldCheck,
      color: 'text-emerald-600',
      borderColor: 'hover:border-emerald-500',
      badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    },
    {
      value: '6+',
      label: isAr ? 'مدن رئيسية بالمملكة' : isUr ? 'اہم شہروں میں کوریج' : 'Major Cities Covered',
      desc: isAr ? 'الرياض، جدة، الدمام، المدينة، الجبيل، والخبر' : isUr ? 'ریاض، جدہ، دمام، وغیرہ' : 'Riyadh, Jeddah, Dammam, Medina & more',
      icon: MapPin,
      color: 'text-sky-600',
      borderColor: 'hover:border-sky-500',
      badgeBg: 'bg-sky-50 text-sky-800 border-sky-200',
    },
  ];

  return (
    <section
      id="statistics"
      dir={dir}
      className="relative py-14 lg:py-20 overflow-hidden bg-slate-50 border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Preserved SEO Section Header - Crisp Dark Heading */}
        <div className="text-center mb-12 sm:mb-14" data-aos="fade-up">
          <div className="section-badge mx-auto mb-3.5 bg-amber-100 text-amber-900 border-amber-300 font-bold">
            <Users className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.stats?.badge || 'Our Track Record'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight">
            {t.stats?.title || 'Numbers That'}{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #b45309 0%, #d97706 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t.stats?.titleHighlight || 'Speak for Themselves'}
            </span>
          </h2>
        </div>

        {/* Clean Static UI Badge Cards Grid on White */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                data-aos="fade-up"
                data-aos-delay={index * 60}
                className={`group relative p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 ${stat.borderColor} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl shadow-xs flex flex-col justify-between`}
              >
                {/* Icon & Mini-tag */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border ${stat.badgeBg}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    Verified
                  </span>
                </div>

                {/* Static Numeric Badge */}
                <div>
                  <div className={`text-4xl sm:text-5xl font-black tracking-tight mb-1.5 ${stat.color}`}>
                    {stat.value}
                  </div>
                  <div className="text-slate-900 font-bold text-base mb-1.5">
                    {stat.label}
                  </div>
                  <p className="text-slate-600 text-xs leading-relaxed font-medium">
                    {stat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
