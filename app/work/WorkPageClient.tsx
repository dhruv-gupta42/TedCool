'use client';

import { useEffect, useRef } from 'react';
import { gsap, EASE, DURATION } from '@/app/lib/animations/gsapConfig';
import WorkGrid from '@/app/components/portfolio/WorkGrid';
import ContactCTA from '@/app/components/sections/ContactCTA';
import Quote from '@/app/components/sections/Quote';

export default function WorkPageClient() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.25 });

      tl.fromTo(
        hero.querySelectorAll('.work-hero-animate'),
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: DURATION.normal,
          stagger: 0.1,
          ease: EASE.smooth,
        }
      );
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Editorial Hero matching Sylvain statement rhythm in Tedcool theme */}
      <section ref={heroRef} className="pt-36 sm:pt-44 md:pt-52 pb-14 md:pb-20 px-5 sm:px-8 md:px-12">
        <div className="w-full max-w-[1640px] mx-auto">
          <span className="work-hero-animate block text-[11px] sm:text-xs uppercase tracking-[0.38em] text-brand font-body font-medium mb-5">
            01 // Our Portfolio
          </span>
          <h1 className="work-hero-animate max-w-[1180px] text-[clamp(2rem,4.3vw,4.15rem)] leading-[1.12] tracking-[-0.025em]">
            <span className="font-heading font-bold text-white">Work that moves.</span>{' '}
            <span className="font-body font-normal text-text-secondary">
              Builds culture, sparks conversation, turns scrolls into customers, and raises the bar.
            </span>
          </h1>
        </div>
      </section>

      {/* Sylvain-style Asymmetric Featured Showcase + Sticky Latest Sidebar */}
      <section className="px-5 sm:px-8 md:px-12 pb-24 md:pb-32">
        <WorkGrid />
      </section>

      {/* Contact & Quote (Constant across all pages) */}
      <ContactCTA />
      <Quote />
    </>
  );
}
