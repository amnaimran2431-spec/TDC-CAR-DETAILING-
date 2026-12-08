import { useState, type FormEvent } from 'react';
import { CheckCircle2, MapPin, MessageCircle, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { SIGNATURE_SERVICES, STUDIO_INFO } from '../data/studioData';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicle, setVehicle] = useState('');
  const [service, setService] = useState(SIGNATURE_SERVICES[0].title);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/\s+/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d]{10,15}$/.test(cleanedPhone)) {
      setError('Please enter a valid contact number (e.g. 0327 6966966).');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const whatsappDirectHref = `${STUDIO_INFO.whatsappHref}?text=${encodeURIComponent(
    `Hello TDC Detailing Studio, I would like to inquire about ${service}${
      vehicle.trim() ? ` for my ${vehicle.trim()}` : ''
    }.`
  )}`;

  return (
    <section
      id="contact"
      className="bg-[#080808] py-24 sm:py-32 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Studio Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between space-y-10"
          >
            <div className="space-y-6">
              <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D]">
                Visit The Studio
              </p>
              <h2 className="font-display font-bold uppercase text-white tracking-[-0.02em] leading-[0.98] text-[clamp(2rem,4vw,3.35rem)] [text-wrap:balance]">
                {STUDIO_INFO.brand}
              </h2>
              <p className="text-sm sm:text-base text-[#A5A5A5] max-w-md leading-relaxed">
                Private detailing appointments and walk-in paint assessments welcome daily
                at our SA Gardens facility.
              </p>
            </div>

            <div className="space-y-8 border-t border-white/10 pt-8">
              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#A5A5A5] mb-2">
                  Direct Studio Line
                </p>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="font-display text-2xl sm:text-3xl font-semibold text-white hover:text-[#C5A46D] transition-colors tabular-nums"
                >
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </div>

              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#A5A5A5] mb-2">
                  Studio Address
                </p>
                <p className="text-base text-white/90 leading-relaxed max-w-md">
                  {STUDIO_INFO.address}
                </p>
                <p className="mt-2 text-xs tracking-[0.16em] uppercase text-[#C5A46D]">
                  {STUDIO_INFO.hours}
                </p>
              </div>

              {/* Functional WhatsApp, Call Now & Location Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={STUDIO_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C5A46D] text-[#080808] hover:bg-[#D4B682] transition-colors text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={STUDIO_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/20 text-white hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#C5A46D]" />
                  <span>Call Now</span>
                </a>

                <a
                  href={STUDIO_INFO.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-white/20 text-white hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-[#C5A46D]" />
                  <span>Location</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Split Minimalist Concierge Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 bg-[#121212] border border-white/10 p-6 sm:p-10 lg:p-12 flex flex-col justify-center"
          >
            {submitted ? (
              <div className="space-y-6 py-8">
                <CheckCircle2 className="w-10 h-10 text-[#C5A46D] stroke-[1.5]" />
                <div>
                  <p className="text-xs tracking-[0.22em] uppercase text-[#C5A46D] mb-2">
                    Request Prepared
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Ready for Studio Confirmation
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#A5A5A5] leading-relaxed">
                    Thank you, {name}. Send your reservation directly to our SA Gardens
                    concierge desk on WhatsApp or call us at{' '}
                    <span className="text-white tabular-nums">
                      {STUDIO_INFO.phoneDisplay}
                    </span>
                    .
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={whatsappDirectHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#C5A46D] text-[#080808] hover:bg-[#D4B682] transition-colors text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setVehicle('');
                    }}
                    className="px-5 py-3.5 border border-white/20 text-xs tracking-[0.16em] uppercase text-white hover:border-[#C5A46D] cursor-pointer"
                  >
                    New Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <p className="text-xs tracking-[0.22em] uppercase text-[#C5A46D] mb-2">
                    Studio Concierge
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-white">
                    Reserve a Detailing Bay
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#A5A5A5] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Hamza Tariq"
                      required
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-[#A5A5A5]/45 focus:outline-none focus:border-[#C5A46D] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#A5A5A5] mb-2"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0327 6966966"
                      required
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-[#A5A5A5]/45 focus:outline-none focus:border-[#C5A46D] transition-colors tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-vehicle"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#A5A5A5] mb-2"
                    >
                      Vehicle Model
                    </label>
                    <input
                      id="contact-vehicle"
                      type="text"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder="Porsche 911 / Civic / Land Cruiser"
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white placeholder:text-[#A5A5A5]/45 focus:outline-none focus:border-[#C5A46D] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-[11px] tracking-[0.18em] uppercase text-[#A5A5A5] mb-2"
                    >
                      Primary Service
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-[#080808] border border-white/15 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#C5A46D] transition-colors"
                    >
                      {SIGNATURE_SERVICES.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.number} · {item.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#e07a7a]">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-7 py-4 bg-[#C5A46D] text-[#080808] hover:bg-[#D4B682] transition-colors text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap cursor-pointer"
                  >
                    Request Appointment
                  </button>
                  <span className="text-xs text-[#A5A5A5]">
                    Instant response via studio desk
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
