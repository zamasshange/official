export interface Project {
  slug: string
  title: string
  category: string
  categoryLabel?: string

  // New normalized, CMS-friendly fields
  thumbnail: string
  gallery: string[]
  story: string
  techStack?: string[]
  externalLink?: string | null
  publishedAt: string
  serviceSlug?: string

  // Legacy/extra fields still used by some UI pieces
  id?: number
  description?: string
  longDescription?: string
  gradient?: string
  accentColor?: string
  year?: string
  client?: string
  role?: string
  duration?: string
  technologies?: string[]
  features?: string[]
  liveUrl?: string | null
  images?: string[]
}

export interface ProjectsData {
  projects: Project[]
}
