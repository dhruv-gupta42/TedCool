'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { gsap, EASE, DURATION } from '@/app/lib/animations/gsapConfig';
import { introContent } from '@/app/data/siteContent';

interface BrandEntry {
  name: string;
  src: string;
  imgClass?: string;
}

// Column 1 Brands (7 logos — moves top to bottom)
const col1Brands: BrandEntry[] = [
  { name: 'Maserati', src: '/images/brands/maserati.png' },
  { name: 'StayVista', src: '/images/brands/stayvista.webp' },
  { name: 'Beast Life', src: '/images/brands/beastlife.webp' },
  { name: "Levi's", src: '/images/brands/levis.webp' },
  {
    name: 'Fast&Up',
    src: '/images/brands/fast-and-up.webp',
    imgClass: 'max-h-12 sm:max-h-14 max-w-[165px] sm:max-w-[205px]',
  },
  { name: 'Philips', src: '/images/brands/philips.webp' },
  { name: 'Hyrox', src: '/images/brands/hyrox.png' },
];

// Column 2 Brands (7 logos — moves bottom to top)
const col2Brands: BrandEntry[] = [
  { name: 'Mahindra Auto', src: '/images/brands/mahindra.png' },
  { name: 'Ultrahuman', src: '/images/brands/ultrahuman.png' },
  { name: 'Citroën', src: '/images/brands/citroen.png' },
  { name: 'Westside', src: '/images/brands/westside.png' },
  { name: 'Big Flex', src: '/images/brands/bigflex.webp' },
  {
    name: 'Swiss Military',
    src: '/images/brands/swiss-military.png',
    imgClass: 'max-h-14 sm:max-h-16 max-w-[180px] sm:max-w-[220px]',
  },
  { name: 'Bharatiya Janata Party', src: '/images/brands/bjp.webp' },
];

