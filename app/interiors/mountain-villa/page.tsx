import Link from "next/link"
import { InteriorNav } from "@/components/interior-nav"

const gallery = [
  { src: "/images/mountain-villa-01.webp", alt: "mountain villa living room with stone fireplace and lounge chair" },
  { src: "/images/mountain-villa-03.webp", alt: "mountain villa living area with spiral staircase and stone fireplace" },
  { src: "/images/mountain-villa-04.webp", alt: "mountain villa brown velvet sofa against terracotta walls" },
  { src: "/images/mountain-villa-05.webp", alt: "mountain villa sofa, wooden coffee table and sculpture" },
  { src: "/images/mountain-villa-06.webp", alt: "mountain villa green kitchen with round wooden dining table" },
  { src: "/images/mountain-villa-07.webp", alt: "mountain villa bedroom with wood panelling and red bedside shelf" },
  { src: "/images/mountain-villa-08.webp", alt: "mountain villa bedside detail with red shelf" },
  { src: "/images/mountain-villa-09.webp", alt: "mountain villa washroom with stone basin and arched mirror" },
]

export default function MountainVillaPage() {
  return (
    <main className="pb-20 bg-background flex-1">
      {/* Hero — Full Viewport */}
      <div className="relative w-full h-screen mb-16 lg:mb-24 overflow-hidden">
        <img
          src={gallery[0].src}
          alt={gallery[0].alt}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />
        <div className="absolute bottom-10 left-6 lg:left-12">
          <p className="text-white/60 text-xs tracking-[0.3em] uppercase font-light mb-2">studiovendi</p>
          <h1 className="text-white text-5xl lg:text-7xl font-bold">Mountain Villa</h1>
        </div>
      </div>

      {/* Content Container */}
      <div className="px-6 lg:px-12 max-w-6xl mx-auto">
        {/* Metadata Grid */}
        <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 pb-16 border-b border-border">
          <div>
            <dt className="text-sm font-bold mb-1">Location</dt>
            <dd className="text-base font-light">Artanë, Kosovë</dd>
          </div>
          <div>
            <dt className="text-sm font-bold mb-1">Year</dt>
            <dd className="text-base font-light">2024</dd>
          </div>
          <div>
            <dt className="text-sm font-bold mb-1">Type</dt>
            <dd className="text-base font-light">Residential</dd>
          </div>
        </dl>

        {/* Back Link */}
        <Link
          href="/interiors"
          className="inline-block text-sm font-light hover:opacity-60 transition-opacity mb-16"
        >
          ← back to interiors
        </Link>
      </div>

      {/* Project Description - same width as images */}
      <div className="w-full px-6 md:px-0 md:w-1/2 mx-auto mb-12 lg:mb-16 space-y-5 font-light text-base leading-relaxed text-justify">
        <p>The interior design of the villa has been carefully developed in full alignment with the client&apos;s vision, which centers on creating a space that reflects the warmth, tranquility, and harmony of nature.</p>
        <p>At the heart of this concept lies the use of natural materials—such as wood, stone, and organic textures—chosen to evoke a deep sense of connection with the surrounding environment.</p>
        <p>The color palette is built around warm, earthy tones, including terracotta and soft shades of green, which reinforce the natural feel and establish a welcoming, soothing atmosphere.</p>
        <p>The fundamental aim of the design is to shape a space that not only provides comfort and relaxation, but also communicates visually with the natural elements that inspired it.</p>
      </div>

      {/* Gallery - centered at 50% width, stacked images at natural aspect ratios */}
      <div className="flex flex-col gap-3 lg:gap-6 items-center">
        {gallery.map((img) => (
          <div key={img.src} className="relative w-full md:w-1/2">
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-auto"
            />
          </div>
        ))}
      </div>

      <InteriorNav prev={{ href: "/interiors/br-private-villa", label: "br. private villa" }} />
    </main>
  )
}
