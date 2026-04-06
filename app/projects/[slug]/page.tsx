import { notFound } from "next/navigation"
import { getProjectBySlug, getAllSlugs } from "@/lib/projects"
import { ProjectDetail } from "@/components/project-detail"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import type { Metadata } from "next"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  
  if (!project) {
    return {
      title: "Project Not Found | Zama Shange",
    }
  }

  return {
    title: `${project.title} | Zama Shange`,
    description: project.story,
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ProjectDetail project={project} />
      <Footer />
    </main>
  )
}
