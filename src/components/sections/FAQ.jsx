import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { useLanguage } from '../../context/LanguageContext';
import { trackWhatsAppClick } from '../../utils/gtm';

const FAQ = () => {
  const { t, dir, language } = useLanguage();
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  const isAr = language === 'ar';
  const isUr = language === 'ur';

  return (
    <section
      id="faq"
      dir={dir}
      className="relative py-14 lg:py-20 overflow-hidden bg-white"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Preserved SEO Section Header */}
        <div className="text-center mb-12 sm:mb-14" data-aos="fade-up">
          <div className="section-badge mx-auto mb-3.5 bg-amber-100 text-amber-900 border-amber-300 font-bold">
            <HelpCircle className="w-3.5 h-3.5 text-amber-700" />
            <span>{t.faq?.badge || 'FAQ'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mb-4">
            Frequently Asked Questions About Moving in Riyadh
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            {t.faq?.subtitle}
          </p>
        </div>

        {/* Clean Light Accordion */}
        <div className="space-y-3">
          {t.faq.items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 30}
                className={`overflow-hidden rounded-2xl transition-all duration-200 ${
                  isOpen
                    ? 'bg-amber-50/50 border border-amber-300 shadow-sm'
                    : 'bg-slate-50 border border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left rtl:text-right group cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  id={`faq-question-${index}`}
                >
                  <div className="flex items-center gap-3.5 flex-1">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold transition-all duration-200 ${
                        isOpen
                          ? 'bg-amber-200 text-amber-900 border border-amber-300'
                          : 'bg-white border border-slate-200 text-slate-700'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <span className="font-bold text-sm sm:text-base text-slate-950">
                      {item.q}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen ? 'bg-amber-100 text-amber-800' : 'bg-white border border-slate-200 text-slate-600'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-amber-700" />
                    ) : (
                      <Plus className="w-4 h-4 text-slate-600" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      id={`faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`faq-question-${index}`}
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                        <div className="w-full h-px mb-3.5 bg-amber-200/80" />
                        <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">{item.a}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div
          className="mt-10 sm:mt-12 text-center p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm"
          data-aos="fade-up"
        >
          <HelpCircle className="w-9 h-9 text-amber-600 mx-auto mb-2.5 opacity-90" />
          <h3 className="text-slate-950 font-black text-lg mb-1.5">{t.faq.stillHaveQuestions}</h3>
          <p className="text-slate-600 text-xs sm:text-sm mb-5 font-medium">
            {isAr
              ? 'فريقنا متاح للإجابة على استفساراتكم وتقديم عرض سعر دقيق مجاناً.'
              : isUr
              ? 'ہماری ٹیم آپ کی رہنمائی کے لیے ہر وقت تیار ہے۔'
              : 'Our team is ready to answer any questions and provide a customized quote.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+966547469226"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-slate-950 hover:bg-slate-900 transition-all shadow-sm"
            >
              <Phone className="w-3.5 h-3.5 text-amber-300" />
              <span>{t.faq?.contactUs || 'Call Us'}</span>
            </a>
            <a
              href="https://wa.me/966547469226"
              onClick={() => trackWhatsAppClick('faq_box', 'FAQ WhatsApp Inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-all shadow-sm"
            >
              <FaWhatsapp className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
