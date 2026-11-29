import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Play, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  getWatchFallbackUrl,
  isPlayableVideo,
  ProjectItem,
} from '../data/portfolio';
import { useDoorTransition } from '../context/DoorTransitionContext';
import { ResilientImage } from './ResilientImage';
import { getEmbedUrl } from './VideoEmbedPlayer';

interface ProjectCardProps {
  project: ProjectItem;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  sizes?: string;
}

export function ProjectCard({
  project,
  isDimmed,
  onHoverStart,
  onHoverEnd,
  sizes,
}: ProjectCardProps) {
  const { navigateWithFade } = useDoorTransition();
  const [inlinePlaying, setInlinePlaying] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const isVertical = project.aspectRatio === '9:16';
  const playable = isPlayableVideo(project);
  const fallbackWatch = getWatchFallbackUrl(project.platform, project.videoUrl);
  const resolvedSizes =
    sizes ||
    (isVertical
      ? '(min-width: 1280px) 23vw, (min-width: 640px) 46vw, 94vw'
      : '(min-width: 1024px) 46vw, 94vw');

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: isDimmed ? 0.52 : 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      className="group flex flex-col"
    >
      <div
        className={`relative w-full overflow-hidden border border-white/12 bg-[#111215] transition-colors duration-300 group-hover:border-[#D89B4E]/45 ${
          isVertical ? 'aspect-[9/16]' : 'aspect-video'
        }`}
      >
        {inlinePlaying && playable ? (
          <div className="relative h-full w-full bg-black">
            {!iframeLoaded && (
              <ResilientImage
                src={project.thumbnailUrl}
                srcSet={project.thumbnailSrcSet}
                sizes={resolvedSizes}
                fallbackSrc={project.fallbackThumbnailUrl}
                alt={project.title}
                loading="lazy"
                fallbackLabel={project.title}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover"
              />
            )}
            <iframe
              src={getEmbedUrl(project.platform, project.videoId, {
                autoplay: true,
                muted: true,
                loop: false,
                controls: true,
              })}
              title={project.title}
              loading="lazy"
              onLoad={() => setIframeLoaded(true)}
              allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="relative z-10 h-full w-full border-0"
            />
            <button
              type="button"
              aria-label={`Stop inline playback for ${project.title}`}
              onClick={() => {
                setInlinePlaying(false);
                setIframeLoaded(false);
              }}
              className="absolute right-3 top-3 z-20 inline-flex h-9 w-9 items-center justify-center border border-white/25 bg-[#08090B]/85 text-[#F4F0E9] transition-colors hover:border-[#F0BD75] hover:text-[#F0BD75]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : playable ? (
          <button
            type="button"
            data-cursor="PLAY"
            aria-label={`Play ${project.title} inline`}
            onClick={() => setInlinePlaying(true)}
            className="relative block h-full w-full text-left"
          >
            <ResilientImage
              src={project.thumbnailUrl}
              srcSet={project.thumbnailSrcSet}
              sizes={resolvedSizes}
              fallbackSrc={project.fallbackThumbnailUrl}
              alt={project.title}
              loading="lazy"
              fallbackLabel={project.title}
              className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#08090B]/92 via-[#08090B]/20 to-[#08090B]/25 transition-opacity duration-300 group-hover:opacity-80"
            />

            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#F0BD75]/55 bg-[#08090B]/75 text-[#F4F0E9] opacity-90 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#F0BD75] group-hover:opacity-100">
                <Play className="ml-0.5 h-4 w-4 text-[#F0BD75]" aria-hidden="true" />
              </span>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#B4AAA0]">
                <span>{project.category}</span>
                {project.parentGroup && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{project.parentGroup}</span>
                  </>
                )}
                {project.subcategory && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{project.subcategory}</span>
                  </>
                )}
                {project.platform && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="uppercase">{project.platform}</span>
                  </>
                )}
              </div>

              <h2 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-[#F4F0E9] sm:text-xl">
                {project.title}
              </h2>
            </div>
          </button>
        ) : (
          <div className="relative h-full w-full">
            <ResilientImage
              src={project.thumbnailUrl}
              srcSet={project.thumbnailSrcSet}
              sizes={resolvedSizes}
              fallbackSrc={project.fallbackThumbnailUrl}
              alt={project.title}
              loading="lazy"
              fallbackLabel={project.title}
              className="h-full w-full object-cover opacity-75"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#08090B]/95 via-[#08090B]/45 to-[#08090B]/30"
            />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#B4AAA0]">
                <span>{project.category}</span>
                {project.parentGroup && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{project.parentGroup}</span>
                  </>
                )}
              </div>
              <h2 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-[#F4F0E9] sm:text-xl">
                {project.title}
              </h2>
              <a
                href={fallbackWatch.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F0BD75] hover:underline"
              >
                <span>{fallbackWatch.label}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Card Footer Actions */}
      <div className="mt-3 flex items-center justify-between gap-4">
        <p className="truncate text-xs text-[#B4AAA0]">
          {project.client || project.agency || project.description}
        </p>

        <div className="flex items-center gap-4 shrink-0">
          <a
            href={fallbackWatch.href}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1 text-xs text-[#B4AAA0] whitespace-nowrap transition-colors hover:text-[#F0BD75] sm:inline-flex"
          >
            <span>{fallbackWatch.label}</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>

          <button
            type="button"
            data-cursor="VIEW"
            onClick={() => navigateWithFade(`/work/${project.slug}`)}
            className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.16em] text-[#F4F0E9] whitespace-nowrap shrink-0 transition-colors hover:text-[#F0BD75]"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
