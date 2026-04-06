"use client"

import { useRef, useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight, Play, Palette, Monitor, Smartphone, Film, Scissors, Sparkles } from "lucide-react"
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
    <Link href={project.serviceSlug ? `/services/${project.serviceSlug}` : `/projects/${project.slug}`}>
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
        
        {/* Glow effect on hover */}
        <div className={`absolute inset-0 rounded-2xl transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          style={{
            boxShadow: 'inset 0 0 60px rgba(255,255,255,0.05)'
          }}
        />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-between p-6">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 text-xs font-medium rounded-full bg-background/60 backdrop-blur-md text-foreground/90 border border-foreground/10 transition-all duration-300 group-hover:bg-background/80 group-hover:border-foreground/20">
                {project.categoryLabel ?? project.category}
              </span>
              <span className="text-xs text-muted-foreground/60">
                {formatMonthYear(project.publishedAt)}
              </span>
            </div>
            <div className="w-11 h-11 rounded-full bg-foreground/10 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 border border-foreground/10">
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

        {/* Animated placeholder visual */}
        <div className="absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
          <div className={`w-32 h-32 rounded-full bg-foreground/5 transition-all duration-1000 ${isHovered ? 'scale-[3] opacity-50' : 'scale-100 opacity-100'}`} />
          <div className={`absolute w-16 h-16 rounded-full bg-foreground/5 transition-all duration-700 delay-100 ${isHovered ? 'scale-[4] opacity-30' : 'scale-100 opacity-100'}`} />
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
  index 
}: { 
  category: typeof categories[0]
  isActive: boolean
  onClick: () => void
  index: number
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
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <Icon className={`w-4 h-4 transition-transform duration-300 ${isActive ? '' : 'group-hover:scale-110'}`} />
      <span>{category.label}</span>
      
      {/* Active indicator dot */}
      {isActive && (
        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-background animate-pulse" />
      )}
    </button>
  )
}

export function FeaturedWork() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [isVisible, setIsVisible] = useState(false)
  const [allProjects, setAllProjects] = useState<Project[]>([])
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [isAnimating, setIsAnimating] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const projects = getAllProjects()
    setAllProjects(projects)
    setFilteredProjects(projects)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleCategoryChange = (categoryId: string) => {
    if (categoryId === activeCategory) return
    
    setIsAnimating(true)
    setActiveCategory(categoryId)
    
    // Animate out, then filter, then animate in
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

  const projectCount = filteredProjects.length

  return (
    <section ref={sectionRef} id="work" className="py-32 px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground tracking-wide">Portfolio Showcase</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            <span className="text-muted-foreground">Under</span>{" "}
            <span className="relative">
              Featured Projects
              <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                <path 
                  d="M2 10C50 4 150 2 298 6" 
                  stroke="currentColor" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                  className="text-accent/40"
                />
              </svg>
            </span>
          </h2>
          
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            A curated collection of work spanning development, design, and video production. 
            Each project represents a unique challenge and creative solution.
          </p>
        </div>

        {/* Category Tabs */}
        <div className={`flex justify-center mb-12 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="flex flex-wrap justify-center gap-2 p-2 rounded-2xl bg-foreground/5 border border-foreground/10 backdrop-blur-sm">
            {categories.map((category, index) => (
              <CategoryTab
                key={category.id}
                category={category}
                isActive={activeCategory === category.id}
                onClick={() => handleCategoryChange(category.id)}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Project count indicator */}
        <div className={`flex justify-between items-center mb-8 transition-all duration-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <p className="text-sm text-muted-foreground">
            Showing <span className="text-foreground font-medium">{projectCount}</span> {projectCount === 1 ? 'project' : 'projects'}
          </p>
          <div className="h-px flex-1 mx-6 bg-gradient-to-r from-transparent via-border to-transparent" />
          <p className="text-sm text-muted-foreground">
            {categories.find(c => c.id === activeCategory)?.label}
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

        {/* View All CTA */}
        <div className={`flex justify-center mt-16 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Link 
            href="/projects"
            className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-full bg-foreground text-background font-medium overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-foreground/10"
          >
            <span className="relative z-10">View All Projects</span>
            <ArrowUpRight className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            
            {/* Hover background animation */}
            <div className="absolute inset-0 bg-gradient-to-r from-accent to-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </Link>
        </div>
      </div>
    </section>
  )
}
