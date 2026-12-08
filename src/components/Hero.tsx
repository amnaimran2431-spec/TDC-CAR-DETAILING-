import { ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_INFO, STUDIO_MEDIA } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full flex items-end pb-16 pt-28 sm:pb-24 sm:pt-36 overflow-hidden bg-[#080808]"
    >
      {/* Full-bleed Porsche 911 Dark Studio Backdrop with subtle zoom */}
      <motion.div
        initial={{ scale: 1.07, opacity: 0.75 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <StudioImage
          src={STUDIO_MEDIA.heroPorscheStudio}
          alt="Black Porsche 911 GT3 inside TDC Detailing Studio dark luxury bay"
          loading="eager"
          fetchPriority="high"
          className="h-full w-full object-cover object-[62%_center] sm:object-center"
        />
      </motion.div>

      {/* Measured contrast scrims */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-t from-[#080808] via-[#080808]/55 to-[#080808]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-r from-[#080808]/90 via-[#080808]/45 to-transparent"
      />

      {/* Foreground Content */}
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="text-[11px] sm:text-xs font-medium tracking-[0.28em] uppercase text-[#C5A46D] mb-5"
          >
            TDC Detailing Studio · SA Gardens, Kala Shah Kaku
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="font-display font-bold uppercase text-white tracking-[-0.025em] leading-[0.95] text-[clamp(2.5rem,6.5vw,5.75rem)] [text-wrap:balance]"
          >
            DETAILING
            <br />
            WITHOUT
            <br />
            <span className="text-[#C5A46D]">COMPROMISE.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg text-[#D0D0D0] tracking-[0.06em] font-normal max-w-lg"
          >
            {STUDIO_INFO.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4"
          >
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#C5A46D] text-[#080808] hover:bg-[#D4B682] transition-colors duration-200 text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
            >
              <span>Book an Appointment</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <a
              href="#services"
              className="inline-flex items-center justify-center px-7 py-4 border border-white/25 bg-[#080808]/45 backdrop-blur-sm text-white hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors duration-200 text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
            >
              Discover Our Services
            </a>
          </motion.div>
        </div>

        {/* Quiet bottom scroll coordinate line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-14 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs tracking-[0.18em] uppercase text-[#A5A5A5]"
        >
          <span>Paint Correction · Ceramic Coating · PPF Protection</span>
          <a
            href={STUDIO_INFO.phoneHref}
            className="text-white hover:text-[#C5A46D] transition-colors tabular-nums"
          >
            Direct Studio Line · {STUDIO_INFO.phoneDisplay}
          </a>
        </motion.div>
      </div>
    </section>
  );
}