export default function Introduction() {
  const sectionRef = useRef<HTMLElement>(null);
  const marqueeBoxRef = useRef<HTMLDivElement>(null);
  const [isMarqueeInView, setIsMarqueeInView] = useState(true);

  useEffect(() => {
    const box = marqueeBoxRef.current;
    if (!box) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsMarqueeInView(entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(box);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Entrance animation for Introduction section content
      const elements = section.querySelectorAll('.intro-animate');

      gsap.fromTo(
        elements,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.normal,
          stagger: 0.1,
          ease: EASE.smooth,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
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
      id="introduction"
      className="min-h-screen py-16 md:py-24 px-6 md:px-12 flex flex-col justify-between relative overflow-hidden bg-transparent"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/4 w-[750px] h-[550px] bg-brand/[0.04] blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[650px] h-[450px] bg-brand/[0.03] blur-[150px] pointer-events-none" />

      <div className="w-full max-w-[1600px] mx-auto flex flex-col justify-between h-full relative z-10 gap-12 md:gap-16 my-auto">
        {/* TOP: Agency Manifesto */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-14 items-start">
            <div className="md:col-span-7">
              <h2 className="intro-animate intro-heading-dark text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold leading-[1.06] tracking-tight" style={{ color: '#0a0a0a' }}>
                {introContent.headline.split(' ').map((word, i) => (
                  <span
                    key={i}
                    className={word.toLowerCase() === introContent.highlightedWord?.toLowerCase() ? 'text-brand' : ''}
                  >
                    {word}{' '}
                  </span>
                ))}
              </h2>
            </div>

            <div className="md:col-span-5 flex flex-col justify-between h-full">
              <p className="intro-animate intro-text-muted text-base md:text-xl leading-relaxed font-body font-normal mb-6" style={{ color: '#525252' }}>
                {introContent.description}
              </p>

              <div className="intro-animate flex flex-wrap gap-2">
                {['Social Marketing', 'Influencer Campaigns', 'Talent Representation', 'Cinematic Video'].map((item) => (
                  <span
                    key={item}
                    className="intro-badge px-3.5 py-1 rounded-full text-xs font-body uppercase tracking-wider font-medium border"
                    style={{
                      backgroundColor: 'rgba(0, 0, 0, 0.04)',
                      borderColor: 'rgba(0, 0, 0, 0.1)',
                      color: '#404040',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE: Divider */}
        <div className="intro-animate flex items-center gap-6 my-1">
          <div className="intro-divider h-[1px] flex-1" style={{ backgroundColor: 'rgba(0, 0, 0, 0.1)' }} />
          <span className="intro-text-muted text-xs uppercase tracking-[0.4em] font-body font-medium" style={{ color: '#737373' }}>
            Proven Track Record // Trusted Partners
          </span>
          <div className="intro-divider h-[1px] flex-1" style={{ backgroundColor: 'rgba(0, 0, 0, 0.1)' }} />
        </div>

        {/* BOTTOM: Proven Track Record with Infinite Brand Loop (Matching Inspiration) */}
        <div className="intro-animate">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left side: Heading + Metrics */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h3 className="intro-heading-dark text-3xl sm:text-5xl md:text-6xl font-heading font-bold tracking-tight leading-[1.04] mb-8" style={{ color: '#0a0a0a' }}>
                  Trusted by<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-rose-500 to-red-600">
                    Industry Leaders.
                  </span>
                </h3>
              </div>

              {/* 4 Stats Grid (Matching the inspiration screenshot structure) */}
              <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-2">
                <div>
                  <span className="text-xs uppercase tracking-widest text-brand font-body font-medium block mb-1">
                    — IMPRESSIONS
                  </span>
                  <div className="intro-heading-dark text-3xl sm:text-4xl lg:text-5xl font-montserrat font-bold mb-1" style={{ color: '#0a0a0a' }}>
                    255M+
                  </div>
                  <p className="intro-text-muted text-xs sm:text-sm font-body font-normal leading-relaxed" style={{ color: '#525252' }}>
                    Organic audience reach
                  </p>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-widest text-brand font-body font-medium block mb-1">
                    — CAMPAIGNS
                  </span>
                  <div className="intro-heading-dark text-3xl sm:text-4xl lg:text-5xl font-montserrat font-bold mb-1" style={{ color: '#0a0a0a' }}>
                    155+
                  </div>
                  <p className="intro-text-muted text-xs sm:text-sm font-body font-normal leading-relaxed" style={{ color: '#525252' }}>
                    And counting
                  </p>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-widest text-brand font-body font-medium block mb-1">
                    — Brand Collabs
                  </span>
                  <div className="intro-heading-dark text-3xl sm:text-4xl lg:text-5xl font-montserrat font-bold mb-1" style={{ color: '#0a0a0a' }}>
                    300+
                  </div>
                  <p className="intro-text-muted text-xs sm:text-sm font-body font-normal leading-relaxed" style={{ color: '#525252' }}>
                    Exclusive digital brands
                  </p>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-widest text-brand font-body font-medium block mb-1">
                    — IMPACT SCORE
                  </span>
                  <div className="intro-heading-dark text-3xl sm:text-4xl lg:text-5xl font-montserrat font-bold mb-1" style={{ color: '#0a0a0a' }}>
                    4.9★
                  </div>
                  <p className="intro-text-muted text-xs sm:text-sm font-body font-normal leading-relaxed" style={{ color: '#525252' }}>
                    Client satisfaction average
                  </p>
                </div>
              </div>
            </div>

            {/* Right side: Infinite Looping Brand Marquee (2 Vertical Columns with Logos) */}
            <div
              ref={marqueeBoxRef}
              className="intro-brand-box lg:col-span-6 relative h-[360px] sm:h-[400px] md:h-[440px] overflow-hidden rounded-xl border p-4 sm:p-6"
              style={{
                backgroundColor: 'rgba(245, 245, 245, 0.8)',
                borderColor: 'rgba(229, 229, 229, 0.8)',
              }}
            >
              {/* Top & Bottom gradient fade masks — white crossfades to dark via GPU opacity */}
              <div className="intro-mask-white pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white via-white/80 to-transparent z-10" />
              <div className="intro-mask-white pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/80 to-transparent z-10" />
              <div className="intro-mask-dark pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#080808] via-[#080808]/80 to-transparent z-10 opacity-0" />
              <div className="intro-mask-dark pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#080808] via-[#080808]/80 to-transparent z-10 opacity-0" />

              <div className="grid grid-cols-2 gap-3 sm:gap-4 h-full overflow-hidden">
                {[
                  { id: 'col1', brands: col1Brands, animClass: 'animate-marquee-vertical-reverse' },
                  { id: 'col2', brands: col2Brands, animClass: 'animate-marquee-vertical' },
                ].map((col) => (
                  <div
                    key={col.id}
                    className={`${col.animClass} self-start flex flex-col gap-3 sm:gap-4 pb-3 sm:pb-4`}
                    style={{ animationPlayState: isMarqueeInView ? undefined : 'paused' }}
                  >
                    {[...col.brands, ...col.brands].map((brand, i) => (
                      <div
                        key={`${col.id}-${i}`}
                        className="intro-brand-card h-20 sm:h-24 px-5 py-3 rounded-lg bg-white border border-neutral-200/90 hover:border-brand/40 flex items-center justify-center transition-all duration-300 group cursor-default shadow-sm select-none"
                      >
                        <Image
                          src={brand.src}
                          alt={brand.name}
                          width={220}
                          height={80}
                          unoptimized
                          className={`${
                            brand.imgClass ??
                            'max-h-12 sm:max-h-14 max-w-[140px] sm:max-w-[170px]'
                          } w-auto object-contain group-hover:scale-105 transition-transform duration-300`}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
