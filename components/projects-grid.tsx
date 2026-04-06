"use client"

import { useRef, useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Play, Palette, Monitor, Smartphone, Film, Scissors, Sparkles, ArrowLeft } from "lucide-react"
import { getAllProjects } from "@/lib/projects"
import type { Project } from "@/lib/types"
import { formatMonthYear, getStorySnippet } from "@/lib/format"

const categories = [
  { id: "all", label: "All Work", icon: Sparkles },
  { id: "ui-ux", label: "UI/UX Designs", icon: Palette },
  { id: "websites", label: "Websites", icon: Monitor },
  { id: "apps", label: "Apps", icon: Smartphone },
  { id: "promo-videos", label: "Promo Videos", icon: Play },
  { id: "video-editing", label: "Video Editing", icon: Scissors },
  { id: "motion", label: "Motion Design", icon: Film },
]

function ProjectCard({ project, index, isVisible }: { project: Project; index: number; isVisible: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    card.style.setProperty("--mouse-x", `${x}px`)
    card.style.setProperty("--mouse-y", `${y}px`)
  }

  return (
    <Link href={`/projects/${project.slug}`}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`group relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer transition-all duration-700 ${
          isVisible 
            ? 'opacity-100 translate-y-0 scale-100' 
            : 'opacity-0 translate-y-8 scale-95'
        }`}
        style={{ 
          transitionDelay: `${index * 75}ms`,
          "--mouse-x": "50%",
          "--mouse-y": "50%"
        } as React.CSSProperties}
      >
        {/* Thumbnail (backdrop) */}
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <Image
            src={project.thumbnail}
            alt={`${project.title} thumbnail`}
            fill
            className="object-cover pointer-events-none"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>

        {/* Background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient ?? 'from-accent/30 via-foreground/15 to-transparent'} transition-all duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`} />
        
        {/* Animated mesh gradient background */}
        <div className="absolute inset-0 opacity-30">
          <div className={`absolute top-0 left-0 w-32 h-32 rounded-full bg-foreground/10 blur-3xl transition-transform duration-1000 ${isHovered ? 'translate-x-4 translate-y-4' : ''}`} />
          <div className={`absolute bottom-0 right-0 w-40 h-40 rounded-full bg-foreground/10 blur-3xl transition-transform duration-1000 ${isHovered ? '-translate-x-4 -translate-y-4' : ''}`} />
        </div>
        
        {/* Hover spotlight effect */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(500px circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.1), transparent 40%)`
          }}
        />

        {/* Border glow */}
        <div className="absolute inset-0 rounded-2xl border border-foreground/10 group-hover:border-foreground/30 transition-all duration-500" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between p-6">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-background/60 backdrop-blur-md text-foreground/90 border border-foreground/10">
                {project.categoryLabel ?? project.category}
              </span>
              <span className="text-xs text-muted-foreground/60">
                {formatMonthYear(project.publishedAt)}
              </span>
            </div>
            <div className="w-11 h-11 rounded-full bg-foreground/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110 border border-foreground/10">
              <ArrowUpRight className="w-5 h-5 text-foreground" />
            </div>
          </div>

          <div className="transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            <h3 className="text-xl font-semibold mb-2 tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              {project.title}
            </h3>
            <p className="text-sm text-muted-foreground/80 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-75 leading-relaxed line-clamp-2">
              {project.description ?? getStorySnippet(project.story)}
            </p>
          </div>
        </div>

        {/* Play icon for videos */}
        {(project.category === 'promo-videos' || project.category === 'video-editing' || project.category === 'motion') && (
          <div className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-75'}`}>
            <div className="w-16 h-16 rounded-full bg-foreground/20 backdrop-blur-md flex items-center justify-center border border-foreground/20">
              <Play className="w-6 h-6 text-foreground ml-1" fill="currentColor" />
            </div>
          </div>
        )}
      </div>
    </Link>
  )
}

function CategoryTab({ 
  category, 
  isActive, 
  onClick,
}: { 
  category: typeof categories[0]
  isActive: boolean
  onClick: () => void
}) {
  const Icon = category.icon
  
  return (
    <button
      onClick={onClick}
      className={`group relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-500 whitespace-nowrap ${
        isActive 
          ? 'bg-foreground text-background' 
          : 'bg-transparent text-muted-foreground hover:text-foreground hover:bg-foreground/5'
      }`}
    >
      <Icon className={`w-4 h-4 transition-transform duration-300 ${isActive ? '' : 'group-hover:scale-110'}`} />
      <span>{category.label}</span>
    </button>
  )
}

export function ProjectsGrid() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [isVisible, setIsVisible] = useState(false)
  const [allProjects, setAllProjects] = useState<Project[]>([])
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const projects = getAllProjects()
    setAllProjects(projects)
    setFilteredProjects(projects)
    setIsVisible(true)
  }, [])

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId === activeCategory) return
    
    setIsAnimating(true)
    setActiveCategory(categoryId)
    
    setTimeout(() => {
      const newFiltered = categoryId === "all" 
        ? allProjects 
        : allProjects.filter(p => p.category === categoryId)
      setFilteredProjects(newFiltered)
      
      setTimeout(() => {
        setIsAnimating(false)
      }, 50)
    }, 300)
  }

  return (
    <section className="pt-24 pb-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Back link */}
        <Link 
          href="/"
          className={`inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-all duration-500 mb-8 group ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
          }`}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to home
        </Link>

        {/* Header */}
        <div className={`mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            All Projects
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg">
            Browse my complete portfolio of work spanning development, design, and video production.
          </p>
        </div>

        {/* Category Tabs */}
        <div className={`flex flex-wrap gap-2 mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          {categories.map((category) => (
            <CategoryTab
              key={category.id}
              category={category}
              isActive={activeCategory === category.id}
              onClick={() => handleCategoryChange(category.id)}
            />
          ))}
        </div>

        {/* Projects count */}
        <div className={`mb-8 transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-sm text-muted-foreground">
            Showing <span className="text-foreground font-medium">{filteredProjects.length}</span> projects
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index} 
              isVisible={isVisible && !isAnimating}
            />
          ))}
        </div>

        {/* Empty state */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-foreground/5 flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  )
}
