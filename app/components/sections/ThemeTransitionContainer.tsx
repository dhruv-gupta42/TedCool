'use client';

import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/app/lib/animations/gsapConfig';

/**
 * ThemeTransitionContainer
 *
 * Wraps both the Introduction and SelectedWork sections in a SINGLE continuous background canvas.
 * Governs the unified GSAP ScrollTrigger transition:
 * - Starts when SelectedWork is 30% into the viewport (start: 'top 70%')
 * - Finishes when SelectedWork is 50% into the viewport (end: 'top 50%')
 *
 * By animating the common container background and synchronizing all text colors in one timeline,
 * both sections transition in perfect lockstep with zero color disparity or awkward boundary seams.
 */
export default function ThemeTransitionContainer({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const selectedWork = document.getElementById('selected-work');
      if (!selectedWork) return;

      const darkTl = gsap.timeline({
        scrollTrigger: {
          trigger: selectedWork,
          start: 'top 70%', // When SelectedWork is 30% into view
          end: 'top 50%',   // When SelectedWork is 50% into view
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      const animateIfFound = (selector: string, fromVars: gsap.TweenVars, toVars: gsap.TweenVars) => {
        const els = container.querySelectorAll(selector);
        if (els.length > 0) {
          darkTl.fromTo(els, fromVars, { ...toVars, ease: 'none' }, 0);
        }
      };

      darkTl
        // 1. Unified Background Canvas: Pure White (#FFFFFF) -> Deep Dark (#080808)
        .fromTo(
          container,
          { backgroundColor: '#FFFFFF' },
          { backgroundColor: '#080808', ease: 'none' },
          0
        );

      // 2. Introduction: Headings (#0a0a0a -> #F5F5F5)
      animateIfFound('.intro-heading-dark', { color: '#0a0a0a' }, { color: '#F5F5F5' });

      // 3. Introduction: Muted text (#525252 -> #A0A0A0)
      animateIfFound('.intro-text-muted', { color: '#525252' }, { color: '#A0A0A0' });

      // 4. Introduction: Divider lines
      animateIfFound('.intro-divider', { backgroundColor: 'rgba(0, 0, 0, 0.1)' }, { backgroundColor: 'rgba(255, 255, 255, 0.1)' });

      // 5. Introduction: Skill/Service Badges
      animateIfFound(
        '.intro-badge',
        {
          backgroundColor: 'rgba(0, 0, 0, 0.04)',
          borderColor: 'rgba(0, 0, 0, 0.1)',
          color: '#404040',
        },
        {
          backgroundColor: 'rgba(255, 255, 255, 0.04)',
          borderColor: 'rgba(255, 255, 255, 0.1)',
          color: '#D4D4D4',
        }
      );

      // 6. Introduction: Brand Marquee Box
      animateIfFound(
        '.intro-brand-box',
        {
          backgroundColor: 'rgba(245, 245, 245, 0.8)',
          borderColor: 'rgba(229, 229, 229, 0.8)',
        },
        {
          backgroundColor: 'rgba(18, 18, 18, 0.8)',
          borderColor: 'rgba(38, 38, 38, 0.8)',
        }
      );

      // 7. Introduction: Fade Masks
      animateIfFound('.intro-mask-white', { opacity: 1 }, { opacity: 0 });
      animateIfFound('.intro-mask-dark', { opacity: 0 }, { opacity: 1 });

      // 8. SelectedWork: Title (#0a0a0a -> #F5F5F5)
      animateIfFound('#selected-work-title', { color: '#0a0a0a' }, { color: '#F5F5F5' });

      // 9. SelectedWork: Subtitle (#737373 -> #A0A0A0)
      animateIfFound('#selected-work-subtitle', { color: '#737373' }, { color: '#A0A0A0' });

      // 10. SelectedWork: Link (#0a0a0a -> #F5F5F5)
      animateIfFound('#selected-work-link', { color: '#0a0a0a' }, { color: '#F5F5F5' });

      // 11. SelectedWork: Bottom bar controls (#0a0a0a -> #F5F5F5)
      animateIfFound('.pl-bar', { color: '#0a0a0a' }, { color: '#F5F5F5' });

      ScrollTrigger.refresh();
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      id="theme-transition-container"
      className="relative w-full"
      style={{ backgroundColor: '#FFFFFF' }}
    >
      {children}
    </div>
  );
}
