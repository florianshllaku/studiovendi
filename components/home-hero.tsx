"use client"

import { useRef, useState, type CSSProperties } from "react"

// Logo geometry in logo.png units: the mark is 1375×350 at y=135, the text 3766×494 at x=1722, whole logo 5488×494.
const LOGO_W = 5488
const LOGO_H = 494
const MARK_W = 1375
const MARK_H = 350
const MARK_Y = 135
const TEXT_X = 1722
const TEXT_W = 3766

type Layout = { u: number; left: number; top: number; from: CSSProperties; mid: CSSProperties }

// Bounding box of the light icon in the video's last frame (the video is light-on-black before the CSS invert).
function findIcon(video: HTMLVideoElement) {
  const w = video.videoWidth
  const h = video.videoHeight
  const canvas = document.createElement("canvas")
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext("2d", { willReadFrequently: true })
  if (!ctx) return null
  ctx.drawImage(video, 0, 0, w, h)
  const px = ctx.getImageData(0, 0, w, h).data
  let minX = w, minY = h, maxX = -1, maxY = -1
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4
      if (px[i] + px[i + 1] + px[i + 2] > 384) {
        if (x < minX) minX = x
        if (x > maxX) maxX = x
        if (y < minY) minY = y
        if (y > maxY) maxY = y
      }
    }
  }
  return maxX < 0 ? null : { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 }
}

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null)
  const [layout, setLayout] = useState<Layout | null>(null)
  // 0 = matches the video icon, 1 = shrunk in place, 2 = slid left into the logo
  const [phase, setPhase] = useState(0)

  function handleEnded(e: React.SyntheticEvent<HTMLVideoElement>) {
    const video = e.currentTarget
    const section = sectionRef.current!.getBoundingClientRect()
    const v = video.getBoundingClientRect()
    let icon = null
    try {
      icon = findIcon(video)
    } catch {
      // canvas read failed: fall back to the logo without the matched hand-off
    }

    // Final logo: at most 55% of the width (700px max), never bigger than the icon in the video.
    const scale = v.width / video.videoWidth
    const iconW = icon ? icon.w * scale : Infinity
    const u = Math.min(iconW / MARK_W, Math.min(section.width * 0.55, 700) / LOGO_W)
    const left = (section.width - LOGO_W * u) / 2
    const top = (section.height - LOGO_H * u) / 2 + 36 // +36 keeps it centred below the 72px header, like the video
    const markLeft = left
    const markTop = top + MARK_Y * u

    // Middle state: final size, centred where the icon was (or on screen when no icon was found).
    const cx = icon ? v.left - section.left + (icon.x + icon.w / 2) * scale : section.width / 2
    const cy = icon ? v.top - section.top + (icon.y + icon.h / 2) * scale : markTop + (MARK_H * u) / 2
    const mid: CSSProperties = {
      transform: `translate(${cx - (MARK_W * u) / 2 - markLeft}px, ${cy - (MARK_H * u) / 2 - markTop}px)`,
    }

    // Start state: the mark sits exactly where the icon is in the last video frame.
    const from: CSSProperties = icon
      ? {
          transform: `translate(${v.left - section.left + icon.x * scale - markLeft}px, ${
            v.top - section.top + icon.y * scale - markTop
          }px) scale(${(icon.w * scale) / (MARK_W * u)}, ${(icon.h * scale) / (MARK_H * u)})`,
        }
      : mid

    setLayout({ u, left, top, from, mid })
    // Two frames after mounting, shrink; once the shrink is done, slide left.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setPhase(1)
        setTimeout(() => setPhase(2), 1300)
      }),
    )
  }

  return (
    <section
      ref={sectionRef}
      className="relative w-full flex-1 min-h-screen pt-[72px] flex items-center justify-center overflow-hidden"
    >
      <video
        src="/images/graphics/v_ad.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        onEnded={handleEnded}
        aria-hidden="true"
        className={`max-w-full max-h-[calc(100vh-72px)] object-contain invert pointer-events-none select-none ${layout ? "invisible" : ""}`}
      />

      <h1 className="sr-only">studiovendi</h1>
      {/* Preload so the swap from video to logo has no blank frame */}
      {!layout && (
        <>
          <img src="/images/home-mark.png" alt="" hidden />
          <img src="/images/home-text.png" alt="" hidden />
        </>
      )}
      {layout && (
        <>
          <img
            src="/images/home-mark.png"
            alt=""
            className="absolute origin-top-left transition-transform duration-[1200ms] ease-in-out motion-reduce:transition-none"
            style={{
              left: layout.left,
              top: layout.top + MARK_Y * layout.u,
              width: MARK_W * layout.u,
              height: MARK_H * layout.u,
              ...(phase === 2 ? { transform: "none" } : phase === 1 ? layout.mid : layout.from),
            }}
          />
          <img
            src="/images/home-text.png"
            alt=""
            className={`absolute transition-opacity duration-700 delay-1000 motion-reduce:delay-0 ${phase === 2 ? "opacity-100" : "opacity-0"}`}
            style={{ left: layout.left + TEXT_X * layout.u, top: layout.top, width: TEXT_W * layout.u, height: LOGO_H * layout.u }}
          />
        </>
      )}
    </section>
  )
}
