import {useEffect, useState} from 'react';
import {ChevronLeft, ChevronRight, ArrowDownRight} from 'lucide-react';
import {IMAGES} from '../data/salonData';

interface HeroSectionProps {
  onBookClick: () => void;
  onViewServices: () => void;
}

const HERO_SLIDES = [
  {
    id: 'slide-interior',
    image: IMAGES.heroInterior,
    alt: 'Maison Amarante sunlit travertine arches and deep plum velvet styling chairs',
    caption: '01 · Main Styling Sanctuary — Travertine Arches & Private Mirrors',
  },
  {
    id: 'slide-bridal',
    image: IMAGES.bridalGlam,
    alt: 'Luminous bridal makeup artistry and low silk chignon portrait',
    caption: '02 · Bridal Atelier — Luminous Complexion & Architectural Updos',
  },
  {
    id: 'slide-facial',
    image: IMAGES.facialRitual,
    alt: 'Rose quartz buccal sculpting facial in stone treatment room',
    caption: '03 · Skin Sanctuary — Rose Quartz & Botanical Peptide Lifting',
  },
];

export function HeroSection({onBookClick, onViewServices}: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6200);
    return () => window.clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#1E0D19] text-[#FCF9F4]"
    >
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-8 lg:pt-16 lg:pb-20">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="flex flex-col justify-between lg:col-span-6 py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#D8B780]">
                Haute Beauté &amp; Hair Atelier
              </p>
              <h1
                className="mt-4 font-display font-medium tracking-tight text-balance text-[#FCF9F4]"
                style={{fontSize: 'clamp(2.5rem, 4.4vw, 4.15rem)', lineHeight: 1.05}}
              >
                Tailored radiance, sculpted in quiet sanctuary.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#EAE0D2]/90 sm:text-lg">
                Maison Amarante pairs Parisian hair architecture, buccal facial sculpting, and
                luminous bridal artistry inside private travertine and velvet suites.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#C69F63] px-7 py-3 text-sm font-semibold text-[#160A12] whitespace-nowrap transition-colors hover:bg-[#D8B780] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E7CFA5]"
                >
                  Book Appointment
                </button>
                <button
                  type="button"
                  onClick={onViewServices}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#D8B780]/40 px-6 py-3 text-sm font-medium text-[#FCF9F4] whitespace-nowrap transition-colors hover:border-[#D8B780] hover:bg-white/5"
                >
                  <span>View Services</span>
                  <ArrowDownRight className="h-4 w-4 text-[#D8B780]" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-white/15 pt-5 text-xs text-[#EAE0D2]/75">
              <span>Private Appointments Tuesday–Sunday</span>
              <span className="mx-2 text-[#C69F63]" aria-hidden="true">
                ·
              </span>
              <span>Botanical &amp; Cruelty-Free Formulations</span>
              <span className="mx-2 text-[#C69F63]" aria-hidden="true">
                ·
              </span>
              <span>Dedicated Bridal Suite</span>
            </div>
          </div>

          {/* Right Visual Slider Column */}
          <div className="relative flex flex-col lg:col-span-6">
            <div className="relative h-[360px] sm:h-[460px] lg:h-full lg:min-h-[500px] w-full overflow-hidden rounded-2xl border border-[#D8B780]/25 bg-[#160A12]">
              {HERO_SLIDES.map((slide, idx) => (
                <img
                  key={slide.id}
                  src={slide.image}
                  alt={slide.alt}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                    idx === activeSlide ? 'opacity-100' : 'pointer-events-none opacity-0'
                  }`}
                />
              ))}

              {/* Measured bottom contrast scrim */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160A12]/90 via-[#160A12]/20 to-transparent" />

              {/* Bottom caption & slider controls */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <p className="text-xs sm:text-sm font-medium text-[#F7F1E7]">{current.caption}</p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    aria-label="Previous hero image"
                    onClick={() =>
                      setActiveSlide(
                        (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
                      )
                    }
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#160A12]/70 text-[#FCF9F4] backdrop-blur-sm transition-colors hover:border-[#D8B780] hover:bg-[#230F1D]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next hero image"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-[#160A12]/70 text-[#FCF9F4] backdrop-blur-sm transition-colors hover:border-[#D8B780] hover:bg-[#230F1D]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Slide dots */}
            <div className="mt-3 flex items-center justify-end gap-2">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Show slide ${idx + 1}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeSlide
                      ? 'w-8 bg-[#D8B780]'
                      : 'w-2.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Architectural Anchor Strip */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/15 pt-8 lg:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-semibold tabular-nums text-[#E7CFA5]">
              10+
            </p>
            <p className="mt-1 text-xs text-[#EAE0D2]/80">
              Curated hair, skin, brow &amp; spa disciplines
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold tabular-nums text-[#E7CFA5]">
              14 yrs
            </p>
            <p className="mt-1 text-xs text-[#EAE0D2]/80">
              Paris &amp; Milan editorial studio pedigree
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold tabular-nums text-[#E7CFA5]">
              1 : 1
            </p>
            <p className="mt-1 text-xs text-[#EAE0D2]/80">
              Unhurried private suite guest ratio
            </p>
          </div>
          <div>
            <p className="font-display text-3xl font-semibold tabular-nums text-[#E7CFA5]">
              100%
            </p>
            <p className="mt-1 text-xs text-[#EAE0D2]/80">
              Cruelty-free &amp; ammonia-free formulations
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
