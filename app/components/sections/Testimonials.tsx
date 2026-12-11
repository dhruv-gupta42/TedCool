'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { gsap, EASE, DURATION } from '@/app/lib/animations/gsapConfig';
import { testimonials, Testimonial } from '@/app/data/testimonials';

/**
 * Editorial Portrait Card
 * Displays client photography when provided, or a high-fashion,
 * neutral editorial contact-sheet placeholder with studio metadata.
 */
interface EditorialPortraitProps {
  testimonial: Testimonial;
  index: number;
  total: number;
}

function EditorialPortrait({ testimonial, index, total }: EditorialPortraitProps) {
  const monogramSource =
    testimonial.company && testimonial.author === 'Brand Team'
      ? testimonial.company
      : testimonial.author;
  const initials = monogramSource
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  const slideNum = `0${index + 1} / 0${total}`;
  const labelTitle = testimonial.company || testimonial.author;

  return (
    <div className="relative w-full h-full bg-[#111113] border border-white/20 select-none overflow-hidden group">
      {testimonial.portrait ? (
        <>
          {/* Darkroom-graded client/creator photograph */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={testimonial.portrait}
            alt={testimonial.author}
            className="w-full h-full object-cover contrast-[1.08] saturate-[0.88] group-hover:saturate-105 group-hover:scale-[1.04] transition-all duration-500 ease-out transform-gpu"
            style={{
              objectPosition: testimonial.portraitPosition || '50% 20%',
            }}
          />

          {/* Top & bottom moody vignette + crimson edge tint */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,10,12,0.58) 0%, rgba(10,10,12,0.04) 28%, rgba(10,10,12,0.08) 62%, rgba(10,10,12,0.88) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-50 group-hover:opacity-20 transition-opacity duration-500"
            style={{
              background:
                'radial-gradient(circle at 80% 18%, rgba(200, 0, 0, 0.22), transparent 55%)',
            }}
          />

          {/* Inner editorial contact-sheet keyline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1.5 sm:inset-2 border border-white/15 group-hover:border-brand/45 transition-colors duration-300"
          />

          {/* Top viewfinder bar */}
          <div className="pointer-events-none hidden sm:flex items-center justify-between absolute top-3 inset-x-3.5 z-10 text-[8px] md:text-[9px] font-body font-medium tracking-[0.2em] text-white/75 uppercase">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand" />
              <span>REC</span>
            </span>
            <span>{slideNum}</span>
          </div>

          {/* Bottom studio nameplate */}
          <div className="pointer-events-none hidden sm:flex items-end justify-between gap-2 absolute bottom-3.5 inset-x-3.5 z-10 pt-1.5 border-t border-white/15">
            <div className="min-w-0">
              <div className="text-[9px] md:text-[10px] font-body font-semibold tracking-[0.16em] text-white uppercase truncate">
                {labelTitle}
              </div>
              <div className="text-[7px] md:text-[8px] font-body tracking-[0.11em] lg:tracking-[0.16em] text-white/60 uppercase truncate mt-0.5">
                {testimonial.metricLabel}
              </div>
            </div>
            <div className="w-3.5 h-[2px] bg-brand shrink-0 mb-0.5" />
          </div>
        </>
      ) : (
        /* Studio Archive Plate shared between Brand Logo Spotlight and Editorial Monogram */
        <div className="w-full h-full flex flex-col justify-between p-2.5 sm:p-3.5 lg:p-5 bg-gradient-to-br from-[#19191d] via-[#111114] to-[#09090b] relative">
          {/* Subtle architectural grid & ambient spotlight for Brand Logo; soft glow for Monogram */}
          {testimonial.brandLogo ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
          ) : null}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: testimonial.brandLogo
                ? 'radial-gradient(circle at 50% 48%, rgba(200, 0, 0, 0.22) 0%, transparent 65%)'
                : 'radial-gradient(circle at 50% 50%, rgba(200, 0, 0, 0.12) 0%, transparent 62%)',
            }}
          />

          {/* Top Metadata */}
          <div className="relative z-10 flex items-center justify-between gap-1 text-[7px] sm:text-[8px] lg:text-[10px] font-body font-medium tracking-[0.1em] lg:tracking-[0.18em] text-white/55 uppercase border-b border-white/10 pb-1.5 lg:pb-2 whitespace-nowrap">
            <span className="hidden lg:inline">
              {testimonial.brandLogo ? 'PARTNER // BRAND' : 'STUDIO // ARCHIVE'}
            </span>
            <span className="lg:hidden">{testimonial.brandLogo ? 'BRAND' : 'ARCHIVE'}</span>
            <span>{slideNum}</span>
          </div>

          {/* Center Graphic: Brand Wordmark or Architectural Monogram */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center px-1 lg:px-2 py-1">
            {testimonial.brandLogo ? (
              <div
                className={`relative w-full ${
                  testimonial.brandLogoLightBg
                    ? 'py-2 sm:py-3 lg:py-4 px-2.5 lg:px-3.5 border border-white/80 bg-white'
                    : 'py-2.5 sm:py-3.5 lg:py-6 px-2 lg:px-4 border border-white/10 bg-black/35'
                } flex items-center justify-center group-hover:border-brand/50 transition-colors duration-300`}
              >
                <span className="absolute -top-px -left-px w-2 h-2 border-t border-l border-brand" />
                <span className="absolute -top-px -right-px w-2 h-2 border-t border-r border-brand" />
                <span className="absolute -bottom-px -left-px w-2 h-2 border-b border-l border-brand" />
                <span className="absolute -bottom-px -right-px w-2 h-2 border-b border-r border-brand" />

                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={testimonial.brandLogo}
                  alt={labelTitle}
                  className={`w-full ${
                    testimonial.brandLogoLightBg
                      ? 'max-w-[130px] lg:max-w-[175px] max-h-10 sm:max-h-12 lg:max-h-16'
                      : 'max-w-[115px] lg:max-w-[155px] max-h-8 sm:max-h-10 lg:max-h-14'
                  } h-auto object-contain group-hover:scale-105 transition-transform duration-300`}
                />
              </div>
            ) : (
              <div className="relative flex items-center justify-center">
                <div className="w-11 h-11 sm:w-16 sm:h-16 lg:w-22 lg:h-22 rounded-full border border-white/10 flex items-center justify-center">
                  <div className="w-6 h-6 sm:w-9 sm:h-9 lg:w-12 lg:h-12 rounded-full border border-white/5" />
                </div>
                <span className="absolute font-heading font-bold text-lg sm:text-2xl lg:text-4xl xl:text-5xl text-white/90 tracking-widest">
                  {initials}
                </span>
              </div>
            )}

            <span className="hidden lg:block mt-2.5 text-[9px] xl:text-[10px] font-body font-normal uppercase tracking-[0.16em] text-neutral-400 text-center px-1 leading-snug">
              {testimonial.service}
            </span>
          </div>

          {/* Bottom Metadata */}
          <div className="relative z-10 pt-1.5 lg:pt-2 border-t border-white/10 flex items-end justify-between gap-1.5 text-[7px] sm:text-[8px] lg:text-[10px] font-body uppercase tracking-[0.1em] lg:tracking-[0.18em] text-neutral-400">
            <div className="min-w-0">
              <div className="text-white/85 font-medium truncate">{labelTitle}</div>
              <div className="hidden lg:block text-white/40 font-normal text-[8px] mt-0.5 truncate">
                {testimonial.brandLogo ? testimonial.metricLabel : 'PORTRAIT // 4:5'}
              </div>
            </div>
            <div className="w-3 lg:w-4 h-[2px] bg-brand shrink-0 mb-0.5" />
          </div>
        </div>
      )}

      {/* Minimalist Editorial Corner Crop Marks shared across all portrait/brand cards */}
      <span className="pointer-events-none absolute top-1.5 left-1.5 sm:top-2 sm:left-2 z-20 text-[8px] sm:text-[10px] font-body font-normal text-white/35 leading-none">
        +
      </span>
      <span className="pointer-events-none absolute top-1.5 right-1.5 sm:top-2 sm:right-2 z-20 text-[8px] sm:text-[10px] font-body font-normal text-white/35 leading-none">
        +
      </span>
      <span className="pointer-events-none absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 z-20 text-[8px] sm:text-[10px] font-body font-normal text-white/35 leading-none">
        +
      </span>
      <span className="pointer-events-none absolute bottom-1.5 right-1.5 sm:bottom-2 sm:right-2 z-20 text-[8px] sm:text-[10px] font-body font-normal text-white/35 leading-none">
        +
      </span>

      {/* Very subtle red edge highlight on bottom */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-brand/70 to-transparent" />
    </div>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const quoteContainerRef = useRef<HTMLDivElement>(null);
  const portraitContainerRef = useRef<HTMLDivElement>(null);
  const transitionTlRef = useRef<gsap.core.Timeline | null>(null);

  const activeTestimonial = testimonials[activeIndex];
  const total = testimonials.length;

  // Change testimonial with refined GSAP transitions
  const goToTestimonial = useCallback(
    (newIndex: number) => {
      const normalized = (newIndex + total) % total;
      if (normalized === activeIndex) return;

      if (transitionTlRef.current) {
        transitionTlRef.current.kill();
      }

      const quoteEl = quoteContainerRef.current;
      const portraitEl = portraitContainerRef.current;

      // Animate out current content
      const tl = gsap.timeline({
        onComplete: () => {
          setActiveIndex(normalized);
        },
      });

      if (quoteEl) {
        tl.to(quoteEl, {
          y: -10,
          opacity: 0,
          duration: 0.18,
          ease: 'power2.in',
        });
      }

      if (portraitEl) {
        tl.to(
          portraitEl,
          {
            scale: 0.98,
            opacity: 0.75,
            duration: 0.18,
            ease: 'power2.in',
          },
          0
        );
      }

      transitionTlRef.current = tl;
    },
    [activeIndex, total]
  );

  const handlePrev = useCallback(() => {
    goToTestimonial(activeIndex - 1);
  }, [activeIndex, goToTestimonial]);

  const handleNext = useCallback(() => {
    goToTestimonial(activeIndex + 1);
  }, [activeIndex, goToTestimonial]);

  // Entrance animation when activeIndex updates
  useEffect(() => {
    const quoteEl = quoteContainerRef.current;
    const portraitEl = portraitContainerRef.current;

    if (quoteEl) {
      gsap.fromTo(
        quoteEl,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.42, ease: 'power3.out' }
      );
    }

    if (portraitEl) {
      gsap.fromTo(
        portraitEl,
        { scale: 1.03, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' }
      );
    }
  }, [activeIndex]);

  // Keyboard accessibility (ArrowLeft / ArrowRight to cycle brands)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight && rect.bottom > 0;
      if (!inView) return;

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToTestimonial((activeIndex - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToTestimonial((activeIndex + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, total, goToTestimonial]);

  // Section entrance reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelectorAll('.editorial-entrance'),
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.normal,
          stagger: 0.1,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      role="region"
      aria-label="Client Voices Testimonials"
      className="relative w-full py-20 sm:py-24 md:py-28 lg:py-32 bg-[#0a0a0c] text-white border-t border-white/10 overflow-hidden"
    >
      {/* Ambient background atmosphere */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[560px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(200, 0, 0, 0.06) 0%, transparent 68%)',
        }}
      />

      <div className="w-full max-w-[1720px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 relative z-10">
        {/* ==================================================================== */}
        {/* 1. OVERSIZED TYPOGRAPHIC HEADLINE WITH ASYMMETRICAL PORTRAIT OVERLAP */}
        {/* Composition: "WHAT [PORTRAIT] THEY SAY"                              */}
        {/* ==================================================================== */}
        <div className="editorial-entrance relative w-full">
          {/* Header Row: WHAT [Tilted Portrait] THEY SAY */}
          <div className="flex flex-row items-end justify-start gap-2.5 sm:gap-5 md:gap-6 lg:gap-8 pb-3 sm:pb-4 overflow-visible">
            {/* Left Headline: WHAT */}
            <div className="flex-shrink-0">
              <h2 className="font-heading font-bold text-[26px] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tighter leading-none text-white/95 select-none whitespace-nowrap">
                WHAT
              </h2>
            </div>

            {/* Asymmetrical Tilted Portrait Interruption */}
            {/* Positioned right beside WHAT, straddling and breaking down past the horizontal divider */}
            <div className="relative z-20 flex-shrink-0 -mb-16 sm:-mb-28 md:-mb-36 lg:-mb-44 xl:-mb-52 rotate-[-2.5deg] hover:rotate-0 transition-transform duration-500 ease-out shadow-2xl">
              <div
                ref={portraitContainerRef}
                className="w-[104px] sm:w-[156px] md:w-[184px] lg:w-[245px] xl:w-[285px] aspect-[4/5]"
              >
                <EditorialPortrait
                  testimonial={activeTestimonial}
                  index={activeIndex}
                  total={total}
                />
              </div>
            </div>

            {/* Right Headline: THEY SAY pushed to far right */}
            <div className="ml-auto flex-shrink-0 text-right">
              <h2 className="font-heading font-bold text-[26px] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl tracking-tighter leading-none text-white/95 select-none whitespace-nowrap">
                THEY SAY
              </h2>
            </div>
          </div>

          {/* Thin Horizontal Divider Line (Cut across by the hanging portrait) */}
          <div className="w-full h-px bg-white/15 relative z-10" />
        </div>

        {/* ==================================================================== */}
        {/* 2. SCALED TESTIMONIAL CONTENT ROW (BELOW DIVIDER)                     */}
        {/* Left: CLIENT VOICES label + step progress indicator                  */}
        {/* Right: Larger editorial quote, author info, Prev/Next arrow controls */}
        {/* ==================================================================== */}
        <div className="editorial-entrance pt-20 sm:pt-32 md:pt-12 lg:pt-14 pb-2 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-8 lg:gap-10 items-start">
          {/* Left Column: Under WHAT (Col 1-5) */}
          <div className="md:col-span-5 lg:col-span-5 flex flex-row md:flex-col items-center md:items-start justify-between gap-4">
            <div>
              <span className="font-body text-xs sm:text-sm uppercase tracking-[0.25em] text-neutral-400 font-medium">
                CLIENT VOICES
              </span>
              <div className="hidden md:block mt-2.5 text-xs font-body font-normal text-neutral-500 tracking-widest uppercase">
                PARTNER // 0{activeIndex + 1} OF 0{total}
              </div>
            </div>

            {/* Mobile counter indicator */}
            <div className="md:hidden font-body font-medium text-xs text-neutral-400 tracking-widest">
              0{activeIndex + 1} / 0{total}
            </div>
          </div>

          {/* Right Column: Under THEY SAY — Scaled Testimonial Quote & Controls (Col 6-12) */}
          <div className="md:col-span-7 lg:col-span-7 md:pl-20 lg:pl-24 xl:pl-20 flex flex-col justify-between">
            {/* Dynamic Quote and Author Info Container */}
            <div ref={quoteContainerRef} aria-live="polite" className="min-h-[190px] sm:min-h-[210px] md:min-h-[225px] flex flex-col justify-between">
              {/* Active Testimonial Quotation */}
              <blockquote className="font-body font-medium text-lg sm:text-xl md:text-xl lg:text-2xl xl:text-[1.65rem] text-neutral-100 tracking-normal leading-[1.5] max-w-3xl">
                &ldquo;{activeTestimonial.quote}&rdquo;
              </blockquote>

              {/* Client Info Metadata + Navigation Controls */}
              <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                <div className="flex flex-col gap-1 text-sm sm:text-base font-body tracking-wide">
                  <span className="text-white font-semibold tracking-wide text-base sm:text-lg">
                    {activeTestimonial.author}
                  </span>
                  <span className="text-neutral-400 font-normal text-xs sm:text-sm">
                    {activeTestimonial.role && activeTestimonial.company ? (
                      <>
                        {activeTestimonial.role},{' '}
                        <span className="text-brand font-medium">{activeTestimonial.company}</span>
                      </>
                    ) : activeTestimonial.company ? (
                      <span className="text-brand font-medium">{activeTestimonial.company}</span>
                    ) : (
                      activeTestimonial.role
                    )}
                  </span>
                </div>

                {/* Left / Right Navigation + Step Progress */}
                <div className="flex items-center gap-3 sm:gap-4 self-start sm:self-auto">
                  {/* Subtle Slide Dots */}
                  <div className="hidden sm:flex items-center gap-1.5 mr-1" aria-label="Testimonial slides">
                    {testimonials.map((t, idx) => {
                      const isActive = idx === activeIndex;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => goToTestimonial(idx)}
                          aria-label={`View testimonial ${idx + 1}: ${t.company || t.author}`}
                          aria-current={isActive ? 'true' : undefined}
                          className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                            isActive
                              ? 'w-6 bg-brand'
                              : 'w-1.5 bg-white/20 hover:bg-white/45'
                          }`}
                        />
                      );
                    })}
                  </div>

                  {/* Counter */}
                  <span className="px-3 py-1.5 bg-white/[0.04] border border-white/10 rounded-full font-body text-xs text-white/90 font-medium tracking-widest whitespace-nowrap shrink-0">
                    0{activeIndex + 1} / 0{total}
                  </span>

                  {/* Left / Right Arrow Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/15 bg-white/[0.03] hover:bg-brand hover:border-brand text-white transition-all duration-300 flex items-center justify-center cursor-pointer active:scale-95"
                    >
                      <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-white/15 bg-white/[0.03] hover:bg-brand hover:border-brand text-white transition-all duration-300 flex items-center justify-center cursor-pointer active:scale-95"
                    >
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}