import { CSSProperties, useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  CirclePlay,
  Clapperboard,
  Film,
  IdCard,
  Mail,
} from 'lucide-react';
import { doors, DoorId, profile } from '../data/portfolio';
import { useDoorTransition } from '../context/DoorTransitionContext';
import { ResilientImage } from './ResilientImage';

function DoorIcon({ id, className }: { id: DoorId; className?: string }) {
  switch (id) {
    case 'home':
      return <CirclePlay className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'work':
      return <Clapperboard className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'commercial':
      return <Film className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'bts':
      return <Camera className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'info':
      return <IdCard className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'contact':
      return <Mail className={className} strokeWidth={1.5} aria-hidden="true" />;
  }
}

export function SixDoors() {
  const { openDoor } = useDoorTransition();
  const [activeId, setActiveId] = useState<DoorId | null>(null);

  return (
    <div className="flex min-h-dvh w-full flex-col bg-[#08090B] text-[#F4F0E9] lg:h-dvh lg:overflow-hidden">
      {/* Slim Desktop Header Bar */}
      <header className="hidden h-14 shrink-0 items-center justify-between border-b border-[#D89B4E]/35 bg-[#08090B] px-7 lg:flex">
        <div className="flex items-center gap-4">
          <span className="font-display text-sm font-bold uppercase tracking-[0.22em] text-[#F4F0E9] whitespace-nowrap">
            {profile.monogram}
          </span>
          <span aria-hidden="true" className="h-3.5 w-px bg-[#D89B4E]/50" />
          <span className="text-xs font-normal tracking-[0.14em] text-[#B4AAA0] whitespace-nowrap">
            {profile.title}
          </span>
        </div>

        <div className="font-mono text-xs uppercase tracking-[0.26em] text-[#F4F0E9]/85 tabular-nums whitespace-nowrap">
          SELECT A DOOR · 01 — 06
        </div>
      </header>

      {/* Desktop 6-Door Equal-Width Edge-to-Edge Stage */}
      <main
        aria-label="Interactive portfolio doors"
        onMouseLeave={() => setActiveId(null)}
        className="relative hidden flex-1 overflow-hidden lg:flex"
      >
        {doors.map((door) => {
          const isHovered = activeId === door.id;
          const isDimmed = activeId !== null && !isHovered;
          const { grading } = door;

          const doorVars = {
            flexGrow: isHovered ? 1.48 : isDimmed ? 0.904 : 1,
            flexBasis: 0,
            '--door-overlay': isHovered
              ? grading.hoverOverlayOpacity
              : grading.restOverlayOpacity,
            '--door-focus-x': grading.focusX,
            '--door-focus-y': grading.focusY,
            '--door-hover-scale': grading.hoverScale,
            '--door-brightness': isHovered ? 1.06 : isDimmed ? 0.28 : 0.88,
          } as CSSProperties;

          return (
            <button
              key={door.id}
              type="button"
              data-cursor="OPEN"
              aria-label={`Open ${door.title} — ${door.subtitle}`}
              onMouseEnter={() => setActiveId(door.id)}
              onFocus={() => setActiveId(door.id)}
              onBlur={(e) => {
                if (!e.currentTarget.parentElement?.contains(e.relatedTarget as Node)) {
                  setActiveId(null);
                }
              }}
              onClick={() => openDoor(door)}
              style={doorVars}
              className="door-panel group relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-none border-r border-[#D89B4E]/35 bg-[#08090B] px-4 py-7 text-left transition-[flex-grow] duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] last:border-r-0 focus-visible:z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F0BD75] xl:px-5 xl:py-8 2xl:px-6"
            >
              {/* Full-Bleed Photographic Frame */}
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <ResilientImage
                  src={door.image}
                  srcSet={door.imageSrcSet}
                  sizes="(min-width: 1024px) 18vw, 100vw"
                  alt={door.imageAlt}
                  fallbackLabel={door.title}
                  style={{
                    objectPosition: `${grading.focusX} ${grading.focusY}`,
                    transformOrigin: `${grading.focusX} 20%`,
                    transform: `scale(${(grading.baseScale ?? 1) * (isHovered ? grading.hoverScale : 1)})`,
                    filter: isHovered
                      ? grading.hoverFilter
                      : isDimmed
                        ? grading.dimFilter
                        : grading.restFilter,
                  }}
                  className="h-full w-full object-cover transition-[transform,filter] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                />

                {/* Top & Bottom Dark Cinematic Gradients */}
                <div
                  className="absolute inset-0 transition-opacity duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    background: grading.vignetteGradient,
                    opacity: isDimmed ? 0.96 : isHovered ? 0.82 : 0.94,
                  }}
                />

                {/* Subtle Warm Gold Light Sweep on Hover */}
                <div
                  aria-hidden="true"
                  style={{
                    background:
                      'linear-gradient(125deg, transparent 22%, rgba(240,189,117,0.14) 48%, transparent 74%)',
                    transform: isHovered ? 'translateX(0%)' : 'translateX(-35%)',
                    opacity: isHovered ? 1 : 0,
                  }}
                  className="absolute inset-0 transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                />

                {/* Dim Veil on Non-Active Doors */}
                <div
                  className="absolute inset-0 bg-[#08090B] transition-opacity duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ opacity: isDimmed ? 0.52 : 0 }}
                />

                {/* Active Gold Border Accent */}
                <div
                  aria-hidden="true"
                  style={{
                    boxShadow:
                      'inset 0 0 0 1px rgba(240,189,117,0.45), inset 0 1px 0 rgba(240,189,117,0.8)',
                    opacity: isHovered ? 1 : 0,
                  }}
                  className="absolute inset-0 transition-opacity duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
              </div>

              {/* Top Section Number with Short Gold Underline & Top-Right Arrow */}
              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <span
                    className={`block font-mono text-sm tracking-[0.14em] tabular-nums transition-colors duration-300 ${
                      isHovered
                        ? 'text-[#F0BD75]'
                        : isDimmed
                          ? 'text-[#D89B4E]/40'
                          : 'text-[#F0BD75]/95'
                    }`}
                  >
                    {door.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`mt-2 block h-px transition-all duration-300 ${
                      isHovered
                        ? 'w-9 bg-[#F0BD75]'
                        : isDimmed
                          ? 'w-5 bg-[#D89B4E]/30'
                          : 'w-7 bg-[#D89B4E]/80'
                    }`}
                  />
                </div>

                <ArrowUpRight
                  aria-hidden="true"
                  className={`h-4 w-4 shrink-0 transition-all duration-300 ${
                    isHovered
                      ? 'translate-x-0.5 -translate-y-0.5 text-[#F0BD75] opacity-100'
                      : isDimmed
                        ? 'text-[#D89B4E]/30 opacity-50'
                        : 'text-[#D89B4E]/80 opacity-85'
                  }`}
                />
              </div>

              {/* Bottom Condensed Uppercase Title, Gold Subtitle & Minimal Gold Line Icon */}
              <div className="relative z-10 min-w-0 pb-1">
                <h2
                  className={`origin-left font-display text-[21px] font-bold uppercase leading-none tracking-[0.02em] whitespace-nowrap drop-shadow-[0_2px_12px_rgba(8,9,11,0.95)] transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] xl:text-[24px] 2xl:text-[29px] ${
                    isHovered
                      ? 'scale-[1.03] text-[#F4F0E9]'
                      : isDimmed
                        ? 'scale-100 text-[#F4F0E9]/40'
                        : 'scale-100 text-[#F4F0E9]'
                  }`}
                >
                  {door.title}
                </h2>

                <p
                  className={`mt-2 text-[clamp(9.5px,0.78vw,12px)] font-medium leading-snug tracking-[0.01em] drop-shadow-[0_1px_8px_rgba(8,9,11,0.95)] transition-colors duration-300 ${
                    isHovered
                      ? 'text-[#F0BD75]'
                      : isDimmed
                        ? 'text-[#D89B4E]/40'
                        : 'text-[#E2AA5E]'
                  }`}
                >
                  {door.subtitle}
                </p>

                <div className="mt-3.5 flex items-center">
                  <DoorIcon
                    id={door.id}
                    className={`h-[18px] w-[18px] transition-all duration-300 ${
                      isHovered
                        ? 'scale-105 text-[#F0BD75]'
                        : isDimmed
                          ? 'text-[#D89B4E]/35'
                          : 'text-[#D89B4E]'
                    }`}
                  />
                </div>
              </div>
            </button>
          );
        })}

        {/* Warm Gold Horizontal Anamorphic Light Streak Across the Middle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-32 -translate-y-1/2"
          style={{
            background:
              'radial-gradient(ellipse 88% 55% at 50% 50%, rgba(240,189,117,0.13) 0%, rgba(216,155,78,0.05) 48%, transparent 80%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-px -translate-y-1/2"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(240,189,117,0.28) 28%, rgba(240,189,117,0.42) 50%, rgba(240,189,117,0.28) 72%, transparent 100%)',
          }}
        />

        {/* Subtle Film Grain */}
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none absolute inset-0 z-10 opacity-75 mix-blend-overlay"
        />
      </main>

      {/* Mobile & Tablet Vertical Six-Door Experience */}
      <div className="flex min-h-dvh flex-col bg-[#08090B] lg:hidden">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#D89B4E]/35 bg-[#08090B]/95 px-5 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-display text-sm font-bold uppercase tracking-[0.18em] text-[#F4F0E9] whitespace-nowrap">
              {profile.monogram}
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-[#D89B4E]/50 sm:inline-block" />
            <span className="hidden truncate text-xs text-[#B4AAA0] sm:inline">
              {profile.title}
            </span>
          </div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F0BD75] whitespace-nowrap shrink-0">
            01 — 06
          </span>
        </header>

        <main aria-label="Portfolio chapters" className="relative flex flex-1 flex-col divide-y divide-[#D89B4E]/30">
          {doors.map((door) => (
            <button
              key={door.id}
              type="button"
              onClick={() => openDoor(door)}
              className="group relative flex min-h-[156px] flex-1 items-end justify-between overflow-hidden bg-[#111215] px-5 py-5 text-left active:bg-[#191A1F]"
            >
              <ResilientImage
                src={door.image}
                srcSet={door.imageSrcSet}
                sizes="100vw"
                alt={door.imageAlt}
                fallbackLabel={door.title}
                style={{
                  objectPosition: `${door.grading.focusX} ${door.grading.focusY}`,
                  filter: door.grading.restFilter,
                }}
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-300 group-active:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#08090B]/95 via-[#08090B]/65 to-[#08090B]/30"
              />

              <div className="relative z-10 flex items-end gap-4 min-w-0">
                <div className="mb-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-[#D89B4E]/45 bg-[#08090B]/80">
                  <DoorIcon id={door.id} className="h-4 w-4 text-[#F0BD75]" />
                </div>

                <div className="min-w-0">
                  <span className="font-mono text-[11px] tracking-[0.22em] text-[#F0BD75] tabular-nums">
                    {door.index}
                  </span>
                  <h2 className="mt-0.5 font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#F4F0E9] sm:text-3xl">
                    {door.title}
                  </h2>
                  <p className="mt-1 text-xs leading-snug text-[#E2AA5E]">{door.subtitle}</p>
                </div>
              </div>

              <span className="relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#D89B4E]/45 bg-[#08090B]/80 text-[#F0BD75]">
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </button>
          ))}
        </main>
      </div>
    </div>
  );
}
