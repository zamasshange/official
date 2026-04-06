"use client"

import { useRef, useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowUpRight, Calendar, User, Clock, ExternalLink, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Project } from "@/lib/types"
import { formatShortDate, getStorySnippet } from "@/lib/format"

interface ProjectDetailProps {
  project: Project
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div ref={containerRef} className="pt-24 pb-32">
      {/* Hero Section */}
      <section className="px-6 mb-16">
        <div className="max-w-6xl mx-auto">
          {/* Back button */}
          <Link 
            href="/#work"
            className={`inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-all duration-500 mb-8 group ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
            }`}
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to projects
          </Link>

          {/* Category badge */}
          <div className={`transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/5 border border-foreground/10 text-sm text-muted-foreground mb-6">
              {project.categoryLabel ?? project.category}
              <ChevronRight className="w-3 h-3" />
              {formatShortDate(project.publishedAt)}
            </span>
          </div>

          {/* Title */}
          <h1 
            className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {project.title}
          </h1>

          {/* Short description */}
          <p className={`text-xl text-muted-foreground max-w-3xl mb-8 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            {project.description ?? getStorySnippet(project.story)}
          </p>

          {/* Meta info */}
          <div className={`flex flex-wrap gap-6 mb-12 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}>
            {project.client && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="w-4 h-4" />
                <span>{project.client}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>{formatShortDate(project.publishedAt)}</span>
            </div>
            {project.duration && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{project.duration}</span>
              </div>
            )}
          </div>

          {/* Live link button */}
          {project.externalLink && (
            <div className={`transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <Button asChild size="lg" className="rounded-full group">
                <a href={project.externalLink} target="_blank" rel="noopener noreferrer">
                  Visit Project
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Hero Image */}
      <section className={`px-6 mb-24 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <div className="max-w-6xl mx-auto">
          <div className={`aspect-video rounded-2xl overflow-hidden bg-gradient-to-br ${project.gradient ?? 'from-accent/30 via-foreground/15 to-transparent'} relative`}>
            {/* Hero thumbnail */}
            <Image
              src={project.thumbnail}
              alt={`${project.title} hero thumbnail`}
              fill
              className="object-cover opacity-85 pointer-events-none"
              sizes="(max-width: 1024px) 100vw, 64rem"
              priority
            />

            {/* Decorative elements */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 rounded-full bg-foreground/5 blur-3xl" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl font-bold text-foreground/10" style={{ fontFamily: 'var(--font-display)' }}>
                {project.title.charAt(0)}
              </span>
            </div>
            {/* Border */}
            <div className="absolute inset-0 rounded-2xl border border-foreground/10" />
          </div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* About the Project */}
              <div className={`transition-all duration-700 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                  About the Project
                </h2>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {project.story}
                </p>
              </div>

              {/* Key Features */}
              {(project.features ?? []).length > 0 && (
                <div className={`transition-all duration-700 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                    Key Features
                  </h2>
                  <ul className="space-y-4">
                    {(project.features ?? []).map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-muted-foreground"
                      >
                        <span className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <ArrowUpRight className="w-3 h-3 text-accent" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Additional Images */}
              {project.gallery.length > 0 && (
                <div className={`transition-all duration-700 delay-800 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                  <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>
                    Project Gallery
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.gallery.map((src, index) => (
                      <div
                        key={src}
                      className={`aspect-video rounded-xl overflow-hidden bg-gradient-to-br ${project.gradient ?? 'from-accent/30 via-foreground/15 to-transparent'} relative group cursor-pointer`}
                      >
                        <Image
                          src={src}
                          alt={`${project.title} screenshot ${index + 1}`}
                          fill
                          className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105 pointer-events-none"
                          sizes="(max-width: 640px) 90vw, 45vw"
                        />

                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-2xl font-bold text-foreground/10" style={{ fontFamily: 'var(--font-display)' }}>
                            {index + 1}
                          </span>
                        </div>
                        <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-sm text-foreground">View Image</span>
                        </div>
                        <div className="absolute inset-0 rounded-xl border border-foreground/10" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Role Card */}
              {project.role && (
                <div className={`p-6 rounded-2xl bg-foreground/5 border border-foreground/10 transition-all duration-700 delay-600 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  <h3 className="text-sm font-medium text-muted-foreground mb-2">My Role</h3>
                  <p className="text-lg font-semibold">{project.role}</p>
                </div>
              )}

              {/* Technologies */}
              {(project.techStack ?? []).length > 0 && (
                <div className={`p-6 rounded-2xl bg-foreground/5 border border-foreground/10 transition-all duration-700 delay-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}>
                  <h3 className="text-sm font-medium text-muted-foreground mb-4">Tech Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {(project.techStack ?? []).map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 rounded-full bg-background text-sm border border-foreground/10 hover:border-foreground/30 transition-colors cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Card */}
              <div className={`p-6 rounded-2xl bg-gradient-to-br ${project.gradient ?? 'from-accent/30 via-foreground/15 to-transparent'} border border-foreground/10 transition-all duration-700 delay-800 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}>
                <h3 className="text-lg font-semibold mb-2">Interested in working together?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {"Let's discuss your next project and bring your ideas to life."}
                </p>
                <Button asChild className="w-full rounded-full">
                  <Link href="/#contact">
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation to other projects */}
      <section className="px-6 mt-24 pt-16 border-t border-border/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center">
            <Link 
              href="/#work"
              className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              <span>All Projects</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
