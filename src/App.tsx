/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandIntro } from './components/BrandIntro';
import { SignatureServices } from './components/SignatureServices';
import { VisualBanner } from './components/VisualBanner';
import { BeforeAfterComparison } from './components/BeforeAfterComparison';
import { OurWorkGallery } from './components/OurWorkGallery';
import { WhyTdc } from './components/WhyTdc';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AppointmentModal } from './components/AppointmentModal';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );
  const [showIntroVeil, setShowIntroVeil] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowIntroVeil(false);
    }, 650);
    return () => window.clearTimeout(timer);
  }, []);

  const handleOpenBooking = (serviceTitle?: string) => {
    setSelectedService(serviceTitle);
    setBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white">
        {/* Fast non-blocking cinematic loading reveal */}
        <AnimatePresence>
          {showIntroVeil && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-[60] bg-[#080808] flex flex-col items-center justify-center pointer-events-none"
            >
              <motion.span
                initial={{ opacity: 0, letterSpacing: '0.45em' }}
                animate={{ opacity: 1, letterSpacing: '0.32em' }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-2xl sm:text-3xl font-bold text-white"
              >
                TDC
              </motion.span>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 h-[1px] w-24 bg-[#C5A46D] origin-left"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <Navbar onOpenBooking={handleOpenBooking} />

        <main>
          <Hero onOpenBooking={() => handleOpenBooking()} />
          <BrandIntro />
          <SignatureServices onSelectService={handleOpenBooking} />
          <VisualBanner />
          <BeforeAfterComparison />
          <OurWorkGallery />
          <WhyTdc />
          <ContactSection />
        </main>

        <Footer onOpenBooking={() => handleOpenBooking()} />

        <AppointmentModal
          isOpen={bookingOpen}
          initialService={selectedService}
          onClose={() => setBookingOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
