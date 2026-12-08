import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_MEDIA } from '../data/studioData';
import { StudioImage } from './StudioImage';

type ComparisonMode = 'correction' | 'ceramic';

const MODES: Record<
  ComparisonMode,
  {
    label: string;
    title: string;
    description: string;
    beforeLabel: string;
    afterLabel: string;
    image: string;
    alt: string;
    beforeFilter: string;
    showSwirls: boolean;
  }
> = {
  correction: {
    label: '01 · Paint Correction',
    title: 'Swirl & Oxidation Removal',
    description:
      'Drag across the clearcoat to compare neglected micro-marred lacquer with TDC multi-stage optically corrected obsidian depth.',
    beforeLabel: 'Before · Wash Swirls & Haze',
    afterLabel: 'After · Mirror Correction',
    image: STUDIO_MEDIA.heroPorscheStudio,
    alt: 'Comparison of swirled uncorrected black paint versus mirror-corrected Porsche 911 GT3 finish',
    beforeFilter: 'saturate(0.45) contrast(0.8) brightness(0.92) blur(0.4px)',
    showSwirls: true,
  },
  ceramic: {
    label: '02 · Ceramic Protection',
    title: 'Hydrophobic Gloss Depth',
    description:
      'Compare untreated flat surface clearcoat against dual-layer 9H SiO2 ceramic armor cured under studio infrared lamps.',
    beforeLabel: 'Before · Uncoated Clearcoat',
    afterLabel: 'After · 9H Ceramic Armor',
    image: STUDIO_MEDIA.serviceCeramicGloss,
    alt: 'Comparison of flat untreated paint versus hydrophobic ceramic water beading on black fender',
    beforeFilter: 'saturate(0.35) contrast(0.76) brightness(0.84) blur(0.8px)',
    showSwirls: false,
  },
};

export function BeforeAfterComparison() {
  const [mode, setMode] = useState<ComparisonMode>('correction');
  const [sliderPos, setSliderPos] = useState(52);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = MODES[mode];

  const updatePositionFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setSliderPos(clamped);
  }, []);

  return (
    <section
      id="transformation"
      className="bg-[#121212] py-24 sm:py-32 border-b border-white/10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#C5A46D] mb-4">
              Before &amp; After
            </p>
            <h2 className="font-display font-bold uppercase text-white tracking-[-0.02em] leading-[0.98] text-[clamp(2rem,4.2vw,3.5rem)] [text-wrap:balance]">
              VISIBLE TRANSFORMATION.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#A5A5A5] max-w-xl leading-relaxed">
              {current.description}
            </p>
          </div>

          {/* Interactive Mode Switcher */}
          <div
            role="tablist"
            aria-label="Comparison Stage"
            className="inline-flex items-center p-1 bg-[#080808] border border-white/10 self-start lg:self-end"
          >
            {(Object.keys(MODES) as ComparisonMode[]).map((key) => {
              const active = mode === key;
              return (
                <button
                  key={key}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setMode(key)}
                  className={`px-4 py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#C5A46D] text-[#080808]'
                      : 'text-[#A5A5A5] hover:text-white'
                  }`}
                >
                  {MODES[key].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Comparison Canvas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              setIsDragging(true);
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              updatePositionFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDragging) return;
              updatePositionFromClientX(e.clientX);
            }}
            onPointerUp={() => setIsDragging(false)}
            onPointerCancel={() => setIsDragging(false)}
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[680px] overflow-hidden border border-white/15 bg-[#080808] select-none touch-none cursor-ew-resize"
          >
            {/* AFTER LAYER (Full Width Base) */}
            <div className="absolute inset-0">
              <StudioImage
                src={current.image}
                alt={current.alt}
                className="h-full w-full object-cover"
              />
            </div>

            {/* BEFORE LAYER (Clipped to sliderPos%) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <StudioImage
                src={current.image}
                alt={`Uncorrected state: ${current.beforeLabel}`}
                className="h-full w-full object-cover"
              />
              {/* Optical haze + oxidation tone layer */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#1a1815]/35 mix-blend-multiply"
                style={{ backdropFilter: current.beforeFilter }}
              />
              {/* Realistic micro-swirl & spiderweb clearcoat marring overlay */}
              {current.showSwirls && (
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full opacity-45 mix-blend-screen pointer-events-none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern
                      id="swirl-marring"
                      width="180"
                      height="180"
                      patternUnits="userSpaceOnUse"
                    >
                      <circle
                        cx="90"
                        cy="90"
                        r="54"
                        fill="none"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="0.6"
                        strokeDasharray="18 14 26 11"
                      />
                      <circle
                        cx="90"
                        cy="90"
                        r="38"
                        fill="none"
                        stroke="rgba(255,255,255,0.28)"
                        strokeWidth="0.55"
                        strokeDasharray="12 16 20 9"
                      />
                      <circle
                        cx="90"
                        cy="90"
                        r="72"
                        fill="none"
                        stroke="rgba(255,255,255,0.16)"
                        strokeWidth="0.5"
                        strokeDasharray="24 20 14 18"
                      />
                      <path
                        d="M20 40 L65 55 M110 30 L155 48 M35 130 L85 118 M120 145 L165 132"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="0.55"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#swirl-marring)" />
                </svg>
              )}
            </div>

            {/* Subtle top-bottom edge vignette */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-[#080808]/40 pointer-events-none"
            />

            {/* Unboxed Before / After Edge Labels */}
            <div className="absolute top-4 sm:top-6 left-4 sm:left-6 z-20 pointer-events-none">
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-white/85 bg-[#080808]/75 backdrop-blur-sm px-3 py-1.5 border border-white/10">
                {current.beforeLabel}
              </span>
            </div>
            <div className="absolute top-4 sm:top-6 right-4 sm:right-6 z-20 pointer-events-none">
              <span className="text-[11px] sm:text-xs font-medium tracking-[0.2em] uppercase text-[#C5A46D] bg-[#080808]/80 backdrop-blur-sm px-3 py-1.5 border border-[#C5A46D]/30">
                {current.afterLabel}
              </span>
            </div>

            {/* Vertical Gold Split Line & Drag Handle */}
            <div
              aria-hidden="true"
              style={{ left: `${sliderPos}%` }}
              className="absolute inset-y-0 z-20 -translate-x-1/2 pointer-events-none flex flex-col items-center justify-center"
            >
              <div className="h-full w-[1.5px] bg-[#C5A46D]" />
              <div className="absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#080808] border border-[#C5A46D] text-[#C5A46D] flex items-center justify-center shadow-lg">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Accessible Range Slider Bar Below Canvas */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1 max-w-md">
              <label
                htmlFor="comparison-range"
                className="text-xs tracking-[0.18em] uppercase text-[#A5A5A5] whitespace-nowrap"
              >
                Slide to Compare
              </label>
              <input
                id="comparison-range"
                type="range"
                min={4}
                max={96}
                value={Math.round(sliderPos)}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Before and after comparison percentage"
                className="w-full accent-[#C5A46D] cursor-pointer"
              />
            </div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#A5A5A5] tabular-nums">
              Inspection Split · {Math.round(sliderPos)}% Corrected View
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
