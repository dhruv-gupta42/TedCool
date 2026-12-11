'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, EASE, DURATION } from '@/app/lib/animations/gsapConfig';

export default function Quote() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0 }
    );
    observer.observe(section);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.quote-animate'),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.slow,
          stagger: 0.15,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        section.querySelector('.quote-line'),
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: DURATION.slow,
          ease: EASE.expoInOut,
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, section);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="quote"
      data-inview={inView ? 'true' : 'false'}
      className="relative w-full h-[calc(100vh+200px)] min-h-[720px] flex flex-col items-center justify-center pb-[200px] -mb-[200px] overflow-hidden select-none z-[2] font-qurova"
      style={{
        isolation: 'isolate',
        contain: 'layout paint',
        background: 'linear-gradient(180deg, #520505 0%, #680404 12%, #850000 28%, #a00000 48%, #850000 68%, #4a0000 84%, #180000 94%, #080808 100%)',
      }}
    >
      {/* High-frequency film grain overlay — masked at top for seamless fade from Contact */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='fineGrain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23fineGrain)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '160px 160px',
          mixBlendMode: 'overlay',
          opacity: 0.55,
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 250px)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 250px)',
        }}
        aria-hidden="true"
      />

      {/* Medium-frequency paper/print stipple texture — masked at top for seamless fade from Contact */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperGrain'%3E%3CfeTurbulence type='turbulence' baseFrequency='0.6' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperGrain)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '220px 220px',
          mixBlendMode: 'soft-light',
          opacity: 0.35,
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 250px)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 250px)',
        }}
        aria-hidden="true"
      />

      {/* Atmospheric depth & glowing center vignette — masked at top to prevent dark seam */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: 'radial-gradient(ellipse at 50% 36%, rgba(255, 80, 80, 0.25) 0%, rgba(190, 0, 0, 0.12) 50%, rgba(0, 0, 0, 0.35) 100%)',
          mixBlendMode: 'multiply',
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 250px)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 250px)',
        }}
        aria-hidden="true"
      />

      {/* Exact animated waving pixelated dither ink mass from Hero — dipping smoothly into footer */}
      <div className="absolute inset-0 translate-y-[26%] pointer-events-none z-[2]">
        <div className="blob blob--ink" aria-hidden="true"><i /></div>
      </div>

      {/* Quote content centered at z-10 */}
      <div
        className="relative w-full max-w-[1600px] mx-auto my-auto flex flex-col items-center justify-center text-center z-10"
        style={{ marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' }}
      >
        {/* Decorative quote mark */}
        <div className="quote-animate mb-6 md:mb-8 inline-flex items-center justify-center">
          <span className="text-8xl md:text-[140px] font-qurova font-black text-white/30 leading-none select-none">
            &ldquo;
          </span>
        </div>

        {/* Big quote statement */}
        <blockquote
          className="quote-animate text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-qurova font-black text-white uppercase leading-[1.14] tracking-tight max-w-5xl mx-auto mb-12 md:mb-14 text-center select-none"
          style={{ marginLeft: 'auto', marginRight: 'auto', textAlign: 'center' }}
        >
          A scroll lasts a second.
          <br className="hidden sm:block" /> A feeling lasts a lifetime.
          <br />
          <span className="text-white drop-shadow-[0_4px_35px_rgba(0,0,0,0.5)]">
            We create for the lifetime.
          </span>
        </blockquote>

        {/* Attribution with decorative line */}
        <div className="quote-animate flex items-center justify-center gap-4">
          <div className="quote-line h-8 w-[2px] bg-white origin-top" />
          <span className="text-xs sm:text-sm md:text-base uppercase tracking-[0.35em] text-white/90 font-qurova font-semibold drop-shadow-sm">
            Tedcool Media <span className="text-white/60">✦</span> Brand Philosophy
          </span>
        </div>
      </div>
    </section>
  );
}
