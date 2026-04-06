"use client"

import { useRef, useEffect, useState } from "react"
import Link from "next/link"
import { Code2, Palette, Monitor, Video, Sparkles, Zap, Layers, Play, Instagram, Youtube, Facebook, Twitter, Music, Headphones, Radio } from "lucide-react"
import { BrandLogo } from "@/components/brand-logos"
import { services } from "@/lib/services-data"

function ServiceCard({ service, index }: { service: typeof services[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 150)
        }
      },
      { threshold: 0.1 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [index])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
  }

  return (
    <Link href={`/services/${service.slug}`} className="group relative rounded-3xl bg-card border border-border/50 overflow-hidden transition-all duration-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-accent/50">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative h-full ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
      >
      {/* Animated spotlight */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at center, rgba(255,255,255,0.08) 0%, transparent 70%)`,
          left: mousePosition.x - 250,
          top: mousePosition.y - 250,
        }}
      />

      {/* Gradient background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      {/* Content */}
      <div className="relative p-8 lg:p-10">
        {/* Number badge */}
        <div className="absolute top-6 right-6 text-6xl font-black text-foreground/[0.03] group-hover:text-foreground/[0.08] transition-colors duration-500" style={{ fontFamily: 'var(--font-display)' }}>
          {service.number}
        </div>

        {/* Icon with animated gradient */}
        <div className="relative mb-8">
          <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.iconBg} flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
            {service.logoType ? (
              <BrandLogo name={service.logoType} className="w-8 h-8" />
            ) : (
              <service.icon className="w-8 h-8 text-white" />
            )}
          </div>
          {/* Floating particles on hover */}
          <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gradient-to-br ${service.iconBg} opacity-0 group-hover:opacity-100 group-hover:-translate-y-2 group-hover:translate-x-2 transition-all duration-500 delay-100`} />
          <div className={`absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-gradient-to-br ${service.iconBg} opacity-0 group-hover:opacity-100 group-hover:translate-y-2 group-hover:-translate-x-2 transition-all duration-500 delay-200`} />
        </div>

        {/* Title with underline animation */}
        <h3 className="text-2xl font-bold mb-4 relative inline-block" style={{ fontFamily: 'var(--font-display)' }}>
          {service.title}
          <span className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${service.iconBg} w-0 group-hover:w-full transition-all duration-500`} />
        </h3>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed mb-8 group-hover:text-foreground/80 transition-colors duration-500">
          {service.description}
        </p>

        {/* Tech tags with staggered animation */}
        <div className="flex flex-wrap gap-2">
          {service.stats.map((stat, i) => (
            <span
              key={stat}
              className="px-3 py-1.5 text-xs font-medium bg-secondary/50 text-muted-foreground rounded-full border border-border/50 group-hover:border-border group-hover:bg-secondary transition-all duration-300"
              style={{ 
                transitionDelay: isHovered ? `${i * 50}ms` : "0ms",
                transform: isHovered ? "translateY(0)" : "translateY(4px)",
                opacity: isHovered ? 1 : 0.7
              }}
            >
              {stat}
            </span>
          ))}
        </div>

        {/* Arrow indicator */}
        <div className="absolute bottom-8 right-8 w-10 h-10 rounded-full border border-border/50 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-500">
          <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>

      {/* Border glow on hover */}
      <div className={`absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-white/10 transition-colors duration-500`} />
    </div>
    </Link>
  )
}

export function Services() {
  const headerRef = useRef<HTMLDivElement>(null)
  const [headerVisible, setHeaderVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeaderVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (headerRef.current) {
      observer.observe(headerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" className="py-32 px-6 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      {/* Animated orbs */}
      <div className="absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-blue-500/5 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 rounded-full bg-purple-500/5 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="max-w-7xl mx-auto relative">
        {/* Section Header */}
        <div 
          ref={headerRef}
          className={`text-center mb-20 transition-all duration-1000 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Decorative elements */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-border" />
            <span className="text-sm text-muted-foreground tracking-widest uppercase flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Capabilities
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-border" />
          </div>

          <h2 
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6" 
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground to-foreground/50">
              What I Do
            </span>
          </h2>

          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Combining technical expertise with creative vision to deliver exceptional digital experiences and help you grow your online presence across social media and streaming platforms.
          </p>

          {/* Social Growth Intro */}
          <div className="mt-8 max-w-3xl mx-auto">
            <p className="text-muted-foreground text-base leading-relaxed">
              In today's digital landscape, visibility is everything. Our comprehensive social media and streaming growth services help creators, businesses, and artists expand their reach, build engaged audiences, and achieve sustainable growth across all major platforms. From targeted follower acquisition to engagement optimization, we provide professional, responsible growth solutions that align with platform guidelines and best practices.
            </p>
          </div>

          {/* Animated line */}
          <div className="mt-8 flex justify-center">
            <div className="w-24 h-1 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 animate-pulse" />
          </div>
        </div>

        {/* Services Grid - Bento style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${headerVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-border/50 bg-secondary/30 backdrop-blur-sm">
            <Zap className="w-4 h-4 text-accent" />
            <span className="text-sm text-muted-foreground">
              Ready to boost your online presence?
            </span>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              Start Growing Today
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
