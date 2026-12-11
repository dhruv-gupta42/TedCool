'use client';

import { useEffect, useRef, useState } from 'react';
import { services } from '@/app/data/services';
import LiquidGlassServiceHeader from './LiquidGlassServiceHeader';

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Progressive Expansion State: Tracks which services have been revealed.
  // Once a service expands, it remains expanded so content never disappears or causes unexpected shifts.
  const [expandedIndices, setExpandedIndices] = useState<Set<number>>(() => new Set());

  // Tracks services manually closed by the user. If the user clicks to close a service header,
  // it stays closed and will NOT auto-expand on scroll until the user clicks on it again.
  const manuallyClosedRef = useRef<Set<number>>(new Set());

  // Trigger progressive expansion when a service heading enters the lower ~26% of the viewport (74% down from top)
  useEffect(() => {
    // 1. Primary: IntersectionObserver with rootMargin calibrated to activate in the lower portion of the viewport (72-75%)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxStr = entry.target.getAttribute('data-service-index');
            if (idxStr !== null) {
              const idx = parseInt(idxStr, 10);
              // Respect user manual close: do NOT auto-open if user closed it
              if (manuallyClosedRef.current.has(idx)) return;

              setExpandedIndices((prev) => {
                if (prev.has(idx)) return prev;
                const next = new Set(prev);
                next.add(idx);
                return next;
              });
            }
          }
        });
      },
      {
        // Activates when heading reaches ~74% down the viewport (lower portion of the screen)
        rootMargin: '0px 0px -26% 0px',
        threshold: 0,
      }
    );

    titleRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    // 2. Secondary: Passive scroll check on requestAnimationFrame for responsive detection during rapid scroll
    let ticking = false;
    const checkPositions = () => {
      const triggerY = window.innerHeight * 0.74; // ~74% down from viewport top
      titleRefs.current.forEach((el, idx) => {
        if (el) {
          // Respect user manual close: do NOT auto-open if user closed it
          if (manuallyClosedRef.current.has(idx)) return;

          const rect = el.getBoundingClientRect();
          // Activate as soon as header top enters the lower viewport area
          if (rect.top <= triggerY && rect.bottom >= 0) {
            setExpandedIndices((prev) => {
              if (prev.has(idx)) return prev;
              const next = new Set(prev);
              next.add(idx);
              return next;
            });
          }
        }
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          checkPositions();
          ticking = false;
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // Initial check on mount
    checkPositions();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Manual header click allows visitor to toggle an individual service open/closed without affecting other services.
  // If the user clicks on a service header to close it, it will stay closed until they click on it again.
  const handleTitleClick = (idx: number) => {
    setExpandedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) {
        // User explicitly clicked to close this header -> keep it closed until clicked again
        next.delete(idx);
        manuallyClosedRef.current.add(idx);
      } else {
        // User clicked to open it -> remove from manually closed set so it stays open
        next.add(idx);
        manuallyClosedRef.current.delete(idx);
      }
      return next;
    });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full bg-background py-16 md:py-24 border-t border-white/5"
    >
      {/* Section Heading in Natural Document Flow */}
      <div className="px-6 md:px-12 pb-8 md:pb-12">
        <div className="w-full max-w-[1600px] mx-auto">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse will-change-[opacity]" />
            <span className="text-xs uppercase tracking-[0.3em] text-text-muted font-body font-medium">
              CAPABILITIES &amp; EXECUTION
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-text-primary tracking-tight">
            What we offer
          </h2>
        </div>
      </div>

      {/* Stacked Liquid Glass Service Panels in Natural Document Flow */}
      <div className="w-full flex flex-col gap-4 sm:gap-5">
        {services.map((service, idx) => {
          const isExpanded = expandedIndices.has(idx);

          return (
            <div
              key={service.id}
              data-service-index={idx}
              data-expanded={isExpanded ? 'true' : 'false'}
              className="service-panel w-full"
            >
              {/* Liquid Glass Service Header Container */}
              <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-12">
                <LiquidGlassServiceHeader
                  title={service.title}
                  index={idx}
                  totalServices={services.length}
                  isExpanded={isExpanded}
                  onClick={() => handleTitleClick(idx)}
                  innerRef={(el) => {
                    titleRefs.current[idx] = el;
                  }}
                />
              </div>

              {/* Progressive Expandable Content — Fluid CSS Grid Height Transition */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateRows: isExpanded ? '1fr' : '0fr',
                  transition: 'grid-template-rows 420ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <div className="overflow-hidden min-h-0">
                  <div
                    style={{
                      opacity: isExpanded ? 1 : 0,
                      transform: isExpanded ? 'translateY(0)' : 'translateY(12px)',
                      transition:
                        'opacity 320ms cubic-bezier(0.16, 1, 0.3, 1), transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
                      transitionDelay: isExpanded ? '50ms' : '0ms',
                    }}
                    className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-12 pt-3 pb-4"
                  >
                    <div className="rounded-2xl md:rounded-3xl border border-white/10 bg-[#0d0d12]/90 backdrop-blur-md p-6 sm:p-8 md:p-12 shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center">
                        {/* LEFT: Description + Bullets + Tags (Cols 1-6) */}
                        <div className="lg:col-span-6 flex flex-col justify-between">
                          <div>
                            <p className="text-base md:text-lg lg:text-xl text-text-secondary leading-relaxed mb-6 md:mb-8 font-body font-normal">
                              {service.description}
                            </p>

                            {/* Bullets with '↳' */}
                            <div className="flex flex-col gap-3 md:gap-3.5 mb-6 md:mb-8">
                              {service.bullets.map((bullet, bIdx) => (
                                <div key={bIdx} className="flex items-start gap-3">
                                  <span className="text-brand font-body font-medium text-base mt-0.5 select-none leading-none">
                                    ↳
                                  </span>
                                  <span className="text-sm md:text-base text-text-primary leading-relaxed font-body font-normal">
                                    {bullet}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Capabilities tags */}
                          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                            {service.capabilities.map((cap) => (
                              <span
                                key={cap}
                                className="text-xs uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-text-secondary font-body font-medium"
                              >
                                {cap}
                              </span>
                            ))}
                          </div>

                          {/* Trust line */}
                          {service.trustLine ? (
                            <p className="mt-5 pl-3.5 border-l-2 border-brand text-xs sm:text-sm text-white/80 font-body font-medium tracking-wide">
                              {service.trustLine}
                            </p>
                          ) : null}
                        </div>

                        {/* RIGHT: Service Campaign Visuals (Cols 7-12) */}
                        <div className="lg:col-span-6">
                          {service.visuals?.length ? (
                            <div className="grid grid-cols-2 gap-3 sm:gap-4">
                              {service.visuals.map((visual) => (
                                <div
                                  key={visual.src}
                                  className="group relative aspect-[4/4.8] sm:aspect-[3/4] rounded-xl md:rounded-2xl overflow-hidden border border-white/10 hover:border-brand/45 bg-black shadow-2xl transition-colors duration-300"
                                >
                                  {/* eslint-disable-next-line @next/next/no-img-element */}
                                  <img
                                    src={visual.src}
                                    alt={visual.alt}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                                    style={
                                      visual.objectPosition
                                        ? { objectPosition: visual.objectPosition }
                                        : undefined
                                    }
                                  />
                                  <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0"
                                    style={{
                                      background:
                                        'linear-gradient(to top, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.14) 42%, transparent 100%)',
                                    }}
                                  />
                                  <div className="pointer-events-none absolute bottom-2.5 sm:bottom-3.5 left-2.5 right-2.5 sm:left-4 sm:right-4 flex items-center justify-between gap-1.5 sm:gap-2">
                                    <span className="text-[8.5px] sm:text-[11px] font-body font-medium uppercase tracking-[0.09em] sm:tracking-[0.18em] text-white/95 truncate">
                                      {visual.label}
                                    </span>
                                    <span className="w-2 sm:w-3 h-[2px] bg-brand shrink-0" />
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
