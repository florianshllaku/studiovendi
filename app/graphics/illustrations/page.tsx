import { ProjectGrid } from "@/components/project-grid"
import { illustrationProjects } from "@/lib/illustration-projects"

export default function IllustrationsPage() {
  return (
    <main className="pb-20 bg-background flex-1">
      {/* Hero — starts below the 72px fixed header so the logo at the top of the artwork is never hidden */}
      <div className="relative w-full mt-[72px] h-[calc(100vh-72px)]">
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

      <ProjectGrid projects={illustrationProjects} basePath="/graphics/illustrations" />
    </main>
  )
}
