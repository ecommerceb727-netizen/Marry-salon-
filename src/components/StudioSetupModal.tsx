import React, {useEffect, useState} from 'react';
import {Upload, X, Check, RotateCcw} from 'lucide-react';
import {
  BrandConfig,
  sanitizeExternalUrl,
  useBrand,
} from '../context/BrandContext';

export function StudioSetupModal() {
  const {config, updateConfig, resetLogo, setupModalOpen, setupFocusField, closeSetupModal} =
    useBrand();

  const [draft, setDraft] = useState<BrandConfig>(config);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(config);
    setUploadError(null);
    setSavedNotice(false);
  }, [config, setupModalOpen]);

  if (!setupModalOpen) return null;

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please upload a PNG, JPG, SVG, or WebP logo file.');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setUploadError('Logo file must be smaller than 2 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string' && reader.result.startsWith('data:image/')) {
        setDraft((prev) => ({...prev, customLogoUrl: reader.result as string}));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadError(null);

    const cleanSocial = {
      whatsappNumber: draft.social.whatsappNumber.trim(),
      instagram: draft.social.instagram
        ? sanitizeExternalUrl(draft.social.instagram) || ''
        : '',
      youtube: draft.social.youtube ? sanitizeExternalUrl(draft.social.youtube) || '' : '',
      facebook: draft.social.facebook
        ? sanitizeExternalUrl(draft.social.facebook) || ''
        : '',
      tiktok: draft.social.tiktok ? sanitizeExternalUrl(draft.social.tiktok) || '' : '',
      pinterest: draft.social.pinterest
        ? sanitizeExternalUrl(draft.social.pinterest) || ''
        : '',
    };

    updateConfig({
      brandName: draft.brandName.trim() || 'Maison Amarante',
      tagline: draft.tagline.trim() || 'Sculpted Radiance. Quietly Iconic.',
      customLogoUrl: draft.customLogoUrl,
      social: cleanSocial,
    });
    setSavedNotice(true);
    window.setTimeout(() => {
      closeSetupModal();
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#120E11]/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-setup-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#C69F63]/30 bg-[#FCF9F4] p-6 sm:p-8 text-[#1C161A] shadow-2xl">
        <button
          type="button"
          onClick={closeSetupModal}
          aria-label="Close studio setup"
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#4A3F46] transition-colors hover:bg-[#EAE0D2]"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#5E1B2E]">
          Brand &amp; Social Integration
        </p>
        <h2 id="studio-setup-title" className="mt-1 font-display text-3xl font-semibold">
          Custom Salon Logo &amp; Official Links
        </h2>
        <p className="mt-2 text-sm text-[#4A3F46]">
          Upload your salon logo (preserved at original proportions across the intro, header, and
          footer) and enter your official social media URLs or WhatsApp number.
        </p>

        <form onSubmit={handleSave} className="mt-6 space-y-5">
          {/* Logo Upload */}
          <div
            className={`rounded-xl border p-4 ${
              setupFocusField === 'logo'
                ? 'border-[#5E1B2E] bg-[#F7ECEA]/70'
                : 'border-[#EAE0D2] bg-white'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <label className="block text-sm font-semibold text-[#1C161A]">
                  Salon Logo Upload
                </label>
                <p className="text-xs text-[#4A3F46]">PNG, SVG, or WebP up to 2 MB</p>
              </div>
              <div className="flex items-center gap-2">
                {draft.customLogoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft((prev) => ({...prev, customLogoUrl: null}));
                      resetLogo();
                    }}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#EAE0D2] px-3 py-1.5 text-xs font-medium text-[#4A3F46] hover:bg-[#F7F1E7]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                )}
                <label className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg bg-[#230F1D] px-4 py-2 text-xs font-medium text-[#FCF9F4] hover:bg-[#4A1424]">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{draft.customLogoUrl ? 'Replace Logo' : 'Upload Logo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>
            {draft.customLogoUrl && (
              <div className="mt-3 flex items-center justify-center rounded-lg bg-[#160A12] p-4">
                <img
                  src={draft.customLogoUrl}
                  alt="Uploaded salon logo preview"
                  className="h-14 w-auto max-w-full object-contain"
                />
              </div>
            )}
            {uploadError && <p className="mt-2 text-xs text-red-700">{uploadError}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-[#4A3F46]">Brand Name</label>
              <input
                type="text"
                value={draft.brandName}
                onChange={(e) => setDraft({...draft, brandName: e.target.value})}
                className="mt-1 w-full rounded-lg border border-[#EAE0D2] bg-white px-3 py-2.5 text-sm focus:border-[#5E1B2E] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4A3F46]">Tagline</label>
              <input
                type="text"
                value={draft.tagline}
                onChange={(e) => setDraft({...draft, tagline: e.target.value})}
                className="mt-1 w-full rounded-lg border border-[#EAE0D2] bg-white px-3 py-2.5 text-sm focus:border-[#5E1B2E] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-3 border-t border-[#EAE0D2] pt-4">
            <h3 className="text-sm font-semibold text-[#1C161A]">
              Supplied Social Links &amp; WhatsApp Concierge
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#4A3F46]">
                  WhatsApp Number (with country code)
                </label>
                <input
                  type="tel"
                  autoFocus={setupFocusField === 'whatsapp'}
                  placeholder="e.g. +1 310 555 0194"
                  value={draft.social.whatsappNumber}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      social: {...draft.social, whatsappNumber: e.target.value},
                    })
                  }
                  className="mt-1 w-full rounded-lg border border-[#EAE0D2] bg-white px-3 py-2 text-sm focus:border-[#5E1B2E] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4A3F46]">Instagram URL</label>
                <input
                  type="url"
                  autoFocus={setupFocusField === 'instagram'}
                  placeholder="https://instagram.com/your-salon"
                  value={draft.social.instagram}
                  onChange={(e) =>
                    setDraft({...draft, social: {...draft.social, instagram: e.target.value}})
                  }
                  className="mt-1 w-full rounded-lg border border-[#EAE0D2] bg-white px-3 py-2 text-sm focus:border-[#5E1B2E] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4A3F46]">YouTube Channel URL</label>
                <input
                  type="url"
                  autoFocus={setupFocusField === 'youtube'}
                  placeholder="https://youtube.com/@your-salon"
                  value={draft.social.youtube}
                  onChange={(e) =>
                    setDraft({...draft, social: {...draft.social, youtube: e.target.value}})
                  }
                  className="mt-1 w-full rounded-lg border border-[#EAE0D2] bg-white px-3 py-2 text-sm focus:border-[#5E1B2E] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4A3F46]">Facebook URL</label>
                <input
                  type="url"
                  autoFocus={setupFocusField === 'facebook'}
                  placeholder="https://facebook.com/your-salon"
                  value={draft.social.facebook}
                  onChange={(e) =>
                    setDraft({...draft, social: {...draft.social, facebook: e.target.value}})
                  }
                  className="mt-1 w-full rounded-lg border border-[#EAE0D2] bg-white px-3 py-2 text-sm focus:border-[#5E1B2E] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4A3F46]">TikTok URL</label>
                <input
                  type="url"
                  autoFocus={setupFocusField === 'tiktok'}
                  placeholder="https://tiktok.com/@your-salon"
                  value={draft.social.tiktok}
                  onChange={(e) =>
                    setDraft({...draft, social: {...draft.social, tiktok: e.target.value}})
                  }
                  className="mt-1 w-full rounded-lg border border-[#EAE0D2] bg-white px-3 py-2 text-sm focus:border-[#5E1B2E] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#4A3F46]">Pinterest URL</label>
                <input
                  type="url"
                  autoFocus={setupFocusField === 'pinterest'}
                  placeholder="https://pinterest.com/your-salon"
                  value={draft.social.pinterest}
                  onChange={(e) =>
                    setDraft({...draft, social: {...draft.social, pinterest: e.target.value}})
                  }
                  className="mt-1 w-full rounded-lg border border-[#EAE0D2] bg-white px-3 py-2 text-sm focus:border-[#5E1B2E] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeSetupModal}
              className="min-h-[44px] rounded-lg px-4 py-2 text-sm font-medium text-[#4A3F46] hover:bg-[#EAE0D2]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#4A1424] px-6 py-2.5 text-sm font-medium text-[#FCF9F4] transition-colors hover:bg-[#230F1D]"
            >
              {savedNotice ? (
                <>
                  <Check className="h-4 w-4 text-[#D8B780]" />
                  <span>Saved</span>
                </>
              ) : (
                <span>Apply Studio Branding</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
