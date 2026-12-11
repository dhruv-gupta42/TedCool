'use client';

import { useEffect, useRef } from 'react';
import { gsap, EASE, DURATION } from '@/app/lib/animations/gsapConfig';
import { ArrowRight } from 'lucide-react';
import { HERO_VIDEO } from '@/app/data/workVideos';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaCardRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;

    video.muted = true;
    video.defaultMuted = true;
    let isVisible = true;

    const tryPlay = () => {
      if (isVisible && video.paused) {
        video.play().catch(() => {
          // Ignore autoplay block if browser policy restricts un-interacted playback
        });
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible = entry.isIntersecting;
        if (isVisible) {
          tryPlay();
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0 }
    );

    observer.observe(section);
    tryPlay();
    video.addEventListener('canplay', tryPlay);
    return () => {
      observer.disconnect();
      video.removeEventListener('canplay', tryPlay);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Headline words stagger in from below
      const words = section.querySelectorAll('.hero-word');
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { y: 120, opacity: 0, rotateX: 12 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            duration: 1.2,
            stagger: 0.08,
            ease: 'power4.out',
            delay: 0.3,
          }
        );
      }

      // Tagline fades in
      if (taglineRef.current) {
        gsap.fromTo(
          taglineRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: DURATION.normal,
            ease: EASE.smooth,
            delay: 0.7,
          }
        );
      }

      // CTA card slides in from the right
      if (ctaCardRef.current) {
        gsap.fromTo(
          ctaCardRef.current,
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: DURATION.normal,
            ease: EASE.smooth,
            delay: 0.9,
          }
        );
      }

      // Scroll indicator
      const indicator = section.querySelector('.scroll-indicator');
      if (indicator) {
        gsap.fromTo(
          indicator,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 1.2,
            ease: 'power2.out',
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen min-h-[600px] flex flex-col justify-end overflow-hidden"
      style={{ isolation: 'isolate', contain: 'layout paint' }}
    >
      {/* Background — fallback dark gradient + looping background reel */}
      <div className="absolute inset-0 z-0 bg-[#080808]">
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a0505 30%, #120808 60%, #080808 100%)',
          }}
        />
        <video
          ref={videoRef}
          src={HERO_VIDEO.src}
          poster={HERO_VIDEO.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover transform-gpu"
        />
      </div>

      {/* Dark grading overlay — achieves moody darkness without per-frame CSS video filters */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: [
            'radial-gradient(ellipse at 20% 90%, rgba(200, 0, 0, 0.14) 0%, transparent 65%)',
            'linear-gradient(to top, rgba(8, 8, 8, 0.90) 0%, rgba(8, 8, 8, 0.70) 40%, rgba(8, 8, 8, 0.60) 75%, rgba(8, 8, 8, 0.76) 100%)',
          ].join(', '),
        }}
      />

      {/* Content layer */}
      <div className="relative z-[10] w-full h-full flex flex-col justify-end px-6 md:px-12 lg:px-16 pb-10 md:pb-14 lg:pb-16">
        <div className="w-full max-w-[1600px] mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-6 md:gap-8">

          {/* Left: Headline — bottom-left anchored */}
          <div className="flex-1 min-w-0 w-full md:max-w-[64%]">
            <h1
              ref={headlineRef}
              className="text-white leading-[1.06] tracking-[-0.02em] select-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]"
              style={{
                fontSize: 'clamp(2.15rem, 4.1vw, 4.15rem)',
                perspective: '800px',
              }}
            >
              <span className="block">
                {['Attention', 'is', 'Earned.'].map((word, i) => (
                  <span
                    key={word + i}
                    className="hero-word inline-block mr-[0.26em] last:mr-0 font-montserrat font-bold tracking-tight"
                    style={{ transformOrigin: '0% 100%' }}
                  >
                    {word}
                  </span>
                ))}
              </span>
              <span className="block mt-1.5 md:mt-2 whitespace-nowrap text-[1.12em]">
                {['We', 'Earn', 'It'].map((word, i) => (
                  <span
                    key={word + i}
                    className="hero-word inline-block mr-[0.26em] last:mr-0 font-qurova font-bold tracking-tight leading-[1.1] text-brand-light"
                    style={{ transformOrigin: '0% 100%' }}
                  >
                    {word}
                  </span>
                ))}
              </span>
            </h1>
          </div>

          {/* Right: CTA card — small featured glass card with smoothed edges, bottom-right */}
          <div
            ref={ctaCardRef}
            className="flex-shrink-0 w-full md:w-auto md:max-w-[340px]"
          >
            {/* Tagline — subtle, above the CTA */}
            <p
              ref={taglineRef}
              className="mb-4 text-xs md:text-sm text-white/65 font-body font-medium tracking-[0.15em] uppercase"
            >
              Social · Influencer · Talent · Video
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const contactSection = document.getElementById('contact');
                if (contactSection) {
                  const lenis = (window as unknown as { __lenis?: { scrollTo: (target: string, opts?: { duration?: number }) => void } }).__lenis;
                  if (lenis) {
                    lenis.scrollTo('#contact', { duration: 1.4 });
                  } else {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
              className="group relative overflow-hidden flex items-center gap-4 rounded-2xl p-4 md:p-5 border border-white/20 bg-gradient-to-br from-white/[0.12] via-white/[0.05] to-brand/[0.14] backdrop-blur-md transform-gpu shadow-[inset_0_1px_1px_rgba(255,255,255,0.28),0_18px_40px_rgba(0,0,0,0.48)] cursor-pointer select-none"
            >
              {/* Top specular glass glint */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />
              {/* Composited hover border highlight (opacity-only, zero border-color repaint) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-2xl border border-brand/65 opacity-0 group-hover:opacity-100 transition-opacity duration-200 will-change-[opacity]"
              />
              {/* Composited radial crimson ambient glow (opacity-only, zero CSS blur filter) */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-50 group-hover:opacity-100 transition-opacity duration-200 will-change-[opacity]"
                style={{
                  background: 'radial-gradient(140px circle at 88% 85%, rgba(200, 0, 0, 0.28), transparent 70%)',
                }}
              />

              <div className="relative z-10 flex-1 min-w-0">
                <p className="text-white font-heading font-semibold text-sm md:text-base leading-snug tracking-wide">
                  Open for new projects &amp; commissions
                </p>
                <span className="inline-block mt-1.5 text-xs md:text-sm text-white opacity-75 group-hover:opacity-100 font-body font-medium tracking-wider uppercase transition-opacity duration-200 will-change-[opacity]">
                  Get in touch
                </span>
              </div>
              <div className="relative z-10 flex-shrink-0 w-10 h-10 md:w-11 md:h-11 rounded-xl flex items-center justify-center border border-white/15 bg-white/10 overflow-hidden">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-brand opacity-0 group-hover:opacity-100 transition-opacity duration-200 will-change-[opacity]"
                />
                <ArrowRight className="relative z-10 w-5 h-5 text-white group-hover:translate-x-0.5 transition-transform duration-200 will-change-transform" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
