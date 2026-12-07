'use client';

import { Suspense, useEffect, useRef, useState, useCallback, type RefObject } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, ExternalLink, Play, Maximize2, X } from 'lucide-react';
import { gsap, EASE, DURATION } from '@/app/lib/animations/gsapConfig';
import {
  type WorkVideoItem,
  getYouTubeId,
  FEATURED_ITEMS,
  LATEST_REELS,
  ALL_PLAYABLE_WORK_VIDEOS,
  findWorkVideoById,
} from '@/app/data/workVideos';

function HoverPreviewMedia({
  item,
  videoRef,
  isHovered,
}: {
  item: WorkVideoItem;
  videoRef: RefObject<HTMLVideoElement | null>;
  isHovered: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <>
      <video
        ref={videoRef}
        src={item.videoUrl}
        poster={item.posterImage}
        muted
        loop
        playsInline
        preload="none"
        onPlaying={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="absolute inset-0 w-full h-full object-cover transform-gpu"
        style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
      />
      {item.posterImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.posterImage}
          alt={item.title}
          loading="lazy"
          className={`pointer-events-none absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${
            isHovered && isPlaying ? 'opacity-0' : 'opacity-100'
          }`}
          style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
        />
      ) : null}
    </>
  );
}

function PlayParamSync({ onPlayRequest }: { onPlayRequest: (id: string) => void }) {
  const searchParams = useSearchParams();
  const playId = searchParams.get('play');

  useEffect(() => {
    if (playId) {
      onPlayRequest(playId);
    }
  }, [playId, onPlayRequest]);

  return null;
}

function EmptyVideoSlot({
  aspectRatio,
  cornerLabel,
  placeholderHint,
}: {
  aspectRatio: string;
  cornerLabel?: string;
  placeholderHint?: string;
}) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-sm border border-white/[0.08] group-hover:border-brand/40 transition-colors duration-300 bg-[#0d0d10]"
      style={{
        aspectRatio,
        background:
          'linear-gradient(155deg, rgba(255, 255, 255, 0.03) 0%, rgba(11, 11, 14, 0.98) 55%, rgba(200, 0, 0, 0.07) 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(200, 0, 0, 0.08) 0%, transparent 70%)',
        }}
      />
      {placeholderHint ? (
        <span className="pointer-events-none absolute bottom-3 left-3.5 text-[10px] font-body font-medium uppercase tracking-[0.22em] text-white/25 select-none">
          {placeholderHint}
        </span>
      ) : null}
      {cornerLabel ? (
        <span className="pointer-events-none absolute bottom-3 right-3.5 text-[10px] font-body font-medium uppercase tracking-[0.22em] text-white/20 select-none">
          {cornerLabel}
        </span>
      ) : null}
    </div>
  );
}

