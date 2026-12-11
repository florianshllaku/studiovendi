import { ProjectDetail } from "@/components/project-detail"
import { graphicsProjects } from "@/lib/graphics-projects"

export function generateStaticParams() {
  return graphicsProjects.map((p) => ({ slug: p.slug }))
}

export const dynamicParams = false

export default async function GraphicsProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <ProjectDetail projects={graphicsProjects} slug={slug} basePath="/graphics" backLabel="graphics" />
}
