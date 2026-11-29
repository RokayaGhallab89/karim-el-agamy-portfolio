import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, commercialOrder } from '../data/portfolio';
import { useDoorTransition } from '../context/DoorTransitionContext';
import { PageShell } from '../components/PageShell';
import { ProjectCard } from '../components/ProjectCard';

export function CommercialPage() {
  const { navigateWithFade } = useDoorTransition();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const commercialProjects = useMemo(
    () => {
      const rank = (id: string | null) => {
        const i = id ? commercialOrder.indexOf(id) : -1;
        return i === -1 ? commercialOrder.length : i;
      };
      return projects
        .filter((p) => p.isPublished && p.category === 'COMMERCIAL')
        .map((p, i) => ({ p, i }))
        .sort((a, b) => rank(a.p.videoId) - rank(b.p.videoId) || a.i - b.i)
        .map((x) => x.p);
    },
    []
  );

  return (
    <PageShell pageTitle="Commercial">
      <section className="mx-auto max-w-[1440px] px-6 pb-24 pt-14 lg:px-12 lg:pt-20">
        <div className="border-b border-white/12 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs tracking-[0.24em] text-[#D89B4E] tabular-nums">
              03 / COMMERCIAL
            </span>
            <span className="font-mono text-xs text-[#B4AAA0] tabular-nums">
              {commercialProjects.length} Campaigns & Brand Films
            </span>
          </div>

          <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="font-display text-5xl font-semibold tracking-tight text-[#F4F0E9] sm:text-7xl">
                COMMERCIAL.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B4AAA0]">
                Campaigns, television commercials, and agency brand films edited by Karim El Agamy.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigateWithFade('/work')}
              className="inline-flex items-center gap-2 self-start border border-white/20 bg-[#111215] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#F4F0E9] whitespace-nowrap shrink-0 transition-colors hover:border-[#D89B4E]/60 hover:text-[#F0BD75] lg:self-end"
            >
              <span>Browse Full Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          onMouseLeave={() => setHoveredId(null)}
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2"
        >
          {commercialProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isDimmed={hoveredId !== null && hoveredId !== project.id}
              onHoverStart={() => setHoveredId(project.id)}
              onHoverEnd={() => setHoveredId(null)}
              sizes="(min-width: 1024px) 46vw, 94vw"
            />
          ))}
        </div>
      </section>
    </PageShell>
  );
}
