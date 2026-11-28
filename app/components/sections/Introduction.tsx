'use client';

import React, { useEffect, useRef } from 'react';
import { gsap, EASE, DURATION } from '@/app/lib/animations/gsapConfig';
import { introContent } from '@/app/data/siteContent';
import {
  SpotifyLogo,
  NetflixLogo,
  NikeLogo,
  AdidasLogo,
  PumaLogo,
  AppleLogo,
  YouTubeLogo,
  GoogleLogo,
  PlayStationLogo,
  OnePlusLogo,
  BoAtLogo,
  SwiggyLogo,
  ZomatoLogo,
  RedBullLogo,
  PepsiLogo,
  TataLogo,
  CredLogo,
  LevisLogo,
  IkeaLogo,
  PondsLogo,
  JioHotstarLogo,
  DotAndKeyLogo,
  WishCareLogo,
  LiquidIVLogo,
  UrbanCompanyLogo,
} from './BrandLogos';

interface BrandEntry {
  name: string;
  logo?: React.ReactNode;
  icon?: string;
  style?: string;
}

// Column 1 Brands (Left Column — moves top to bottom)
// Uses official brand logos when available, with styled names as fallback
const col1Brands: BrandEntry[] = [
  { name: "POND'S", logo: <PondsLogo /> },
  { name: 'JioHotstar', logo: <JioHotstarLogo /> },
  { name: 'DOT & KEY', logo: <DotAndKeyLogo /> },
  { name: 'WishCare', logo: <WishCareLogo /> },
  { name: 'LIQUID I.V.', logo: <LiquidIVLogo /> },
  { name: 'SWIGGY', logo: <SwiggyLogo /> },
  { name: 'ZOMATO', logo: <ZomatoLogo /> },
  { name: 'SPOTIFY', logo: <SpotifyLogo /> },
  { name: 'NETFLIX', logo: <NetflixLogo /> },
  { name: 'ONEPLUS', logo: <OnePlusLogo /> },
  { name: 'NIKE', logo: <NikeLogo /> },
  { name: 'APPLE', logo: <AppleLogo /> },
  { name: 'YOUTUBE', logo: <YouTubeLogo /> },
  { name: "L'ORÉAL", style: 'font-heading tracking-[0.25em] text-sm font-bold text-yellow-300/80' },
  { name: 'MAYBELLINE', style: 'font-heading tracking-[0.2em] text-xs font-bold' },
  { name: 'PLUM', icon: '✦', style: 'font-heading tracking-widest text-base font-semibold text-purple-400/90' },
  { name: 'BEARDO', style: 'font-heading tracking-[0.3em] text-xs font-bold' },
  { name: 'THE DERMA CO.', style: 'font-heading tracking-wider text-xs font-semibold' },
  { name: 'KFC', style: 'font-heading tracking-[0.3em] text-base font-bold text-red-400/90' },
  { name: 'DISNEY+', style: 'font-heading tracking-[0.2em] text-sm font-bold text-blue-400/90' },
];

// Column 2 Brands (Right Column — moves bottom to top)
const col2Brands: BrandEntry[] = [
  { name: 'URBAN COMPANY', logo: <UrbanCompanyLogo /> },
  { name: 'IKEA', logo: <IkeaLogo /> },
  { name: 'boAt', logo: <BoAtLogo /> },
  { name: 'PUMA', logo: <PumaLogo /> },
  { name: 'ADIDAS', logo: <AdidasLogo /> },
  { name: 'RED BULL', logo: <RedBullLogo /> },
  { name: 'PEPSI', logo: <PepsiLogo /> },
  { name: 'TATA', logo: <TataLogo /> },
  { name: 'CRED', logo: <CredLogo /> },
  { name: "LEVI'S", logo: <LevisLogo /> },
  { name: 'GOOGLE', logo: <GoogleLogo /> },
  { name: 'PLAYSTATION', logo: <PlayStationLogo /> },
  { name: 'ASIAN PAINTS', style: 'font-heading tracking-wider text-xs font-bold text-rose-400/90' },
  { name: 'NYKAA', style: 'font-heading tracking-[0.25em] text-sm font-bold text-pink-400/90' },
  { name: 'Cadbury', style: 'font-serif italic tracking-wide text-base font-bold text-purple-400/90' },
  { name: 'MAMA EARTH', style: 'font-heading tracking-wider text-xs font-semibold text-emerald-400/90' },
  { name: 'ZEPTO', icon: '⚡', style: 'font-heading tracking-wider text-sm font-bold text-rose-400/90' },
  { name: 'BLINKIT', style: 'font-heading tracking-wider text-sm font-bold text-yellow-400/90' },
  { name: 'BURGER KING', icon: '👑', style: 'font-heading tracking-wider text-xs font-bold text-amber-400/90' },
  { name: 'SAMSUNG', style: 'font-heading tracking-[0.2em] text-sm font-bold' },
];

