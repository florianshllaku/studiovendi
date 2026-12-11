import { ProjectDetail } from "@/components/project-detail"
import { illustrationProjects } from "@/lib/illustration-projects"

export function generateStaticParams() {
  return illustrationProjects.map((p) => ({ slug: p.slug }))
}

export const dynamicParams = false

export default async function IllustrationProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <ProjectDetail projects={illustrationProjects} slug={slug} basePath="/graphics/illustrations" backLabel="illustrations" />
}