function FeaturedCard({
  item,
  aspectRatio,
  isLightboxOpen,
  onOpenLightbox,
}: {
  item: WorkVideoItem;
  aspectRatio: string;
  isLightboxOpen: boolean;
  onOpenLightbox: (item: WorkVideoItem) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [ytThumbUrl, setYtThumbUrl] = useState<string | null>(() => {
    const id = getYouTubeId(item.youtubeUrl);
    return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : null;
  });

  const ytId = getYouTubeId(item.youtubeUrl);
  const hasPlayableMedia = Boolean(item.videoUrl || ytId);

  useEffect(() => {
    if (isLightboxOpen && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [isLightboxOpen]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    const vid = videoRef.current;
    if (!vid || isLightboxOpen) return;
    vid.muted = true;
    vid.play().catch(() => {
      // Autoplay guard if browser blocks hover play before gesture
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const vid = videoRef.current;
    if (!vid) return;
    vid.pause();
  };

  return (
    <article className="work-animate group">
      {hasPlayableMedia ? (
        <div
          role="button"
          tabIndex={0}
          onClick={() => onOpenLightbox(item)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenLightbox(item);
            }
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          aria-label={`Play ${item.title} in theater view`}
          className="relative w-full overflow-hidden rounded-sm border border-white/[0.1] group-hover:border-brand/55 transition-colors duration-200 bg-[#0b0b0e] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          style={{ aspectRatio }}
        >
          {item.videoUrl ? (
            <HoverPreviewMedia item={item} videoRef={videoRef} isHovered={isHovered} />
          ) : ytId && ytThumbUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={ytThumbUrl}
              alt={item.title}
              onError={() => {
                if (!ytThumbUrl.includes('hqdefault')) {
                  setYtThumbUrl(`https://img.youtube.com/vi/${ytId}/hqdefault.jpg`);
                }
              }}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          ) : null}

          {/* Subtle bottom readability gradient (static layer) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(8,8,8,0.58) 0%, rgba(8,8,8,0.12) 32%, transparent 60%)',
            }}
          />

          {/* Bottom-left hover/expand pill (pure opacity transition — zero lag) */}
          <div className="pointer-events-none absolute bottom-3.5 left-3.5 z-10 flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[10px] font-body font-medium uppercase tracking-[0.18em] transition-opacity duration-200 ${
                isHovered
                  ? 'border-brand/70 bg-brand/90 text-white opacity-100'
                  : 'border-white/20 bg-black/75 text-white/90 opacity-85'
              }`}
            >
              {ytId ? (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  <span>{isHovered ? 'Click to Play' : 'YouTube · Film'}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3 h-3" />
                  <span>{isHovered ? 'Click to Expand' : 'Hover · Expand'}</span>
                </>
              )}
            </span>
          </div>

          {/* Index badge */}
          <span className="pointer-events-none absolute bottom-4 right-3.5 z-10 text-[10px] font-body font-medium uppercase tracking-[0.22em] text-white/45 select-none">
            {item.number}
          </span>
        </div>
      ) : (
        <EmptyVideoSlot
          aspectRatio={aspectRatio}
          cornerLabel={item.number}
          placeholderHint={item.id === 'youtubeFeature' ? 'YouTube Showcase Slot' : undefined}
        />
      )}

      <div className="mt-3.5 sm:mt-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-base sm:text-lg font-heading font-semibold text-white group-hover:text-brand-light transition-colors duration-200 tracking-tight">
            {item.title}
          </h3>
          <span className="hidden sm:inline-block shrink-0 text-[11px] uppercase tracking-[0.2em] text-text-muted font-body font-medium">
            {item.category}
          </span>
        </div>
        <p className="mt-1 text-sm sm:text-[15px] font-body font-normal text-text-secondary leading-relaxed max-w-2xl">
          {item.summary}
        </p>
      </div>
    </article>
  );
}

function LatestFeedRow({
  item,
  variant,
  isLightboxOpen,
  onOpenLightbox,
}: {
  item: WorkVideoItem;
  variant: 'sidebar' | 'strip';
  isLightboxOpen: boolean;
  onOpenLightbox: (item: WorkVideoItem) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isLightboxOpen && videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }
  }, [isLightboxOpen]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    const vid = videoRef.current;
    if (!vid || isLightboxOpen) return;
    vid.muted = true;
    vid.play().catch(() => {
      // Ignore autoplay guard before gesture
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    const vid = videoRef.current;
    if (!vid) return;
    vid.pause();
  };

  const mediaBox = item.videoUrl ? (
    <div
      className="relative w-full overflow-hidden rounded-sm border border-white/[0.1] group-hover:border-brand/60 transition-colors duration-200 bg-[#0d0d10]"
      style={{ aspectRatio: '4 / 5' }}
    >
      <HoverPreviewMedia item={item} videoRef={videoRef} isHovered={isHovered} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(8,8,8,0.55) 0%, transparent 55%)',
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
          isHovered ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="w-7 h-7 rounded-full bg-black/60 border border-white/25 flex items-center justify-center text-white">
          <Play className="w-3 h-3 fill-current ml-0.5" />
        </span>
      </div>
    </div>
  ) : (
    <EmptyVideoSlot aspectRatio="4 / 5" />
  );

  if (variant === 'strip') {
    return (
      <article
        role="button"
        tabIndex={0}
        onClick={() => onOpenLightbox(item)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenLightbox(item);
          }
        }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={`Play ${item.title} in theater view`}
        className="group shrink-0 w-[200px] sm:w-[230px] snap-start cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
      >
        {mediaBox}
        <div className="mt-3">
          <span className="block text-[10px] uppercase tracking-[0.22em] text-brand-light/90 font-body font-medium mb-1">
            {item.tag}
          </span>
          <p className="text-sm font-body font-normal text-white/90 group-hover:text-white leading-snug line-clamp-2 transition-colors duration-200">
            {item.title}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onOpenLightbox(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenLightbox(item);
        }
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={`Play ${item.title} in theater view`}
      className="group flex items-start gap-3.5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-sm"
    >
      <div className="w-[76px] xl:w-[86px] shrink-0">{mediaBox}</div>
      <div className="flex-1 min-w-0 pt-0.5">
        <span className="block text-[10px] uppercase tracking-[0.2em] text-brand-light/90 font-body font-medium mb-1">
          {item.tag}
        </span>
        <p className="text-xs xl:text-[13px] font-body font-medium text-white/90 group-hover:text-brand-light leading-snug transition-colors duration-200 line-clamp-2">
          {item.title}
        </p>
        <p className="mt-0.5 text-[11px] font-body text-text-muted truncate">{item.client}</p>
      </div>
    </article>
  );
}

function CinemaLightbox({
  project,
  onClose,
  onSelectProject,
}: {
  project: WorkVideoItem;
  onClose: () => void;
  onSelectProject: (item: WorkVideoItem) => void;
}) {
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const ytId = getYouTubeId(project.youtubeUrl);
  const currentIdx = ALL_PLAYABLE_WORK_VIDEOS.findIndex((p) => p.id === project.id);
  const hasMultiple = ALL_PLAYABLE_WORK_VIDEOS.length > 1 && currentIdx !== -1;

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    const prevIdx =
      (currentIdx - 1 + ALL_PLAYABLE_WORK_VIDEOS.length) % ALL_PLAYABLE_WORK_VIDEOS.length;
    onSelectProject(ALL_PLAYABLE_WORK_VIDEOS[prevIdx]);
  }, [currentIdx, hasMultiple, onSelectProject]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    const nextIdx = (currentIdx + 1) % ALL_PLAYABLE_WORK_VIDEOS.length;
    onSelectProject(ALL_PLAYABLE_WORK_VIDEOS[nextIdx]);
  }, [currentIdx, hasMultiple, onSelectProject]);

  // Ensure automatic playback even on deep-linked arrival without prior gesture
  useEffect(() => {
    const vid = modalVideoRef.current;
    if (!vid) return;
    vid.muted = false;
    vid.play().catch(() => {
      vid.muted = true;
      vid.play().catch(() => {
        // Controls remain interactive if browser blocks all autoplay
      });
    });
  }, [project.id]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const lenis = (
      window as unknown as { __lenis?: { stop?: () => void; start?: () => void } }
    ).__lenis;
    lenis?.stop?.();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start?.();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, goPrev, goNext]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Cinema Player`}
      onClick={onClose}
      className="fixed inset-0 z-[10001] bg-black/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 md:p-10"
    >
      {/* Top Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[1400px] mx-auto flex items-center justify-between gap-4 pb-3 border-b border-white/10"
      >
        <div className="min-w-0">
          <span className="block text-[10px] sm:text-xs uppercase tracking-[0.28em] text-brand-light font-body font-medium">
            {project.number} {'//'} {project.category}
          </span>
          <h3 className="text-base sm:text-xl font-heading font-semibold text-white truncate">
            {project.title}
          </h3>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {ytId && project.youtubeUrl ? (
            <a
              href={project.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-brand hover:border-brand text-xs font-body font-medium uppercase tracking-wider text-white transition-colors duration-200"
            >
              <span>YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          ) : null}

          {hasMultiple ? (
            <div className="hidden sm:flex items-center gap-1.5 mr-1">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project video"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-brand hover:border-brand text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project video"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-brand hover:border-brand text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ) : null}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close cinema view"
            className="w-10 h-10 rounded-full border border-white/20 bg-white/10 hover:bg-brand hover:border-brand text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Theater Player */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex-1 flex items-center justify-center min-h-0 py-4 md:py-6"
      >
        <div
          className={`relative rounded-sm overflow-hidden border border-white/15 bg-black shadow-2xl ${
            project.isVertical
              ? 'h-full max-h-[76vh] aspect-[9/16]'
              : 'w-full max-w-5xl max-h-[76vh] aspect-video'
          }`}
        >
          {ytId ? (
            <iframe
              key={ytId}
              src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`}
              title={project.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : project.videoUrl ? (
            <video
              ref={modalVideoRef}
              key={project.id}
              src={project.videoUrl}
              poster={project.posterImage}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          ) : null}
        </div>
      </div>

      {/* Bottom Summary & Client Meta */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[1400px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-white/10 text-xs sm:text-sm"
      >
        <p className="text-text-secondary font-body max-w-2xl">{project.summary}</p>
        <span className="text-text-muted font-body uppercase tracking-[0.2em] text-[11px] shrink-0">
          Client: <strong className="text-white font-medium">{project.client}</strong>
        </span>
      </div>
    </div>
  );
}

export default function WorkGrid() {
  const router = useRouter();
  const gridRef = useRef<HTMLDivElement>(null);
  const [showAllLatest, setShowAllLatest] = useState(false);
  const [activeLightbox, setActiveLightbox] = useState<WorkVideoItem | null>(null);
  const lastPlayParamRef = useRef<string | null>(null);

  const visibleLatest = showAllLatest ? LATEST_REELS : LATEST_REELS.slice(0, 6);

  const handlePlayRequest = useCallback((playId: string) => {
    if (lastPlayParamRef.current === playId) return;
    const match = findWorkVideoById(playId);
    if (match) {
      lastPlayParamRef.current = playId;
      setActiveLightbox(match);
    }
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setActiveLightbox(null);
    if (lastPlayParamRef.current) {
      lastPlayParamRef.current = null;
      router.replace('/work', { scroll: false });
    }
  }, [router]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const ctx = gsap.context(() => {
      const blocks = grid.querySelectorAll('.work-row');

      blocks.forEach((block) => {
        gsap.fromTo(
          block.querySelectorAll('.work-animate'),
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: DURATION.normal,
            stagger: 0.1,
            ease: EASE.smooth,
            scrollTrigger: {
              trigger: block,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, grid);

    return () => ctx.revert();
  }, []);

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      const lenis = (
        window as unknown as {
          __lenis?: { scrollTo: (target: string, opts?: { duration?: number }) => void };
        }
      ).__lenis;
      if (lenis) {
        lenis.scrollTo('#contact', { duration: 1.4 });
      } else {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <Suspense fallback={null}>
        <PlayParamSync onPlayRequest={handlePlayRequest} />
      </Suspense>

      <div
        ref={gridRef}
        className="w-full max-w-[1640px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 xl:gap-14 items-start"
      >
        {/* LEFT COLUMN (~75%): Featured Asymmetric Editorial Frames (Horizontals + 2 Vertical Features) */}
        <div className="lg:col-span-9 min-w-0">
          <div className="mb-6 pb-3 border-b border-white/[0.08] flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-heading font-semibold tracking-wide text-white">
              Featured
            </h2>
            <span className="text-[11px] uppercase tracking-[0.25em] text-text-muted font-body font-medium">
              Selected Films &amp; Campaigns
            </span>
          </div>

          <div className="flex flex-col gap-20 md:gap-24">
            {/* Row 1: 4K Flagship Brand Film (16:9 Horizontal) */}
            <div className="work-row">
              <FeaturedCard
                item={FEATURED_ITEMS.limelight}
                aspectRatio="16 / 9"
                isLightboxOpen={Boolean(activeLightbox)}
                onOpenLightbox={setActiveLightbox}
              />
            </div>

            {/* Row 2: 60 / 40 asymmetric split — Live Concert Horizontal + Match Day Vertical #1 */}
            <div className="work-row grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-start">
              <div className="md:col-span-7">
                <FeaturedCard
                  item={FEATURED_ITEMS.concert}
                  aspectRatio="16 / 9"
                  isLightboxOpen={Boolean(activeLightbox)}
                  onOpenLightbox={setActiveLightbox}
                />
              </div>
              <div className="md:col-span-5">
                <FeaturedCard
                  item={FEATURED_ITEMS.matchday}
                  aspectRatio="4 / 5"
                  isLightboxOpen={Boolean(activeLightbox)}
                  onOpenLightbox={setActiveLightbox}
                />
              </div>
            </div>

            {/* Row 3: Automotive Campaign Film (16:9 Horizontal) */}
            <div className="work-row">
              <FeaturedCard
                item={FEATURED_ITEMS.citroen}
                aspectRatio="16 / 9"
                isLightboxOpen={Boolean(activeLightbox)}
                onOpenLightbox={setActiveLightbox}
              />
            </div>

            {/* Row 4: Inverted 40 / 60 asymmetric split — Vader Pro 4K Vertical #2 + Viaa Showroom Horizontal */}
            <div className="work-row grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-start">
              <div className="md:col-span-5">
                <FeaturedCard
                  item={FEATURED_ITEMS.vaderAditya}
                  aspectRatio="4 / 5"
                  isLightboxOpen={Boolean(activeLightbox)}
                  onOpenLightbox={setActiveLightbox}
                />
              </div>
              <div className="md:col-span-7">
                <FeaturedCard
                  item={FEATURED_ITEMS.viaaShowroom}
                  aspectRatio="16 / 9"
                  isLightboxOpen={Boolean(activeLightbox)}
                  onOpenLightbox={setActiveLightbox}
                />
              </div>
            </div>

            {/* Row 5: Typographic editorial break */}
            <div className="work-row work-animate py-2 md:py-6 max-w-4xl">
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.5rem] leading-[1.2] tracking-[-0.02em]">
                <span className="font-heading font-semibold text-text-muted">Bigflex</span>{' '}
                <span className="font-body font-normal text-white">
                  Understanding fitness audiences end to end, turning a launch campaign into their
                  biggest month yet.
                </span>
              </p>
              <a
                href="#contact"
                onClick={scrollToContact}
                className="group mt-5 inline-flex items-center gap-2 text-xs sm:text-sm font-body font-medium uppercase tracking-[0.2em] text-brand-light hover:text-white transition-colors duration-200"
              >
                <span>Start a project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            {/* Row 6: Documentary Brand Film (16:9 Horizontal) */}
            <div className="work-row">
              <FeaturedCard
                item={FEATURED_ITEMS.arham}
                aspectRatio="16 / 9"
                isLightboxOpen={Boolean(activeLightbox)}
                onOpenLightbox={setActiveLightbox}
              />
            </div>

            {/* Row 7: Dual 50 / 50 Horizontal Feature Pair — Reserve + Multipolitan */}
            <div className="work-row grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-start">
              <div className="md:col-span-6">
                <FeaturedCard
                  item={FEATURED_ITEMS.reserve}
                  aspectRatio="16 / 9"
                  isLightboxOpen={Boolean(activeLightbox)}
                  onOpenLightbox={setActiveLightbox}
                />
              </div>
              <div className="md:col-span-6">
                <FeaturedCard
                  item={FEATURED_ITEMS.multipolitan}
                  aspectRatio="16 / 9"
                  isLightboxOpen={Boolean(activeLightbox)}
                  onOpenLightbox={setActiveLightbox}
                />
              </div>
            </div>

            {/* Row 8: Full-Length Feature Documentary (16:9 Horizontal) */}
            <div className="work-row">
              <FeaturedCard
                item={FEATURED_ITEMS.jarFeature}
                aspectRatio="16 / 9"
                isLightboxOpen={Boolean(activeLightbox)}
                onOpenLightbox={setActiveLightbox}
              />
            </div>

            {/* Row 9: Closing full-width 16:9 YouTube Feature Slot */}
            <div className="work-row">
              <FeaturedCard
                item={FEATURED_ITEMS.youtubeFeature}
                aspectRatio="16 / 9"
                isLightboxOpen={Boolean(activeLightbox)}
                onOpenLightbox={setActiveLightbox}
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (~25%): Sticky Latest Vertical Reels Feed */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 min-w-0">
          <div className="mb-4 pb-2.5 border-b border-white/[0.08] flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-heading font-semibold tracking-wide text-white">
              Latest
            </h2>
            <span className="w-1.5 h-1.5 rounded-full bg-brand" aria-hidden="true" />
          </div>

          {/* Desktop vertical feed */}
          <div
            data-lenis-prevent={showAllLatest ? true : undefined}
            className={`hidden lg:flex flex-col gap-3.5 xl:gap-4 ${
              showAllLatest ? 'lg:max-h-[calc(100vh-12.5rem)] lg:overflow-y-auto pr-1.5' : ''
            }`}
          >
            {visibleLatest.map((item) => (
              <LatestFeedRow
                key={item.id}
                item={item}
                variant="sidebar"
                isLightboxOpen={Boolean(activeLightbox)}
                onOpenLightbox={setActiveLightbox}
              />
            ))}
          </div>

          {/* Mobile / Tablet horizontal scroll row */}
          <div className="flex lg:hidden gap-4 overflow-x-auto pb-3 snap-x">
            {LATEST_REELS.map((item) => (
              <LatestFeedRow
                key={item.id}
                item={item}
                variant="strip"
                isLightboxOpen={Boolean(activeLightbox)}
                onOpenLightbox={setActiveLightbox}
              />
            ))}
          </div>

          {/* View More toggle */}
          {LATEST_REELS.length > 6 ? (
            <button
              type="button"
              onClick={() => setShowAllLatest((prev) => !prev)}
              className="hidden lg:flex mt-4 w-full py-2.5 px-4 rounded-sm border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-brand/50 items-center justify-center text-xs uppercase tracking-[0.2em] text-white/85 font-body font-medium transition-colors duration-200 cursor-pointer"
            >
              {showAllLatest ? 'Show Less' : `View All ${LATEST_REELS.length} Reels`}
            </button>
          ) : null}
        </aside>
      </div>

      {/* Bigger-Picture Cinema Lightbox Modal */}
      {activeLightbox ? (
        <CinemaLightbox
          project={activeLightbox}
          onClose={handleCloseLightbox}
          onSelectProject={setActiveLightbox}
        />
      ) : null}
    </>
  );
}
