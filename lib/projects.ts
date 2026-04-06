import type { Project } from "@/lib/types"
import { getRawProjects } from "@/lib/projects-data"

export function getAllProjects(): Project[] {
  return [...getRawProjects()].sort((a, b) => {
    const aTime = a.publishedAt ? new Date(a.publishedAt).getTime() : 0
    const bTime = b.publishedAt ? new Date(b.publishedAt).getTime() : 0
    return bTime - aTime
  })
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getRawProjects().find((project) => project.slug === slug)
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "all") return getAllProjects()
  return getAllProjects().filter((project) => project.category === category)
}

export function getAllSlugs(): string[] {
  return getRawProjects().map((project) => project.slug)
}
