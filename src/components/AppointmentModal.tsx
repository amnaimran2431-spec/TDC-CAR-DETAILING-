import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SIGNATURE_SERVICES, STUDIO_INFO } from '../data/studioData';

interface AppointmentModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function AppointmentModal({
  isOpen,
  initialService,
  onClose,
}: AppointmentModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState(
    initialService || SIGNATURE_SERVICES[0].title
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (initialService) {
      setService(initialService);
    }
  }, [initialService]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\s+/g, '');

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[+\d]{10,15}$/.test(cleanedPhone)) {
      setError('Please enter a valid Pakistani mobile number.');
      return;
    }
    if (vehicle.trim().length < 2) {
      setError('Please specify your vehicle make and model.');
      return;
    }

    setError('');
    setConfirmed(true);
  };

  const whatsappBookingUrl = `${STUDIO_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hello TDC Detailing Studio,\nI would like to book an appointment:\n• Name: ${name.trim()}\n• Phone: ${phone.trim()}\n• Vehicle: ${vehicle.trim()}\n• Service: ${service}${
      preferredDate ? `\n• Preferred Date: ${preferredDate}` : ''
    }`
  )}`;

  const resetAndClose = () => {
    setConfirmed(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-label="Book an Appointment at TDC Detailing Studio"
          className="fixed inset-0 z-50 bg-[#080808]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-[#121212] border border-white/15 p-6 sm:p-10 my-auto"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Close appointment booking dialog"
              className="absolute top-5 right-5 w-10 h-10 border border-white/15 text-[#A5A5A5] hover:text-white hover:border-[#C5A46D] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {confirmed ? (
              <div className="space-y-6 py-4">
                <CheckCircle2 className="w-10 h-10 text-[#C5A46D] stroke-[1.5]" />
                <div>
                  <p className="text-xs tracking-[0.22em] uppercase text-[#C5A46D] mb-2">
                    Booking Dossier Ready
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Confirm With Studio Concierge
                  </h3>
                  <p className="mt-3 text-sm text-[#A5A5A5] leading-relaxed">
                    Your appointment details for{' '}
                    <span className="text-white">{vehicle}</span> ({service}) are
                    ready. Tap below to send immediately via WhatsApp to{' '}
                    <span className="text-white tabular-nums">
                      {STUDIO_INFO.phoneDisplay}
                    </span>
                    .
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={whatsappBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#C5A46D] text-[#080808] hover:bg-[#D4B682] transition-colors text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Confirm on WhatsApp</span>
                  </a>

                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-white/20 text-white hover:border-[#C5A46D] text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#C5A46D]" />
                    <span>Call {STUDIO_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pr-10">
                  <p className="text-xs tracking-[0.24em] uppercase text-[#C5A46D] mb-2">
                    TDC Detailing Studio
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white tracking-tight">
                    Book An Appointment
                  </h3>
                  <p className="mt-2 text-xs text-[#A5A5A5]">
                    {STUDIO_INFO.address}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#A5A5A5] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      required
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-[#A5A5A5]/45 focus:outline-none focus:border-[#C5A46D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-phone"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#A5A5A5] mb-2"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="modal-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="03XX XXXXXXX"
                      required
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-[#A5A5A5]/45 focus:outline-none focus:border-[#C5A46D] tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-vehicle"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#A5A5A5] mb-2"
                    >
                      Vehicle Make &amp; Model
                    </label>
                    <input
                      id="modal-vehicle"
                      type="text"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder="e.g. Porsche 911 / BMW M4"
                      required
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-[#A5A5A5]/45 focus:outline-none focus:border-[#C5A46D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="modal-date"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#A5A5A5] mb-2"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="modal-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C5A46D] [color-scheme:dark]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-service"
                    className="block text-[11px] tracking-[0.18em] uppercase text-[#A5A5A5] mb-2"
                  >
                    Select Signature Service
                  </label>
                  <select
                    id="modal-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C5A46D]"
                  >
                    {SIGNATURE_SERVICES.map((item) => (
                      <option key={item.id} value={item.title}>
                        {item.number} · {item.title} ({item.duration})
                      </option>
                    ))}
                  </select>
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#e07a7a]">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 py-4 px-6 bg-[#C5A46D] text-[#080808] hover:bg-[#D4B682] transition-colors text-xs font-semibold tracking-[0.18em] uppercase cursor-pointer"
                  >
                    Confirm Appointment
                  </button>
                  <a
                    href={STUDIO_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-4 px-5 border border-white/20 text-white hover:border-[#C5A46D] text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#C5A46D]" />
                    <span>Quick Chat</span>
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
