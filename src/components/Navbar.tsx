import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { STUDIO_INFO } from '../data/studioData';

interface NavbarProps {
  onOpenBooking: (preselectedService?: string) => void;
}

const NAV_LINKS = [
  { label: 'Studio', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Before & After', href: '#transformation' },
  { label: 'Our Work', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#080808]/90 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#080808]/85 via-[#080808]/45 to-transparent'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#hero"
            className="font-display text-xl sm:text-2xl font-bold tracking-[0.26em] text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
            aria-label="TDC Detailing Studio Home"
          >
            TDC
          </a>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-[13px] font-medium tracking-[0.16em] uppercase text-[#A5A5A5]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-full h-[1px] bg-[#C5A46D] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Gold Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#C5A46D] text-[#080808] hover:bg-[#D4B682] transition-colors duration-200 text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
            >
              Book Appointment
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-white border border-white/15 bg-[#121212]/80 hover:border-[#C5A46D]/60 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#080808] flex flex-col justify-between px-6 py-8 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold tracking-[0.26em] text-white">
                TDC
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 border border-white/15 text-white hover:border-[#C5A46D]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5 my-auto">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-baseline gap-4 py-2 border-b border-white/10 font-display text-3xl font-semibold tracking-tight text-white hover:text-[#C5A46D] transition-colors"
                >
                  <span className="text-xs font-sans tracking-[0.2em] text-[#C5A46D] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{link.label}</span>
                </a>
              ))}
            </nav>

            <div className="space-y-4 pt-6 border-t border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full py-3.5 px-6 bg-[#C5A46D] text-[#080808] font-semibold text-xs tracking-[0.18em] uppercase"
              >
                Book Appointment
              </button>
              <a
                href={STUDIO_INFO.phoneHref}
                className="w-full py-3.5 px-6 border border-white/20 text-white flex items-center justify-center gap-2 text-xs tracking-[0.18em] uppercase"
              >
                <Phone className="w-4 h-4 text-[#C5A46D]" />
                <span>{STUDIO_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
