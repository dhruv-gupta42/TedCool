'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/app/lib/animations/gsapConfig';
import HeroWordmark from '@/app/components/ui/HeroWordmark';
import { ImageArc } from '@/components/ui/tweenly-image-arc';
import { heroArcImages } from '@/app/data/heroArcImages';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const expandSvgRef = useRef<SVGSVGElement>(null);
  const expandRectRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const connectEl = document.getElementById('navbar-connect-center');
      const baseEl = document.getElementById('hero-connect-base');

      // Helper to compute exact pixel distance between navbar center and hero base pill center
      const getExactInitialY = () => {
        if (!baseEl || !section) {
          const isMobile = window.innerWidth < 768;
          return window.innerHeight - (isMobile ? 61 : 77) - (isMobile ? 40 : 44);
        }

        const baseRect = baseEl.getBoundingClientRect();
        const heroRect = section.getBoundingClientRect();
        // Base center relative to hero section top (completely scroll-independent)
        const baseCenterFromHeroTop = (baseRect.top - heroRect.top) + baseRect.height / 2;

        const nav = document.querySelector('nav');
        let navCenterY = 44;
        if (nav) {
          const navRect = nav.getBoundingClientRect();
          navCenterY = navRect.top + navRect.height / 2;
        }

        return baseCenterFromHeroTop - navCenterY;
      };

      // Lock initial position of connect button immediately
      if (connectEl) {
        const initialY = getExactInitialY();
        gsap.set(connectEl, { y: initialY });
      }

      // Smooth fade-in for connect button and base pill without vertical movement (locking position)
      if (baseEl && connectEl) {
        gsap.fromTo(
          [baseEl, connectEl],
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            delay: 0.2,
            ease: 'power2.out',
          }
        );
      }

      // Scroll indicator fade-in with slight vertical drift
      const indicator = section.querySelector('.scroll-indicator');
      if (indicator) {
        gsap.fromTo(
          indicator,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.3,
            ease: 'power2.out',
          }
        );
      }

      // Pinned Scroll-Driven White Fullscreen Expansion
      const expandTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      // 1. Scroll indicator fades out
      expandTl.to(
        section.querySelector('.scroll-indicator'),
        { opacity: 0, duration: 0.15, ease: 'power1.out' },
        0
      );

      // 2. Drop-shadow fades out smoothly as white blooms across screen
      expandTl.to(
        expandSvgRef.current,
        { filter: 'drop-shadow(0 0px 0px rgba(0,0,0,0))', duration: 0.2, ease: 'power1.out' },
        0
      );

      // 3. Expand the SVG rect into a fullscreen white surface engulfing the viewport
      expandTl.fromTo(
        expandRectRef.current,
        {
          x: 0,
          y: 0,
          width: 156,
          height: 42,
          rx: 21,
        },
        {
          x: -1600,
          y: -1600,
          width: 3356,
          height: 3242,
          rx: 1600,
          ease: 'power2.inOut',
          duration: 1,
        },
        0
      );

      // 4. Synchronously glide the "Connect Us" nav text from bottom base into the top navbar
      if (connectEl) {
        expandTl.fromTo(
          connectEl,
          { y: () => getExactInitialY() },
          { y: 0, ease: 'power2.inOut', duration: 1 },
          0
        );
      }
    }, section);

    const handlePreloaderComplete = () => {
      const connectEl = document.getElementById('navbar-connect-center');
      const baseEl = document.getElementById('hero-connect-base');
      const section = sectionRef.current;
      if (connectEl && baseEl && section && window.scrollY < 20) {
        const baseRect = baseEl.getBoundingClientRect();
        const heroRect = section.getBoundingClientRect();
        const baseCenterFromHeroTop = (baseRect.top - heroRect.top) + baseRect.height / 2;
        const nav = document.querySelector('nav');
        const navCenterY = nav ? (nav.getBoundingClientRect().top + nav.getBoundingClientRect().height / 2) : 44;
        gsap.set(connectEl, { y: baseCenterFromHeroTop - navCenterY });
      }
      ScrollTrigger.refresh();
    };
    window.addEventListener('tedcool:preloader-complete', handlePreloaderComplete);

    return () => {
      window.removeEventListener('tedcool:preloader-complete', handlePreloaderComplete);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="hero relative w-full h-screen min-h-[520px] flex flex-col justify-end overflow-hidden"
      style={{ isolation: 'isolate' }}
    >
      {/* Massive 100% edge-to-edge Melon Studio style capital SVG wordmark — z-index: 1 */}
      <div className="absolute top-[72px] md:top-[84px] left-0 right-0 w-full h-[32vh] sm:h-[42vh] md:h-[48vh] z-1 pointer-events-none select-none overflow-hidden">
        <HeroWordmark
          className="w-full h-full drop-shadow-[0_0_60px_rgba(255,20,20,0.35)]"
          preserveAspectRatio="none"
        />
      </div>

      {/* Pixelated red / black animated waving ink mass — z-index: 2 */}
      <div className="blob blob--ink" aria-hidden="true"><i /></div>

      {/* Hero Image Arc Semicircle Bridge — Flowing cleanly below TEDCOOL — z-index: 5 */}
      <div className="absolute inset-0 w-full h-full z-[5] pointer-events-none overflow-hidden">
        <ImageArc
          images={heroArcImages}
          mode="auto"
          duration={60}
          apexYRatio={0.54}
          aspectRatio="3 / 4"
          gap={26}
          rounded={14}
          pauseOnHover={true}
          fadeEdges={true}
          className="w-full h-full"
        />
      </div>

      {/* Expanding SVG White Canvas Base — blooms outward on scroll */}
      <div
        id="hero-connect-base"
        className="absolute bottom-10 md:bottom-14 left-1/2 -translate-x-1/2 z-[20] pointer-events-none flex items-center justify-center w-[156px] h-[42px]"
      >
        <svg
          ref={expandSvgRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 overflow-visible"
          style={{
            width: 156,
            height: 42,
            filter: 'drop-shadow(0 8px 25px rgba(0,0,0,0.6))',
          }}
          aria-hidden="true"
        >
          <rect
            ref={expandRectRef}
            x="0"
            y="0"
            width="156"
            height="42"
            rx="21"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Scroll indicator — bottom right */}
      <div className="hero-bottom-element scroll-indicator absolute bottom-6 md:bottom-10 right-6 md:right-12 z-[20] flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.3em] text-text-muted font-heading rotate-90 origin-center translate-x-3 mb-6">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand to-transparent" />
      </div>
    </section>
  );
}
