import { ProjectGrid } from "@/components/project-grid"
import { illustrationProjects } from "@/lib/illustration-projects"

export default function IllustrationsPage() {
  return (
    <main className="pb-20 bg-background flex-1">
      {/* Hero — starts below the 72px fixed header so the logo at the top of the artwork is never hidden */}
      <div className="relative w-full mt-[72px] h-[calc(100vh-72px)] mb-16 lg:mb-24">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/illustrations/hero-mobile.webp" />
          <img
            src="/images/illustrations/hero.webp"
            alt="studiovendi illustrations"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </picture>
        <div className="absolute bottom-10 left-6 lg:left-12">
          <p className="text-white/50 text-xs tracking-[0.3em] uppercase font-light mb-2">studiovendi</p>
          <h1 className="text-white text-5xl lg:text-7xl font-bold lowercase">illustrations</h1>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 lg:px-12 max-w-4xl">
        <h2 className="text-2xl lg:text-3xl font-bold mb-8">Illustration &amp; Artistic Drawing</h2>
        <div className="space-y-8 font-light text-base leading-relaxed text-justify">
          <p>
            Illustration and drawing are an essential part of{" "}
            <span className="font-bold lowercase">studiovendi</span>&apos;s -{" "}
            <span className="font-bold lowercase">digitalvendi</span> creative practice, extending beyond the
            boundaries of architecture and design into independent artistic expression. From hand-drawn sketches and
            digital illustrations to bespoke artwork and handmade album covers, drawing provides a space for
            experimentation, interpretation and visual storytelling.
          </p>
          <p>
            Working across traditional and digital techniques, we explore composition, color, anatomy, form and
            perspective to develop distinctive visual outcomes. Our experience across multiple creative disciplines
            allows us to approach illustration from different perspectives, combining artistic sensitivity with an
            understanding of structure and visual communication. Whether developed as an independent artwork or
            integrated into an architectural or design project, each illustration contributes to a broader visual
            language that continues to shape and expand the creative identity of the studio.
          </p>
        </div>
      </div>

      <ProjectGrid projects={illustrationProjects} basePath="/graphics/illustrations" />
    </main>
  )
}
