import {useState} from 'react';
import {X, Clock, ArrowRight} from 'lucide-react';
import {SALON_SERVICES, SalonService} from '../data/salonData';

interface ServicesSectionProps {
  onBookService: (serviceId: string) => void;
  selectedDetail: SalonService | null;
  onSelectDetail: (service: SalonService | null) => void;
}

const CATEGORIES: Array<'All' | SalonService['category']> = [
  'All',
  'Hair',
  'Makeup',
  'Skincare',
  'Lashes & Brows',
  'Nails & Spa',
];

export function ServicesSection({
  onBookService,
  selectedDetail,
  onSelectDetail,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | SalonService['category']>('All');

  const visibleServices =
    activeCategory === 'All'
      ? SALON_SERVICES
      : SALON_SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="bg-[#F7ECEA] py-20 text-[#1C161A] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5E1B2E]">
              Beauty Services Menu
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium tracking-tight text-balance sm:text-5xl">
              Curated Hair, Skin, Bridal &amp; Spa Treatments
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter beauty services by category"
            className="flex flex-wrap gap-1.5 rounded-xl border border-[#E2CBC7] bg-[#FCF9F4] p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-[#4A1424] text-[#FCF9F4]'
                      : 'text-[#4A3F46] hover:bg-[#F7ECEA] hover:text-[#1C161A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#E4D1CE] bg-[#FCF9F4] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE0D2]">
                <img
                  src={service.image}
                  alt={service.name}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#5E1B2E]">
                    <span>
                      {service.number} · {service.category}
                    </span>
                    <span className="inline-flex items-center gap-1 tabular-nums text-[#4A3F46]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {service.duration}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-[#1C161A]">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A3F46]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#EAE0D2] pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#4A3F46]">
                        Ritual Rate
                      </span>
                      <span className="font-display text-2xl font-semibold tabular-nums text-[#230F1D]">
                        ${service.price}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectDetail(service)}
                        className="min-h-[40px] rounded-lg border border-[#D8C5C1] px-3.5 py-2 text-xs font-medium text-[#1C161A] whitespace-nowrap transition-colors hover:border-[#4A1424] hover:bg-[#F7ECEA]"
                      >
                        Learn More
                      </button>
                      <button
                        type="button"
                        onClick={() => onBookService(service.id)}
                        className="min-h-[40px] rounded-lg bg-[#4A1424] px-4 py-2 text-xs font-semibold text-[#FCF9F4] whitespace-nowrap transition-colors hover:bg-[#230F1D]"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedDetail && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120E11]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-detail-title"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#C69F63]/35 bg-[#FCF9F4] text-[#1C161A] shadow-2xl">
            <button
              type="button"
              onClick={() => onSelectDetail(null)}
              aria-label="Close service details"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#160A12]/75 text-[#FCF9F4] hover:bg-[#160A12]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAE0D2]">
              <img
                src={selectedDetail.image}
                alt={selectedDetail.name}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5E1B2E]">
                <span>{selectedDetail.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{selectedDetail.duration}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">${selectedDetail.price}</span>
              </div>

              <h3
                id="service-detail-title"
                className="mt-2 font-display text-3xl font-semibold text-[#1C161A]"
              >
                {selectedDetail.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#5E1B2E]">{selectedDetail.tagline}</p>
              <p className="mt-4 text-sm leading-relaxed text-[#4A3F46]">
                {selectedDetail.description}
              </p>

              <div className="mt-6 border-t border-[#EAE0D2] pt-5">
                <h4 className="text-xs font-semibold tracking-wider uppercase text-[#1C161A]">
                  What This Ritual Includes
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-[#4A3F46]">
                  {selectedDetail.benefits.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C69F63]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#EAE0D2] pt-5">
                <button
                  type="button"
                  onClick={() => onSelectDetail(null)}
                  className="min-h-[44px] rounded-lg px-4 py-2 text-sm font-medium text-[#4A3F46] hover:bg-[#EAE0D2]"
                >
                  Back to Menu
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const id = selectedDetail.id;
                    onSelectDetail(null);
                    onBookService(id);
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#4A1424] px-6 py-2.5 text-sm font-semibold text-[#FCF9F4] hover:bg-[#230F1D]"
                >
                  <span>Book Now · ${selectedDetail.price}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