export default function Introduction() {
  const sectionRef = useRef<HTMLElement>(null);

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
                  <div className="intro-heading-dark text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold mb-1" style={{ color: '#0a0a0a' }}>
                    250M+
                  </div>
                  <p className="intro-text-muted text-xs sm:text-sm font-body font-normal leading-relaxed" style={{ color: '#525252' }}>
                    Organic audience reach
                  </p>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-widest text-brand font-body font-medium block mb-1">
                    — CAMPAIGNS
                  </span>
                  <div className="intro-heading-dark text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold mb-1" style={{ color: '#0a0a0a' }}>
                    120+
                  </div>
                  <p className="intro-text-muted text-xs sm:text-sm font-body font-normal leading-relaxed" style={{ color: '#525252' }}>
                    And counting
                  </p>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-widest text-brand font-body font-medium block mb-1">
                    — TALENT ROSTER
                  </span>
                  <div className="intro-heading-dark text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold mb-1" style={{ color: '#0a0a0a' }}>
                    45+
                  </div>
                  <p className="intro-text-muted text-xs sm:text-sm font-body font-normal leading-relaxed" style={{ color: '#525252' }}>
                    Exclusive digital creators
                  </p>
                </div>

                <div>
                  <span className="text-xs uppercase tracking-widest text-brand font-body font-medium block mb-1">
                    — IMPACT SCORE
                  </span>
                  <div className="intro-heading-dark text-3xl sm:text-4xl lg:text-5xl font-heading font-semibold mb-1" style={{ color: '#0a0a0a' }}>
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
                {/* Column 1: Infinite Scroll Top to Bottom */}
                <div className="animate-marquee-vertical-reverse flex flex-col gap-3 sm:gap-4">
                  {[...col1Brands, ...col1Brands].map((brand, i) => (
                    <div
                      key={`col1-${i}`}
                      className="intro-brand-card h-16 sm:h-20 px-4 rounded-lg bg-white border border-neutral-200/90 hover:border-brand/40 flex items-center justify-center gap-2.5 text-neutral-900 transition-all duration-300 group cursor-default shadow-sm select-none [&_svg.text-white]:text-neutral-900"
                    >
                      {brand.logo ? (
                        <div className="flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                          {brand.logo}
                        </div>
                      ) : (
                        <>
                          {brand.icon && (
                            <span className="text-brand text-xs sm:text-sm opacity-80 group-hover:scale-110 transition-transform">
                              {brand.icon}
                            </span>
                          )}
                          <span className={`${brand.style} text-neutral-700 group-hover:text-neutral-950 transition-colors`}>
                            {brand.name}
                          </span>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                {/* Column 2: Infinite Scroll Bottom to Top */}
                <div className="animate-marquee-vertical flex flex-col gap-3 sm:gap-4">
                  {[...col2Brands, ...col2Brands].map((brand, i) => (
                    <div
                      key={`col2-${i}`}
                      className="intro-brand-card h-16 sm:h-20 px-4 rounded-lg bg-white border border-neutral-200/90 hover:border-brand/40 flex items-center justify-center gap-2.5 text-neutral-900 transition-all duration-300 group cursor-default shadow-sm select-none [&_svg.text-white]:text-neutral-900"
                    >
                      {brand.logo ? (
                        <div className="flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                          {brand.logo}
                        </div>
                      ) : (
                        <>
                          {brand.icon && (
                            <span className="text-brand text-xs sm:text-sm opacity-80 group-hover:scale-110 transition-transform">
                              {brand.icon}
                            </span>
                          )}
                          <span className={`${brand.style} text-neutral-700 group-hover:text-neutral-950 transition-colors`}>
                            {brand.name}
                          </span>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
