import React from 'react';
import { Film, Image as ImageIcon } from 'lucide-react';
import { IS_DEV, getAllowedMedia, isConfirmed } from '../lib/content';

export interface MediaSlotProps {
  path: string;
  type?: 'image' | 'video';
  aspectRatio?: string;
  recommendedSize?: string;
  alt?: string;
  poster?: string;
  autoPlayMutedLoop?: boolean;
  controls?: boolean;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  onVideoPlay?: () => void;
}

/**
 * Reads /content/media-manifest.json.
 * - Items with status "do-not-use-yet", "outdated", or "claims-check" never render on the live page.
 * - Items present in the manifest with allowed status ("ok", "needs-better-file", "render") render real media.
 * - Missing slots render a labelled placeholder in dev mode and null in production.
 */
export const MediaSlot: React.FC<MediaSlotProps> = ({
  path,
  type,
  aspectRatio = '16/9',
  recommendedSize = '1600x900',
  alt,
  poster,
  autoPlayMutedLoop = false,
  controls = false,
  priority = false,
  className = '',
  imgClassName = '',
  onVideoPlay,
}) => {
  const manifestItem = getAllowedMedia(path);
  const resolvedType = type ?? (path.endsWith('.mp4') ? 'video' : 'image');

  if (!manifestItem) {
    if (!IS_DEV) {
      return null;
    }

    return (
      <div
        data-media-slot={path}
        style={{ aspectRatio }}
        className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#1B2420]/25 bg-[#E6E3DC] p-4 text-center text-[#1B2420]/75 ${className}`}
      >
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#1B2420]/10 text-[#0A3D2E]">
          {resolvedType === 'video' ? <Film className="h-5 w-5" /> : <ImageIcon className="h-5 w-5" />}
        </div>
        <p className="max-w-full break-all font-mono text-[11px] font-medium text-[#0A3D2E]">
          {path}
        </p>
        <p className="mt-1 text-[11px] text-[#1B2420]/65">
          Ratio: <span className="font-medium">{aspectRatio}</span> · Size:{' '}
          <span className="font-medium">{recommendedSize}</span>
        </p>
      </div>
    );
  }

  const resolvedAlt =
    alt && isConfirmed(alt)
      ? alt
      : isConfirmed(manifestItem.alt)
        ? manifestItem.alt
        : 'Mangla Greens Housing';

  if (resolvedType === 'video') {
    const validPoster = poster && getAllowedMedia(poster) ? poster : undefined;

    return (
      <div style={{ aspectRatio }} className={`relative w-full overflow-hidden ${className}`}>
        <video
          src={path}
          poster={validPoster}
          autoPlay={autoPlayMutedLoop}
          muted={autoPlayMutedLoop}
          loop={autoPlayMutedLoop}
          playsInline
          controls={controls}
          preload={priority ? 'metadata' : 'none'}
          onPlay={onVideoPlay}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  return (
    <div style={{ aspectRatio }} className={`relative w-full overflow-hidden ${className}`}>
      <img
        src={path}
        alt={resolvedAlt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {manifestItem.status === 'render' && (
        <span className="absolute top-2.5 left-2.5 rounded-full bg-[#1B2420]/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase text-[#FAF6EC]">
          Concept Render
        </span>
      )}
    </div>
  );
};
