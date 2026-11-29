'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/app/lib/animations/gsapConfig';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // 1. Force manual scroll restoration to always start cleanly from the top
    if (typeof window !== 'undefined' && 'scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
      infinite: false,
    });

    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis | null }).__lenis = lenis;

    // Reset scroll to 0 immediately
    lenis.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);

    gsap.ticker.lagSmoothing(0);

    // When the preloader finishes, reset to top and refresh ScrollTrigger
    const handlePreloaderComplete = () => {
      lenis.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
      ScrollTrigger.refresh();
    };

    // Before unload, reset scroll so browser doesn't cache lower offsets
    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };

    window.addEventListener('tedcool:preloader-complete', handlePreloaderComplete);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('tedcool:preloader-complete', handlePreloaderComplete);
      window.removeEventListener('beforeunload', handleBeforeUnload);
      lenis.destroy();
      gsap.ticker.remove(onTick);
      lenisRef.current = null;
      (window as unknown as { __lenis?: Lenis | null }).__lenis = null;
    };
  }, []);

  return <>{children}</>;
}
