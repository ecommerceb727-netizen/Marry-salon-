import {useState} from 'react';
import {MapPin, Clock, Phone, Mail, Copy, Check} from 'lucide-react';
import {IMAGES} from '../data/salonData';

export function ContactAndLocation() {
  const [copied, setCopied] = useState(false);

  const addressLine = '742 Rue Saint-Honoré Atelier Suite, Beverly Hills District';

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(addressLine);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="contact" className="bg-[#F7ECEA] py-20 text-[#1C161A] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-stretch gap-10 lg:grid-cols-12">
          {/* Contact Information */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#E4D1CE] bg-[#FCF9F4] p-7 sm:p-10 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5E1B2E]">
                Atelier Concierge &amp; Arrival
              </p>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-tight">
                Visit Maison Amarante
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4A3F46]">
                Complimentary valet courtyard arrival and quiet herbal refreshment service greet
                every reserved guest 15 minutes prior to treatment.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#EAE0D2] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5E1B2E]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1C161A]">Studio Address</p>
                    <p className="text-[#4A3F46]">{addressLine}</p>
                    <button
                      type="button"
                      onClick={handleCopyAddress}
                      className="mt-2 inline-flex min-h-[34px] items-center gap-1.5 rounded-md border border-[#D8CBB8] bg-white px-3 py-1 text-xs font-medium text-[#1C161A] hover:border-[#4A1424]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#4A1424]" />
                          <span>Address Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#5E1B2E]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1C161A]">Atelier Hours</p>
                    <p className="text-[#4A3F46] tabular-nums">
                      Tuesday – Friday: 09:30 – 20:00
                    </p>
                    <p className="text-[#4A3F46] tabular-nums">
                      Saturday – Sunday: 10:00 – 18:00 · Monday: Private Bridal Buyouts Only
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#5E1B2E]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1C161A]">Concierge Desk</p>
                    <a
                      href="tel:+13105550192"
                      className="text-[#4A3F46] tabular-nums hover:text-[#4A1424] hover:underline"
                    >
                      +1 (310) 555-0192
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#5E1B2E]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1C161A]">Private Bridal &amp; Press</p>
                    <a
                      href="mailto:concierge@maisonamarante.com"
                      className="text-[#4A3F46] hover:text-[#4A1424] hover:underline"
                    >
                      concierge@maisonamarante.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Location & Arrival Sanctuary Card */}
          <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E4D1CE] bg-[#230F1D] text-[#FCF9F4] lg:col-span-6">
            <div className="relative h-64 sm:h-72 w-full overflow-hidden">
              <img
                src={IMAGES.heroInterior}
                alt="Maison Amarante sunlit interior styling hall"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#230F1D] via-[#230F1D]/25 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#E7CFA5]">
                  Courtyard Entrance &amp; Private Valet
                </p>
                <p className="mt-1 font-display text-2xl font-medium">
                  Discreet Garden Suite Access
                </p>
              </div>
            </div>

            <div className="grid gap-4 p-7 sm:grid-cols-2 sm:p-8">
              <div className="rounded-xl border border-white/12 bg-[#160A12] p-4">
                <p className="text-xs font-semibold text-[#D8B780]">Valet &amp; Chauffeur Drop-off</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#EAE0D2]/80">
                  Pull directly into the limestone arch courtyard off North Rodeo Terrace; private
                  rear bridal entry available upon request.
                </p>
              </div>
              <div className="rounded-xl border border-white/12 bg-[#160A12] p-4">
                <p className="text-xs font-semibold text-[#D8B780]">Interactive Map Note</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#EAE0D2]/80">
                  Live Google Maps embed was declined for this workspace. Use Copy Address above for
                  instant navigation in your preferred maps app.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
