"use client"

// Tedcool Preloader — GSAP SVG handwriting preloader for Tedcool Media.
// Every letter of the "tedcool media" wordmark is written onto the crimson canvas
// via GSAP strokeDashoffset path animations over exact glyph vector contours,
// before smoothly lifting out to hand off to the SwirlTransition reveal.

import * as React from "react"
import { gsap } from "@/app/lib/animations/gsapConfig"
import { LOGO_VIEWBOX, TEDCOOL_LOGO_GLYPHS } from "@/app/components/ui/tedcoolLogoPaths"

export interface PreloaderPalette {
  /** Paper behind everything. */
  paper: string
  /** Foreground ink color. */
  ink: string
  /** The sun at its rim. */
  sun: string
  /** The sun at its heart, where it is darkest. */
  core: string
  /** The count and caption set inside the sun. */
  glow: string
}
export type AmourPalette = PreloaderPalette

export interface TedcoolPreloaderProps {
  /** Content revealed once the preloader lifts. Ignored while `loop` is set. */
  children?: React.ReactNode
  /** Run forever as a showcase: children are never revealed, onComplete never fires. */
  loop?: boolean
  /**
   * Real loading progress, 0–100. Leave undefined to run the built-in
   * simulated load over `durationMs`.
   */
  progress?: number
  /** Length of the SVG letter-writing animation in ms. Defaults to 2000ms. */
  durationMs?: number
  /** @deprecated Kept for backwards compatibility; preloader now renders inline vector paths. */
  logoSrc?: string
  /** Accessible label for the logo. */
  logoAlt?: string
  /** @deprecated Kept for backwards compatibility. */
  caption?: string
  /** Colour overrides, merged over the defaults. */
  palette?: Partial<PreloaderPalette>
  /** How strongly the logo responds to pointer movement. 0 keeps it still. */
  sway?: number
  /** @deprecated Kept for backwards compatibility. */
  counter?: boolean
  /** Face for captions. */
  fontFamily?: string
  /** Root height. A definite length, never a percentage. */
  height?: string
  /** Fired once, after the gate has lifted. */
  onComplete?: () => void
  /** Extra root class names. */
  className?: string
  /** @deprecated Kept for backwards compatibility. */
  word?: string
  /** @deprecated Kept for backwards compatibility. */
  weight?: number
  /** @deprecated Kept for backwards compatibility. */
  fan?: number
  /** @deprecated Kept for backwards compatibility. */
  boil?: number
}
export type AmourSunrisePreloaderProps = TedcoolPreloaderProps

const DEFAULT_PALETTE: PreloaderPalette = {
  paper: "#E50914",
  ink: "#FFFFFF",
  sun: "#E50914",
  core: "#800000",
  glow: "#FFFFFF",
}

const SERIF_STACK = "var(--font-inter), -apple-system, sans-serif"
const MONO_STACK = "var(--font-inter), -apple-system, sans-serif"

const clamp01 = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x)

export function amrSimulated(t: number) {
  const c = clamp01(t)
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2
}

export function amrCounter(v: number) {
  return String(Math.round(Math.min(100, Math.max(0, v)))) + "%"
}

// ---- styles -------------------------------------------------------------------

const AMR_CSS = `
.amr-root {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: var(--amr-paper);
  color: var(--amr-ink);
  -webkit-tap-highlight-color: transparent;
}
.amr-gate *, .amr-gate *::before, .amr-gate *::after { box-sizing: border-box; }
.amr-dest {
  position: absolute;
  inset: 0;
  overflow-y: auto;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.7s ease 0.1s;
}
.amr-dest[data-active="true"] { opacity: 1; pointer-events: auto; }

.amr-gate {
  position: absolute;
  inset: 0;
  z-index: 10;
  background: var(--amr-paper);
  cursor: default;
  outline: none;
  user-select: none;
  -webkit-user-select: none;
}
.amr-gate:focus-visible .amr-frame { box-shadow: inset 0 0 0 2px var(--amr-ink); }
.amr-frame { position: absolute; inset: 0; pointer-events: none; }

.amr-blush {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: transparent;
}

/* ---- tedcool media vector wordmark ---- */
.amr-logo-stage {
  position: absolute;
  inset: 0;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 24px;
  pointer-events: none;
  will-change: transform, opacity;
}
.amr-logo-bloom {
  display: flex;
  align-items: center;
  justify-content: center;
  transform-origin: center center;
  will-change: transform;
}
.amr-root[data-phase="bloom"] .amr-logo-bloom {
  animation: amr-logo-pop 0.42s cubic-bezier(0.3, 1.5, 0.4, 1) forwards;
}
.amr-logo-inner {
  position: relative;
  display: block;
  transform-origin: center center;
  will-change: transform;
}
.amr-logo-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  user-select: none;
}

.amr-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@keyframes amr-logo-pop {
  0% { transform: scale(1); }
  40% { transform: scale(1.045); }
  100% { transform: scale(1); }
}

@media (prefers-reduced-motion: reduce) {
  .amr-root[data-phase="bloom"] .amr-logo-bloom { animation: none; }
  .amr-logo-stage { transition: opacity 0.4s ease; }
  .amr-mask-stroke {
    opacity: 1 !important;
    stroke-dashoffset: 0 !important;
  }
}
`

