import { Award, Eye, ShieldCheck, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { WHY_TDC_PILLARS } from '../data/studioData';

const ICON_MAP = {
  eye: Eye,
  shield: ShieldCheck,
  sparkles: Sparkles,
  award: Award,
} as const;

export function WhyTdc() {
  return (
    <section
      id="why-tdc"
      className="bg-[#121212] py-24 sm:py-32 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D] mb-4">
              The TDC Standard
            </p>
            <h2 className="font-display font-bold uppercase text-white tracking-[-0.02em] leading-[0.98] text-[clamp(2rem,4.2vw,3.5rem)] [text-wrap:balance]">
              WHY TDC.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#A5A5A5] max-w-md leading-relaxed">
            Built around clinical studio lighting, disciplined methodology, and a
            zero-compromise approach to dark-paint clarity.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/10">
          {WHY_TDC_PILLARS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.iconName];
            return (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="py-10 sm:px-8 first:sm:pl-0 last:sm:pr-0 border-b lg:border-b-0 lg:border-r last:lg:border-r-0 border-white/10 flex flex-col justify-between gap-8"
              >
                <div className="flex items-center justify-between">
                  <Icon
                    aria-hidden="true"
                    className="w-6 h-6 text-[#C5A46D] stroke-[1.5]"
                  />
                  <span className="font-display text-xs tracking-[0.22em] text-[#A5A5A5] tabular-nums">
                    {pillar.index}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-semibold text-white tracking-tight mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#A5A5A5] leading-[1.7]">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
