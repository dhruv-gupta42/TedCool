'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Play, Volume2, VolumeX } from 'lucide-react';
import { SELECTED_WORK_SHORTS, type WorkVideoItem } from '@/app/data/workVideos';
import { gsap, ScrollTrigger } from '@/app/lib/animations/gsapConfig';

interface ShortItem {
  id: string;
  indexLabel: string;
  title: string;
  client: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
  objectPosition?: string;
}

function buildShorts(): ShortItem[] {
  return SELECTED_WORK_SHORTS.map((item: WorkVideoItem, index: number) => ({
    id: item.id,
    indexLabel: String(index + 1).padStart(2, '0'),
    title: item.title,
    client: item.client,
    category: item.category,
    thumbnail: item.posterImage || '',
    videoUrl: item.videoUrl || '',
    objectPosition: item.objectPosition,
  }));
}

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrollCountRef = useRef<HTMLSpanElement>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const shorts = buildShorts();

  useEffect(() => {
    const section = sectionRef.current;
    const container = containerRef.current;
    const track = trackRef.current;
    if (!section || !container || !track) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const computeDistance = () => Math.max(0, track.scrollWidth - container.clientWidth);

      const tween = gsap.to(track, {
        x: () => -computeDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(computeDistance(), 1200)}`,
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress})`;
            }
            if (scrollCountRef.current) {
              const idx = Math.min(shorts.length, Math.max(1, Math.round(self.progress * (shorts.length - 1)) + 1));
              scrollCountRef.current.textContent = String(idx).padStart(2, '0');
            }
          },
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    }, section);

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      ctx.revert();
    };
  }, [shorts.length]);

  return (
    <section
      ref={sectionRef}
      id="selected-work"
      className="relative bg-transparent h-[100svh] min-h-[600px] w-full overflow-hidden flex flex-col justify-between py-10 md:py-14"
    >
      {/* Section header */}
      <div className="w-full px-6 md:px-12 lg:px-16 shrink-0">
        <div className="w-full max-w-[1700px] mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
              <span
                id="selected-work-subtitle"
                className="text-xs uppercase tracking-[0.3em] font-body font-medium"
                style={{ color: '#737373' }}
              >
                Vertical Reels · Hover to Preview · Click to Watch
              </span>
            </div>
            <h2
              id="selected-work-title"
              className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold tracking-tight"
              style={{ color: '#0a0a0a' }}
            >
              SELECTED WORK
            </h2>
          </div>

          <Link
            id="selected-work-link"
            href="/work"
            className="group flex items-center gap-2 text-xs md:text-sm font-body font-medium uppercase tracking-[0.2em] hover:text-brand transition-colors duration-300"
            style={{ color: '#0a0a0a' }}
          >
            <span>View All Work</span>
            <ArrowUpRight className="w-4 h-4 text-brand group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Single-line Horizontal Scroll Track of Vertical Shorts Cards */}
      <div
        ref={containerRef}
        className="w-full overflow-hidden flex-1 flex items-center my-4"
      >
        <div
          ref={trackRef}
          className="flex flex-nowrap items-center gap-5 md:gap-7 pl-6 md:pl-12 lg:pl-16 pr-6 md:pr-12 lg:pr-16 will-change-transform"
        >
          {shorts.map((short) => (
            <ShortCard
              key={short.id}
              short={short}
              isActive={activeId === short.id}
              onActivate={() => setActiveId(short.id)}
              onDeactivate={() => setActiveId((prev) => (prev === short.id ? null : prev))}
            />
          ))}
        </div>
      </div>

      {/* Bottom Scroll Progress Indicator */}
      <div className="w-full px-6 md:px-12 lg:px-16 shrink-0">
        <div className="w-full max-w-[1700px] mx-auto flex items-center justify-between gap-6">
          <div className="flex-1 h-[2px] bg-white/15 rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-brand origin-left"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>
          <span className="text-xs font-body font-medium tracking-[0.2em] text-white/60 tabular-nums shrink-0">
            <span ref={scrollCountRef} className="text-white">01</span> / {String(shorts.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
}

function ShortCard({
  short,
  isActive,
  onActivate,
  onDeactivate,
}: {
  short: ShortItem;
  isActive: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !short.videoUrl) return;

    if (isActive) {
      video.play().catch(() => {
        // Ignore browser autoplay interruptions when cursor exits rapidly
      });
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [isActive, short.videoUrl]);

  const handleDeactivate = () => {
    setIsPlaying(false);
    setProgress(0);
    onDeactivate();
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress((video.currentTime / video.duration) * 100);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  return (
    <article
      className="group relative h-[54svh] md:h-[60svh] min-h-[320px] max-h-[520px] aspect-[9/16] shrink-0 rounded-2xl overflow-hidden bg-[#121212] ring-1 ring-white/10 hover:ring-brand/70 shadow-[0_18px_45px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1.5 select-none"
      onMouseEnter={onActivate}
      onMouseLeave={handleDeactivate}
    >
      <Link
        href={`/work?play=${short.id}`}
        aria-label={`Watch ${short.title} by ${short.client} on the Work page`}
        onFocus={onActivate}
        onBlur={handleDeactivate}
        className="block relative w-full h-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      >
        {/* Hover-to-play vertical video layer */}
        {short.videoUrl ? (
          <video
            ref={videoRef}
            src={short.videoUrl}
            poster={short.thumbnail}
            playsInline
            muted={isMuted}
            loop
            preload="none"
            onPlaying={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={handleTimeUpdate}
            className="absolute inset-0 w-full h-full object-cover"
            style={short.objectPosition ? { objectPosition: short.objectPosition } : undefined}
          />
        ) : null}

        {/* Thumbnail picture layer — stays visible until the hovered video frame starts playing */}
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            isActive && isPlaying ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          {short.thumbnail ? (
            <Image
              src={short.thumbnail}
              alt={`${short.title} thumbnail`}
              fill
              sizes="(max-width: 768px) 60vw, 320px"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              style={short.objectPosition ? { objectPosition: short.objectPosition } : undefined}
            />
          ) : null}
        </div>

        {/* Subtle bottom gradient scrim for text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.88) 100%)',
          }}
        />

        {/* Center Play Indicator (visible on thumbnail before video plays) */}
        <div
          className={`absolute inset-0 z-10 flex items-center justify-center pointer-events-none transition-all duration-300 ${
            isActive && isPlaying ? 'opacity-0 scale-90' : 'opacity-100 scale-100'
          }`}
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/45 backdrop-blur-md border border-white/25 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand/90 group-hover:border-brand">
            <Play className="w-5 h-5 text-white fill-white ml-0.5" />
          </div>
        </div>

        {/* Hover action pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 left-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/70 border border-white/15 text-[10px] font-body font-medium uppercase tracking-[0.16em] text-white/95">
            <span>Open &amp; Play</span>
            <ArrowUpRight className="w-3 h-3 text-brand-light" />
          </span>
        </div>

        {/* Clean Bottom Title & Client */}
        <div className="absolute bottom-0 left-0 right-0 z-10 p-4 pointer-events-none">
          <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-body font-medium uppercase tracking-[0.14em] text-white/70 mb-1">
            <span className="text-brand font-semibold">{short.indexLabel}</span>
            <span className="truncate">{short.client}</span>
          </div>
          <h3 className="text-sm sm:text-base lg:text-lg font-heading font-semibold text-white leading-tight line-clamp-2">
            {short.title}
          </h3>
          <p className="mt-1 text-[11px] font-body text-white/60 truncate">{short.category}</p>
        </div>

        {/* Bottom Video Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/15 z-20 pointer-events-none">
          <div
            className="h-full bg-brand transition-[width] duration-150 ease-linear"
            style={{ width: `${isActive && isPlaying ? progress : 0}%` }}
          />
        </div>
      </Link>

      {/* Mute/Unmute toggle shown while hovering & playing (sibling of Link so HTML stays valid) */}
      {isActive && isPlaying ? (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          className="absolute top-3 right-3 z-30 w-8 h-8 rounded-full bg-black/65 hover:bg-brand backdrop-blur-md border border-white/15 flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      ) : null}
    </article>
  );
}
