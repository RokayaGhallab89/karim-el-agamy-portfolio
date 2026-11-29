import { profile } from '../data/portfolio';
import { useDoorTransition } from '../context/DoorTransitionContext';

export function Footer() {
  const { navigateWithFade } = useDoorTransition();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/12 bg-[#08090B] text-[#B4AAA0]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-12">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="font-display font-semibold tracking-[0.14em] text-[#F4F0E9]">
            {profile.monogram}
          </span>
          <span aria-hidden="true">·</span>
          <span>{profile.title}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">© {year}</span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.15em]"
        >
          <button
            type="button"
            onClick={() => navigateWithFade('/')}
            className="transition-colors hover:text-[#F0BD75]"
          >
            Six Doors
          </button>
          <button
            type="button"
            onClick={() => navigateWithFade('/work')}
            className="transition-colors hover:text-[#F0BD75]"
          >
            Work
          </button>
          <button
            type="button"
            onClick={() => navigateWithFade('/commercial')}
            className="transition-colors hover:text-[#F0BD75]"
          >
            Commercial
          </button>
          <button
            type="button"
            onClick={() => navigateWithFade('/bts')}
            className="transition-colors hover:text-[#F0BD75]"
          >
            BTS
          </button>
          <button
            type="button"
            onClick={() => navigateWithFade('/info')}
            className="transition-colors hover:text-[#F0BD75]"
          >
            Info
          </button>
          <button
            type="button"
            onClick={() => navigateWithFade('/contact')}
            className="transition-colors hover:text-[#F0BD75]"
          >
            Contact
          </button>
        </nav>
      </div>
    </footer>
  );
}
