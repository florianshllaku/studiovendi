import Link from "next/link"
import { notFound } from "next/navigation"
import { InteriorNav } from "@/components/interior-nav"
import { isVideo, type GraphicsProject } from "@/lib/graphics-projects"

// Project page shared by graphics and illustrations: hero, facts, text, then every image/video in order.
export function ProjectDetail({
  projects,
  slug,
  basePath,
  backLabel,
}: {
  projects: GraphicsProject[]
  slug: string
  basePath: string
  backLabel: string
}) {
  const index = projects.findIndex((p) => p.slug === slug)
  if (index < 0) notFound()
  const project = projects[index]
  const prev = projects[index - 1]
  const next = projects[index + 1]

  return (
    <main className="pb-20 bg-background flex-1">
      {/* Hero — natural shape, below the 72px fixed header, so it is never cropped */}
      <div
        className={`w-full mt-[72px] mb-16 lg:mb-24 ${
          project.heroPhoneBlack ? "max-md:mt-0 max-md:h-screen max-md:pt-[72px] max-md:bg-black max-md:flex max-md:items-center" : ""
        }`}
      >
        {isVideo(project.hero) ? (
          <video src={project.hero} autoPlay muted loop playsInline className="w-full h-auto" />
        ) : project.heroPhoneBg ? (
          <>
            <img src={project.hero} alt={project.title} className="hidden md:block w-full h-auto" />
            {/* Phone: the hero's plain background colour fills the screen, logo stays large and uncut */}
            <div
              className="md:hidden h-[calc(100vh-72px)] flex items-center justify-center overflow-hidden"
              style={{ backgroundColor: project.heroPhoneBg }}
            >
              <img src={project.hero} alt="" className="w-[250vw] max-w-none h-auto" />
            </div>
          </>
        ) : project.heroMobile ? (
          <picture>
            <source media="(max-width: 767px)" srcSet={project.heroMobile} />
            <img
              src={project.hero}
              alt={project.title}
              className="w-full h-[calc(100vh-72px)] object-cover md:h-auto"
            />
          </picture>
        ) : (
          <img src={project.hero} alt={project.title} className="w-full h-auto" />
        )}
      </div>

      <div className="px-6 lg:px-12 max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold mb-12">{project.title}</h1>

        <dl className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 pb-16 border-b border-border">
          <div>
            <dt className="text-sm font-bold mb-1">Location</dt>
            <dd className="text-base font-light">{project.location}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold mb-1">Year</dt>
            <dd className="text-base font-light">{project.year}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold mb-1">Type</dt>
            <dd className="text-base font-light">{project.type}</dd>
          </div>
        </dl>

        <Link href={basePath} className="inline-block text-sm font-light hover:opacity-60 transition-opacity mb-16">
          ← back to {backLabel}
        </Link>
      </div>

      <div className="w-full px-6 md:px-0 md:w-1/2 mx-auto mb-12 lg:mb-16 space-y-5 font-light text-sm lg:text-base leading-relaxed">
        {project.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <div className="flex flex-col gap-3 lg:gap-6 items-center">
        {project.images.map((src, i) => (
          <div key={src} className="relative w-full md:w-1/2">
            {isVideo(src) ? (
              <video src={src} autoPlay muted loop playsInline preload="metadata" className="w-full h-auto" />
            ) : (
              <img src={src} alt={`${project.title} ${i + 1}`} loading="lazy" className="w-full h-auto" />
            )}
          </div>
        ))}
      </div>

      <InteriorNav
        prev={prev && { href: `${basePath}/${prev.slug}`, label: prev.title }}
        next={next && { href: `${basePath}/${next.slug}`, label: next.title }}
      />
    </main>
  )
}
