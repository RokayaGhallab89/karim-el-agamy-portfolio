import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal, X } from 'lucide-react';
import { assets, btsItems, BtsItem, projects } from '../data/portfolio';
import { ProjectCard } from '../components/ProjectCard';
import { PageShell } from '../components/PageShell';
import { ResilientImage } from '../components/ResilientImage';

function GradeComparisonSlider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateSplitFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(5, Math.min(95, pct)));
  };

  return (
    <div className="border border-white/12 bg-[#111215]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 px-6 py-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#F4F0E9]">
            Color & Contrast Grading Study
          </h2>
          <p className="mt-1 text-xs text-[#B4AAA0]">
            Drag the divider to compare flat ungraded exposure against warm cinema finishing.
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-[#B4AAA0]">
          <span>Ungraded</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#F0BD75]">Graded</span>
        </div>
      </div>

      <div
        ref={containerRef}
        onPointerDown={(e) => {
          setDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
          updateSplitFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (dragging) updateSplitFromClientX(e.clientX);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        className="relative aspect-video w-full cursor-ew-resize select-none overflow-hidden bg-[#08090B] touch-none lg:aspect-[21/9]"
      >
        <ResilientImage
          src={assets.photos.doorBts}
          sizes="(min-width: 1280px) 1344px, 94vw"
          alt="Warm cinema graded editing suite session"
          style={{
            objectPosition: '50% 48%',
            filter: 'contrast(1.14) saturate(1.06)',
          }}
          className="h-full w-full object-cover"
        />

        <div
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          className="pointer-events-none absolute inset-0"
        >
          <ResilientImage
            src={assets.photos.doorBts}
            sizes="(min-width: 1280px) 1344px, 94vw"
            alt="Flat ungraded editing suite reference"
            style={{
              objectPosition: '50% 48%',
              filter: 'saturate(0.42) contrast(0.72) brightness(1.1)',
            }}
            className="h-full w-full object-cover"
          />
        </div>

        <span className="pointer-events-none absolute left-4 top-4 bg-[#08090B]/85 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#B4AAA0]">
          Flat / Raw
        </span>
        <span className="pointer-events-none absolute right-4 top-4 bg-[#08090B]/85 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F0BD75]">
          Cinema Grade
        </span>

        <div
          style={{ left: `${split}%` }}
          className="pointer-events-none absolute inset-y-0 -translate-x-1/2"
        >
          <div className="h-full w-px bg-[#F0BD75]/85" />
          <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F0BD75]/75 bg-[#08090B]/90 text-[#F0BD75]">
            <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 border-t border-white/12 px-6 py-3">
        <label htmlFor="grade-slider" className="text-xs text-[#B4AAA0] whitespace-nowrap">
          Comparison Split
        </label>
        <input
          id="grade-slider"
          type="range"
          min={5}
          max={95}
          value={Math.round(split)}
          onChange={(e) => setSplit(Number(e.target.value))}
          className="h-1 w-full accent-[#F0BD75]"
        />
        <span className="w-10 text-right font-mono text-xs text-[#B4AAA0] tabular-nums">
          {Math.round(split)}%
        </span>
      </div>
    </div>
  );
}

export function BtsPage() {
  const [selectedItem, setSelectedItem] = useState<BtsItem | null>(null);
  const btsVideos = projects.filter((p) => p.isPublished && p.category === 'BTS');

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedItem]);

  return (
    <PageShell pageTitle="BTS">
      <section className="mx-auto max-w-[1440px] px-6 pb-24 pt-14 lg:px-12 lg:pt-20">
        <div className="border-b border-white/12 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="font-mono text-xs tracking-[0.24em] text-[#D89B4E] tabular-nums">
              04 / BTS
            </span>
            <span className="text-xs text-[#B4AAA0]">
              Editing Suite & Creative Process
            </span>
          </div>

          <h1 className="mt-5 font-display text-5xl font-semibold tracking-tight text-[#F4F0E9] sm:text-7xl">
            BEHIND EVERY FRAME.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B4AAA0]">
            Inside Karim El Agamy’s post-production environment—from timeline assembly in Adobe
            Premiere Pro to color finishing and review.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {btsVideos.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isDimmed={false}
              onHoverStart={() => {}}
              onHoverEnd={() => {}}
              sizes="(min-width: 1024px) 46vw, 94vw"
            />
          ))}
        </div>

        {/* Editorial Gallery using Karim's Real Photos */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {btsItems.map((item, idx) => {
            const colSpan =
              item.aspect === 'wide'
                ? idx === 0
                  ? 'lg:col-span-8'
                  : 'lg:col-span-7'
                : idx === 1
                  ? 'lg:col-span-4'
                  : 'lg:col-span-5';
            const itemSizes =
              item.aspect === 'wide'
                ? '(min-width: 1024px) 60vw, 94vw'
                : '(min-width: 1024px) 36vw, 94vw';

            return (
              <figure key={item.id} className={`group ${colSpan}`}>
                <button
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => setSelectedItem(item)}
                  className="block w-full overflow-hidden border border-white/12 bg-[#111215] text-left transition-colors hover:border-[#D89B4E]/50"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      sizes={itemSizes}
                      alt={item.imageAlt}
                      loading="lazy"
                      fallbackLabel={item.title}
                      style={{
                        objectPosition: item.objectPosition,
                        filter: 'contrast(1.06) saturate(0.9)',
                      }}
                      className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="border-t border-white/10 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="font-display text-lg font-semibold text-[#F4F0E9]">
                        {item.title}
                      </h2>
                      <span className="text-xs text-[#D89B4E] whitespace-nowrap">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#B4AAA0]">{item.caption}</p>
                  </figcaption>
                </button>
              </figure>
            );
          })}
        </div>

        {/* Before / After Comparison */}
        <div className="mt-16">
          <GradeComparisonSlider />
        </div>
      </section>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#08090B]/95 p-4 sm:p-8"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-5xl border border-white/15 bg-[#111215]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-4">
              <div>
                <h3 className="font-display text-base font-semibold text-[#F4F0E9]">
                  {selectedItem.title}
                </h3>
                <p className="text-xs text-[#D89B4E]">{selectedItem.category}</p>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setSelectedItem(null)}
                className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F4F0E9] transition-colors hover:border-[#D89B4E]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ResilientImage
              src={selectedItem.image}
              sizes="(min-width: 1024px) 1024px, 96vw"
              alt={selectedItem.imageAlt}
              className="max-h-[75vh] w-full bg-[#08090B] object-contain"
            />
            <p className="border-t border-white/12 px-5 py-3.5 text-xs text-[#B4AAA0]">
              {selectedItem.caption}
            </p>
          </div>
        </div>
      )}
    </PageShell>
  );
}
