import {useState} from 'react';
import {ChevronLeft, ChevronRight, ChevronDown} from 'lucide-react';
import {FAQ_ITEMS, TESTIMONIALS} from '../data/salonData';

export function TestimonialsAndFaq() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const current = TESTIMONIALS[quoteIdx] ?? TESTIMONIALS[0];

  return (
    <section className="bg-[#FCF9F4] py-20 text-[#1C161A] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* CUSTOMER TESTIMONIALS SLIDER */}
        <div className="rounded-2xl border border-[#EAE0D2] bg-[#F7F1E7] p-7 sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E0D4C3] pb-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5E1B2E]">
                Guest Reflections
              </p>
              <h2 className="mt-1 font-display text-3xl font-medium sm:text-4xl">
                Verified Client Outcomes
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs text-[#4A3F46] tabular-nums">
                0{quoteIdx + 1} / 0{TESTIMONIALS.length}
              </span>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() =>
                  setQuoteIdx(
                    (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length,
                  )
                }
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8CBB8] bg-white text-[#1C161A] transition-colors hover:border-[#4A1424]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => setQuoteIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D8CBB8] bg-white text-[#1C161A] transition-colors hover:border-[#4A1424]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid items-end gap-8 lg:grid-cols-12">
            <blockquote className="font-display text-2xl leading-snug text-[#1C161A] sm:text-3xl lg:col-span-8">
              “{current.quote}”
            </blockquote>
            <div className="border-t border-[#E0D4C3] pt-4 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="font-semibold text-[#1C161A]">{current.clientName}</p>
              <p className="text-xs text-[#4A3F46]">{current.occasion}</p>
              <p className="mt-2 text-xs font-medium text-[#5E1B2E]">{current.serviceName}</p>
              <p className="mt-1 text-xs text-[#4A3F46]">Result: {current.outcome}</p>
            </div>
          </div>
        </div>

        {/* FREQUENTLY ASKED QUESTIONS */}
        <div id="faq" className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5E1B2E]">
              Guest Etiquette &amp; Preparation
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A3F46]">
              Everything you need to know prior to your salon reservation, formulation check, or
              bridal suite inquiry.
            </p>
          </div>

          <div className="divide-y divide-[#EAE0D2] border-y border-[#EAE0D2] lg:col-span-8">
            {FAQ_ITEMS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="font-display text-xl font-semibold text-[#1C161A] sm:text-2xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#5E1B2E] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-[#4A3F46]">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
