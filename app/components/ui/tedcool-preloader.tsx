"use client"

// Tedcool Preloader — dynamic kinetic sunrise preloader for Tedcool Media.
// The Tedcool Media wordmark reveals smoothly over a rising crimson sun while
// a percentage counter climbs inside it. At 100% the sun pulses with expanding
// rings and smoothly floods the screen in brand crimson before handing off to
// the SwirlTransition page reveal.

import * as React from "react"
import Image from "next/image"
import { gsap } from "@/app/lib/animations/gsapConfig"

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
  /** Content revealed once the sun has swallowed the screen. Ignored while `loop` is set. */
  children?: React.ReactNode
  /** Run forever as a showcase: children are never revealed, onComplete never fires. */
  loop?: boolean
  /**
   * Real loading progress, 0–100. Leave undefined to run the built-in
   * simulated load over `durationMs`.
   */
  progress?: number
  /** Length of the simulated load. Defaults to 4200ms. */
  durationMs?: number
  /** Logo image source displayed above the rising sun. */
  logoSrc?: string
  /** Accessible alt text for the logo. */
  logoAlt?: string
  /** Line set inside the sun. */
  caption?: string
  /** Colour overrides, merged over the defaults. */
  palette?: Partial<PreloaderPalette>
  /** How strongly the logo responds to pointer movement. 0 keeps it still. */
  sway?: number
  /** Show the percentage inside the sun while loading. Defaults to true. */
  counter?: boolean
  /** Face for the caption. The default stack never fetches anything. */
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
  paper: "#080808",
  ink: "#F5F5F5",
  sun: "#E50914",
  core: "#800000",
  glow: "#FFFFFF",
}

const SERIF_STACK = "var(--font-inter), -apple-system, sans-serif"
const MONO_STACK = "var(--font-inter), -apple-system, sans-serif"

// Single-stroke glyph paths for the sun's percentage counter (0-9 and %).
const COUNTER_GLYPHS: { [ch: string]: [number, string[]] } = {
  " ": [44, []],
  "0": [70, ["M35 12 C50 12 58 28 58 50 C58 72 50 88 35 88 C20 88 12 72 12 50 C12 28 20 12 35 12 Z"]],
  "1": [50, ["M14 27 L31 12 V88"]],
  "2": [68, ["M14 28 C16 18 24 12 34 12 C46 12 56 20 56 32 C56 46 44 56 14 88 H58"]],
  "3": [66, ["M14 20 C20 14 27 12 34 12 C46 12 54 20 54 30 C54 42 44 48 30 48 C46 48 56 56 56 68 C56 80 46 88 32 88 C24 88 16 84 12 78"]],
  "4": [70, ["M45 88 V12 L12 64 H60"]],
  "5": [66, ["M54 12 H21 L17 46 C22 42 28 40 34 40 C48 40 56 50 56 64 C56 78 46 88 32 88 C24 88 16 84 12 78"]],
  "6": [68, ["M52 16 C46 13 41 12 36 12 C20 12 12 30 12 54 C12 76 22 88 36 88 C48 88 56 80 56 66 C56 52 48 44 36 44 C24 44 14 52 12 60"]],
  "7": [66, ["M12 12 H56 L26 88"]],
  "8": [66, ["M33 48 C20 48 14 40 14 30 C14 20 22 12 33 12 C44 12 52 20 52 30 C52 40 46 48 33 48 C18 48 12 58 12 68 C12 80 22 88 33 88 C44 88 54 80 54 68 C54 58 48 48 33 48 Z"]],
  "9": [68, ["M56 40 C54 50 46 56 34 56 C20 56 12 46 12 34 C12 20 22 12 34 12 C48 12 56 24 56 44 C56 70 46 88 30 88 C24 88 18 86 14 82"]],
  "%": [74, ["M60 14 L14 86", "M18 18 V21", "M56 79 V82"]],
}

const clamp01 = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x)

export function amrSimulated(t: number) {
  const c = clamp01(t)
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2
}

export function amrCounter(v: number) {
  return String(Math.round(Math.min(100, Math.max(0, v)))) + "%"
}

