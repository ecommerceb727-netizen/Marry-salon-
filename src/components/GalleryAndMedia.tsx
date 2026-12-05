import {useEffect, useState} from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  ExternalLink,
  Instagram,
  Youtube,
  Maximize2,
} from 'lucide-react';
import {
  EDITORIAL_VIDEOS,
  EditorialVideo,
  GALLERY_ITEMS,
} from '../data/salonData';
import {sanitizeExternalUrl, useBrand} from '../context/BrandContext';

interface GalleryAndMediaProps {
  onBookClick: () => void;
}

export function GalleryAndMedia({onBookClick}: GalleryAndMediaProps) {
  const {config, openSetupModal} = useBrand();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<EditorialVideo | null>(null);

  const instagramHref = sanitizeExternalUrl(config.social.instagram);
  const youtubeHref = sanitizeExternalUrl(config.social.youtube);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  return (
    <section id="gallery" className="bg-[#F7ECEA] py-20 text-[#1C161A] sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* SALON GALLERY */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5E1B2E]">
              Visual Portfolio
            </p>
            <h2 className="mt-2 font-display text-4xl font-medium tracking-tight sm:text-5xl">
              Inside the Maison Amarante Gallery
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#4A3F46]">
            Select any photograph to open the full-resolution lightbox view.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#E4D1CE] bg-[#230F1D] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A1424]"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#160A12]/85 via-[#160A12]/15 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-[#FCF9F4]">
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-[#E7CFA5]">
                    {item.category}
                  </span>
                  <span className="mt-0.5 block font-display text-xl font-medium">
                    {item.title}
                  </span>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#160A12]/60 text-[#FCF9F4]">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* YOUTUBE BEAUTY MASTERCLASSES */}
        <div className="mt-20 border-t border-[#E2CBC7] pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5E1B2E]">
                Atelier Film Guides
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium sm:text-4xl">
                Beauty Tutorials &amp; Ritual Masterclasses
              </h3>
            </div>

            {youtubeHref ? (
              <a
                href={youtubeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#4A1424]/30 bg-white px-4 py-2 text-xs font-semibold text-[#4A1424] transition-colors hover:bg-[#4A1424] hover:text-[#FCF9F4]"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
                <span>Visit YouTube Channel</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openSetupModal('youtube')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#4A1424]/30 bg-white px-4 py-2 text-xs font-semibold text-[#4A1424] transition-colors hover:bg-[#4A1424] hover:text-[#FCF9F4]"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
                <span>Connect Salon YouTube URL</span>
              </button>
            )}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {EDITORIAL_VIDEOS.map((video) => (
              <article
                key={video.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E4D1CE] bg-[#FCF9F4]"
              >
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="group relative aspect-[16/10] w-full overflow-hidden bg-[#160A12] text-left"
                >
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#160A12]/35 transition-colors group-hover:bg-[#160A12]/45" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#E7CFA5]/70 bg-[#160A12]/80 text-[#E7CFA5] transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <span className="absolute right-3 bottom-3 rounded bg-[#160A12]/85 px-2 py-0.5 text-[11px] font-medium tabular-nums text-[#FCF9F4]">
                    {video.duration}
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs font-medium text-[#5E1B2E]">{video.topic}</p>
                    <h4 className="mt-1 font-display text-xl font-semibold text-[#1C161A]">
                      {video.title}
                    </h4>
                    <p className="mt-2 text-sm text-[#4A3F46]">{video.summary}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A1424] hover:underline"
                  >
                    <span>Watch Guide &amp; Step Breakdown</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* INSTAGRAM ATELIER JOURNAL */}
        <div className="mt-16 border-t border-[#E2CBC7] pt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#5E1B2E]">
                Instagram Atelier
              </p>
              <h3 className="mt-1 font-display text-3xl font-medium">
                Daily Studio Moments
              </h3>
            </div>

            {instagramHref ? (
              <a
                href={instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#230F1D] px-5 py-2 text-xs font-semibold text-[#FCF9F4] transition-colors hover:bg-[#4A1424]"
              >
                <Instagram className="h-4 w-4 text-[#D8B780]" aria-hidden="true" />
                <span>Follow on Instagram</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => openSetupModal('instagram')}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#230F1D] px-5 py-2 text-xs font-semibold text-[#FCF9F4] transition-colors hover:bg-[#4A1424]"
              >
                <Instagram className="h-4 w-4 text-[#D8B780]" aria-hidden="true" />
                <span>Connect Salon Instagram URL</span>
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={`ig-${item.id}`}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group aspect-square overflow-hidden rounded-xl border border-[#E4D1CE] bg-[#230F1D]"
              >
                <img
                  src={item.image}
                  alt={`Studio feed: ${item.title}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      {lightboxIdx !== null && GALLERY_ITEMS[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E060B]/92 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#160A12] text-[#FCF9F4] hover:border-[#D8B780]"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            aria-label="Previous gallery photograph"
            onClick={() =>
              setLightboxIdx(
                (lightboxIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
              )
            }
            className="absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#160A12]/80 text-[#FCF9F4] hover:border-[#D8B780]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="w-full max-w-4xl overflow-hidden rounded-2xl border border-[#D8B780]/30 bg-[#160A12] text-[#FCF9F4]">
            <div className="max-h-[70vh] w-full overflow-hidden bg-black">
              <img
                src={GALLERY_ITEMS[lightboxIdx].image}
                alt={GALLERY_ITEMS[lightboxIdx].title}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[70vh] w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#D8B780]">
                  {GALLERY_ITEMS[lightboxIdx].category} · 0{lightboxIdx + 1} / 0
                  {GALLERY_ITEMS.length}
                </p>
                <h4 className="mt-0.5 font-display text-2xl font-medium">
                  {GALLERY_ITEMS[lightboxIdx].title}
                </h4>
                <p className="mt-1 text-sm text-[#EAE0D2]/80">
                  {GALLERY_ITEMS[lightboxIdx].caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setLightboxIdx(null);
                  onBookClick();
                }}
                className="min-h-[42px] rounded-lg bg-[#C69F63] px-5 py-2 text-xs font-semibold text-[#160A12] hover:bg-[#D8B780]"
              >
                Book This Aesthetic
              </button>
            </div>
          </div>

          <button
            type="button"
            aria-label="Next gallery photograph"
            onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)}
            className="absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#160A12]/80 text-[#FCF9F4] hover:border-[#D8B780]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* VIDEO GUIDE MODAL */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120E11]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-guide-title"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#D8B780]/35 bg-[#FCF9F4] p-6 sm:p-8 text-[#1C161A] shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close tutorial guide"
              className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#4A3F46] hover:bg-[#EAE0D2]"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-xs font-semibold tracking-wider uppercase text-[#5E1B2E]">
              {activeVideo.topic} · {activeVideo.duration}
            </p>
            <h3 id="video-guide-title" className="mt-1 font-display text-3xl font-semibold">
              {activeVideo.title}
            </h3>

            <div className="mt-4 overflow-hidden rounded-xl border border-[#EAE0D2]">
              <img
                src={activeVideo.thumbnail}
                alt={activeVideo.title}
                referrerPolicy="no-referrer"
                className="aspect-video w-full object-cover"
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#4A3F46]">{activeVideo.summary}</p>

            <div className="mt-5 border-t border-[#EAE0D2] pt-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#1C161A]">
                Atelier Technique Steps
              </h4>
              <ol className="mt-3 space-y-2 text-sm text-[#4A3F46]">
                {activeVideo.steps.map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <span className="font-semibold text-[#5E1B2E] tabular-nums">0{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE0D2] pt-4">
              {youtubeHref ? (
                <a
                  href={youtubeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#4A1424] px-5 py-2 text-xs font-semibold text-[#FCF9F4] hover:bg-[#230F1D]"
                >
                  <Youtube className="h-4 w-4" />
                  <span>Open Studio YouTube Channel</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setActiveVideo(null);
                    openSetupModal('youtube');
                  }}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#4A1424] px-5 py-2 text-xs font-semibold text-[#FCF9F4] hover:bg-[#230F1D]"
                >
                  <Youtube className="h-4 w-4" />
                  <span>Link Your YouTube Channel URL</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="min-h-[42px] rounded-lg px-4 py-2 text-xs font-medium text-[#4A3F46] hover:bg-[#EAE0D2]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
