import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { WORK_GALLERY, type GalleryItem } from '../data/studioData';
import { StudioImage } from './StudioImage';

export function OurWorkGallery() {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section
      id="gallery"
      className="bg-[#080808] py-24 sm:py-32 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D] mb-4">
              Selected Commissions
            </p>
            <h2 className="font-display font-bold uppercase text-white tracking-[-0.02em] leading-[0.98] text-[clamp(2rem,4.2vw,3.5rem)] [text-wrap:balance]">
              OUR WORK.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#A5A5A5] max-w-md leading-relaxed">
            Recent studio transformations photographed under raw dark-bay lighting
            immediately following final curing and inspection.
          </p>
        </div>

        {/* Asymmetrical 12-column Luxury Automotive Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {WORK_GALLERY.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`${item.spanClass} group relative overflow-hidden border border-white/10 bg-[#121212]`}
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                aria-label={`Inspect ${item.title}`}
                className={`relative block w-full ${item.aspectClass} overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]`}
              >
                <StudioImage
                  src={item.image}
                  alt={item.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/20 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300"
                />

                <span
                  aria-hidden="true"
                  className="absolute top-5 right-5 w-10 h-10 border border-white/20 bg-[#080808]/60 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <Expand className="w-4 h-4 text-[#C5A46D]" />
                </span>

                <figcaption className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
                  <p className="text-[11px] tracking-[0.2em] uppercase text-[#C5A46D] mb-1.5">
                    {item.vehicle} · {item.treatment}
                  </p>
                  <h3 className="font-display text-lg sm:text-2xl font-semibold text-white tracking-tight">
                    {item.title}
                  </h3>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Editorial Inspection Lightbox */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveItem(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 bg-[#080808]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[#121212] border border-white/15 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close image inspection"
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#080808]/85 border border-white/20 text-white hover:border-[#C5A46D] hover:text-[#C5A46D] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="aspect-[16/10] w-full bg-[#080808]">
                <StudioImage
                  src={activeItem.image}
                  alt={activeItem.alt}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#C5A46D] mb-1">
                    {activeItem.vehicle} · {activeItem.treatment}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="px-5 py-2.5 border border-white/20 text-xs tracking-[0.16em] uppercase text-white hover:border-[#C5A46D] hover:text-[#C5A46D] self-start sm:self-center cursor-pointer"
                >
                  Close View
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
