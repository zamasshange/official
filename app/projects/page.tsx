import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ProjectsGrid } from "@/components/projects-grid"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Projects | Zama Shange",
  description: "Explore my portfolio of web development, UI/UX design, and video production projects.",
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <ProjectsGrid />
      <Footer />
    </main>
  )
}
