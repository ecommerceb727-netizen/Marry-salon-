import {MessageCircle} from 'lucide-react';
import {buildWhatsAppHref, useBrand} from '../context/BrandContext';

export function FloatingWhatsApp() {
  const {config, openSetupModal} = useBrand();
  const href = buildWhatsAppHref(
    config.social.whatsappNumber,
    `Hello ${config.brandName}, I would like to reserve a salon appointment.`,
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with salon concierge on WhatsApp"
        className="fixed right-4 bottom-4 z-30 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D8B780]/55 bg-[#230F1D] px-4 py-2.5 text-xs font-semibold text-[#FCF9F4] shadow-xl transition-transform hover:scale-105 hover:bg-[#4A1424]"
      >
        <MessageCircle className="h-4 w-4 text-[#D8B780]" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Concierge</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => openSetupModal('whatsapp')}
      aria-label="Configure salon WhatsApp number"
      className="fixed right-4 bottom-4 z-30 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D8B780]/55 bg-[#230F1D] px-4 py-2.5 text-xs font-semibold text-[#FCF9F4] shadow-xl transition-transform hover:scale-105 hover:bg-[#4A1424]"
    >
      <MessageCircle className="h-4 w-4 text-[#D8B780]" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Concierge</span>
    </button>
  );
}
