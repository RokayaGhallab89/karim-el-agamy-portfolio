import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { DoorItem } from '../data/portfolio';

interface TransitionState {
  active: boolean;
  door: DoorItem | null;
  phase: 'expanding' | 'revealing';
}

interface DoorTransitionContextValue {
  openDoor: (door: DoorItem) => void;
  navigateWithFade: (to: string) => void;
  isTransitioning: boolean;
}

const DoorTransitionContext = createContext<DoorTransitionContextValue | null>(null);

export function DoorTransitionProvider({ children }: { children: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [transition, setTransition] = useState<TransitionState>({
    active: false,
    door: null,
    phase: 'expanding',
  });
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname, location.search]);

  const openDoor = useCallback(
    (door: DoorItem) => {
      if (transition.active) return;

      if (shouldReduceMotion) {
        navigate(door.route);
        return;
      }

      clearTimers();
      setTransition({ active: true, door, phase: 'expanding' });

      const navTimer = window.setTimeout(() => {
        navigate(door.route);
        setTransition((prev) => ({ ...prev, phase: 'revealing' }));
      }, 420);

      const endTimer = window.setTimeout(() => {
        setTransition({ active: false, door: null, phase: 'expanding' });
      }, 820);

      timersRef.current.push(navTimer, endTimer);
    },
    [clearTimers, navigate, shouldReduceMotion, transition.active]
  );

  const navigateWithFade = useCallback(
    (to: string) => {
      if (transition.active) return;
      if (shouldReduceMotion) {
        navigate(to);
        return;
      }
      clearTimers();
      setTransition({ active: true, door: null, phase: 'expanding' });

      const navTimer = window.setTimeout(() => {
        navigate(to);
        setTransition({ active: true, door: null, phase: 'revealing' });
      }, 220);

      const endTimer = window.setTimeout(() => {
        setTransition({ active: false, door: null, phase: 'expanding' });
      }, 480);

      timersRef.current.push(navTimer, endTimer);
    },
    [clearTimers, navigate, shouldReduceMotion, transition.active]
  );

  return (
    <DoorTransitionContext.Provider
      value={{
        openDoor,
        navigateWithFade,
        isTransitioning: transition.active,
      }}
    >
      {children}

      <AnimatePresence>
        {transition.active && (
          <motion.div
            key="door-cinematic-transition"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{
              opacity: transition.phase === 'expanding' ? 1 : 0,
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: transition.door ? (transition.phase === 'expanding' ? 0.38 : 0.36) : 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="pointer-events-none fixed inset-0 z-[90] overflow-hidden bg-[#08090B]"
          >
            {transition.door && (
              <motion.div
                initial={{ scale: 1.04, opacity: 0.55 }}
                animate={{
                  scale: transition.phase === 'expanding' ? 1.12 : 1.16,
                  opacity: transition.phase === 'expanding' ? 0.42 : 0,
                }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                <img
                  src={transition.door.image}
                  alt=""
                  referrerPolicy="no-referrer"
                  style={{
                    objectPosition: `${transition.door.grading.focusX} ${transition.door.grading.focusY}`,
                  }}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08090B] via-[#08090B]/65 to-[#08090B]/75" />
                <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                  <span className="font-mono text-xs tracking-[0.35em] text-[#F0BD75]">
                    {transition.door.index}
                  </span>
                  <span className="mt-3 font-display text-4xl font-semibold tracking-[0.14em] text-[#F4F0E9] sm:text-6xl">
                    {transition.door.title}
                  </span>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </DoorTransitionContext.Provider>
  );
}

export function useDoorTransition() {
  const ctx = useContext(DoorTransitionContext);
  if (!ctx) {
    throw new Error('useDoorTransition must be used within DoorTransitionProvider');
  }
  return ctx;
}
