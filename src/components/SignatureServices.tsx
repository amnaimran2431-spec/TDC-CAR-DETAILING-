import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { SIGNATURE_SERVICES } from '../data/studioData';
import { StudioImage } from './StudioImage';

interface SignatureServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export function SignatureServices({ onSelectService }: SignatureServicesProps) {
  return (
    <section
      id="services"
      className="bg-[#080808] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D] mb-4">
              Signature Services
            </p>
            <h2 className="font-display font-bold uppercase text-white tracking-[-0.02em] leading-[0.98] text-[clamp(2rem,4.4vw,3.75rem)] [text-wrap:balance]">
              ENGINEERED FOR SHOWROOM CLARITY.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#A5A5A5] max-w-md leading-relaxed">
            Six specialized automotive disciplines performed inside our controlled
            Kala Shah Kaku bays—never rushed, never templated.
          </p>
        </div>

        {/* Clean Horizontal Anchor Index */}
        <div
          aria-label="Service quick index"
          className="flex items-center gap-3 sm:gap-6 overflow-x-auto pb-8 border-b border-white/10 no-scrollbar"
        >
          {SIGNATURE_SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="group inline-flex items-baseline gap-2.5 py-2 text-xs tracking-[0.16em] uppercase text-[#A5A5A5] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span className="text-[#C5A46D] font-semibold tabular-nums">
                {service.number}
              </span>
              <span className="border-b border-transparent group-hover:border-[#C5A46D] pb-0.5 transition-colors">
                {service.title}
              </span>
            </a>
          ))}
        </div>

        {/* Oversized Alternating Editorial Chapters */}
        <div className="divide-y divide-white/10">
          {SIGNATURE_SERVICES.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="scroll-mt-24 py-14 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
              >
                {/* Oversized Editorial Image Frame */}
                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="group relative overflow-hidden bg-[#121212] border border-white/10 aspect-[16/11]">
                    <StudioImage
                      src={service.image}
                      alt={service.imageAlt}
                      className={`h-full w-full object-cover ${
                        service.imagePosition || 'object-center'
                      } transition-transform duration-700 ease-out group-hover:scale-[1.03]`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-transparent pointer-events-none"
                    />
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-white/80">
                      <span className="font-display text-sm font-semibold text-[#C5A46D] tabular-nums">
                        {service.number}
                      </span>
                      <span className="tabular-nums text-white/75">
                        Studio Time · {service.duration}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Typography & Technical Details */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isEven ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4'
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-4xl sm:text-5xl font-bold text-[#C5A46D]/90 tabular-nums leading-none">
                      {service.number}
                    </span>
                    <span className="text-xs tracking-[0.2em] uppercase text-[#A5A5A5]">
                      {service.subtitle}
                    </span>
                  </div>

                  <h3 className="font-display font-bold uppercase text-white tracking-[-0.02em] leading-[1.02] text-[clamp(1.75rem,3.2vw,2.75rem)]">
                    {service.title}
                  </h3>

                  <p className="text-[15px] sm:text-base text-[#A5A5A5] leading-[1.75] max-w-xl">
                    {service.description}
                  </p>

                  <ul className="space-y-2.5 pt-2 border-t border-white/10">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-white/85 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-[1px] w-4 bg-[#C5A46D] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 flex flex-wrap items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.title)}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-[#C5A46D]/70 text-[#C5A46D] hover:bg-[#C5A46D] hover:text-[#080808] transition-colors duration-200 text-xs font-semibold tracking-[0.18em] uppercase whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C5A46D]"
                    >
                      <span>Book {service.title}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
