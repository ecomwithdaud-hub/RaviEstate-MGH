import React from 'react';
import { Film, Image as ImageIcon } from 'lucide-react';
import manifestData from '../../content/media-manifest.json';
import { IS_DEV, isConfirmed } from '../lib/content';

interface SlotManifestEntry {
  type: 'image' | 'video';
  aspectRatio: string;
  recommendedSize: string;
  exists: boolean;
  alt?: string;
}

const slotsMap = (manifestData.slots ?? {}) as Record<string, SlotManifestEntry>;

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
 * Renders real media from /public/assets when marked `exists: true` in /content/media-manifest.json.
 * In development, renders a labelled grey placeholder with expected path, aspect ratio, and recommended size.
 * In production, empty slots render nothing (null).
 */
export const MediaSlot: React.FC<MediaSlotProps> = ({
  path,
  type,
  aspectRatio,
  recommendedSize,
  alt,
  poster,
  autoPlayMutedLoop = false,
  controls = false,
  priority = false,
  className = '',
  imgClassName = '',
  onVideoPlay,
}) => {
  const entry = slotsMap[path];
  const resolvedType = type ?? entry?.type ?? (path.endsWith('.mp4') ? 'video' : 'image');
  const resolvedAspect = aspectRatio ?? entry?.aspectRatio ?? '16/9';
  const resolvedSize = recommendedSize ?? entry?.recommendedSize ?? '1600x900';
  const exists = Boolean(entry?.exists);

  if (!exists) {
    if (!IS_DEV) {
      return null;
    }

    return (
      <div
        data-media-slot={path}
        style={{ aspectRatio: resolvedAspect }}
        className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#1B2420]/25 bg-[#E6E3DC] p-4 text-center text-[#1B2420]/75 ${className}`}
      >
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#1B2420]/10 text-[#0A3D2E]">
          {resolvedType === 'video' ? <Film className="h-5 w-5" /> : <ImageIcon className="h-5 w-5" />}
        </div>
        <p className="max-w-full break-all font-mono text-[11px] font-medium text-[#0A3D2E]">
          {path}
        </p>
        <p className="mt-1 text-[11px] text-[#1B2420]/65">
          Ratio: <span className="font-medium">{resolvedAspect}</span> · Size:{' '}
          <span className="font-medium">{resolvedSize}</span>
        </p>
      </div>
    );
  }

  const resolvedAlt =
    alt && isConfirmed(alt)
      ? alt
      : entry?.alt && isConfirmed(entry.alt)
        ? entry.alt
        : 'Mangla Greens Housing';

  if (resolvedType === 'video') {
    const posterEntry = poster ? slotsMap[poster] : undefined;
    const validPoster = posterEntry?.exists ? poster : undefined;

    return (
      <div style={{ aspectRatio: resolvedAspect }} className={`relative w-full overflow-hidden ${className}`}>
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
    <div style={{ aspectRatio: resolvedAspect }} className={`relative w-full overflow-hidden ${className}`}>
      <img
        src={path}
        alt={resolvedAlt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
};
