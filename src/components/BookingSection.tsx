import React, {useEffect, useState, useCallback} from 'react';
import {
  CheckCircle2,
  AlertCircle,
  CalendarPlus,
  MessageCircle,
  Clock,
} from 'lucide-react';
import {
  SALON_SERVICES,
  SALON_SPECIALISTS,
  TIME_SLOTS,
} from '../data/salonData';
import {buildWhatsAppHref, useBrand} from '../context/BrandContext';

interface BookingSectionProps {
  preselectedServiceId: string;
  preselectedSpecialistId: string;
  preselectedOfferCode: string;
  preselectedNote: string;
}

interface SlotAvailability {
  available: boolean;
  remainingSpecialists: number;
}

interface ConfirmedBooking {
  id: string;
  serviceName: string;
  specialistName: string;
  date: string;
  time: string;
  price: number;
  duration: string;
  offerCode: string;
  webhookForwarded: boolean;
}

function getTomorrowIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

function getTodayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function getMaxDateIso(): string {
  const d = new Date();
  d.setDate(d.getDate() + 180);
  return d.toISOString().slice(0, 10);
}

export function BookingSection({
  preselectedServiceId,
  preselectedSpecialistId,
  preselectedOfferCode,
  preselectedNote,
}: BookingSectionProps) {
  const {config, openSetupModal} = useBrand();

  const [serviceId, setServiceId] = useState(
    preselectedServiceId || SALON_SERVICES[0].id,
  );
  const [specialistId, setSpecialistId] = useState(preselectedSpecialistId || 'any');
  const [date, setDate] = useState(getTomorrowIso);
  const [time, setTime] = useState<string>('11:00');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [specialRequests, setSpecialRequests] = useState(preselectedNote || '');
  const [offerCode, setOfferCode] = useState(preselectedOfferCode || '');

  const [availability, setAvailability] = useState<Record<string, SlotAvailability>>({});
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [webhookConfigured, setWebhookConfigured] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    if (preselectedServiceId) setServiceId(preselectedServiceId);
  }, [preselectedServiceId]);

  useEffect(() => {
    if (preselectedSpecialistId) setSpecialistId(preselectedSpecialistId);
  }, [preselectedSpecialistId]);

  useEffect(() => {
    if (preselectedOfferCode) setOfferCode(preselectedOfferCode);
  }, [preselectedOfferCode]);

  useEffect(() => {
    if (preselectedNote) setSpecialRequests(preselectedNote);
  }, [preselectedNote]);

  useEffect(() => {
    fetch('/api/integration-status')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data.webhookConfigured === 'boolean') {
          setWebhookConfigured(data.webhookConfigured);
        }
      })
      .catch(() => {});
  }, []);

  const loadAvailability = useCallback(async () => {
    if (!date) return;
    setLoadingSlots(true);
    try {
      const params = new URLSearchParams({date, specialistId});
      const res = await fetch(`/api/availability?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        const slots = data.slots ?? {};
        setAvailability(slots);
        if (slots[time] && !slots[time].available) {
          const firstOpen = TIME_SLOTS.find((s) => slots[s]?.available !== false);
          if (firstOpen) setTime(firstOpen);
        }
      }
    } catch {
      // Keep default slot selection if offline
    } finally {
      setLoadingSlots(false);
    }
  }, [date, specialistId, time]);

  useEffect(() => {
    loadAvailability();
  }, [loadAvailability]);

  const selectedService =
    SALON_SERVICES.find((s) => s.id === serviceId) ?? SALON_SERVICES[0];
  const selectedSpecialist = SALON_SPECIALISTS.find((s) => s.id === specialistId);

  const whatsappSummary = `Hello ${config.brandName}, I would like to inquire about booking ${selectedService.name} on ${date} at ${time}${
    selectedSpecialist ? ` with ${selectedSpecialist.name}` : ''
  }.`;
  const whatsappHref = buildWhatsAppHref(config.social.whatsappNumber, whatsappSummary);

  const handleDownloadIcs = () => {
    if (!confirmed) return;
    const [hour, minute] = confirmed.time.split(':').map(Number);
    const start = new Date(`${confirmed.date}T00:00:00`);
    start.setHours(hour || 10, minute || 0, 0, 0);
    const end = new Date(start.getTime() + 90 * 60 * 1000);

    const fmt = (d: Date) =>
      d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Maison Amarante//Salon Booking//EN',
      'BEGIN:VEVENT',
      `UID:${confirmed.id}@maisonamarante`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(start)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:${confirmed.serviceName} — ${config.brandName}`,
      `DESCRIPTION:Reference ${confirmed.id} with ${confirmed.specialistName}.`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], {type: 'text/calendar;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${confirmed.id}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s().-]{7,24}$/.test(customerPhone.trim())) {
      setErrorMsg('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(customerEmail.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          serviceId,
          specialistId,
          date,
          time,
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          customerEmail: customerEmail.trim(),
          specialRequests: specialRequests.trim(),
          offerCode: offerCode.trim(),
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setErrorMsg(payload.error || 'Unable to complete booking. Please review your details.');
        await loadAvailability();
        return;
      }

      setConfirmed(payload.booking);
      await loadAvailability();
    } catch {
      setErrorMsg('Network error reaching the booking server. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="booking" className="bg-[#1E0D19] py-20 text-[#FCF9F4] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Summary & Concierge Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D8B780]">
              Live Studio Reservations
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium tracking-tight text-balance sm:text-5xl">
              Reserve Your Atelier Appointment
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#EAE0D2]/85 sm:text-base">
              Select your treatment, specialist, and preferred hour. Availability updates directly
              from our studio schedule—no online prepayment required.
            </p>

            {/* Selected Service Preview Card */}
            <div className="mt-8 rounded-2xl border border-[#D8B780]/25 bg-[#160A12] p-6">
              <p className="text-xs font-medium tracking-wider uppercase text-[#D8B780]">
                Selected Ritual
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#FCF9F4]">
                {selectedService.name}
              </h3>
              <p className="mt-1 text-sm text-[#EAE0D2]/80">{selectedService.tagline}</p>

              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-sm">
                <div>
                  <span className="block text-xs text-[#EAE0D2]/60">Duration</span>
                  <span className="mt-0.5 inline-flex items-center gap-1.5 font-medium tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-[#D8B780]" aria-hidden="true" />
                    {selectedService.duration}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#EAE0D2]/60">Atelier Rate</span>
                  <span className="mt-0.5 block font-display text-2xl font-semibold tabular-nums text-[#E7CFA5]">
                    ${selectedService.price}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Booking Option */}
            <div className="mt-6 rounded-2xl border border-white/15 bg-[#230F1D] p-5">
              <p className="text-sm font-medium text-[#FCF9F4]">
                Prefer concierge assistance via WhatsApp?
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#EAE0D2]/75">
                Message our desk directly with your selected treatment details for bridal suites
                or custom multi-service timings.
              </p>
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D8B780]/45 px-4 py-2 text-xs font-semibold text-[#E7CFA5] transition-colors hover:bg-[#D8B780] hover:text-[#160A12]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Book via WhatsApp</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => openSetupModal('whatsapp')}
                  className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D8B780]/45 px-4 py-2 text-xs font-semibold text-[#E7CFA5] transition-colors hover:bg-[#D8B780] hover:text-[#160A12]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Add Salon WhatsApp Number</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Booking Form / Confirmation Column */}
          <div className="rounded-2xl border border-[#D8B780]/25 bg-[#FCF9F4] p-6 text-[#1C161A] shadow-xl sm:p-9 lg:col-span-7">
            {confirmed ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-7 w-7 shrink-0 text-[#4A1424]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#5E1B2E]">
                      Reservation Confirmed
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-semibold text-[#1C161A]">
                      We look forward to welcoming you.
                    </h3>
                  </div>
                </div>

                <div className="grid gap-4 rounded-xl border border-[#EAE0D2] bg-white p-5 sm:grid-cols-2">
                  <div>
                    <span className="block text-xs text-[#4A3F46]">Confirmation Reference</span>
                    <span className="mt-0.5 block font-mono text-base font-semibold tabular-nums text-[#230F1D]">
                      {confirmed.id}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#4A3F46]">Treatment</span>
                    <span className="mt-0.5 block text-sm font-semibold text-[#1C161A]">
                      {confirmed.serviceName}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#4A3F46]">Specialist</span>
                    <span className="mt-0.5 block text-sm font-medium text-[#1C161A]">
                      {confirmed.specialistName}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#4A3F46]">Date &amp; Time</span>
                    <span className="mt-0.5 block text-sm font-medium tabular-nums text-[#1C161A]">
                      {confirmed.date} at {confirmed.time} ({confirmed.duration})
                    </span>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[#4A3F46]">
                  Your reservation has been saved to the studio booking ledger.
                  {confirmed.webhookForwarded
                    ? ' External calendar sync notification was delivered.'
                    : webhookConfigured
                      ? ''
                      : ' External CRM/calendar webhook is optional and ready via BOOKING_WEBHOOK_URL.'}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleDownloadIcs}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#4A1424] px-5 py-2.5 text-xs font-semibold text-[#FCF9F4] hover:bg-[#230F1D]"
                  >
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Calendar (.ics)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmed(null);
                      setSpecialRequests('');
                      setOfferCode('');
                    }}
                    className="min-h-[44px] rounded-lg border border-[#D8CBB8] px-5 py-2.5 text-xs font-semibold text-[#1C161A] hover:bg-[#F7F1E7]"
                  >
                    Book Another Appointment
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold text-[#1C161A]"
                    >
                      Beauty Service *
                    </label>
                    <select
                      id="booking-service"
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#1C161A] focus:border-[#4A1424] focus:outline-none"
                    >
                      {SALON_SERVICES.map((svc) => (
                        <option key={svc.id} value={svc.id}>
                          {svc.name} — ${svc.price} ({svc.duration})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-specialist"
                      className="block text-xs font-semibold text-[#1C161A]"
                    >
                      Preferred Specialist
                    </label>
                    <select
                      id="booking-specialist"
                      value={specialistId}
                      onChange={(e) => setSpecialistId(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#1C161A] focus:border-[#4A1424] focus:outline-none"
                    >
                      <option value="any">First Available Master Specialist</option>
                      {SALON_SPECIALISTS.map((spec) => (
                        <option key={spec.id} value={spec.id}>
                          {spec.name} ({spec.role.split('&')[0].trim()})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date & Time Slots */}
                <div className="grid gap-4 sm:grid-cols-12">
                  <div className="sm:col-span-5">
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold text-[#1C161A]"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="booking-date"
                      type="date"
                      min={getTodayIso()}
                      max={getMaxDateIso()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      required
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D8CBB8] bg-white px-3 py-2 text-sm tabular-nums text-[#1C161A] focus:border-[#4A1424] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-7">
                    <div className="flex items-center justify-between">
                      <span className="block text-xs font-semibold text-[#1C161A]">
                        Available Time *
                      </span>
                      {loadingSlots && (
                        <span className="text-[11px] text-[#4A3F46]">Checking schedule…</span>
                      )}
                    </div>
                    <div className="mt-1.5 grid grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => {
                        const slotInfo = availability[slot];
                        const isAvailable = slotInfo ? slotInfo.available : true;
                        const isSelected = time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            disabled={!isAvailable}
                            onClick={() => setTime(slot)}
                            className={`min-h-[40px] rounded-lg border px-2 py-1.5 text-xs font-medium tabular-nums transition-colors ${
                              !isAvailable
                                ? 'cursor-not-allowed border-[#EAE0D2] bg-[#F7F1E7] text-[#4A3F46]/45 line-through'
                                : isSelected
                                  ? 'border-[#4A1424] bg-[#4A1424] text-[#FCF9F4]'
                                  : 'border-[#D8CBB8] bg-white text-[#1C161A] hover:border-[#4A1424]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Guest Details */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold text-[#1C161A]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      placeholder="Camille Laurent"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#1C161A] focus:border-[#4A1424] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold text-[#1C161A]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      required
                      placeholder="+1 (310) 555-0148"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#1C161A] focus:border-[#4A1424] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold text-[#1C161A]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      placeholder="guest@example.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#1C161A] focus:border-[#4A1424] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-offer"
                      className="block text-xs font-semibold text-[#1C161A]"
                    >
                      Privilege Code (Optional)
                    </label>
                    <input
                      id="booking-offer"
                      type="text"
                      placeholder="e.g. AMARANTE-LED"
                      value={offerCode}
                      onChange={(e) => setOfferCode(e.target.value)}
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#1C161A] focus:border-[#4A1424] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold text-[#1C161A]"
                  >
                    Special Requests or Sensitivities
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    maxLength={500}
                    placeholder="Share hair history, skin sensitivities, bridal dates, or quiet suite preferences..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#D8CBB8] bg-white px-3 py-2.5 text-sm text-[#1C161A] focus:border-[#4A1424] focus:outline-none"
                  />
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs text-red-900"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex min-h-[48px] w-full items-center justify-center rounded-lg bg-[#4A1424] px-6 py-3 text-sm font-semibold text-[#FCF9F4] transition-colors hover:bg-[#230F1D] disabled:opacity-60"
                >
                  {submitting ? 'Confirming Reservation…' : 'Confirm Appointment'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
