import {useState} from 'react';
import {ArrowRight, SlidersHorizontal} from 'lucide-react';
import {SALON_SPECIALISTS, TRANSFORMATION_CASES} from '../data/salonData';

interface TeamAndTransformationsProps {
  onBookWithSpecialist: (specialistId: string) => void;
}

export function TeamAndTransformations({
  onBookWithSpecialist,
}: TeamAndTransformationsProps) {
  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0);
  const [splitPercent, setSplitPercent] = useState(52);

  const activeCase = TRANSFORMATION_CASES[selectedCaseIdx] ?? TRANSFORMATION_CASES[0];

  return (
    <>
      {/* OUR BEAUTY SPECIALISTS / TEAM */}
      <section id="team" className="bg-[#171216] py-20 text-[#FCF9F4] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D8B780]">
                The Atelier Collective
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-tight sm:text-5xl">
                Meet Our Beauty Specialists
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#EAE0D2]/80">
              Select your preferred artist directly or allow our concierge to pair you with the
              first available master specialist.
            </p>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {SALON_SPECIALISTS.map((specialist) => (
              <article
                key={specialist.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#221920]"
              >
                <div>
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#120E11]">
                    <img
                      src={specialist.image}
                      alt={`${specialist.name}, ${specialist.role}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#D8B780]">{specialist.experience}</p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FCF9F4]">
                      {specialist.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#EAE0D2]/80">
                      {specialist.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#EAE0D2]/75">
                      {specialist.bio}
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/10 p-5 pt-4">
                  <button
                    type="button"
                    onClick={() => onBookWithSpecialist(specialist.id)}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[#D8B780]/45 px-4 py-2 text-xs font-semibold text-[#E7CFA5] transition-colors hover:bg-[#D8B780] hover:text-[#160A12]"
                  >
                    <span>Book with {specialist.name.split(' ')[0]}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER RESULTS */}
      <section className="bg-[#FCF9F4] py-20 text-[#1C161A] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5E1B2E]">
                Verified Studio Transformations
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-tight text-balance sm:text-5xl">
                Before &amp; After Atelier Results
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Select before and after transformation study"
              className="flex flex-wrap gap-1.5 rounded-xl border border-[#EAE0D2] bg-white p-1.5"
            >
              {TRANSFORMATION_CASES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === selectedCaseIdx}
                  onClick={() => setSelectedCaseIdx(idx)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    idx === selectedCaseIdx
                      ? 'bg-[#230F1D] text-[#FCF9F4]'
                      : 'text-[#4A3F46] hover:bg-[#F7F1E7]'
                  }`}
                >
                  {item.category}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
            {/* Interactive Before/After Split Viewport */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#EAE0D2] bg-[#160A12] select-none">
                {/* After (Full luminous studio finish) */}
                <img
                  src={activeCase.image}
                  alt={`After treatment: ${activeCase.title}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />

                {/* Before (Un-toned / pre-ritual state clipped cleanly via clip-path) */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{clipPath: `inset(0 ${100 - splitPercent}% 0 0)`}}
                >
                  <img
                    src={activeCase.image}
                    alt={`Pre-treatment baseline: ${activeCase.title}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover grayscale-[55%] contrast-[0.88] brightness-[0.86]"
                  />
                  <span className="absolute top-4 left-4 rounded bg-[#160A12]/80 px-2.5 py-1 text-[11px] font-medium tracking-wider uppercase text-[#FCF9F4]">
                    Pre-Ritual Baseline
                  </span>
                </div>

                <span className="absolute top-4 right-4 rounded bg-[#4A1424]/90 px-2.5 py-1 text-[11px] font-medium tracking-wider uppercase text-[#E7CFA5]">
                  Atelier Finish
                </span>

                {/* Vertical divider handle */}
                <div
                  className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#D8B780]"
                  style={{left: `${splitPercent}%`}}
                >
                  <div className="absolute top-1/2 -left-4 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-[#D8B780] bg-[#160A12] text-[#E7CFA5] shadow-lg">
                    <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </div>
              </div>

              {/* Accessible range slider */}
              <div className="mt-4 flex items-center gap-4">
                <span className="text-xs font-medium text-[#4A3F46]">Before</span>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={splitPercent}
                  aria-label="Compare before and after studio result"
                  onChange={(e) => setSplitPercent(Number(e.target.value))}
                  className="h-1.5 flex-1 cursor-pointer accent-[#4A1424]"
                />
                <span className="text-xs font-medium text-[#4A3F46]">After</span>
              </div>
            </div>

            {/* Clinical & Stylist Breakdown */}
            <div className="space-y-6 lg:col-span-5">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#5E1B2E]">
                  <span>{activeCase.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>Lead: {activeCase.specialist}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeCase.duration}</span>
                </div>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#1C161A]">
                  {activeCase.title}
                </h3>
              </div>

              <div className="space-y-4 border-t border-[#EAE0D2] pt-5">
                <div>
                  <h4 className="text-xs font-semibold tracking-wider uppercase text-[#4A3F46]">
                    Initial Consultation Assessment
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1C161A]">
                    {activeCase.beforeNote}
                  </p>
                </div>

                <div className="border-t border-[#EAE0D2] pt-4">
                  <h4 className="text-xs font-semibold tracking-wider uppercase text-[#5E1B2E]">
                    Post-Ritual Outcome
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1C161A]">
                    {activeCase.afterNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
