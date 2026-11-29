import React, { useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

interface PageShellProps {
  children: React.ReactNode;
  pageTitle?: string;
}

export function PageShell({ children, pageTitle }: PageShellProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} — Karim El Agamy`
      : 'Karim El Agamy — Video Editor';
  }, [pageTitle]);

  return (
    <div className="flex min-h-dvh flex-col bg-[#08090B] text-[#F4F0E9]">
      <Navbar />
      <motion.main
        initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1"
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}
