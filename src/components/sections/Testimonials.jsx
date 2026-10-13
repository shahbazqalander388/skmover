import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Star, Quote, MessageSquare } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const Testimonials = () => {
  const { t, dir } = useLanguage();

  return (
    <section
      id="testimonials"
      dir={dir}
      className="relative py-16 lg:py-24 bg-white overflow-hidden border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300/60 text-xs font-bold uppercase tracking-wider mx-auto mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            {t.testimonials.badge}
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight mb-4">
            {t.testimonials.title}{' '}
            <span className="text-amber-600">
              {t.testimonials.titleHighlight}
            </span>
          </h2>
          <p className="text-slate-600 text-base max-w-2xl mx-auto font-medium">{t.testimonials.subtitle}</p>
        </div>

        {/* Swiper Carousel */}
        <div data-aos="fade-up" data-aos-delay="100">
          <Swiper
            modules={[Pagination, Autoplay, Navigation]}
            slidesPerView={1}
            spaceBetween={24}
            pagination={{ clickable: true, dynamicBullets: true }}
            navigation={false}
            autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
            loop
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            dir={dir === 'rtl' ? 'rtl' : 'ltr'}
            className="pb-12"
          >
            {t.testimonials.items.map((item, index) => (
              <SwiperSlide key={index}>
                <div className="relative p-7 rounded-2xl h-full flex flex-col gap-4 bg-white border border-slate-200/80 shadow-sm hover:shadow-md hover:border-amber-300 transition-all duration-300 min-h-[260px]">
                  {/* Quote icon */}
                  <div
                    className="absolute top-5 right-5 text-amber-500/20"
                    aria-hidden="true"
                  >
                    <Quote className="w-8 h-8" />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-500 fill-current" />
                    ))}
                  </div>

                  {/* Review text */}
                  <p className="text-slate-700 text-sm leading-relaxed flex-1 italic font-medium">"{item.text}"</p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    {/* Avatar */}
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-slate-950 font-black text-sm flex-shrink-0 bg-gradient-to-br from-amber-300 to-amber-500 shadow-sm"
                    >
                      {item.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-slate-900 font-bold text-sm">{item.name}</div>
                      <div className="text-slate-500 text-xs flex items-center gap-1 font-medium">
                        <span>📍</span>
                        {item.location}
                      </div>
                    </div>
                    <div
                      className="ms-auto text-xs font-bold px-2 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200"
                    >
                      Verified ✓
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
