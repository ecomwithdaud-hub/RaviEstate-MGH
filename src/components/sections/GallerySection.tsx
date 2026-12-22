import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { IS_DEV, Locale, i18n, isConfirmed, project, trackEvent } from '../../lib/content';
import { MediaSlot } from '../MediaSlot';
import { SectionShell } from '../SectionShell';

interface GallerySectionProps {
  locale: Locale;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const items = project.gallery;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? 0 : (i + 1) % items.length));
      if (e.key === 'ArrowLeft')
        setActiveIndex((i) => (i === null ? 0 : (i - 1 + items.length) % items.length));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <SectionShell
      id="gallery"
      eyebrow={t.sections.gallery.eyebrow}
      title={t.sections.gallery.title}
    >
      <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {items.map((item, idx) => (
          <div key={item.id} className="break-inside-avoid">
            <button
              type="button"
              onClick={() => {
                setActiveIndex(idx);
                if (item.type === 'video') trackEvent('video_play', { source: 'gallery', id: item.id });
              }}
              className="group relative block w-full overflow-hidden rounded-2xl border border-[#C9A24B]/25 bg-white/75 p-2 text-left shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <div className="relative overflow-hidden rounded-xl">
                <MediaSlot
                  path={item.type === 'video' && item.poster ? item.poster : item.slot}
                  type="image"
                  aspectRatio={item.type === 'video' ? '9/16' : idx % 2 === 0 ? '4/3' : '3/4'}
                  recommendedSize={item.type === 'video' ? '720x1280 (< 200 KB)' : '1600x1200 (< 350 KB)'}
                />
                {item.type === 'video' && (
                  <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0A3D2E]/90 text-[#C9A24B] shadow">
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                )}
              </div>
              {(IS_DEV || isConfirmed(item.caption)) && (
                <p className="mt-2 px-1 text-xs text-[#1B2420]/70">{item.caption}</p>
              )}
            </button>
          </div>
        ))}
      </div>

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
            onClick={() => setActiveIndex((i) => (i === null ? 0 : (i - 1 + items.length) % items.length))}
            aria-label="Previous item"
            className="mr-2 hidden h-10 w-10 items-center justify-center rounded-full bg-[#FAF6EC]/15 text-[#FAF6EC] hover:bg-[#FAF6EC]/25 sm:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="w-full max-w-3xl rounded-2xl bg-[#0A3D2E] p-3">
            <MediaSlot
              path={activeItem.slot}
              poster={activeItem.poster}
              type={activeItem.type as 'image' | 'video'}
              controls={activeItem.type === 'video'}
              aspectRatio={activeItem.type === 'video' ? '9/16' : '4/3'}
              className="max-h-[75vh] rounded-xl"
            />
            {(IS_DEV || isConfirmed(activeItem.caption)) && (
              <p className="mt-3 text-center text-sm text-[#FAF6EC]/85">{activeItem.caption}</p>
            )}
          </div>

          <button
            type="button"
            onClick={() => setActiveIndex((i) => (i === null ? 0 : (i + 1) % items.length))}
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
