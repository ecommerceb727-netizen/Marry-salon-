import React, {createContext, useContext, useEffect, useState} from 'react';

export type SocialPlatform =
  | 'whatsapp'
  | 'instagram'
  | 'youtube'
  | 'facebook'
  | 'tiktok'
  | 'pinterest';

export interface SocialLinksConfig {
  whatsappNumber: string;
  instagram: string;
  youtube: string;
  facebook: string;
  tiktok: string;
  pinterest: string;
}

export interface BrandConfig {
  brandName: string;
  tagline: string;
  customLogoUrl: string | null;
  social: SocialLinksConfig;
}

const DEFAULT_CONFIG: BrandConfig = {
  brandName: 'Maison Amarante',
  tagline: 'Sculpted Radiance. Quietly Iconic.',
  customLogoUrl: null,
  social: {
    whatsappNumber: '',
    instagram: '',
    youtube: '',
    facebook: '',
    tiktok: '',
    pinterest: '',
  },
};

const STORAGE_KEY = 'maison_amarante_brand_config_v1';

export function sanitizeExternalUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withScheme);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function buildWhatsAppHref(numberRaw: string, message?: string): string | null {
  const digits = numberRaw.replace(/[^\d]/g, '');
  if (digits.length < 7) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${digits}${text}`;
}

interface BrandContextValue {
  config: BrandConfig;
  updateConfig: (next: BrandConfig) => void;
  resetLogo: () => void;
  setupModalOpen: boolean;
  setupFocusField: SocialPlatform | 'logo' | null;
  openSetupModal: (focus?: SocialPlatform | 'logo' | null) => void;
  closeSetupModal: () => void;
}

const BrandContext = createContext<BrandContextValue | null>(null);

export function BrandProvider({children}: {children: React.ReactNode}) {
  const [config, setConfig] = useState<BrandConfig>(DEFAULT_CONFIG);
  const [setupModalOpen, setSetupModalOpen] = useState(false);
  const [setupFocusField, setSetupFocusField] = useState<SocialPlatform | 'logo' | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setConfig({
          brandName:
            typeof parsed.brandName === 'string' && parsed.brandName.trim()
              ? parsed.brandName.trim()
              : DEFAULT_CONFIG.brandName,
          tagline:
            typeof parsed.tagline === 'string' && parsed.tagline.trim()
              ? parsed.tagline.trim()
              : DEFAULT_CONFIG.tagline,
          customLogoUrl:
            typeof parsed.customLogoUrl === 'string' &&
            parsed.customLogoUrl.startsWith('data:image/')
              ? parsed.customLogoUrl
              : null,
          social: {
            whatsappNumber:
              typeof parsed.social?.whatsappNumber === 'string'
                ? parsed.social.whatsappNumber
                : '',
            instagram:
              typeof parsed.social?.instagram === 'string' ? parsed.social.instagram : '',
            youtube: typeof parsed.social?.youtube === 'string' ? parsed.social.youtube : '',
            facebook: typeof parsed.social?.facebook === 'string' ? parsed.social.facebook : '',
            tiktok: typeof parsed.social?.tiktok === 'string' ? parsed.social.tiktok : '',
            pinterest:
              typeof parsed.social?.pinterest === 'string' ? parsed.social.pinterest : '',
          },
        });
      }
    } catch {
      // Ignore invalid localStorage state
    }
  }, []);

  const updateConfig = (next: BrandConfig) => {
    setConfig(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage quota fallback
    }
  };

  const resetLogo = () => {
    updateConfig({...config, customLogoUrl: null});
  };

  const openSetupModal = (focus: SocialPlatform | 'logo' | null = null) => {
    setSetupFocusField(focus);
    setSetupModalOpen(true);
  };

  const closeSetupModal = () => {
    setSetupModalOpen(false);
    setSetupFocusField(null);
  };

  return (
    <BrandContext.Provider
      value={{
        config,
        updateConfig,
        resetLogo,
        setupModalOpen,
        setupFocusField,
        openSetupModal,
        closeSetupModal,
      }}
    >
      {children}
    </BrandContext.Provider>
  );
}

export function useBrand(): BrandContextValue {
  const ctx = useContext(BrandContext);
  if (!ctx) throw new Error('useBrand must be used inside BrandProvider');
  return ctx;
}
