import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { STUDIO_MEDIA } from '../data/studioData';
import { StudioImage } from './StudioImage';

export function BrandIntro() {
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imageContainerRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <section
      id="about"
      className="relative bg-[#080808] py-24 sm:py-32 lg:py-40 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Asymmetrical Editorial Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D]">
              Editorial Studio Philosophy
            </p>

            <h2 className="font-display font-bold uppercase text-white tracking-[-0.02em] leading-[0.98] text-[clamp(2rem,4.2vw,3.5rem)] [text-wrap:balance]">
              THE ART OF AUTOMOTIVE PERFECTION.
            </h2>

            <div className="space-y-5 text-[15px] sm:text-base leading-[1.75] text-[#A5A5A5] max-w-xl">
              <p>
                Every vehicle enters TDC Detailing Studio under calibrated dark-bay
                inspection lighting. Before a polisher ever touches lacquer, we map
                clearcoat thickness panel by panel to preserve factory depth while
                erasing years of oxidation, wash marring, and micro-swirls.
              </p>
              <p>
                Located at SA Gardens, Phase 2, Kala Shah Kaku, our studio combines
                European surface chemistry, disciplined wash architecture, and
                concours-grade ceramic and PPF installation for enthusiasts who refuse
                ordinary shortcuts.
              </p>
            </div>

            {/* Clean Hairline Studio Benchmarks (no pill boxes or nested cards) */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-3 gap-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  9H+
                </p>
                <p className="mt-1.5 text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5]">
                  Ceramic Hardness
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#C5A46D] tabular-nums">
                  3-Stage
                </p>
                <p className="mt-1.5 text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5]">
                  Paint Refinement
                </p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                  100%
                </p>
                <p className="mt-1.5 text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5]">
                  CRI Inspection
                </p>
              </div>
            </div>
          </motion.div>

          {/* Large Asymmetrical Detailing Craft Photograph */}
          <div className="lg:col-span-7">
            <motion.div
              ref={imageContainerRef}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden border border-white/10 bg-[#121212] aspect-[4/3]"
            >
              <motion.div style={{ y: imageY }} className="h-[110%] w-full -mt-[5%]">
                <StudioImage
                  src={STUDIO_MEDIA.introDetailingCraft}
                  alt="Master technician inspecting glossy black Porsche bodywork with warm LED swirl finder"
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#080808]/60 via-transparent to-transparent pointer-events-none"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-[11px] tracking-[0.2em] uppercase text-white/80">
                <span>Precision Optical Inspection</span>
                <span className="text-[#C5A46D]">TDC Bay 01</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
