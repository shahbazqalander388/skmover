import { Workflow } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Process = () => {
  const { t, dir } = useLanguage();

  const stepColors = ['#b45309', '#d97706', '#059669', '#2563eb'];

  return (
    <section
      id="process"
      dir={dir}
      className="relative py-14 lg:py-20 overflow-hidden bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-14" data-aos="fade-up">
          <div className="section-badge mx-auto mb-3.5 bg-amber-100 text-amber-900 border-amber-300 font-bold">
            <Workflow className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.process?.badge || 'How We Work'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mb-4">
            {t.process?.title || 'Our Simple'}{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #b45309 0%, #d97706 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {t.process?.titleHighlight || 'Moving Process'}
            </span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            {t.process?.subtitle}
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Subtle horizontal connecting line on desktop */}
          <div
            className="absolute top-10 left-12 right-12 h-px hidden lg:block bg-gradient-to-r from-transparent via-amber-200 to-transparent"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.process.steps.map((step, index) => {
              const color = stepColors[index];

              return (
                <div
                  key={step.step}
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
                  className="relative text-center group flex flex-col items-center"
                >
                  {/* Step numeric circle */}
                  <div className="mb-5 relative z-10">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-sm bg-amber-50 border-2 border-amber-300"
                    >
                      <span className="text-xl font-black" style={{ color }}>
                        {step.step}
                      </span>
                    </div>
                  </div>

                  {/* Step Card */}
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-all duration-300 group-hover:-translate-y-1 w-full flex-1 flex flex-col justify-center shadow-xs">
                    <h3 className="text-slate-950 font-bold text-base mb-2.5">{step.title}</h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-medium">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
