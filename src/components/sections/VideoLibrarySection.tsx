import React, { useState } from 'react';
import { Play, X } from 'lucide-react';
import { IS_DEV, Locale, i18n, isConfirmed, project, trackEvent } from '../../lib/content';
import { MediaSlot } from '../MediaSlot';
import { SectionShell } from '../SectionShell';

interface VideoLibrarySectionProps {
  locale: Locale;
}

export const VideoLibrarySection: React.FC<VideoLibrarySectionProps> = ({ locale }) => {
  const t = i18n[locale];
  const [tab, setTab] = useState<'new' | 'earlier'>('new');
  const [activeVideo, setActiveVideo] = useState<{
    id: string;
    title: string;
    slot: string;
    poster: string;
  } | null>(null);

  const videos = project.videos[tab];

  return (
    <SectionShell
      id="videos"
      eyebrow={t.sections.videos.eyebrow}
      title={t.sections.videos.title}
      className="border-t border-[#C9A24B]/20"
    >
      <div className="mb-8 inline-flex rounded-full border border-[#C9A24B]/40 bg-white/80 p-1">
        {(['new', 'earlier'] as const).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
              tab === key
                ? 'bg-[#0A3D2E] text-[#FAF6EC]'
                : 'text-[#1B2420]/70 hover:text-[#0A3D2E]'
            }`}
          >
            {key === 'new' ? t.badges.new : t.badges.earlier}
          </button>
        ))}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {videos.map((vid, idx) => (
          <button
            key={vid.id}
            type="button"
            onClick={() => {
              setActiveVideo(vid);
              trackEvent('video_play', { source: 'video_library', tab, id: vid.id });
            }}
            className="group overflow-hidden rounded-2xl border border-[#C9A24B]/30 bg-white/80 p-3 text-left shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <div className="relative overflow-hidden rounded-xl">
              <MediaSlot
                path={vid.poster}
                type="image"
                aspectRatio={idx === 0 && tab === 'new' ? '16/9' : '9/16'}
                recommendedSize={idx === 0 && tab === 'new' ? '1280x720 (< 200 KB)' : '720x1280 (< 200 KB)'}
                className="max-h-72"
              />
              <span className="absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0A3D2E]/90 text-[#C9A24B] shadow">
                <Play className="h-4 w-4 fill-current" />
              </span>
            </div>
            <div className="mt-3 px-1">
              <h3 className="font-serif text-xl font-semibold text-[#0A3D2E]">
                {isConfirmed(vid.title) ? vid.title : `Video 0${idx + 1} — [TO CONFIRM]`}
              </h3>
              {(IS_DEV || isConfirmed(vid.date)) && (
                <p className="mt-1 text-xs text-[#1B2420]/60">{vid.date}</p>
              )}
            </div>
          </button>
        ))}
      </div>

      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1B2420]/90 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            aria-label={t.actions.close}
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF6EC]/15 text-[#FAF6EC] hover:bg-[#FAF6EC]/25"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="w-full max-w-2xl rounded-2xl bg-[#0A3D2E] p-3">
            <MediaSlot
              path={activeVideo.slot}
              poster={activeVideo.poster}
              type="video"
              controls
              aspectRatio="16/9"
              className="rounded-xl"
            />
          </div>
        </div>
      )}
    </SectionShell>
  );
};