// ---- component ----------------------------------------------------------------

type Phase = "load" | "bloom" | "lift" | "set" | "done"

const BLOOM_MS = 380

export default function TedcoolPreloader({
  children,
  loop = false,
  progress,
  durationMs = 2000,
  logoAlt = "Tedcool Media",
  palette,
  sway = 1,
  fontFamily = SERIF_STACK,
  height = "100svh",
  onComplete,
  className = "",
}: TedcoolPreloaderProps) {
  const [phase, setPhase] = React.useState<Phase>("load")
  const [pct, setPct] = React.useState(0)
  const [cycle, setCycle] = React.useState(0)
  const [size, setSize] = React.useState({ w: 1280, h: 800 })

  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const rootRef = React.useRef<HTMLDivElement>(null)
  const logoWrapRef = React.useRef<HTMLDivElement>(null)
  const logoInnerRef = React.useRef<HTMLDivElement>(null)
  const strokeRefs = React.useRef<(SVGPathElement | null)[][]>([])
  const writeTlRef = React.useRef<gsap.core.Timeline | null>(null)

  const pointerRef = React.useRef<{ nx: number; ny: number } | null>(null)
  const tiltRef = React.useRef({ x: 0, y: 0, vx: 0, vy: 0 })
  const shownRef = React.useRef(0)
  const progressRef = React.useRef(progress)
  const onCompleteRef = React.useRef(onComplete)

  const colors = { ...DEFAULT_PALETTE, ...palette }
  const W = size.w

  React.useEffect(() => {
    progressRef.current = progress
    onCompleteRef.current = onComplete
  }, [progress, onComplete])

  const logoWidth = Math.round(Math.min(W * 0.72, 520))

  // ---- measure viewport root ------------------------------------------------------
  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const measure = () => {
      const r = root.getBoundingClientRect()
      if (r.width > 0 && r.height > 0) setSize({ w: Math.round(r.width), h: Math.round(r.height) })
    }
    measure()
    if (typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    return () => ro.disconnect()
  }, [])

  // ---- GSAP SVG path letter-writing animation -------------------------------------
  React.useEffect(() => {
    if (phase !== "load") return

    const still =
      typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches

    const allStrokes: { el: SVGPathElement; at: number; dur: number; len: number }[] = []
    TEDCOOL_LOGO_GLYPHS.forEach((glyph, gi) => {
      glyph.strokes.forEach((stroke, si) => {
        const el = strokeRefs.current[gi]?.[si]
        if (!el) return
        let len = 100
        try {
          len = Math.max(1, el.getTotalLength())
        } catch {
          len = 100
        }
        allStrokes.push({ el, at: stroke.at, dur: stroke.dur, len })
      })
    })

    if (still) {
      for (const s of allStrokes) {
        gsap.set(s.el, { opacity: 1, strokeDasharray: `${s.len} ${s.len}`, strokeDashoffset: 0 })
      }
      shownRef.current = 1
      const raf = requestAnimationFrame(() => {
        setPct(100)
        setPhase("bloom")
      })
      return () => cancelAnimationFrame(raf)
    }

    const totalSec = Math.max(0.5, durationMs / 1000)
    const controlled = progressRef.current !== undefined
    let lastPct = -1

    // Reset container transforms in case we are starting a new showcase loop cycle
    if (logoWrapRef.current) {
      gsap.set(logoWrapRef.current, { opacity: 1, y: 0, scale: 1 })
    }

    for (const s of allStrokes) {
      gsap.set(s.el, {
        opacity: 0,
        strokeDasharray: `${s.len} ${s.len}`,
        strokeDashoffset: s.len,
      })
    }

    const syncProgress = (p: number) => {
      const clamped = clamp01(p)
      shownRef.current = clamped
      const next = Math.round(clamped * 100)
      if (next !== lastPct) {
        lastPct = next
        setPct(next)
      }
    }

    const tl = gsap.timeline({
      paused: controlled,
      onUpdate: () => {
        if (!controlled) syncProgress(tl.progress())
      },
      onComplete: () => {
        if (!controlled) {
          syncProgress(1)
          setPhase("bloom")
        }
      },
    })

    for (const s of allStrokes) {
      const startAt = s.at * totalSec
      const dur = s.dur * totalSec
      tl.set(s.el, { opacity: 1 }, startAt)
      tl.to(
        s.el,
        {
          strokeDashoffset: 0,
          duration: dur,
          ease: "power2.inOut",
        },
        startAt
      )
    }

    writeTlRef.current = tl

    if (controlled && progressRef.current !== undefined) {
      const target = clamp01(progressRef.current / 100)
      tl.progress(target)
      syncProgress(target)
      if (target >= 1) setPhase("bloom")
    }

    return () => {
      tl.kill()
      if (writeTlRef.current === tl) writeTlRef.current = null
    }
  }, [phase, cycle, durationMs])

  // ---- sync controlled progress prop onto the GSAP timeline -----------------------
  React.useEffect(() => {
    if (phase !== "load" || progress === undefined) return
    const tl = writeTlRef.current
    if (!tl) return

    const target = clamp01(progress / 100)
    const tween = gsap.to(tl, {
      progress: target,
      duration: 0.24,
      ease: "power2.out",
      overwrite: true,
      onUpdate: () => {
        const p = tl.progress()
        shownRef.current = p
        setPct(Math.round(p * 100))
      },
      onComplete: () => {
        if (target >= 1) {
          shownRef.current = 1
          setPct(100)
          setPhase("bloom")
        }
      },
    })

    return () => {
      tween.kill()
    }
  }, [progress, phase])

  // ---- bloom, reset (loop), and lift handoff phases -------------------------------
  React.useEffect(() => {
    if (phase === "bloom") {
      const t = setTimeout(() => setPhase(loop ? "set" : "lift"), BLOOM_MS)
      return () => clearTimeout(t)
    }

    if (phase === "set") {
      const logoEl = logoWrapRef.current
      if (!logoEl) {
        setCycle((c) => c + 1)
        setPhase("load")
        return
      }
      const tl = gsap.timeline({
        onComplete: () => {
          shownRef.current = 0
          setPct(0)
          setCycle((c) => c + 1)
          setPhase("load")
        },
      })
      tl.to(logoEl, { opacity: 0, scale: 0.96, duration: 0.45, ease: "power2.inOut" })
      return () => {
        tl.kill()
      }
    }

    if (phase === "lift") {
      const still =
        typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
      if (still) {
        const rafId = requestAnimationFrame(() => {
          setPhase("done")
          onCompleteRef.current?.()
        })
        return () => cancelAnimationFrame(rafId)
      }

      const logoEl = logoWrapRef.current
      const blushEl = rootRef.current?.querySelector(".amr-blush")
      const tl = gsap.timeline({
        onComplete: () => {
          setPhase("done")
          onCompleteRef.current?.()
        },
      })

      if (logoEl) {
        tl.to(logoEl, { opacity: 0, y: -24, scale: 0.96, duration: 0.38, ease: "power2.inOut" }, 0)
      }
      if (blushEl) {
        tl.to(blushEl, { opacity: 0, duration: 0.3, ease: "power2.out" }, 0)
      }

      return () => {
        tl.kill()
      }
    }
  }, [phase, loop])

  // ---- subtle pointer parallax on the wordmark ------------------------------------
  React.useEffect(() => {
    if (phase !== "load" && phase !== "bloom") return
    const still =
      typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
    if (still) return

    let raf = 0
    let last = performance.now()

    const tick = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000)
      last = now
      const amount = Math.max(0, sway)
      const ptr = pointerRef.current
      const targetX = ptr ? ptr.nx * 14 * amount : 0
      const targetY = ptr ? ptr.ny * 8 * amount : Math.sin(now / 1100) * 3 * amount

      const t = tiltRef.current
      t.vx += (-(t.x - targetX) * 60 - t.vx * 8) * dt
      t.vy += (-(t.y - targetY) * 60 - t.vy * 8) * dt
      t.x += t.vx * dt
      t.y += t.vy * dt

      const el = logoInnerRef.current
      if (el) {
        const p = shownRef.current
        const ease = 1 - Math.pow(1 - p, 3)
        const liftY = (1 - ease) * 10
        const scale = 0.97 + ease * 0.03
        const rot = (t.x / 14) * 1.2
        el.style.transform = `translate3d(${t.x.toFixed(2)}px, ${(t.y + liftY).toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase, sway])

  const onActivate = () => {
    if (phase === "load") {
      writeTlRef.current?.timeScale(3.5)
    } else if (phase === "bloom") {
      setPhase(loop ? "set" : "lift")
    }
  }

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const root = rootRef.current
    if (!root) return
    const r = root.getBoundingClientRect()
    const nx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2
    const ny = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2
    pointerRef.current = { nx, ny }
  }
  const onPointerLeave = () => {
    pointerRef.current = null
  }

  const loading = phase === "load"

  return (
    <div
      ref={rootRef}
      className={"amr-root " + className}
      data-phase={phase}
      style={
        {
          height,
          "--amr-paper": colors.paper,
          "--amr-ink": colors.ink,
          "--amr-glow": colors.glow,
          "--amr-serif": fontFamily,
          "--amr-mono": MONO_STACK,
        } as React.CSSProperties
      }
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <style>{AMR_CSS}</style>

      {!loop && children ? (
        <div className="amr-dest" data-active={phase === "done"} aria-hidden={phase !== "done"}>
          {children}
        </div>
      ) : null}

      {phase !== "done" ? (
        <div
          className="amr-gate"
          role="progressbar"
          aria-label={logoAlt + " is loading"}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          aria-valuetext={loading ? pct + "%" : "Loaded. Press Enter to continue."}
          tabIndex={0}
          onClick={onActivate}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault()
              onActivate()
            }
          }}
        >
          <div className="amr-blush" />

          <div ref={logoWrapRef} className="amr-logo-stage">
            <div className="amr-logo-bloom">
              <div ref={logoInnerRef} className="amr-logo-inner" style={{ width: `${logoWidth}px` }}>
                <svg
                  viewBox={LOGO_VIEWBOX}
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label={logoAlt}
                  className="amr-logo-svg"
                >
                  <defs>
                    {TEDCOOL_LOGO_GLYPHS.map((glyph, gi) => (
                      <mask
                        key={glyph.id}
                        id={`${uid}-mask-${glyph.id}`}
                        maskUnits="userSpaceOnUse"
                        x="-10"
                        y="-10"
                        width="704"
                        height="264"
                      >
                        {glyph.strokes.map((stroke, si) => (
                          <path
                            key={si}
                            ref={(el) => {
                              if (!strokeRefs.current[gi]) strokeRefs.current[gi] = []
                              strokeRefs.current[gi][si] = el
                            }}
                            d={stroke.d}
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth={stroke.width}
                            strokeLinecap={stroke.cap}
                            strokeLinejoin="round"
                            className="amr-mask-stroke"
                            style={{ opacity: 0 }}
                          />
                        ))}
                      </mask>
                    ))}
                  </defs>

                  {TEDCOOL_LOGO_GLYPHS.map((glyph) => (
                    <path
                      key={glyph.id}
                      d={glyph.outline}
                      fill={colors.ink}
                      fillRule="evenodd"
                      mask={`url(#${uid}-mask-${glyph.id})`}
                    />
                  ))}
                </svg>
              </div>
            </div>
          </div>

          <div className="amr-frame" />
          <span className="amr-sr" aria-live="polite">
            {loading ? "" : logoAlt}
          </span>
        </div>
      ) : null}
    </div>
  )
}

export { TedcoolPreloader as AmourSunrisePreloader }
