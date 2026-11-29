import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Play } from 'lucide-react';
import { getWatchFallbackUrl, isPlayableVideo, projects } from '../data/portfolio';
import { useDoorTransition } from '../context/DoorTransitionContext';
import { PageShell } from '../components/PageShell';
import { ResilientImage } from '../components/ResilientImage';
import { VideoEmbedPlayer } from '../components/VideoEmbedPlayer';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { navigateWithFade } = useDoorTransition();

  const publishedProjects = useMemo(
    () => projects.filter((p) => p.isPublished && p.verificationStatus === 'verified'),
    []
  );

  const projectIndex = publishedProjects.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? publishedProjects[projectIndex] : null;
  const nextProject =
    projectIndex >= 0 && publishedProjects.length > 1
      ? publishedProjects[(projectIndex + 1) % publishedProjects.length]
      : null;

  const relatedProjects = useMemo(() => {
    if (!project) return [];
    return publishedProjects
      .filter(
        (p) =>
          p.id !== project.id &&
          (project.parentGroup
            ? p.parentGroup === project.parentGroup
            : p.category === project.category)
      )
      .slice(0, 3);
  }, [project, publishedProjects]);

  if (!project) {
    return (
      <PageShell pageTitle="Project Not Found">
        <section className="mx-auto max-w-[1440px] px-6 py-24 lg:px-12">
          <h1 className="font-display text-3xl font-semibold text-[#F4F0E9]">
            Project Not Found
          </h1>
          <p className="mt-4 text-sm text-[#B4AAA0]">
            The requested project could not be located in the verified archive.
          </p>
          <button
            type="button"
            onClick={() => navigateWithFade('/work')}
            className="mt-8 inline-flex items-center gap-2 border border-white/20 bg-[#111215] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F4F0E9] transition-colors hover:border-[#D89B4E]/60"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Selected Work</span>
          </button>
        </section>
      </PageShell>
    );
  }

  const playable = isPlayableVideo(project);
  const fallbackWatch = getWatchFallbackUrl(project.platform, project.videoUrl);

  return (
    <PageShell pageTitle={project.title}>
      <article className="mx-auto max-w-[1440px] px-6 pb-24 pt-12 lg:px-12 lg:pt-16">
        <div className="mb-10 flex items-center justify-between border-b border-white/12 pb-6">
          <button
            type="button"
            onClick={() =>
              navigateWithFade(project.category === 'COMMERCIAL' ? '/commercial' : '/work')
            }
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#B4AAA0] transition-colors hover:text-[#F0BD75]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {project.category === 'COMMERCIAL' ? 'Back to Commercial' : 'Back to Selected Work'}
            </span>
          </button>

          <div className="flex items-center gap-3 font-mono text-xs text-[#B4AAA0] tabular-nums">
            {project.platform && <span className="uppercase">{project.platform}</span>}
            {project.duration && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.duration}</span>
              </>
            )}
          </div>
        </div>

        {/* Header */}
        <header className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#B4AAA0]">
            <span className="text-[#D89B4E]">{project.category}</span>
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
            {project.uploadDate && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.uploadDate}</span>
              </>
            )}
            {project.client && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.client}</span>
              </>
            )}
            {project.agency && (
              <>
                <span aria-hidden="true">·</span>
                <span>Agency: {project.agency}</span>
              </>
            )}
          </div>

          <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[#F4F0E9] sm:text-6xl">
            {project.title}
          </h1>

          {project.provisionalCategoryNote && (
            <p className="mt-3 text-xs text-[#B4AAA0]">{project.provisionalCategoryNote}</p>
          )}
        </header>

        {/* Primary Inline Lazy Video Player (or Profile Watch Link if Non-Playable) */}
        <div className="mt-10">
          {playable ? (
            <VideoEmbedPlayer
              platform={project.platform}
              videoId={project.videoId}
              videoUrl={project.videoUrl}
              verificationStatus={project.verificationStatus}
              title={project.title}
              thumbnailUrl={project.thumbnailUrl}
              thumbnailSrcSet={project.thumbnailSrcSet}
              fallbackThumbnailUrl={project.fallbackThumbnailUrl}
              sizes={
                project.aspectRatio === '9:16'
                  ? '(min-width: 640px) 420px, 94vw'
                  : '(min-width: 1280px) 1344px, 94vw'
              }
              aspectRatio={project.aspectRatio}
              autoStart={false}
              mutedAutoplay={true}
            />
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-4 border border-white/12 bg-[#111215] px-6 py-5">
              <p className="text-sm text-[#B4AAA0]">
                Inline playback is not available for this archive entry.
              </p>
              <a
                href={fallbackWatch.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#D89B4E]/55 bg-[#08090B] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#F0BD75] transition-colors hover:border-[#F0BD75]"
              >
                <span>{fallbackWatch.label}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Overview & Credits */}
        <div className="mt-14 grid grid-cols-1 gap-12 border-b border-white/12 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-[#D89B4E]">
              Project Overview
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#F4F0E9]/90">
              {project.description}
            </p>
            {project.originalFilename && (
              <p className="mt-4 font-mono text-xs text-[#B4AAA0]">
                Source Filename: {project.originalFilename}
              </p>
            )}
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-[#D89B4E]">
              Credits & Metadata
            </h2>
            <dl className="mt-4 divide-y divide-white/10 border-t border-white/10">
              {project.credits.map((credit) => (
                <div
                  key={`${credit.role}-${credit.name}`}
                  className="flex items-baseline justify-between gap-4 py-3 text-sm"
                >
                  <dt className="text-[#B4AAA0]">{credit.role}</dt>
                  <dd className="text-right font-medium text-[#F4F0E9]">{credit.name}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="border-b border-white/12 py-16">
            <h2 className="text-xs font-medium uppercase tracking-[0.22em] text-[#D89B4E]">
              Related Projects
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
              {relatedProjects.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => navigateWithFade(`/work/${rel.slug}`)}
                  className="group text-left"
                >
                  <div className="relative aspect-video overflow-hidden border border-white/12 bg-[#111215] transition-colors group-hover:border-[#D89B4E]/50">
                    <ResilientImage
                      src={rel.thumbnailUrl}
                      srcSet={rel.thumbnailSrcSet}
                      sizes="(min-width: 768px) 30vw, 94vw"
                      fallbackSrc={rel.fallbackThumbnailUrl}
                      alt={rel.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#08090B]/80 via-transparent to-transparent"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F0BD75]/45 bg-[#08090B]/80 text-[#F0BD75]">
                      <Play className="ml-0.5 h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[#F4F0E9] transition-colors group-hover:text-[#F0BD75]">
                      {rel.title}
                    </h3>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#D89B4E]" aria-hidden="true" />
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Next Project */}
        {nextProject && nextProject.slug !== project.slug && (
          <div className="pt-14">
            <p className="text-xs uppercase tracking-[0.22em] text-[#D89B4E]">Next Project</p>
            <button
              type="button"
              data-cursor="VIEW"
              onClick={() => navigateWithFade(`/work/${nextProject.slug}`)}
              className="group mt-3 flex w-full items-center justify-between gap-6 text-left"
            >
              <span className="font-display text-3xl font-semibold tracking-tight text-[#F4F0E9] transition-colors group-hover:text-[#F0BD75] sm:text-5xl">
                {nextProject.title}
              </span>
              <ArrowRight
                className="h-6 w-6 shrink-0 text-[#F0BD75] transition-transform duration-300 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </button>
          </div>
        )}
      </article>
    </PageShell>
  );
}
