import {
  Instagram,
  Youtube,
  Facebook,
  Share2,
  Bookmark,
  MessageCircle,
  PlayCircle,
  Settings,
} from 'lucide-react';
import {
  buildWhatsAppHref,
  sanitizeExternalUrl,
  SocialPlatform,
  useBrand,
} from '../context/BrandContext';
import {SalonLogo} from './SalonLogo';

interface FooterProps {
  onReplayIntro: () => void;
}

export function Footer({onReplayIntro}: FooterProps) {
  const {config, openSetupModal} = useBrand();

  const whatsappHref = buildWhatsAppHref(config.social.whatsappNumber);

  const socialItems: Array<{
    key: SocialPlatform;
    label: string;
    href: string | null;
    icon: typeof Instagram;
  }> = [
    {key: 'whatsapp', label: 'WhatsApp', href: whatsappHref, icon: MessageCircle},
    {
      key: 'instagram',
      label: 'Instagram',
      href: sanitizeExternalUrl(config.social.instagram),
      icon: Instagram,
    },
    {
      key: 'youtube',
      label: 'YouTube',
      href: sanitizeExternalUrl(config.social.youtube),
      icon: Youtube,
    },
    {
      key: 'facebook',
      label: 'Facebook',
      href: sanitizeExternalUrl(config.social.facebook),
      icon: Facebook,
    },
    {
      key: 'tiktok',
      label: 'TikTok',
      href: sanitizeExternalUrl(config.social.tiktok),
      icon: Share2,
    },
    {
      key: 'pinterest',
      label: 'Pinterest',
      href: sanitizeExternalUrl(config.social.pinterest),
      icon: Bookmark,
    },
  ];

  return (
    <footer className="bg-[#120E11] pt-16 pb-10 text-[#EAE0D2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid gap-10 border-b border-white/12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a href="#home" className="inline-block">
              <SalonLogo variant="light" size="md" showWordmark />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EAE0D2]/75">
              {config.tagline} Private hair architecture, buccal skin sculpting, and couture
              bridal artistry.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#E7CFA5] transition-colors hover:border-[#D8B780] hover:bg-white/5"
              >
                <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Replay Intro</span>
              </button>
              <button
                type="button"
                onClick={() => openSetupModal('logo')}
                className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#EAE0D2] transition-colors hover:border-[#D8B780] hover:bg-white/5"
              >
                <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Logo &amp; Social Setup</span>
              </button>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D8B780]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#home" className="hover:text-[#E7CFA5]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#E7CFA5]">
                    About Studio
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E7CFA5]">
                    Beauty Services
                  </a>
                </li>
                <li>
                  <a href="#packages" className="hover:text-[#E7CFA5]">
                    Packages &amp; Pricing
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D8B780]">
                Experience
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#team" className="hover:text-[#E7CFA5]">
                    Our Specialists
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#E7CFA5]">
                    Salon Gallery
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#E7CFA5]">
                    Guest FAQ
                  </a>
                </li>
                <li>
                  <a href="#booking" className="hover:text-[#E7CFA5]">
                    Book Appointment
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.18em] uppercase text-[#D8B780]">
                Social Channels
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  if (item.href) {
                    return (
                      <li key={item.key}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-[#FCF9F4] hover:text-[#E7CFA5]"
                        >
                          <Icon className="h-4 w-4 text-[#D8B780]" aria-hidden="true" />
                          <span>{item.label}</span>
                        </a>
                      </li>
                    );
                  }
                  return (
                    <li key={item.key}>
                      <button
                        type="button"
                        onClick={() => openSetupModal(item.key)}
                        className="inline-flex items-center gap-2 text-[#EAE0D2]/65 hover:text-[#E7CFA5]"
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{item.label} (Add URL)</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-[#EAE0D2]/60 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {config.brandName}. All rights reserved.
          </p>
          <p>Haute Beauté, Hair Architecture &amp; Private Spa Sanctuary</p>
        </div>
      </div>
    </footer>
  );
}
