import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, Camera, Images } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

const optimizeCloudinary = (url, width) =>
  url.replace('/image/upload/', `/image/upload/f_auto,q_auto,w_${width}/`);

const cloudinaryShowcaseImages = [
  {
    url: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1796626514/WhatsApp_Image_2026-12-05_at_1.22.43_PM_3_lcttap.jpg',
    title: 'Multi-Layer Stretch-Wrapped Lounge Sofas & Armchairs',
    alt: 'SK Movers Riyadh – stretch-wrapped lounge sofas and cushioned armchairs prepared for relocation',
  },
  {
    url: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1796626514/WhatsApp_Image_2026-12-05_at_1.22.43_PM_4_xpy0rf.jpg',
    title: 'Dismantled Furniture & Labeled Moving Cartons',
    alt: 'SK Movers Riyadh – dismantled wooden table, wrapped cabinet, and labeled moving cartons',
  },
  {
    url: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1796626514/WhatsApp_Image_2026-12-05_at_1.22.43_PM_2_dbr0gy.jpg',
    title: 'Organized Room-by-Room Packing & Box Stacking',
    alt: 'SK Movers Riyadh – stacked moving boxes and wrapped wardrobe ready for transport',
  },
  {
    url: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1796626514/WhatsApp_Image_2026-12-05_at_1.22.43_PM_dwwgeq.jpg',
    title: 'Protective Living Room Seating & Table Wrapping',
    alt: 'SK Movers Riyadh – living room chairs and tables wrapped in protective stretch film',
  },
  {
    url: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1796626514/WhatsApp_Image_2026-12-05_at_1.22.43_PM_1_xr5lfm.jpg',
    title: 'Artwork, Office Seating & Corner-Guarded Frames',
    alt: 'SK Movers Riyadh – wrapped framed artwork, office chair, and cardboard-protected furniture',
  },
  {
    url: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1796626513/WhatsApp_Image_2026-12-05_at_1.22.44_PM_4_d6q4zh.jpg',
    title: 'Villa Living Room Full Bubble & Stretch Protection',
    alt: 'SK Movers Riyadh – villa living room furniture wrapped in bubble wrap and stretch film',
  },
  {
    url: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1796626513/WhatsApp_Image_2026-12-05_at_1.22.44_PM_5_eghvxz.jpg',
    title: 'Executive Chair, Headboard & Tagged Cartons',
    alt: 'SK Movers Riyadh – wrapped office chair, headboard panel, and labeled boxes',
  },
  {
    url: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1796626513/WhatsApp_Image_2026-12-05_at_1.22.44_PM_3_guxzkx.jpg',
    title: 'Bedroom Drawers & Fragile Home Goods Wrapping',
    alt: 'SK Movers Riyadh – wrapped chest of drawers and cushioned household items',
  },
  {
    url: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1796626513/WhatsApp_Image_2026-12-05_at_1.22.44_PM_1_klihxf.jpg',
    title: 'Sealed Mattress & Wardrobe Panel Protection',
    alt: 'SK Movers Riyadh – wrapped mattress and white cabinet panels prepared for shifting',
  },
  {
    url: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1796626513/WhatsApp_Image_2026-12-05_at_1.22.44_PM_yldwq3.jpg',
    title: 'Upholstered Furniture & Room-Tagged Packing',
    alt: 'SK Movers Riyadh – wrapped upholstered bench, mattress, and room-labeled bedroom pieces',
  },
  {
    url: 'https://res.cloudinary.com/dai2g47e4/image/upload/v1796626513/WhatsApp_Image_2026-12-05_at_1.22.44_PM_6_zuprxg.jpg',
    title: 'Edge-Reinforced Cardboard & Film Wrapping',
    alt: 'SK Movers Riyadh – furniture edges reinforced with cardboard and stretch wrap',
  },
];

const existingLocalImages = [
  '/gallery/image2.jpg.jpeg',
  '/gallery/image3.jpg.jpeg',
  '/gallery/image4.jpg.jpeg',
  '/gallery/image5.jpg.jpeg',
  '/gallery/image6.jpg.jpeg',
  '/gallery/image7.jpg.jpeg',
  '/gallery/WhatsApp Image 2026-07-18 at 3.25.49 PM.jpeg',
  '/gallery/WhatsApp Image 2026-07-18 at 3.25.50 PM.jpeg',
  '/gallery/WhatsApp Image 2026-07-18 at 3.25.50 PM (1).jpeg',
];