function transformPath(d: string, scale: number, tx: number, ty: number) {
  const tokens = d.match(/[MLHVCZ]|-?\d*\.?\d+/g) || []
  let out = ""
  let cmd = ""
  let x = 0
  let y = 0
  const put = (px: number, py: number) => {
    x = px
    y = py
    return (scale * px + tx).toFixed(1) + " " + (scale * py + ty).toFixed(1)
  }
  let i = 0
  while (i < tokens.length) {
    const t = tokens[i]
    if (/[MLHVCZ]/.test(t)) {
      cmd = t
      i++
      if (t === "Z") out += "Z"
      continue
    }
    const num = (k: number) => parseFloat(tokens[i + k])
    if (cmd === "M" || cmd === "L") {
      out += (out ? " " : "") + (cmd === "M" ? "M" : "L") + put(num(0), num(1))
      if (cmd === "M") cmd = "L"
      i += 2
    } else if (cmd === "H") {
      out += " L" + put(num(0), y)
      i += 1
    } else if (cmd === "V") {
      out += " L" + put(x, num(0))
      i += 1
    } else if (cmd === "C") {
      const a = put(num(0), num(1))
      const b = put(num(2), num(3))
      out += " C" + a + " " + b + " " + put(num(4), num(5))
      i += 6
    } else {
      i++
    }
  }
  return out
}

export function amrLine(text: string, cx: number, cy: number, size: number) {
  const s = size / 76
  const glyphs = Array.from(text).map((ch) => COUNTER_GLYPHS[ch] ?? COUNTER_GLYPHS[" "])
  const width = glyphs.reduce((sum, g) => sum + g[0], 0) * s
  let x = cx - width / 2
  let d = ""
  for (const g of glyphs) {
    for (const stroke of g[1]) d += (d ? " " : "") + transformPath(stroke, s, x, cy - 50 * s)
    x += g[0] * s
  }
  return { d, width }
}

