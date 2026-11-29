import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { doors, navigation, profile } from '../data/portfolio';
import { useDoorTransition } from '../context/DoorTransitionContext';

export function Navbar() {
  const location = useLocation();
  const { navigateWithFade } = useDoorTransition();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/12 bg-[#08090B]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-12">
          <Link
            to="/"
            onClick={(e) => {
              e.preventDefault();
              navigateWithFade('/');
            }}
            className="font-display text-sm font-semibold tracking-[0.16em] text-[#F4F0E9] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80"
          >
            {profile.monogram}
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-xs font-medium uppercase tracking-[0.16em] text-[#B4AAA0]"
          >
            {navigation.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path === '/work' && location.pathname.startsWith('/work/'));
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithFade(item.path);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-[#F4F0E9]' : 'hover:text-[#F4F0E9]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-px bg-[#F0BD75]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateWithFade('/')}
              className="hidden md:inline-flex items-center justify-center border border-[#D89B4E]/45 bg-[#111215] px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#F0BD75] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#F0BD75] hover:bg-[#191A1F]"
            >
              Doors
            </button>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#111215] text-[#F4F0E9] md:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site sections"
          className="fixed inset-0 z-50 flex flex-col bg-[#08090B] px-6 py-6 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/12 pb-4">
            <span className="font-display text-sm font-semibold tracking-[0.16em] text-[#F4F0E9]">
              {profile.monogram}
            </span>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#111215] text-[#F4F0E9]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-8 flex flex-1 flex-col justify-center gap-3">
            {doors.map((door) => (
              <button
                key={door.id}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  navigateWithFade(door.route);
                }}
                className="flex items-baseline justify-between border-b border-white/10 py-3.5 text-left transition-colors hover:border-[#D89B4E]/50"
              >
                <span className="font-display text-2xl font-semibold tracking-[0.06em] text-[#F4F0E9]">
                  {door.title}
                </span>
                <span className="font-mono text-xs tracking-[0.2em] text-[#D89B4E] tabular-nums">
                  {door.index}
                </span>
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              navigateWithFade('/');
            }}
            className="mt-6 w-full border border-[#D89B4E]/45 bg-[#111215] py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F0BD75]"
          >
            Return to Six Doors
          </button>
        </div>
      )}
    </>
  );
}
