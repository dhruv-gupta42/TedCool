'use client'

import * as React from 'react'
import { motion, useReducedMotion, type Variants } from 'framer-motion'
import { gsap, ScrollTrigger } from '@/app/lib/animations/gsapConfig'
import { cn } from '@/lib/utils'
import { Cta, type CtaProps } from '@/components/ui/hero-10-utils/cta'
import { WhatsAppIcon } from '@/app/components/common/SocialIcons'
import { Mail, ArrowUpRight } from 'lucide-react'

// Built-in text balancer for clean line wraps
function Balancer({ children }: { children: React.ReactNode }) {
  return <span className="inline-block [text-wrap:balance]">{children}</span>
}

export interface FanMediaItem {
  image?: string
  video?: string
  poster?: string
  alt?: string
}

export interface Hero10Props {
  title?: string
  headline?: React.ReactNode
  titleLine2Prefix?: string
  titleHighlight?: string
  description?: string
  socialProof?: string
  images: string[]
  imageAlts?: string[]
  videos?: (string | undefined)[]
  media?: FanMediaItem[]
  animation?: 'none' | 'subtle'
  primaryCTA: CtaProps
  secondaryCTA?: CtaProps
  ctaMode?: 'pills' | 'icons'
  variant?: 'standard' | 'compact'
  className?: string
}

export type FanCardContactProps = Hero10Props

const variantStyles = {
  standard: {
    section: 'py-20 sm:py-28',
    title: 'text-3xl sm:text-5xl md:text-6xl font-qurova font-bold uppercase tracking-tight',
    description: 'max-w-xl text-base sm:text-lg leading-relaxed font-qurova font-normal text-text-secondary',
    header: 'gap-5',
    content: 'gap-8 sm:gap-10',
    fan: 'max-w-6xl',
    fanCard: 'aspect-4/5',
  },
  compact: {
    section: 'py-14 sm:py-20',
    title: 'text-2xl sm:text-4xl md:text-5xl font-qurova font-bold uppercase tracking-tight',
    description: 'max-w-md text-sm sm:text-base leading-relaxed font-qurova font-normal text-text-secondary',
    header: 'gap-4',
    content: 'gap-6 sm:gap-8',
    fan: 'max-w-5xl',
    fanCard: 'aspect-4/5',
  },
} as const

// 5 Card Slots Configuration: 2 Left, 1 Center, 2 Right
export interface FanSlotConfig {
  id: string
  baseX: number      // Horizontal spread in px on desktop
  baseY: number      // Vertical arch offset in px
  rotate: number     // Rotation angle in degrees
  zIndex: number     // Default stacking order
  width: string      // Responsive width
  scale: number      // Subtle scale multiplier
}

