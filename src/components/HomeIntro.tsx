import { ArrowUpRight } from 'lucide-react';
import { assets, profile, projects, showreel } from '../data/portfolio';
import { useDoorTransition } from '../context/DoorTransitionContext';
import { PageShell } from './PageShell';
import { ResilientImage } from './ResilientImage';
import { VideoEmbedPlayer } from './VideoEmbedPlayer';

export function HomeIntro() {
  const { navigateWithFade } = useDoorTransition();

  const featuredCommercials = projects.filter(
    (p) => p.isPublished && p.category === 'COMMERCIAL'
  );

  return (
    <PageShell>
      {/* Full-Width Autoplaying Looping Muted Showreel Immediately Below Site Header */}
      <section aria-label={showreel.title} className="w-full border-b border-white/12 bg-black">
        <div className="mx-auto w-full max-w-[1920px]">
          <VideoEmbedPlayer
            platform={showreel.platform}
            videoId={showreel.videoId}
            videoUrl={showreel.videoUrl}
            verificationStatus={showreel.verificationStatus}
            title={showreel.title}
            thumbnailUrl={showreel.thumbnailUrl}
            thumbnailSrcSet={showreel.thumbnailSrcSet}
            sizes="100vw"
            aspectRatio="16:9"
            autoStart={true}
            mutedAutoplay={true}
            loop={true}
            controls={true}
            showMetaFooter={false}
          />
        </div>

        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-4 text-xs text-[#B4AAA0] lg:px-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono tracking-[0.2em] text-[#F0BD75] tabular-nums">
              01 / HOME
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-display font-semibold uppercase tracking-[0.14em] text-[#F4F0E9]">
              {showreel.title}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{showreel.duration}</span>
          </div>

          <a
            href={showreel.videoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-[#F0BD75] transition-opacity hover:opacity-80"
          >
            <span>Watch on Vimeo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Editorial Introduction & Portrait */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium uppercase tracking-[0.22em] text-[#B4AAA0]">
                <span>{profile.title}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.location}</span>
                <span aria-hidden="true">·</span>
                <span>{profile.experienceYears} Experience</span>
              </div>

              <h1 className="mt-5 font-display text-5xl font-semibold tracking-tight text-[#F4F0E9] sm:text-6xl xl:text-7xl">
                {profile.monogram}
              </h1>

              <p className="mt-6 max-w-xl text-xl leading-relaxed text-[#F4F0E9]/90 sm:text-2xl">
                {profile.tagline}
              </p>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#B4AAA0] sm:text-base">
                {profile.summary}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3.5 pt-6">
              <button
                type="button"
                onClick={() => navigateWithFade('/work')}
                className="inline-flex items-center gap-2 bg-[#F0BD75] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#08090B] whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              >
                <span>Explore Work</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigateWithFade('/commercial')}
                className="inline-flex items-center gap-2 border border-white/25 bg-[#191A1F] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F4F0E9] whitespace-nowrap shrink-0 transition-colors hover:border-[#D89B4E]/60"
              >
                <span>Commercials</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <a
                href={profile.cvUrl}
                download={profile.cvFilename}
                className="inline-flex items-center gap-2 border border-white/20 bg-[#111215] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F4F0E9] whitespace-nowrap shrink-0 transition-colors hover:border-[#D89B4E]/60 hover:bg-[#191A1F]"
              >
                <span>DOWNLOAD CV ↓</span>
              </a>

              <button
                type="button"
                onClick={() => navigateWithFade('/contact')}
                className="inline-flex items-center gap-2 px-4 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#B4AAA0] whitespace-nowrap shrink-0 transition-colors hover:text-[#F4F0E9]"
              >
                <span>Get in Touch</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[380px] overflow-hidden border border-white/12 bg-[#111215]">
              <ResilientImage
                src={assets.photos.doorHome}
                sizes="(min-width: 1024px) 40vw, 94vw"
                alt="Portrait of Karim El Agamy seated at his desk"
                fallbackLabel="Karim El Agamy"
                style={{
                  objectPosition: '46% 24%',
                  filter: 'saturate(0.88) contrast(1.06)',
                }}
                className="h-full w-full object-cover lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#08090B]/85 via-transparent to-[#08090B]/25"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-[#F4F0E9]/85">
                <span>Commercials · Promos · Branded Content</span>
                <span className="font-mono text-[#F0BD75] tabular-nums">CAIRO</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Commercial Cuts */}
      <section className="border-t border-white/12 bg-[#111215]/35">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-12 lg:py-24">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#D89B4E]">
                Selected Commercials
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F0E9] sm:text-4xl">
                FEATURED WORK
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigateWithFade('/commercial')}
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#F4F0E9] transition-colors hover:text-[#F0BD75]"
            >
              <span>View Commercials</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredCommercials.map((project) => (
              <button
                key={project.id}
                type="button"
                data-cursor="VIEW"
                onClick={() => navigateWithFade(`/work/${project.slug}`)}
                className="group text-left"
              >
                <div className="relative aspect-video w-full overflow-hidden border border-white/12 bg-[#111215] transition-colors group-hover:border-[#D89B4E]/50">
                  <ResilientImage
                    src={project.thumbnailUrl}
                    srcSet={project.thumbnailSrcSet}
                    sizes="(min-width: 768px) 46vw, 94vw"
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#08090B]/90 via-[#08090B]/15 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                    <div>
                      <p className="text-xs text-[#B4AAA0]">
                        {project.category}
                        {project.agency ? ` · ${project.agency}` : ''}
                        {project.duration ? ` · ${project.duration}` : ''}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-semibold text-[#F4F0E9]">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#F0BD75] opacity-80 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
