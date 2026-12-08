import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { STUDIO_MEDIA } from '../data/studioData';
import { StudioImage } from './StudioImage';

export function VisualBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      ref={sectionRef}
      aria-label="Studio Craft Statement"
      className="relative w-full h-[65vh] sm:h-[78vh] min-h-[460px] max-h-[820px] overflow-hidden bg-[#080808] border-y border-white/10 flex items-center justify-center"
    >
      <motion.div
        style={{ y: parallaxY }}
        className="absolute inset-x-0 -top-[10%] h-[120%] w-full z-0"
      >
        <StudioImage
          src={STUDIO_MEDIA.bannerDarkGt}
          alt="Luxury black grand tourer under sculpted architectural detailing studio light beams"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 bg-gradient-to-b from-[#080808]/70 via-[#080808]/35 to-[#080808]/80"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 text-center"
      >
        <p className="text-[11px] sm:text-xs font-medium tracking-[0.3em] uppercase text-[#C5A46D] mb-4">
          TDC Standard
        </p>
        <h2 className="font-display font-bold uppercase text-white tracking-[-0.02em] leading-[0.95] text-[clamp(2.25rem,6vw,5.25rem)] [text-wrap:balance]">
          EVERY DETAIL MATTERS.
        </h2>
        <div
          aria-hidden="true"
          className="mx-auto mt-6 h-[1px] w-20 bg-[#C5A46D]"
        />
      </motion.div>
    </section>
  );
}
