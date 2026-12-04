'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, Play, Maximize2, X } from 'lucide-react';
import { gsap, EASE, DURATION } from '@/app/lib/animations/gsapConfig';

interface FeaturedProjectItem {
  id: string;
  number: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  videoUrl?: string;
  posterImage?: string;
  objectPosition?: string;
  isVertical?: boolean;
  youtubeUrl?: string;
}

interface LatestVideoSlot {
  id: string;
  tag: string;
  headline: string;
  videoUrl?: string;
}

function getYouTubeId(url?: string): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
}

const FEATURED_ITEMS: Record<string, FeaturedProjectItem> = {
  limelight: {
    id: 'limelight',
    number: '01',
    title: 'Mangalsutra — Limelight',
    client: 'Limelight Lab Grown Diamonds',
    category: 'Video Production',
    summary:
      'Cinema-grade 4K brand film spotlighting modern heirloom craftsmanship and intimate storytelling.',
    videoUrl: '/videos/projects/mangalsutra-limelight.mp4',
    posterImage: '/images/projects/mangalsutra-limelight.jpg',
  },
  concert: {
    id: 'concert',
    number: '02',
    title: 'Purva Mantri — Live In Concert',
    client: 'Purva Mantri',
    category: 'Event Coverage',
    summary:
      'Multi-camera live stage production capturing electrifying performance, crowd energy and lighting.',
    videoUrl: '/videos/projects/edit-reel.mp4',
    posterImage: '/images/projects/edit-reel.jpg',
  },
  matchday: {
    id: 'matchday',
    number: '03',
    title: 'Match Day 3 — World Pickleball League',
    client: 'Mumbai Pickle Power',
    category: 'Sports & Reels',
    summary:
      'Fast-turnaround courtside vertical reel capturing peak match-day intensity for social feeds.',
    videoUrl: '/videos/projects/match-day-3.mp4',
    posterImage: '/images/projects/match-day-3.jpg',
    objectPosition: '50% 18%',
    isVertical: true,
  },
  arham: {
    id: 'arham',
    number: '04',
    title: 'Arham Always Care — Parasdham',
    client: 'Parasdham',
    category: 'Brand Campaign',
    summary:
      'Aerial architectural unveiling and purpose-driven brand storytelling produced end to end.',
    videoUrl: '/videos/projects/arham-always-care.mp4',
    posterImage: '/images/projects/arham-always-care.jpg',
  },
  showroom: {
    id: 'showroom',
    number: '05',
    title: 'Curated Design & Lighting — Showroom Tour',
    client: 'Commercial Production',
    category: 'Brand Film',
    summary:
      'Steadycam architectural walkthrough showcasing bespoke lighting, sculptural decor and gallery retail spaces.',
    videoUrl: '/videos/hero-reel.mp4',
    posterImage: '/images/projects/hero-reel.jpg',
  },
  motion: {
    id: 'motion',
    number: '06',
    title: 'Motion & Post-Production Series',
    client: 'Upcoming Release',
    category: 'Post-Production',
    summary:
      'Colour grading, sound design and rhythmic motion graphics built natively for modern screens.',
  },
  socialIdentity: {
    id: 'socialIdentity',
    number: '07',
    title: 'Vader Pro Digital Identity',
    client: 'Vader Pro',
    category: 'Social Media Marketing',
    summary:
      'End-to-end visual identity, scripting and monthly short-form output shaped around the brand.',
  },
  youtubeFeature: {
    id: 'youtubeFeature',
    number: '08',
    title: 'Featured YouTube Film',
    client: 'YouTube Showcase',
    category: 'YouTube Feature',
    summary:
      'Full-length film showcase — thumbnail preview on hover, instant theater playback or YouTube launch on click.',
    youtubeUrl: '',
  },
};

const PLAYABLE_ORDER: FeaturedProjectItem[] = [
  FEATURED_ITEMS.limelight,
  FEATURED_ITEMS.concert,
  FEATURED_ITEMS.matchday,
  FEATURED_ITEMS.arham,
  FEATURED_ITEMS.showroom,
  FEATURED_ITEMS.youtubeFeature,
].filter((item) => Boolean(item.videoUrl || getYouTubeId(item.youtubeUrl)));

