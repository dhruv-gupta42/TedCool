'use client';

import { useEffect, useRef } from 'react';
import { gsap, EASE, DURATION } from '@/app/lib/animations/gsapConfig';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaCardRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;

    const tryPlay = () => {
      if (video.paused) {
        video.play().catch(() => {
          // Ignore autoplay block if browser policy restricts un-interacted playback
        });
      }
    };

    tryPlay();
    video.addEventListener('canplay', tryPlay);
    return () => {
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
      style={{ isolation: 'isolate' }}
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
          src="/videos/hero-reel.mp4"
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
              className="text-white leading-[1.04] tracking-[-0.02em] select-none"
              style={{
                fontSize: 'clamp(2rem, 3.8vw, 3.85rem)',
                perspective: '800px',
                maxWidth: '18ch',
              }}
            >
              {[
                { text: 'we', fontClass: 'font-bbh font-normal tracking-tight' },
                { text: 'create', fontClass: 'font-bbh font-normal tracking-tight' },
                { text: 'what', fontClass: 'font-bbh font-normal tracking-tight' },
                { text: 'moves', fontClass: 'font-bbh font-normal tracking-tight' },
                { text: 'the', fontClass: 'font-bbh font-normal tracking-tight' },
                { text: 'World', fontClass: 'font-momo font-normal tracking-normal text-[1.14em] relative -top-[0.02em] text-brand-light' },
              ].map((item, i) => (
                <span
                  key={item.text + i}
                  className={`hero-word inline-block mr-[0.28em] last:mr-0 ${item.fontClass}`}
                  style={{ transformOrigin: '0% 100%' }}
                >
                  {item.text}
                </span>
              ))}
            </h1>
          </div>

          {/* Right: CTA card — small featured card, bottom-right */}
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
              className="group flex items-center gap-4 bg-brand hover:bg-brand-light transition-colors duration-300 p-4 md:p-5 cursor-pointer select-none"
            >
              <div className="flex-1 min-w-0">
                <p className="text-white font-heading font-semibold text-sm md:text-base leading-snug tracking-wide">
                  Open for new projects & commissions
                </p>
                <span className="inline-block mt-1.5 text-xs md:text-sm text-white/80 font-body font-medium tracking-wider uppercase">
                  Get in touch
                </span>
              </div>
              <div className="flex-shrink-0 w-10 h-10 md:w-11 md:h-11 flex items-center justify-center bg-white/15 group-hover:bg-white/25 transition-colors duration-300">
                <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-0.5 transition-transform duration-300" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
