import {useState} from 'react';
import {ChevronLeft, ChevronRight, ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {IMAGES, SALON_SERVICES, SalonService} from '../data/salonData';

interface AboutAndFeaturedProps {
  onSelectServiceDetail: (service: SalonService) => void;
  onBookService: (serviceId: string) => void;
}

const WHY_PILLARS = [
  {
    number: '01',
    title: 'Diagnostic Consultation First',
    body: 'Every hair, skin, or brow appointment opens with microscopic scalp or barrier assessment before a single formula is blended.',
  },
  {
    number: '02',
    title: 'Sound-Insulated Private Suites',
    body: 'No crowded chairs or rushed blow-dry stations. Facial, bridal, and spa rituals take place in serene limestone suites.',
  },
  {
    number: '03',
    title: 'Clean Clinical Formulations',
    body: 'Ammonia-free glosses, HEMA-free Japanese nail builders, and cold-pressed botanical actives chosen for lasting hair and skin health.',
  },
  {
    number: '04',
    title: 'Transparent Ritual Timing',
    body: 'Generous buffers between appointments guarantee unhurried craftsmanship and personalized home care guidance.',
  },
];

export function AboutAndFeatured({
  onSelectServiceDetail,
  onBookService,
}: AboutAndFeaturedProps) {
  const featured = SALON_SERVICES.filter((s) => s.featured);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const activeFeatured = featured[featuredIndex] ?? featured[0];

  return (
    <>
      {/* ABOUT OUR BEAUTY STUDIO */}
      <section id="about" className="bg-[#FCF9F4] py-20 text-[#1C161A] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.25}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-2xl border border-[#EAE0D2] bg-[#F7F1E7]">
                <img
                  src={IMAGES.introPortrait}
                  alt="Poised Maison Amarante client in silk evening gown"
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.25}}
              transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-7"
            >
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5E1B2E]">
                About Our Beauty Studio
              </p>
              <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-balance sm:text-5xl">
                Where Parisian restraint meets restorative beauty science.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#4A3F46]">
                Founded by Creative Director Camille Laurent, Maison Amarante was conceived as an
                antidote to hurried, noisy salons. Inside our vaulted travertine atelier, master
                colorists, buccal facialists, and bridal makeup artists collaborate under one roof
                so every detail of your look harmonizes effortlessly.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#4A3F46]">
                Whether preparing for a black-tie wedding weekend or reclaiming two quiet hours for
                dermal renewal, each session is tailored to bone structure, undertone, and natural
                hair movement.
              </p>

              {/* WHY CHOOSE US */}
              <div className="mt-10 grid gap-6 border-t border-[#EAE0D2] pt-8 sm:grid-cols-2">
                {WHY_PILLARS.map((pillar) => (
                  <div key={pillar.number}>
                    <p className="text-xs font-semibold tracking-wider text-[#C69F63] tabular-nums">
                      {pillar.number}.
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#1C161A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A3F46]">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FEATURED TREATMENTS SLIDER */}
      <section className="bg-[#230F1D] py-20 text-[#FCF9F4] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D8B780]">
                Featured Treatments
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                Signature Atelier Rituals
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#EAE0D2]/75 tabular-nums">
                0{featuredIndex + 1} / 0{featured.length}
              </span>
              <button
                type="button"
                aria-label="Previous featured treatment"
                onClick={() =>
                  setFeaturedIndex((prev) => (prev - 1 + featured.length) % featured.length)
                }
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#FCF9F4] transition-colors hover:border-[#D8B780] hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next featured treatment"
                onClick={() => setFeaturedIndex((prev) => (prev + 1) % featured.length)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-[#FCF9F4] transition-colors hover:border-[#D8B780] hover:bg-white/10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#D8B780]/25 bg-[#160A12]">
                <img
                  key={activeFeatured.id}
                  src={activeFeatured.image}
                  alt={activeFeatured.name}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#D8B780]">
                <span>{activeFeatured.number}</span>
                <span aria-hidden="true">·</span>
                <span>{activeFeatured.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{activeFeatured.duration}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">${activeFeatured.price}</span>
              </div>

              <h3 className="mt-3 font-display text-3xl font-medium text-balance sm:text-4xl">
                {activeFeatured.name}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#EAE0D2]/90">
                {activeFeatured.description}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5 text-sm text-[#EAE0D2]/85">
                {activeFeatured.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D8B780]" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBookService(activeFeatured.id)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#C69F63] px-6 py-2.5 text-sm font-semibold text-[#160A12] transition-colors hover:bg-[#D8B780]"
                >
                  <span>Book This Ritual</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onSelectServiceDetail(activeFeatured)}
                  className="inline-flex min-h-[46px] items-center rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-[#FCF9F4] transition-colors hover:border-[#D8B780] hover:bg-white/5"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
