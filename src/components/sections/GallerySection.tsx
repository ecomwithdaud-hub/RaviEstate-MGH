import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  Locale,
  getAllowedMediaByCategory,
  i18n,
} from '../../lib/content';
import { MediaSlot } from '../MediaSlot';
import { SectionShell } from '../SectionShell';

interface GallerySectionProps {
  locale: Locale;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const liveItems = getAllowedMediaByCategory('gallery-live');
  const renderItems = getAllowedMediaByCategory('gallery-renders');
  const galleryItems = [...liveItems, ...renderItems];

  const posterItems = [
    ...getAllowedMediaByCategory('poster'),
    ...getAllowedMediaByCategory('poster-carousel'),
    ...getAllowedMediaByCategory('catalog'),
  ];

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight')
        setActiveIndex((i) => (i === null ? 0 : (i + 1) % galleryItems.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) =>
          i === null ? 0 : (i - 1 + galleryItems.length) % galleryItems.length
        );
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, galleryItems.length]);

  const activeItem = activeIndex !== null ? galleryItems[activeIndex] : null;

  return (
    <SectionShell
      id="gallery"
      eyebrow={t.sections.gallery.eyebrow}
      title={t.sections.gallery.title}
      subtitle="On-ground site photos (displayed at compact card resolution) and concept visuals."
    >
      {/* 4 low-res live photos + 1 concept render at sensible card sizes (no full-bleed) */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {galleryItems.map((item, idx) => (
          <button
            key={item.file}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group overflow-hidden rounded-2xl border border-[#C9A24B]/25 bg-white/80 p-2.5 text-left shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <div className="overflow-hidden rounded-xl">
              <MediaSlot
                path={item.file}
                type="image"
                aspectRatio="4/3"
                recommendedSize="1600x1200"
              />
            </div>
            <p className="mt-2.5 px-1 text-xs font-medium text-[#0A3D2E]">{item.caption}</p>
          </button>
        ))}
      </div>

      {/* Posters & Catalog strip (status === "ok" only; claims-check items excluded) */}
      {posterItems.length > 0 && (
        <div className="mt-14 border-t border-[#C9A24B]/25 pt-10">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A24B]">
              Official Graphics
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0A3D2E]">
              Posters &amp; Catalog
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {posterItems.map((poster) => (
              <div
                key={poster.file}
                className="overflow-hidden rounded-xl border border-[#C9A24B]/25 bg-white/80 p-2 shadow-sm"
              >
                <MediaSlot
                  path={poster.file}
                  type="image"
                  aspectRatio="4/5"
                  recommendedSize="1080x1350"
                  className="rounded-lg"
                />
                <p className="mt-2 truncate px-1 text-[11px] font-medium text-[#1B2420]/75">
                  {poster.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2420]/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={t.actions.close}
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF6EC]/15 text-[#FAF6EC] hover:bg-[#FAF6EC]/25"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveIndex((i) =>
                i === null ? 0 : (i - 1 + galleryItems.length) % galleryItems.length
              )
            }
            aria-label="Previous item"
            className="mr-2 hidden h-10 w-10 items-center justify-center rounded-full bg-[#FAF6EC]/15 text-[#FAF6EC] hover:bg-[#FAF6EC]/25 sm:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="w-full max-w-2xl rounded-2xl bg-[#0A3D2E] p-3">
            <MediaSlot
              path={activeItem.file}
              type="image"
              aspectRatio="4/3"
              className="max-h-[75vh] rounded-xl"
            />
            <p className="mt-3 text-center text-sm text-[#FAF6EC]/90">{activeItem.caption}</p>
          </div>

          <button
            type="button"
            onClick={() =>
              setActiveIndex((i) => (i === null ? 0 : (i + 1) % galleryItems.length))
            }
            aria-label="Next item"
            className="ml-2 hidden h-10 w-10 items-center justify-center rounded-full bg-[#FAF6EC]/15 text-[#FAF6EC] hover:bg-[#FAF6EC]/25 sm:inline-flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </SectionShell>
  );
};
