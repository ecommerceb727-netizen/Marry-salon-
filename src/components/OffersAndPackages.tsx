import {useState} from 'react';
import {ChevronLeft, ChevronRight, Check, ArrowRight} from 'lucide-react';
import {SERVICE_PACKAGES, SPECIAL_OFFERS} from '../data/salonData';

interface OffersAndPackagesProps {
  onBookWithOffer: (serviceId: string, offerCode: string) => void;
  onBookPackage: (serviceId: string, packageName: string) => void;
}

export function OffersAndPackages({
  onBookWithOffer,
  onBookPackage,
}: OffersAndPackagesProps) {
  const [offerIdx, setOfferIdx] = useState(0);
  const currentOffer = SPECIAL_OFFERS[offerIdx] ?? SPECIAL_OFFERS[0];

  return (
    <>
      {/* SPECIAL OFFERS SLIDER */}
      <section className="bg-[#4A1424] py-20 text-[#FCF9F4] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/15 pb-6">
            <div>
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#E7CFA5]">
                Seasonal Privileges
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight sm:text-4xl">
                Atelier Special Offers
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-[#EAE0D2]/80 tabular-nums">
                0{offerIdx + 1} / 0{SPECIAL_OFFERS.length}
              </span>
              <button
                type="button"
                aria-label="Previous special offer"
                onClick={() =>
                  setOfferIdx(
                    (prev) => (prev - 1 + SPECIAL_OFFERS.length) % SPECIAL_OFFERS.length,
                  )
                }
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-[#FCF9F4] transition-colors hover:border-[#E7CFA5] hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next special offer"
                onClick={() => setOfferIdx((prev) => (prev + 1) % SPECIAL_OFFERS.length)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-[#FCF9F4] transition-colors hover:border-[#E7CFA5] hover:bg-white/10"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#E7CFA5]">
                <span>{currentOffer.subtitle}</span>
                <span aria-hidden="true">·</span>
                <span>{currentOffer.validThrough}</span>
                <span aria-hidden="true">·</span>
                <span>Code: {currentOffer.code}</span>
              </div>

              <h3 className="mt-3 font-display text-3xl font-medium text-balance sm:text-5xl">
                {currentOffer.title}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F7F1E7]/90">
                {currentOffer.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBookWithOffer(currentOffer.serviceId, currentOffer.code)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#D8B780] px-6 py-2.5 text-sm font-semibold text-[#160A12] transition-colors hover:bg-[#E7CFA5]"
                >
                  <span>Claim Privilege &amp; Book</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  {SPECIAL_OFFERS.map((offer, idx) => (
                    <button
                      key={offer.id}
                      type="button"
                      aria-label={`View offer ${idx + 1}`}
                      onClick={() => setOfferIdx(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === offerIdx
                          ? 'w-7 bg-[#E7CFA5]'
                          : 'w-2 bg-white/30 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-[#E7CFA5]/30 bg-[#230F1D]">
                <img
                  key={currentOffer.id}
                  src={currentOffer.image}
                  alt={currentOffer.title}
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING & SERVICE PACKAGES */}
      <section id="packages" className="bg-[#FCF9F4] py-20 text-[#1C161A] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5E1B2E]">
              Curated Journeys
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium tracking-tight text-balance sm:text-5xl">
              Packages &amp; Atelier Pricing
            </h2>
            <p className="mt-3 text-base text-[#4A3F46]">
              Multi-discipline suites crafted for unhurried transformations, bridal weekends, and
              seasonal renewal.
            </p>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {SERVICE_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 sm:p-8 ${
                  pkg.featured
                    ? 'border-[#C69F63] bg-[#230F1D] text-[#FCF9F4]'
                    : 'border-[#EAE0D2] bg-white text-[#1C161A]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={
                        pkg.featured ? 'font-medium text-[#D8B780]' : 'font-medium text-[#5E1B2E]'
                      }
                    >
                      {pkg.duration}
                    </span>
                    <span className={pkg.featured ? 'text-[#EAE0D2]/80' : 'text-[#4A3F46]'}>
                      {pkg.savingsNote}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
                    {pkg.name}
                  </h3>
                  <p
                    className={`mt-2 text-sm ${
                      pkg.featured ? 'text-[#EAE0D2]/85' : 'text-[#4A3F46]'
                    }`}
                  >
                    {pkg.subtitle}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2 border-y border-current/15 py-4">
                    <span className="font-display text-4xl font-semibold tabular-nums">
                      ${pkg.price}
                    </span>
                    <span
                      className={`text-xs ${
                        pkg.featured ? 'text-[#EAE0D2]/70' : 'text-[#4A3F46]'
                      }`}
                    >
                      complete suite rate
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.featured ? 'text-[#D8B780]' : 'text-[#5E1B2E]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={pkg.featured ? 'text-[#F7F1E7]/90' : 'text-[#4A3F46]'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onBookPackage(pkg.primaryServiceId, pkg.name)}
                  className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${
                    pkg.featured
                      ? 'bg-[#C69F63] text-[#160A12] hover:bg-[#D8B780]'
                      : 'bg-[#4A1424] text-[#FCF9F4] hover:bg-[#230F1D]'
                  }`}
                >
                  <span>Reserve This Package</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