function computeSunGeometry(W: number, H: number) {
  const F = Math.min(H * 0.90, Math.max(W * 1.35, 260))
  const R = Math.min(F * 0.58, W * (H > W * 1.1 ? 0.64 : 0.44))
  const cx = W / 2
  const cy = H + R * 0.02
  const stroke = Math.max(2, F * 0.03)
  const corner = Math.hypot(Math.max(cx, W - cx), cy)
  return { cx, cy, R, F, stroke, cover: (corner / R) * 1.04 }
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

.amr-stage {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  display: block;
  overflow: visible;
  will-change: transform;
}
.amr-blush {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: radial-gradient(ellipse 80% 70% at 50% 42%, transparent 50%, rgba(229, 9, 20, 0.08) 100%);
}

/* ---- tedcool media logo ---- */
.amr-logo-stage {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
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
  animation: amr-logo-pop 0.75s cubic-bezier(0.3, 1.5, 0.4, 1) forwards;
}
.amr-logo-inner {
  position: relative;
  display: block;
  transform-origin: center center;
  will-change: transform;
}
.amr-logo-img {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
  user-select: none;
  -webkit-user-drag: none;
}
.amr-logo-ghost {
  opacity: 0.14;
  filter: drop-shadow(0 6px 24px rgba(0, 0, 0, 0.35));
}
.amr-logo-fill {
  position: absolute;
  inset: 0;
  clip-path: inset(0 100% 0 0);
  filter: drop-shadow(0 8px 28px rgba(229, 9, 20, 0.18));
  will-change: clip-path, opacity;
}

/* ---- the sun ---- */
.amr-rise {
  transform: translateY(calc((1 - var(--amr-rise)) * var(--amr-r) * 1.04));
  will-change: transform;
}
.amr-sun-scale {
  transform: scale(1);
  transform-origin: center center;
  will-change: transform;
}
.amr-root[data-phase="bloom"] .amr-sun-scale { animation: amr-swell 0.75s cubic-bezier(0.3, 1.6, 0.4, 1) 0.05s; }
.amr-sun { transition: filter 0.4s ease; }
.amr-gate:hover .amr-sun { filter: brightness(1.04) saturate(1.05); }
.amr-ring {
  fill: none;
  stroke: var(--amr-sun);
  opacity: 0;
}
.amr-root[data-phase="bloom"] .amr-ring {
  animation: amr-ring 1.6s cubic-bezier(0.15, 0.6, 0.3, 1) both;
}
.amr-ring-2 { animation-delay: 0.18s !important; }
.amr-ring-3 { animation-delay: 0.36s !important; }

/* ---- inside the sun ---- */
.amr-count {
  fill: none;
  stroke: var(--amr-glow);
  stroke-linecap: round;
  stroke-linejoin: round;
  transform-box: fill-box;
  transform-origin: center;
}
.amr-caption {
  fill: var(--amr-glow);
  font-family: var(--amr-serif);
  font-style: normal;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  font-weight: 500;
  opacity: 0.88;
}

.amr-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@keyframes amr-swell {
  0% { transform: scale(1); }
  35% { transform: scale(1.045); }
  100% { transform: scale(1); }
}
@keyframes amr-logo-pop {
  0% { transform: scale(1); }
  40% { transform: scale(1.045); }
  100% { transform: scale(1); }
}
@keyframes amr-ring {
  0% { opacity: 0; transform: scale(1); }
  12% { opacity: 0.5; }
  100% { opacity: 0; transform: scale(1.5); }
}

@media (prefers-reduced-motion: reduce) {
  .amr-rise { transform: none; }
  .amr-root[data-phase="bloom"] .amr-sun-scale,
  .amr-root[data-phase="bloom"] .amr-ring,
  .amr-root[data-phase="bloom"] .amr-logo-bloom { animation: none; }
  .amr-sun-scale, .amr-count, .amr-logo-stage { transition: opacity 0.4s ease; }
  .amr-logo-fill { clip-path: inset(0 0 0 0) !important; }
}
`

// ---- component ----------------------------------------------------------------

type Phase = "load" | "bloom" | "lift" | "set" | "done"

const BLOOM_MS = 750
const SET_MS = 1200
const INTRO_MS = 900

export default function TedcoolPreloader({
  children,
  loop = false,
  progress,
  durationMs = 4200,
  logoSrc = "/images/tedcool-logo-white.png",
  logoAlt = "Tedcool Media",
  caption = "we create what moves the world",
  palette,
  sway = 1,
  counter = true,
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
  const gradRef = React.useRef<SVGRadialGradientElement>(null)
  const sunScaleRef = React.useRef<SVGGElement>(null)
  const sunCircleRef = React.useRef<SVGCircleElement>(null)
  const gradCircleRef = React.useRef<SVGCircleElement>(null)
  const countPathRef = React.useRef<SVGPathElement>(null)
  const logoWrapRef = React.useRef<HTMLDivElement>(null)
  const logoInnerRef = React.useRef<HTMLDivElement>(null)
  const logoFillRef = React.useRef<HTMLImageElement>(null)
  const pointerRef = React.useRef<{ nx: number; ny: number } | null>(null)
  const tiltRef = React.useRef({ x: 0, y: 0, vx: 0, vy: 0 })
  const shownRef = React.useRef(0)
  const rushRef = React.useRef(false)
  const progressRef = React.useRef(progress)
  const onCompleteRef = React.useRef(onComplete)

  const colors = { ...DEFAULT_PALETTE, ...palette }
  const W = size.w
  const H = size.h

  const layout = React.useMemo(() => computeSunGeometry(W, H), [W, H])
  const layoutRef = React.useRef(layout)
  const R = layout.R

  React.useEffect(() => {
    progressRef.current = progress
    onCompleteRef.current = onComplete
    layoutRef.current = layout
  }, [progress, onComplete, layout])

  const sunTop = Math.max(120, layout.cy - R)
  const logoWidth = Math.round(Math.min(W * 0.64, Math.max(200, sunTop * 1.35), 420))

  // ---- size off the box ------------------------------------------------------------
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

  // ---- paint: reveal logo cleanly from progress 0..1 -------------------------------
  const paint = React.useCallback((p: number) => {
    const clamped = clamp01(p)
    shownRef.current = clamped
    const still = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
    const fillEl = logoFillRef.current
    if (fillEl) {
      if (still) {
        fillEl.style.clipPath = "inset(0 0 0 0)"
        fillEl.style.opacity = (0.25 + clamped * 0.75).toFixed(3)
      } else {
        const rightInset = ((1 - clamped) * 100).toFixed(2)
        fillEl.style.clipPath = `inset(0 ${rightInset}% 0 0)`
        fillEl.style.opacity = clamped > 0.005 ? "1" : "0"
      }
    }
  }, [])

  React.useEffect(() => {
    paint(shownRef.current)
  }, [layout, paint])

  // ---- load and set: drive logo reveal and sun rise from progress -------------------
  React.useEffect(() => {
    if (phase !== "load" && phase !== "set") return
    const root = rootRef.current
    let raf = 0
    let shown = phase === "load" ? 0 : 1
    let last = performance.now()
    const start = last
    const intro = cycle === 0 && phase === "load"
    let lastPct = -1
    rushRef.current = false

    const tick = (now: number) => {
      const dt = Math.min(64, now - last)
      last = now
      if (phase === "set") {
        shown = 1 - clamp01((now - start) / SET_MS)
        shown = shown * shown * (3 - 2 * shown)
      } else {
        const external = progressRef.current
        let target =
          external !== undefined ? clamp01(external / 100) : amrSimulated((now - start) / Math.max(400, durationMs))
        if (rushRef.current) target = 1
        const rate = rushRef.current ? 0.14 : external !== undefined ? 0.1 : 1
        shown += (target - shown) * Math.min(1, rate * (dt / 16.7))
        if (target - shown < 0.002) shown = target
      }
      paint(shown)
      const enter = intro ? clamp01((now - start) / INTRO_MS) : 1
      const rise = (1 - Math.pow(1 - enter, 3)) * (0.5 + 0.5 * (1 - Math.pow(1 - shown, 2)))
      root?.style.setProperty("--amr-rise", rise.toFixed(4))
      const next = Math.round(shown * 100)
      if (next !== lastPct) {
        lastPct = next
        if (countPathRef.current) {
          const countD = amrLine(amrCounter(next), 0, -layoutRef.current.R * 0.6, layoutRef.current.R * 0.25).d
          countPathRef.current.setAttribute("d", countD)
        }
      }
      if (phase === "load" && shown >= 1 && enter >= 1) {
        setPct(100)
        setPhase("bloom")
        return
      }
      if (phase === "set" && shown <= 0) {
        setCycle((c) => c + 1)
        setPhase("load")
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase, cycle, durationMs, paint])

  // ---- automatic flow between phases --------------------------------------------------
  React.useEffect(() => {
    if (phase === "bloom") {
      const t = setTimeout(() => setPhase(loop ? "set" : "lift"), BLOOM_MS)
      return () => clearTimeout(t)
    }
    if (phase === "lift") {
      const circleEl = sunCircleRef.current
      const gradEl = gradCircleRef.current
      const countEl = countPathRef.current
      const logoEl = logoWrapRef.current
      const captionEl = rootRef.current?.querySelector(".amr-caption")
      const rings = rootRef.current?.querySelectorAll(".amr-ring")

      if (circleEl) {
        const still = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
        if (still) {
          const rafId = requestAnimationFrame(() => {
            setPhase("done")
            onCompleteRef.current?.()
          })
          return () => cancelAnimationFrame(rafId)
        }

        const lay = layoutRef.current
        const maxDist = Math.hypot(Math.max(lay.cx, size.w - lay.cx), Math.max(lay.cy, size.h - lay.cy))
        const targetRadius = Math.ceil(maxDist * 1.1)

        const tl = gsap.timeline({
          onComplete: () => {
            setPhase("done")
            onCompleteRef.current?.()
          },
        })

        if (logoEl) {
          tl.to(logoEl, { opacity: 0, y: -40, scale: 0.94, duration: 0.65, ease: "power2.inOut" }, 0)
        }
        if (rings && rings.length > 0) {
          tl.to(rings, { opacity: 0, duration: 0.3, ease: "power2.out" }, 0)
        }
        if (countEl) {
          tl.to(countEl, { opacity: 0, duration: 0.35, ease: "power2.out" }, 0)
        }
        if (captionEl) {
          tl.to(captionEl, { opacity: 0, duration: 0.4, ease: "power2.out" }, 0)
        }
        if (gradEl) {
          tl.to(gradEl, { opacity: 0, duration: 0.7, ease: "power2.out" }, 0.05)
        }

        const growTargets = gradEl ? [circleEl, gradEl] : circleEl
        tl.to(
          growTargets,
          {
            attr: { r: targetRadius },
            duration: 1.4,
            ease: "power2.inOut",
          },
          0
        )

        return () => {
          tl.kill()
        }
      } else {
        const t = setTimeout(() => {
          setPhase("done")
          onCompleteRef.current?.()
        }, 1400)
        return () => clearTimeout(t)
      }
    }
  }, [phase, loop, size])

  // ---- subtle pointer parallax + vertical reveal settle on the logo ------------------
  React.useEffect(() => {
    if (phase !== "load" && phase !== "bloom") return
    const still = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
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
        const liftY = (1 - ease) * 14
        const scale = 0.96 + ease * 0.04
        const rot = (t.x / 14) * 1.4
        el.style.transform = `translate3d(${t.x.toFixed(2)}px, ${(t.y + liftY).toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${rot.toFixed(2)}deg)`
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [phase, sway])

  const onActivate = () => {
    if (phase === "load") rushRef.current = true
    else if (phase === "bloom") setPhase(loop ? "set" : "lift")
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
  const count = amrLine(amrCounter(pct), 0, -R * 0.6, R * 0.25)

  return (
    <div
      ref={rootRef}
      className={"amr-root " + className}
      data-phase={phase}
      style={
        {
          height,
          "--amr-rise": 0,
          "--amr-r": R.toFixed(1) + "px",
          "--amr-cover": layout.cover.toFixed(3),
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

          <div
            ref={logoWrapRef}
            className="amr-logo-stage"
            style={{ height: `${sunTop}px` }}
          >
            <div className="amr-logo-bloom">
              <div
                ref={logoInnerRef}
                className="amr-logo-inner"
                style={{ width: `${logoWidth}px` }}
              >
                <Image
                  src={logoSrc}
                  alt={logoAlt}
                  width={684}
                  height={244}
                  priority
                  unoptimized
                  draggable={false}
                  className="amr-logo-img amr-logo-ghost"
                />
                <Image
                  ref={logoFillRef}
                  src={logoSrc}
                  alt=""
                  aria-hidden="true"
                  width={684}
                  height={244}
                  priority
                  unoptimized
                  draggable={false}
                  className="amr-logo-img amr-logo-fill"
                />
              </div>
            </div>
          </div>

          <svg className="amr-stage" viewBox={"0 0 " + W + " " + H} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <radialGradient id={uid + "-sun"} ref={gradRef} cx="0.5" cy="0.5" r="0.5" fx="0.5" fy="0.5">
                <stop offset="0" stopColor={colors.core} />
                <stop offset="0.55" stopColor={colors.core} stopOpacity="0.55" />
                <stop offset="1" stopColor={colors.core} stopOpacity="0" />
              </radialGradient>
            </defs>

            <g transform={"translate(" + layout.cx.toFixed(1) + " " + layout.cy.toFixed(1) + ")"}>
              <g className="amr-rise">
                <g ref={sunScaleRef} className="amr-sun-scale">
                  <circle className="amr-ring" r={R} strokeWidth={Math.max(1.5, layout.stroke * 0.12)} />
                  <circle className="amr-ring amr-ring-2" r={R} strokeWidth={Math.max(1.5, layout.stroke * 0.09)} />
                  <circle className="amr-ring amr-ring-3" r={R} strokeWidth={Math.max(1, layout.stroke * 0.06)} />
                  <g className="amr-sun">
                    <circle ref={sunCircleRef} r={R} fill={colors.sun} />
                    <circle ref={gradCircleRef} r={R} fill={"url(#" + uid + "-sun)"} />
                  </g>
                </g>
                {counter ? (
                  <path ref={countPathRef} className="amr-count" d={count.d} strokeWidth={Math.max(3, R * 0.25 * 0.24)} />
                ) : null}
                {caption ? (
                  <text className="amr-caption" x={0} y={-R * 0.25} textAnchor="middle" fontSize={Math.max(12, R * 0.075)}>
                    {caption}
                  </text>
                ) : null}
              </g>
            </g>
          </svg>

          <div className="amr-frame" />
          <span className="amr-sr" aria-live="polite">
            {loading ? "" : logoAlt + " — " + caption}
          </span>
        </div>
      ) : null}
    </div>
  )
}

export { TedcoolPreloader as AmourSunrisePreloader }
