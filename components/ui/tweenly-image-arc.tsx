/*
MIT License

Copyright (c) 2026 Manjunath Irukulla

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { useReducedMotion } from "./tweenly-image-arc-utils/registry-new-york-hooks-use-reduced-motion"
import { cn } from "@/lib/utils"

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export interface ImageArcItem {
  src: string
  alt: string
}

export interface ImageArcProps {
  images: ImageArcItem[]
  /** "auto" spins continuously; "scroll" turns the wheel as the page scrolls. Default: "auto" */
  mode?: "auto" | "scroll"
  /** Seconds per full revolution in auto mode. Lower = faster. Default: 60 */
  duration?: number
  /** Spin direction. Default: "clockwise" */
  direction?: "clockwise" | "counterclockwise"
  /** Degrees turned while the section scrolls past, in scroll mode. Default: 120 */
  scrollRotation?: number
  /** Fraction from top of screen/container where the arch peaks. Default: 0.42 */
  apexYRatio?: number
  /** Explicit wheel radius as fraction of width (overridden if apexYRatio is set). */
  radius?: number
  /** Card width as a fraction of container width. Default: 0.12 */
  itemSize?: number
  /** Card aspect ratio. Default: "3 / 4" */
  aspectRatio?: string
  /** Space between cards along the circle, in px. Default: 26 */
  gap?: number
  /** Corner radius in px. Default: 14 */
  rounded?: number
  /** Pause while hovered (auto mode). Default: true */
  pauseOnHover?: boolean
  /** Fade the left/right/bottom ends into the background. Default: true */
  fadeEdges?: boolean
  /** Fade the lower edge into the background. Default: false */
  fade?: boolean
  /** Scroll container to track in scroll mode (selector or element). */
  scroller?: string | HTMLElement
  className?: string
}

const tint = (i: number) =>
  `hsl(${(i * 47) % 360} 42% 52% / 0.4)`
const hideBroken = (e: React.SyntheticEvent<HTMLImageElement>) => (e.currentTarget.style.visibility = "hidden")

function ratio(aspect: string) {
  const [w, h] = aspect.split("/").map((v) => parseFloat(v))
  return w && h ? w / h : 0.75
}

export function ImageArc({
  images,
  mode = "auto",
  duration = 60,
  direction = "clockwise",
  scrollRotation = 120,
  apexYRatio = 0.42,
  radius,
  itemSize = 0.12,
  aspectRatio = "3 / 4",
  gap = 26,
  rounded = 14,
  pauseOnHover = true,
  fadeEdges = true,
  fade = false,
  scroller,
  className,
}: ImageArcProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const wheelRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [dims, setDims] = useState<{ width: number; height: number }>({ width: 0, height: 0 })

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const update = () => {
      const rect = root.getBoundingClientRect()
      setDims({
        width: rect.width || window.innerWidth,
        height: rect.height || window.innerHeight,
      })
    }
    update()

    const ro = new ResizeObserver(([entry]) => {
      setDims({
        width: entry.contentRect.width || window.innerWidth,
        height: entry.contentRect.height || window.innerHeight,
      })
    })
    ro.observe(root)
    window.addEventListener("resize", update)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", update)
    }
  }, [])

  useEffect(() => {
    rootRef.current?.querySelectorAll("img").forEach((img) => {
      if (img.complete && img.naturalWidth === 0) img.style.visibility = "hidden"
    })
  }, [images, dims.width])

  const W = dims.width
  const H = dims.height || 900

  // Exact semicircle math:
  // Passes through bottom-left (0, H) and bottom-right (W, H),
  // with peak apex at (W/2, apexY).
  const apexY = H * apexYRatio
  const delta = Math.max(H - apexY, 60)
  const calculatedR = ((W / 2) ** 2 + delta ** 2) / (2 * delta)
  const R = radius ? W * radius : calculatedR
  const centerY = radius ? R + apexY : apexY + R

  const itemW = Math.min(Math.max(W * itemSize, 140), 220)
  const itemH = itemW / ratio(aspectRatio)

  // Total slots to fill circumference evenly so rotation is seamless
  const circumference = 2 * Math.PI * R
  const cardPitch = itemW + gap
  const slots = images.length && circumference > 0
    ? Math.max(images.length, Math.round(circumference / cardPitch))
    : 0

  const sign = direction === "clockwise" ? 1 : -1

  useGSAP(
    () => {
      const wheel = wheelRef.current
      if (!wheel || reduced || !W) return
      if (mode === "auto") {
        gsap.to(wheel, { rotation: `+=${360 * sign}`, duration, ease: "none", repeat: -1 })
      } else {
        gsap.fromTo(
          wheel,
          { rotation: 0 },
          {
            rotation: scrollRotation * sign,
            ease: "none",
            scrollTrigger: { trigger: rootRef.current, scroller, start: "top bottom", end: "bottom top", scrub: 0.6 },
          }
        )
      }
    },
    { scope: rootRef, dependencies: [mode, duration, sign, scrollRotation, scroller, reduced, W > 0], revertOnUpdate: true }
  )

  const setPaused = (paused: boolean) => {
    if (!pauseOnHover || mode !== "auto" || !wheelRef.current) return
    gsap.getTweensOf(wheelRef.current).forEach((t) => gsap.to(t, { timeScale: paused ? 0 : 1, duration: 0.5 }))
  }

  const maskStyle: React.CSSProperties = fadeEdges
    ? {
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 10%, rgba(0,0,0,1) 90%, transparent 100%)",
        maskImage:
          "linear-gradient(to right, transparent 0%, rgba(0,0,0,1) 10%, rgba(0,0,0,1) 90%, transparent 100%)",
      }
    : fade
    ? {
        WebkitMaskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)",
        maskImage: "linear-gradient(to bottom, #000 70%, transparent 100%)",
      }
    : {};

  return (
    <div
      ref={rootRef}
      className={cn("relative w-full h-full overflow-hidden pointer-events-none", className)}
      style={maskStyle}
    >
      {W > 0 && (
        <div ref={wheelRef} className="absolute left-1/2 size-0" style={{ top: centerY }}>
          {Array.from({ length: slots }, (_, i) => {
            const img = images[i % images.length]
            const angle = (360 / slots) * i
            return (
              <div
                key={i}
                className="absolute left-0 top-0 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)] border border-white/10 rounded-2xl pointer-events-auto cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95"
                style={{
                  width: itemW,
                  height: itemH,
                  borderRadius: rounded,
                  background: tint(i % images.length),
                  // Rotate radially around circle and position at distance R
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(${-R}px)`,
                }}
                onPointerEnter={() => setPaused(true)}
                onPointerLeave={() => setPaused(false)}
              >
                <img
                  src={img.src}
                  alt={i < images.length ? img.alt : ""}
                  onError={hideBroken}
                  draggable={false}
                  className="size-full object-cover select-none"
                />
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ImageArc;
