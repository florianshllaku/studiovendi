import Image from "next/image"
import Link from "next/link"
import { isVideo, type GraphicsProject } from "@/lib/graphics-projects"

// Same hover card as the interiors grid, for graphics and illustrations.
export function ProjectGrid({ projects, basePath }: { projects: GraphicsProject[]; basePath: string }) {
  return (
    <section className="px-6 lg:px-12 mt-24 lg:mt-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {projects.map((project) => (
          <Link key={project.slug} href={`${basePath}/${project.slug}`} className="group block relative overflow-hidden">
            <div className="relative w-full aspect-[4/3] overflow-hidden bg-neutral-100">
              {!project.thumb && isVideo(project.hero) ? (
                <video
                  src={project.hero}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              ) : (
                <Image
                  src={project.thumb ?? project.hero}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-500 ease-out" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 lg:p-8 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out">
                <h3 className="text-2xl lg:text-3xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-sm lg:text-base font-light text-white/90">
                  {project.location} · {project.year} · {project.type}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