const FAN_5_SLOTS: FanSlotConfig[] = [
  // 0: Outer Left (2nd left)
  { id: 'outer-left', baseX: -365, baseY: 22, rotate: -9, zIndex: 10, width: 'w-[35%] sm:w-[26%] md:w-[23%] max-w-[270px]', scale: 0.95 },
  // 1: Inner Left (1st left)
  { id: 'inner-left', baseX: -185, baseY: 8, rotate: -4.5, zIndex: 20, width: 'w-[37%] sm:w-[27.5%] md:w-[24.5%] max-w-[285px]', scale: 0.98 },
  // 2: Middle (Center)
  { id: 'center', baseX: 0, baseY: -8, rotate: 0, zIndex: 30, width: 'w-[39%] sm:w-[29%] md:w-[26%] max-w-[300px]', scale: 1.0 },
  // 3: Inner Right (1st right)
  { id: 'inner-right', baseX: 185, baseY: 8, rotate: 4.5, zIndex: 20, width: 'w-[37%] sm:w-[27.5%] md:w-[24.5%] max-w-[285px]', scale: 0.98 },
  // 4: Outer Right (2nd right)
  { id: 'outer-right', baseX: 365, baseY: 22, rotate: 9, zIndex: 10, width: 'w-[35%] sm:w-[26%] md:w-[23%] max-w-[270px]', scale: 0.95 },
]

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const item: Variants = {
  hidden: { opacity: 0, y: 12, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

function Reveal({
  active,
  variants,
  className,
  children,
}: Readonly<{
  active: boolean
  variants?: Variants
  className?: string
  children: React.ReactNode
}>) {
  if (!active) return <div className={className}>{children}</div>

  return (
    <motion.div variants={variants ?? item} className={className}>
      {children}
    </motion.div>
  )
}

/**
 * 5-Card GSAP Animated Fan:
 * Starts stacked in the center as a single card, then the 2 left and 2 right cards
 * fan out smoothly with an ease-in-and-out curve.
 * Hovering any card raises it smoothly so it stands out above the stack.
 */
function Gsap5CardFan({
  items,
  cardAspect,
}: {
  items: { image: string; video?: string; alt?: string }[]
  cardAspect: string
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null)
  const cardRefs = React.useRef<(HTMLDivElement | null)[]>([])
  const activeTargetsRef = React.useRef<{ x: number; y: number; rotate: number; scale: number; zIndex: number }[]>([])
  const hasAnimatedRef = React.useRef(false)

  // Video playback states
  const videoRefs = React.useRef<(HTMLVideoElement | null)[]>([])
  const [playingStates, setPlayingStates] = React.useState<boolean[]>([true, true, true, true, true])

  const toggleVideoPlay = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation()
    const vid = videoRefs.current[idx]
    if (!vid) return
    if (vid.paused) {
      vid.play().then(() => {
        setPlayingStates((prev) => {
          const next = [...prev]
          next[idx] = true
          return next
        })
      }).catch(() => {})
    } else {
      vid.pause()
      setPlayingStates((prev) => {
        const next = [...prev]
        next[idx] = false
        return next
      })
    }
  }

  React.useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Calculate responsive spread multiplier based on screen width
    const getSpread = () => {
      if (typeof window === 'undefined') return 1.0
      const w = window.innerWidth
      if (w < 640) return 0.29   // mobile: tight spread to fit larger cards safely
      if (w < 1024) return 0.72  // tablet
      return 1.0                 // desktop: spacious, uncrowded layout
    }

    const spread = getSpread()

    // Store target positions for each slot
    activeTargetsRef.current = FAN_5_SLOTS.map((slot) => ({
      x: slot.baseX * spread,
      y: slot.baseY,
      rotate: slot.rotate,
      scale: slot.scale,
      zIndex: slot.zIndex,
    }))

    // 1. Initial State: Always ensure all cards are strictly stacked at x:0, y:0, rotation:0 in the center
    cardRefs.current.forEach((el, i) => {
      if (!el) return
      gsap.set(el, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        opacity: 1,
        zIndex: FAN_5_SLOTS[i].zIndex,
        transformOrigin: '50% 100%',
      })
    })

    // 2. The Fan Animation Trigger: Plays once when the user actually reaches the section
    const triggerFanAnimation = () => {
      if (hasAnimatedRef.current) return
      hasAnimatedRef.current = true

      const tl = gsap.timeline()

      // Small pause (0.15s) so the single stacked card in center registers before dealing out
      tl.to({}, { duration: 0.15 })

      // Fan out 2 left cards and 2 right cards with smooth ease-in-out
      cardRefs.current.forEach((el, i) => {
        if (!el) return
        const target = activeTargetsRef.current[i]

        tl.to(
          el,
          {
            x: target.x,
            y: target.y,
            rotation: target.rotate,
            scale: target.scale,
            duration: 1.15,
            ease: 'power2.inOut',
          },
          0.15
        )
      })
    }

    // 3. Viewport Detection using IntersectionObserver (immune to scroll shifts from accordions above)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const rect = entry.boundingClientRect
            const vh = window.innerHeight || document.documentElement.clientHeight
            // Trigger when container is visibly inside viewport
            if (entry.intersectionRatio >= 0.25 || (rect.top <= vh * 0.8 && rect.bottom >= vh * 0.15)) {
              triggerFanAnimation()
              observer.disconnect()
            }
          }
        })
      },
      {
        threshold: [0.1, 0.25, 0.4, 0.6],
      }
    )

    observer.observe(container)

    // 4. Passive scroll listener fallback in case scroll moves rapidly past observer
    const handleScroll = () => {
      if (hasAnimatedRef.current) return
      const rect = container.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight
      if (rect.top <= vh * 0.8 && rect.bottom >= vh * 0.15) {
        triggerFanAnimation()
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    // 5. Handle window resize to adapt spread responsive values
    const handleResize = () => {
      const newSpread = getSpread()
      activeTargetsRef.current = FAN_5_SLOTS.map((slot) => ({
        x: slot.baseX * newSpread,
        y: slot.baseY,
        rotate: slot.rotate,
        scale: slot.scale,
        zIndex: slot.zIndex,
      }))

      if (hasAnimatedRef.current) {
        cardRefs.current.forEach((el, i) => {
          if (!el) return
          const target = activeTargetsRef.current[i]
          gsap.to(el, {
            x: target.x,
            y: target.y,
            rotation: target.rotate,
            scale: target.scale,
            duration: 0.3,
            ease: 'power2.out',
            overwrite: 'auto',
          })
        })
      }
    }
    window.addEventListener('resize', handleResize)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  // Card Hover Handlers: Rises cleanly at its place without changing zIndex or coming in front
  const handleMouseEnter = (index: number) => {
    if (!hasAnimatedRef.current) return
    const el = cardRefs.current[index]
    const target = activeTargetsRef.current[index]
    if (!el || !target) return

    gsap.to(el, {
      y: target.y - 28, // Rises cleanly in place
      duration: 0.35,
      ease: 'power2.out',
      boxShadow: '0 25px 50px -10px rgba(0,0,0,0.85), 0 0 25px rgba(229, 9, 20, 0.35)',
      overwrite: 'auto',
    })
  }

  const handleMouseLeave = (index: number) => {
    if (!hasAnimatedRef.current) return
    const el = cardRefs.current[index]
    const target = activeTargetsRef.current[index]
    if (!el || !target) return

    gsap.to(el, {
      y: target.y, // Returns to natural rest position
      duration: 0.4,
      ease: 'power2.out',
      boxShadow: '0 20px 45px -10px rgba(0,0,0,0.8), 0 0 20px rgba(0,0,0,0.4)',
      overwrite: 'auto',
    })
  }

  return (
    <div
      ref={containerRef}
      className="relative flex w-full items-center justify-center my-6 min-h-[280px] sm:min-h-[410px] md:min-h-[510px]"
    >
      {items.slice(0, 5).map((item, i) => {
        const slot = FAN_5_SLOTS[i] ?? FAN_5_SLOTS[2]
        const hasVideo = Boolean(item.video && item.video.trim() !== '')

        return (
          <div
            key={(item.video || item.image) + i}
            ref={(el) => {
              cardRefs.current[i] = el
            }}
            onMouseEnter={() => handleMouseEnter(i)}
            onMouseLeave={() => handleMouseLeave(i)}
            onClick={hasVideo ? (e) => toggleVideoPlay(i, e) : undefined}
            style={{
              position: 'absolute',
              zIndex: slot.zIndex,
              willChange: 'transform, box-shadow',
              transformOrigin: '50% 100%',
            }}
            className={cn(
              'overflow-hidden rounded-2xl shadow-2xl border border-white/20 bg-surface/90 cursor-pointer select-none group/card',
              cardAspect,
              slot.width,
            )}
          >
            {hasVideo ? (
              <div className="relative size-full overflow-hidden bg-black">
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el
                  }}
                  src={item.video}
                  poster={item.image}
                  playsInline
                  muted
                  loop
                  autoPlay
                  preload="metadata"
                  className="size-full object-cover transition-transform duration-700 group-hover/card:scale-105"
                />

                {/* Subtle video play/pause indicator */}
                <div className="absolute top-3 right-3 z-20 flex items-center justify-center w-8 h-8 rounded-full bg-black/60 border border-white/20 backdrop-blur-md opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                  {playingStates[i] ? (
                    <span className="flex items-center gap-0.5">
                      <span className="w-1 h-3 bg-white rounded-full animate-pulse" />
                      <span className="w-1 h-3 bg-white rounded-full animate-pulse delay-75" />
                    </span>
                  ) : (
                    <svg className="w-3.5 h-3.5 fill-white ml-0.5" viewBox="0 0 24 24">
                      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11.14-6.86a1 1 0 0 0 0-1.72L9.5 4.28a1 1 0 0 0-1.5.86z" />
                    </svg>
                  )}
                </div>
              </div>
            ) : (
              <img
                src={item.image}
                alt={item.alt ?? `Tedcool Media Card ${i + 1}`}
                decoding="async"
                className="size-full object-cover transition-transform duration-700 group-hover/card:scale-105 pointer-events-none"
              />
            )}

            {/* Subtle cinematic gradient vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          </div>
        )
      })}
    </div>
  )
}

export function FanCardContact({
  title,
  headline,
  titleLine2Prefix,
  titleHighlight,
  description,
  socialProof,
  images,
  imageAlts,
  videos,
  media,
  animation = 'subtle',
  primaryCTA,
  secondaryCTA,
  ctaMode = 'icons',
  variant = 'standard',
  className,
}: Readonly<FanCardContactProps>) {
  const reduce = useReducedMotion()
  const animate = animation === 'subtle' && !reduce
  const vs = variantStyles[variant]

  // Prepare normalized list of up to 5 items
  const items = React.useMemo(() => {
    if (media && media.length > 0) {
      return media.slice(0, 5).map((m, i) => ({
        image: m.image || m.poster || images[i] || '',
        video: m.video,
        alt: m.alt || imageAlts?.[i],
      }))
    }
    return images.slice(0, 5).map((img, i) => ({
      image: img,
      video: videos?.[i],
      alt: imageAlts?.[i],
    }))
  }, [images, imageAlts, videos, media])

  const titleElement = headline ? (
    <h1 className={cn('text-text-primary font-qurova font-bold tracking-tight leading-[0.96]', vs.title)}>
      {headline}
    </h1>
  ) : title ? (
    <h1 className={cn('text-text-primary font-qurova font-bold tracking-tight leading-[0.96]', vs.title)}>
      <Balancer>{title}</Balancer>
      {(titleLine2Prefix || titleHighlight) && (
        <>
          <br />
          <Balancer>
            {titleLine2Prefix && <span>{titleLine2Prefix} </span>}
            {titleHighlight && (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-rose-500 to-red-500 drop-shadow-[0_0_40px_rgba(200,0,0,0.4)]">
                {titleHighlight}
              </span>
            )}
          </Balancer>
        </>
      )}
    </h1>
  ) : null

  const descriptionElement = description && (
    <p className={cn('text-text-secondary leading-relaxed font-qurova', vs.description)}>
      <Balancer>{description}</Balancer>
    </p>
  )

  const ctasElement = (primaryCTA?.ctaEnabled || secondaryCTA?.ctaEnabled) && (
    ctaMode === 'pills' ? (
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
        {primaryCTA?.ctaEnabled && <Cta cta={{ ...primaryCTA, className: cn('font-qurova', primaryCTA.className) }} />}
        {secondaryCTA?.ctaEnabled && (
          <Cta
            cta={{ ...secondaryCTA, variant: secondaryCTA.variant ?? 'outline', className: cn('font-qurova', secondaryCTA.className) }}
          />
        )}
      </div>
    ) : (
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-2">
        {primaryCTA?.ctaEnabled && (
          <a
            href={primaryCTA.href}
            target={primaryCTA.target ?? '_blank'}
            rel={primaryCTA.rel ?? 'noopener noreferrer'}
            aria-label="Chat on WhatsApp"
            className="group relative inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/[0.04] border border-white/15 hover:border-[#25D366] text-white hover:bg-[#25D366] hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_8px_25px_rgba(0,0,0,0.5)] hover:shadow-[0_0_40px_rgba(37,211,102,0.45)] cursor-pointer select-none"
          >
            <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7 text-[#25D366] group-hover:text-white transition-colors duration-300 shrink-0" />
            <span className="font-qurova font-medium text-sm sm:text-base tracking-wide uppercase">
              WhatsApp
            </span>
            <ArrowUpRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0" />
          </a>
        )}

        {secondaryCTA?.ctaEnabled && (
          <a
            href={secondaryCTA.href}
            aria-label="Send Direct Email"
            className="group relative inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white/[0.04] border border-white/15 hover:border-brand text-white hover:bg-brand hover:text-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_8px_25px_rgba(0,0,0,0.5)] hover:shadow-[0_0_40px_rgba(200,0,0,0.55)] cursor-pointer select-none"
          >
            <Mail className="w-6 h-6 sm:w-7 sm:h-7 text-brand group-hover:text-white transition-colors duration-300 shrink-0" />
            <span className="font-qurova font-medium text-sm sm:text-base tracking-wide uppercase">
              Email
            </span>
            <ArrowUpRight className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0" />
          </a>
        )}
      </div>
    )
  )

  const socialProofElement = socialProof && (
    <p className="text-text-muted text-xs font-qurova font-medium tracking-wider uppercase flex items-center gap-2">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
      {socialProof}
    </p>
  )

  const mediaElement = items.length ? (
    <Gsap5CardFan items={items} cardAspect={vs.fanCard} />
  ) : null

  return (
    <section
      className={cn('relative isolate w-full overflow-hidden text-text-primary border-t border-white/10', className)}
      style={{
        background: 'linear-gradient(180deg, #080808 0%, #080808 25%, #140303 48%, #260404 68%, #3c0404 84%, #520505 100%)',
      }}
    >
      {/* Ambient background crimson glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px]"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(200, 0, 0, 0.11) 0%, transparent 68%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px]"
        style={{
          background: 'radial-gradient(ellipse at center bottom, rgba(200, 0, 0, 0.18) 0%, transparent 68%)',
        }}
      />

      {/* Smooth bottom fade into Quote section */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-48 z-[2]"
        style={{
          background: 'linear-gradient(to bottom, transparent, #520505)',
        }}
        aria-hidden="true"
      />

      {/* Editorial Top Corner Crop Marks */}
      <span className="absolute top-6 left-6 text-xs font-body font-normal text-white/20 leading-none pointer-events-none">+</span>
      <span className="absolute top-6 right-6 text-xs font-body font-normal text-white/20 leading-none pointer-events-none">+</span>

      <motion.div
        className={cn(
          'relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 text-center',
          vs.section,
          vs.content,
        )}
        variants={animate ? container : undefined}
        initial={animate ? 'hidden' : false}
        whileInView={animate ? 'visible' : undefined}
        viewport={{ once: true, margin: '-80px' }}
      >
        <Reveal
          active={animate}
          className={cn(
            'flex w-full max-w-3xl flex-col items-center',
            vs.header,
          )}
        >
          {titleElement}
          {descriptionElement}
        </Reveal>

        <Reveal active={animate} className="flex flex-col items-center gap-4">
          {ctasElement}
          {socialProofElement}
        </Reveal>

        <div className={cn('mx-auto w-full pt-4', vs.fan)}>{mediaElement}</div>
      </motion.div>
    </section>
  )
}

export { FanCardContact as Hero10 }
export default FanCardContact