// Kept intentionally empty per instruction: videos belong strictly in Featured for now
const LATEST_REELS: LatestVideoSlot[] = [
  {
    id: 'latest-01',
    tag: 'EVENT',
    headline: 'HYROX race-day live recap cut and delivered within 24 hours',
  },
  {
    id: 'latest-02',
    tag: 'SOCIAL',
    headline: 'How Ultrafitness Gym turned daily Reels into steady member leads',
  },
  {
    id: 'latest-03',
    tag: 'CREATOR',
    headline: 'Ishmeet Singh × brand collaboration launch across Instagram & YouTube',
  },
  {
    id: 'latest-04',
    tag: 'ADS',
    headline: 'Boosting top organic Reels into Meta & YouTube acquisition funnels',
  },
  {
    id: 'latest-05',
    tag: 'SHOOT',
    headline: 'Behind the lens on our multi-camera commercial studio production',
  },
  {
    id: 'latest-06',
    tag: 'IDENTITY',
    headline: 'Building Vader Pro from ground-zero social presence to category voice',
  },
  {
    id: 'latest-07',
    tag: 'CAMPAIGN',
    headline: 'Bigflex launch month campaign: concept to final cut end to end',
  },
];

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
  item: FeaturedProjectItem;
  aspectRatio: string;
  isLightboxOpen: boolean;
  onOpenLightbox: (item: FeaturedProjectItem) => void;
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
            <video
              ref={videoRef}
              src={item.videoUrl}
              poster={item.posterImage}
              muted
              loop
              playsInline
              preload="metadata"
              className="absolute inset-0 w-full h-full object-cover transform-gpu"
              style={item.objectPosition ? { objectPosition: item.objectPosition } : undefined}
            />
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
                  <span>Watch YouTube</span>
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
}: {
  item: LatestVideoSlot;
  variant: 'sidebar' | 'strip';
}) {
  if (variant === 'strip') {
    return (
      <article className="group shrink-0 w-[220px] sm:w-[250px] snap-start">
        <EmptyVideoSlot aspectRatio="4 / 5" />
        <div className="mt-3">
          <span className="block text-[10px] uppercase tracking-[0.22em] text-brand-light/90 font-body font-medium mb-1">
            {item.tag}
          </span>
          <p className="text-sm font-body font-normal text-white/90 leading-snug">
            {item.headline}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex items-start gap-3">
      <div className="w-[76px] xl:w-[84px] shrink-0">
        <EmptyVideoSlot aspectRatio="4 / 5" />
      </div>
      <div className="flex-1 min-w-0 pt-0.5">
        <span className="block text-[10px] uppercase tracking-[0.2em] text-brand-light/90 font-body font-medium mb-1">
          {item.tag}
        </span>
        <p className="text-xs xl:text-[13px] font-body font-normal text-white/85 group-hover:text-white leading-snug transition-colors duration-200 line-clamp-3">
          {item.headline}
        </p>
      </div>
    </article>
  );
}

function CinemaLightbox({
  project,
  onClose,
  onSelectProject,
}: {
  project: FeaturedProjectItem;
  onClose: () => void;
  onSelectProject: (item: FeaturedProjectItem) => void;
}) {
  const ytId = getYouTubeId(project.youtubeUrl);
  const currentIdx = PLAYABLE_ORDER.findIndex((p) => p.id === project.id);
  const hasMultiple = PLAYABLE_ORDER.length > 1 && currentIdx !== -1;

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    const prevIdx = (currentIdx - 1 + PLAYABLE_ORDER.length) % PLAYABLE_ORDER.length;
    onSelectProject(PLAYABLE_ORDER[prevIdx]);
  }, [currentIdx, hasMultiple, onSelectProject]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    const nextIdx = (currentIdx + 1) % PLAYABLE_ORDER.length;
    onSelectProject(PLAYABLE_ORDER[nextIdx]);
  }, [currentIdx, hasMultiple, onSelectProject]);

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
  const gridRef = useRef<HTMLDivElement>(null);
  const [showAllLatest, setShowAllLatest] = useState(false);
  const [activeLightbox, setActiveLightbox] = useState<FeaturedProjectItem | null>(null);

  const visibleLatest = showAllLatest ? LATEST_REELS : LATEST_REELS.slice(0, 5);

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
      <div
        ref={gridRef}
        className="w-full max-w-[1640px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 xl:gap-14 items-start"
      >
        {/* LEFT COLUMN (~75%): Featured Asymmetric Editorial Frames */}
        <div className="lg:col-span-9 min-w-0">
          <div className="mb-6 pb-3 border-b border-white/[0.08] flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-heading font-semibold tracking-wide text-white">
              Featured
            </h2>
            <span className="text-[11px] uppercase tracking-[0.25em] text-text-muted font-body font-medium">
              Selected Reels &amp; Campaigns
            </span>
          </div>

          <div className="flex flex-col gap-20 md:gap-28">
            {/* Row 1: 4K Flagship Brand Film (16:9) */}
            <div className="work-row">
              <FeaturedCard
                item={FEATURED_ITEMS.limelight}
                aspectRatio="16 / 9"
                isLightboxOpen={Boolean(activeLightbox)}
                onOpenLightbox={setActiveLightbox}
              />
            </div>

            {/* Row 2: Staggered 60 / 40 asymmetric pair — Live Concert (16:9) + Vertical Sports Reel (4:5) */}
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

            {/* Row 3: Architectural Campaign Film (16:9) */}
            <div className="work-row">
              <FeaturedCard
                item={FEATURED_ITEMS.arham}
                aspectRatio="16 / 9"
                isLightboxOpen={Boolean(activeLightbox)}
                onOpenLightbox={setActiveLightbox}
              />
            </div>

            {/* Row 4: Typographic editorial break */}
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

            {/* Row 5: Architectural & Luxury Retail Walkthrough (16:9 — formerly hero reel) */}
            <div className="work-row">
              <FeaturedCard
                item={FEATURED_ITEMS.showroom}
                aspectRatio="16 / 9"
                isLightboxOpen={Boolean(activeLightbox)}
                onOpenLightbox={setActiveLightbox}
              />
            </div>

            {/* Row 6: Inverted 40 / 60 asymmetric pair (empty upcoming video slots) */}
            <div className="work-row grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 items-start">
              <div className="md:col-span-5">
                <FeaturedCard
                  item={FEATURED_ITEMS.motion}
                  aspectRatio="1 / 1"
                  isLightboxOpen={Boolean(activeLightbox)}
                  onOpenLightbox={setActiveLightbox}
                />
              </div>
              <div className="md:col-span-7">
                <FeaturedCard
                  item={FEATURED_ITEMS.socialIdentity}
                  aspectRatio="4 / 5"
                  isLightboxOpen={Boolean(activeLightbox)}
                  onOpenLightbox={setActiveLightbox}
                />
              </div>
            </div>

            {/* Row 6: Closing full-width 16:9 YouTube Feature Slot */}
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

        {/* RIGHT COLUMN (~25%): Sticky Latest Vertical Video Feed (Kept Empty for Now) */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 min-w-0">
          <div className="mb-4 pb-2.5 border-b border-white/[0.08] flex items-center justify-between">
            <h2 className="text-sm sm:text-base font-heading font-semibold tracking-wide text-white">
              Latest
            </h2>
            <span className="w-1.5 h-1.5 rounded-full bg-brand" aria-hidden="true" />
          </div>

          {/* Desktop vertical feed */}
          <div className="hidden lg:flex flex-col gap-3.5 xl:gap-4">
            {visibleLatest.map((item) => (
              <LatestFeedRow key={item.id} item={item} variant="sidebar" />
            ))}
          </div>

          {/* Mobile / Tablet horizontal scroll row */}
          <div className="flex lg:hidden gap-4 overflow-x-auto pb-3 snap-x">
            {LATEST_REELS.map((item) => (
              <LatestFeedRow key={item.id} item={item} variant="strip" />
            ))}
          </div>

          {/* View More toggle */}
          <button
            type="button"
            onClick={() => setShowAllLatest((prev) => !prev)}
            className="hidden lg:flex mt-4 w-full py-2.5 px-4 rounded-sm border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-brand/50 items-center justify-center text-xs uppercase tracking-[0.2em] text-white/85 font-body font-medium transition-colors duration-200 cursor-pointer"
          >
            {showAllLatest ? 'Show Less' : 'View More'}
          </button>
        </aside>
      </div>

      {/* Bigger-Picture Cinema Lightbox Modal */}
      {activeLightbox ? (
        <CinemaLightbox
          project={activeLightbox}
          onClose={() => setActiveLightbox(null)}
          onSelectProject={setActiveLightbox}
        />
      ) : null}
    </>
  );
}
