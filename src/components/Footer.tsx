import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_INFO } from '../data/studioData';

interface FooterProps {
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#080808] pt-24 sm:pt-32 pb-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Final Hero Footer Statement */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="pb-20 sm:pb-28 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-10"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D] mb-5">
              Private Studio Bookings
            </p>
            <h2 className="font-display font-bold uppercase text-white tracking-[-0.025em] leading-[0.94] text-[clamp(2.5rem,7vw,6.25rem)] [text-wrap:balance]">
              YOUR VEHICLE.
              <br />
              <span className="text-[#C5A46D]">OUR CRAFT.</span>
            </h2>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex items-center gap-3 px-8 py-4.5 bg-[#C5A46D] text-[#080808] hover:bg-[#D4B682] transition-colors duration-200 text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
            >
              <span>Book an Appointment</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>

        {/* Quiet Editorial Footer Bar */}
        <div className="pt-10 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-[#A5A5A5]">
          <div className="space-y-1.5">
            <p className="font-display text-sm font-semibold tracking-[0.2em] uppercase text-white">
              {STUDIO_INFO.brand}
            </p>
            <p>{STUDIO_INFO.address}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6 tracking-[0.14em] uppercase">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#transformation" className="hover:text-white transition-colors">
              Before &amp; After
            </a>
            <a href="#gallery" className="hover:text-white transition-colors">
              Our Work
            </a>
            <a
              href={STUDIO_INFO.phoneHref}
              className="text-white hover:text-[#C5A46D] transition-colors tabular-nums"
            >
              {STUDIO_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] tracking-[0.16em] uppercase text-[#A5A5A5]/70">
          <p>© {new Date().getFullYear()} TDC Detailing Studio. All rights reserved.</p>
          <p>Kala Shah Kaku · Lahore North</p>
        </div>
      </div>
    </footer>
  );
}
