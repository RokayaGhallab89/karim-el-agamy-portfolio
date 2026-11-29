import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { getWatchFallbackUrl, isPlayableVideo, VerificationStatus } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export type VideoPlatform = 'vimeo' | 'youtube';

interface VideoEmbedPlayerProps {
  platform?: VideoPlatform | null;
  videoId?: string | null;
  videoUrl?: string | null;
  verificationStatus?: VerificationStatus;
  title: string;
  thumbnailUrl: string;
  thumbnailSrcSet?: string;
  fallbackThumbnailUrl?: string;
  sizes?: string;
  aspectRatio?: '16:9' | '9:16';
  autoStart?: boolean;
  mutedAutoplay?: boolean;
  loop?: boolean;
  controls?: boolean;
  showMetaFooter?: boolean;
}

export function getEmbedUrl(
  platform: VideoPlatform,
  videoId: string,
  options: {
    autoplay: boolean;
    muted: boolean;
    loop: boolean;
    controls: boolean;
  }
) {
  if (platform === 'vimeo') {
    const params = new URLSearchParams({
      autoplay: options.autoplay ? '1' : '0',
      muted: options.muted ? '1' : '0',
      loop: options.loop ? '1' : '0',
      controls: options.controls ? '1' : '0',
      playsinline: '1',
      title: '0',
      byline: '0',
      portrait: '0',
      dnt: '1',
    });
    return `https://player.vimeo.com/video/${videoId}?${params.toString()}`;
  }

  const params = new URLSearchParams({
    autoplay: options.autoplay ? '1' : '0',
    mute: options.muted ? '1' : '0',
    controls: options.controls ? '1' : '0',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });
  if (options.loop) {
    params.set('loop', '1');
    params.set('playlist', videoId);
  }
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

export function VideoEmbedPlayer({
  platform,
  videoId,
  videoUrl,
  verificationStatus = 'verified',
  title,
  thumbnailUrl,
  thumbnailSrcSet,
  fallbackThumbnailUrl,
  sizes = '(min-width: 1280px) 1152px, 94vw',
  aspectRatio = '16:9',
  autoStart = false,
  mutedAutoplay = true,
  loop = false,
  controls = true,
  showMetaFooter = true,
}: VideoEmbedPlayerProps) {
  const playable = isPlayableVideo({ platform, videoId, verificationStatus });
  const [playing, setPlaying] = useState(autoStart && playable);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const isVertical = aspectRatio === '9:16';
  const fallbackWatch = getWatchFallbackUrl(platform, videoUrl);

  if (!playable) {
    return (
      <div className={isVertical ? 'mx-auto w-full max-w-[420px]' : 'w-full'}>
        <div
          className={`relative w-full overflow-hidden border border-white/15 bg-[#08090B] ${
            isVertical ? 'aspect-[9/16]' : 'aspect-video'
          }`}
        >
          <ResilientImage
            src={thumbnailUrl}
            srcSet={thumbnailSrcSet}
            sizes={sizes}
            fallbackSrc={fallbackThumbnailUrl}
            alt={title}
            loading="lazy"
            fallbackLabel={title}
            className="h-full w-full object-cover opacity-75"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#08090B]/95 via-[#08090B]/55 to-[#08090B]/35"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B4AAA0]">
              Inline Embed Unavailable
            </p>
            <a
              href={fallbackWatch.href}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 border border-[#D89B4E]/60 bg-[#08090B]/90 px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F0BD75] transition-colors hover:border-[#F0BD75] hover:bg-[#111215]"
            >
              <span>{fallbackWatch.label}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={isVertical ? 'mx-auto w-full max-w-[420px]' : 'w-full'}>
      <div
        className={`relative w-full overflow-hidden border border-white/15 bg-black ${
          isVertical ? 'aspect-[9/16]' : 'aspect-video'
        }`}
      >
        {playing && platform && videoId ? (
          <>
            {!iframeLoaded && (
              <ResilientImage
                src={thumbnailUrl}
                srcSet={thumbnailSrcSet}
                sizes={sizes}
                fallbackSrc={fallbackThumbnailUrl}
                alt={title}
                loading="lazy"
                fallbackLabel={title}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
            )}
            <iframe
              src={getEmbedUrl(platform, videoId, {
                autoplay: true,
                muted: mutedAutoplay,
                loop,
                controls,
              })}
              title={title}
              loading="lazy"
              onLoad={() => setIframeLoaded(true)}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="relative z-10 h-full w-full border-0"
            />
          </>
        ) : (
          <button
            type="button"
            data-cursor="PLAY"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${title}`}
            className="group relative block h-full w-full text-left"
          >
            <ResilientImage
              src={thumbnailUrl}
              srcSet={thumbnailSrcSet}
              sizes={sizes}
              fallbackSrc={fallbackThumbnailUrl}
              alt={title}
              loading="lazy"
              fallbackLabel={title}
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#08090B]/85 via-[#08090B]/25 to-[#08090B]/35"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#F0BD75]/65 bg-[#08090B]/80 text-[#F4F0E9] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                <Play className="ml-0.5 h-6 w-6 text-[#F0BD75]" aria-hidden="true" />
              </span>
              <span className="mt-4 font-display text-xs font-medium uppercase tracking-[0.22em] text-[#F4F0E9]">
                Play Inline
              </span>
            </div>
          </button>
        )}
      </div>

      {showMetaFooter && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#B4AAA0]">
          <span>
            {platform === 'vimeo' ? 'Vimeo' : 'YouTube'} ·{' '}
            {mutedAutoplay ? 'Muted start (use player controls for audio)' : 'Interactive player'}
          </span>
          <a
            href={fallbackWatch.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[#F0BD75] transition-opacity hover:opacity-80"
          >
            <span>{fallbackWatch.label}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}
