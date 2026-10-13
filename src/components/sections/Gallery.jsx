import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const galleryImages = [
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

const galleryItems = galleryImages.map((src, index) => ({
  id: index + 1,
  src: encodeURI(src),
  alt: `SK Movers Gallery – Image ${index + 1}`,
}));

const Gallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () => setLightboxIndex((i) => (i - 1 + galleryItems.length) % galleryItems.length);
  const next = () => setLightboxIndex((i) => (i + 1) % galleryItems.length);

  if (galleryItems.length === 0) {
    return null;
  }

  return (
    <section
      id="gallery"
      className="relative py-14 lg:py-20 overflow-hidden bg-slate-50 border-y border-slate-200"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ duration: 0.5, delay: (index % 8) * 0.05 }}
              whileHover={{ scale: 1.03, y: -4 }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl aspect-square shadow-md hover:shadow-2xl transition-all duration-300 bg-white border border-slate-200"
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
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay without text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 bg-white/30 backdrop-blur-md"
                >
                  <ZoomIn className="w-6 h-6 text-white shadow-sm" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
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
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative max-w-5xl w-full max-h-[90vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryItems[lightboxIndex].src}
                alt={galleryItems[lightboxIndex].alt}
                decoding="async"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
                className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-2xl shadow-2xl"
              />

              {/* Controls */}
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 md:top-4 md:right-4 w-10 h-10 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 bg-black/50 hover:bg-black/80 cursor-pointer"
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6" />
              </button>
              
              <button
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 bg-black/50 hover:bg-black/80 backdrop-blur-sm cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
              
              <button
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center text-white transition-all hover:scale-110 bg-black/50 hover:bg-black/80 backdrop-blur-sm cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
