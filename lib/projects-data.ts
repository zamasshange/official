import rawProjects from "@/data/projects.json"
import type { ProjectsData, Project } from "@/lib/types"

export function getRawProjects(): Project[] {
  const data = rawProjects as ProjectsData
  return data.projects
}