const galleryItems = [
  ...cloudinaryShowcaseImages.map((item, index) => ({
    id: `cloud-${index + 1}`,
    src: optimizeCloudinary(item.url, 900),
    lightboxSrc: optimizeCloudinary(item.url, 1600),
    title: item.title,
    alt: item.alt,
  })),
  ...existingLocalImages.map((src, index) => ({
    id: `local-${index + 1}`,
    src: encodeURI(src),
    lightboxSrc: encodeURI(src),
    title: `SK Movers Relocation – Project ${index + 1}`,
    alt: `SK Movers Gallery – Image ${index + 1}`,
  })),
];

const Gallery = ({ showHeader = true, initialCount = 12, showAll = false }) => {
  const { t, dir } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [expanded, setExpanded] = useState(showAll);

  const visibleItems = expanded ? galleryItems : galleryItems.slice(0, initialCount);
  const hasMore = !showAll && galleryItems.length > initialCount;

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prev = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i - 1 + galleryItems.length) % galleryItems.length)),
    []
  );
  const next = useCallback(
    () => setLightboxIndex((i) => (i === null ? null : (i + 1) % galleryItems.length)),
    []
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, closeLightbox, prev, next]);

  if (galleryItems.length === 0) {
    return null;
  }

  return (
    <section
      id="gallery"
      dir={dir}
      className="relative py-14 lg:py-20 overflow-hidden bg-slate-50 border-y border-slate-200"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <div className="text-center mb-10 lg:mb-12" data-aos="fade-up">
            <div className="section-badge mx-auto mb-3.5 bg-amber-100 text-amber-900 border-amber-300 font-bold">
              <Camera className="w-3.5 h-3.5 text-amber-700" />
              <span>{t.gallery?.badge || 'Our Gallery'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mb-3">
              {t.gallery?.title || 'See Our'}{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #b45309 0%, #d97706 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                {t.gallery?.titleHighlight || 'Work in Action'}
              </span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
              {t.gallery?.subtitle || 'Browse photos of our professional moving team in action.'}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {visibleItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '100px' }}
              transition={{ duration: 0.45, delay: (index % 6) * 0.05 }}
              whileHover={{ scale: 1.02, y: -4 }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-square shadow-md hover:shadow-2xl hover:border-amber-300 transition-all duration-300 bg-white border border-slate-200"
              onClick={() => openLightbox(index)}
              role="button"
              tabIndex={0}
              aria-label={`View ${item.alt}`}
              onKeyDown={(e) => e.key === 'Enter' && openLightbox(index)}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
              />

              {/* Hover overlay with zoom button & caption */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-4">
                <div className="flex justify-end">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/25 backdrop-blur-md border border-white/30">
                    <ZoomIn className="w-5 h-5 text-white" />
                  </div>
                </div>
                <p className="text-white text-xs sm:text-sm font-semibold leading-snug drop-shadow-sm">
                  {item.title}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setExpanded((prevExpanded) => !prevExpanded)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm text-slate-900 bg-white border border-slate-300 hover:border-amber-400 hover:bg-amber-50/60 shadow-sm transition-all cursor-pointer"
            >
              <Images className="w-4 h-4 text-amber-600" />
              <span>
                {expanded
                  ? 'Show Fewer Photos'
                  : `View All Photos (${galleryItems.length})`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryItems[lightboxIndex].lightboxSrc}
                alt={galleryItems[lightboxIndex].alt}
                decoding="async"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
                className="max-w-full max-h-[80vh] w-auto h-auto object-contain rounded-2xl shadow-2xl"
              />

              <div className="mt-3 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md text-center">
                <p className="text-white text-xs sm:text-sm font-semibold">
                  {galleryItems[lightboxIndex].title}
                  <span className="text-amber-300 ms-2">
                    ({lightboxIndex + 1} / {galleryItems.length})
                  </span>
                </p>
              </div>

              {/* Controls */}
              <button
                type="button"
                onClick={closeLightbox}
                className="absolute -top-12 right-0 md:top-3 md:right-3 w-10 h-10 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 bg-black/60 hover:bg-black/85 cursor-pointer"
                aria-label={t.gallery?.close || 'Close lightbox'}
              >
                <X className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 bg-black/60 hover:bg-black/85 backdrop-blur-sm cursor-pointer"
                aria-label={t.gallery?.prev || 'Previous image'}
              >
                <ChevronLeft className="w-7 h-7" />
              </button>

              <button
                type="button"
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 bg-black/60 hover:bg-black/85 backdrop-blur-sm cursor-pointer"
                aria-label={t.gallery?.next || 'Next image'}
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
