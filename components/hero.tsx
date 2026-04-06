"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowDown, Mail, Sparkles } from "lucide-react"

const floatingWords = ["Developer", "Designer", "Creator", "Innovator"]

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentWordIndex, setCurrentWordIndex] = useState(0)
  const [isWordVisible, setIsWordVisible] = useState(true)

  // Mouse parallax effect
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { width, height } = container.getBoundingClientRect()
      const x = (clientX / width - 0.5) * 30
      const y = (clientY / height - 0.5) * 30
      container.style.setProperty("--mouse-x", `${x}px`)
      container.style.setProperty("--mouse-y", `${y}px`)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Word rotation effect
  useEffect(() => {
    const interval = setInterval(() => {
      setIsWordVisible(false)
      setTimeout(() => {
        setCurrentWordIndex((prev) => (prev + 1) % floatingWords.length)
        setIsWordVisible(true)
      }, 400)
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ "--mouse-x": "0px", "--mouse-y": "0px" } as React.CSSProperties}
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-background">
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            background: `
              radial-gradient(ellipse 80% 50% at calc(50% + var(--mouse-x)) calc(30% + var(--mouse-y)), rgba(120, 119, 198, 0.15), transparent),
              radial-gradient(ellipse 60% 40% at calc(70% + var(--mouse-x)) calc(60% + var(--mouse-y)), rgba(255, 182, 115, 0.12), transparent),
              radial-gradient(ellipse 50% 30% at calc(30% + var(--mouse-x)) calc(70% + var(--mouse-y)), rgba(120, 119, 198, 0.08), transparent)
            `
          }}
        />
        {/* Grain texture overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Animated floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-accent/50 animate-ping" style={{ animationDuration: "3s" }} />
      <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-blue-400/50 animate-ping" style={{ animationDuration: "4s", animationDelay: "1s" }} />
      <div className="absolute bottom-1/3 left-1/3 w-1 h-1 rounded-full bg-purple-400/50 animate-ping" style={{ animationDuration: "3.5s", animationDelay: "0.5s" }} />
      <div className="absolute bottom-1/4 right-1/3 w-2 h-2 rounded-full bg-pink-400/30 animate-ping" style={{ animationDuration: "4.5s", animationDelay: "2s" }} />

      {/* Grid lines with subtle animation */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black_40%,transparent_100%)]" 
        style={{
          transform: `translate(calc(var(--mouse-x) * -0.5), calc(var(--mouse-y) * -0.5))`
        }}
      />

      {/* Decorative corner elements */}
      <div className="absolute top-20 left-10 w-20 h-20 border-l-2 border-t-2 border-border/20 rounded-tl-3xl animate-in fade-in duration-1000 delay-1000" />
      <div className="absolute top-20 right-10 w-20 h-20 border-r-2 border-t-2 border-border/20 rounded-tr-3xl animate-in fade-in duration-1000 delay-1000" />
      <div className="absolute bottom-20 left-10 w-20 h-20 border-l-2 border-b-2 border-border/20 rounded-bl-3xl animate-in fade-in duration-1000 delay-1000" />
      <div className="absolute bottom-20 right-10 w-20 h-20 border-r-2 border-b-2 border-border/20 rounded-br-3xl animate-in fade-in duration-1000 delay-1000" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Eyebrow with sparkle animation */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-secondary/50 backdrop-blur-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000 group hover:border-accent/50 transition-colors cursor-default">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
          </span>
          <span className="text-sm text-muted-foreground tracking-wide group-hover:text-foreground transition-colors">Available for projects</span>
          <Sparkles className="w-3 h-3 text-accent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>

        {/* Name with letter animation */}
        <h1 
          className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150" 
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="inline-block hover:scale-105 transition-transform duration-300 cursor-default">Z</span>
          <span className="inline-block hover:scale-105 transition-transform duration-300 cursor-default">a</span>
          <span className="inline-block hover:scale-105 transition-transform duration-300 cursor-default">m</span>
          <span className="inline-block hover:scale-105 transition-transform duration-300 cursor-default">a</span>
          <span className="inline-block mx-4"> </span>
          <span className="inline-block hover:scale-105 transition-transform duration-300 cursor-default">S</span>
          <span className="inline-block hover:scale-105 transition-transform duration-300 cursor-default">h</span>
          <span className="inline-block hover:scale-105 transition-transform duration-300 cursor-default">a</span>
          <span className="inline-block hover:scale-105 transition-transform duration-300 cursor-default">n</span>
          <span className="inline-block hover:scale-105 transition-transform duration-300 cursor-default">g</span>
          <span className="inline-block hover:scale-105 transition-transform duration-300 cursor-default">e</span>
        </h1>

        {/* Rotating word headline */}
        <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground font-light mb-4 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300 max-w-3xl mx-auto">
          <span className="text-foreground/80">Digital</span>{" "}
          <span 
            className={`inline-block min-w-[140px] sm:min-w-[180px] text-accent transition-all duration-400 ${
              isWordVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
            }`}
          >
            {floatingWords[currentWordIndex]}
          </span>
        </p>

        {/* Creative tagline */}
        <p className="text-lg sm:text-xl text-muted-foreground/80 max-w-2xl mx-auto mb-4 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-400">
          Where Code Meets Visual Storytelling
        </p>

        {/* Subtext */}
        <p className="text-base text-muted-foreground/60 max-w-xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-500">
          Crafting modern digital experiences through development, design, and video production.
        </p>

        {/* CTA Buttons with enhanced hover effects */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-700">
          <Button 
            size="lg" 
            className="group relative px-8 py-6 text-base bg-foreground text-background hover:bg-foreground/90 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-foreground/10 overflow-hidden"
            onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span className="relative z-10 flex items-center">
              View Work
              <ArrowDown className="ml-2 h-4 w-4 group-hover:translate-y-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-accent/0 via-accent/20 to-accent/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="group px-8 py-6 text-base rounded-full border-border/50 hover:bg-secondary/50 hover:border-border transition-all duration-300 overflow-hidden"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <Mail className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
            Get In Touch
          </Button>
        </div>

        {/* Social proof mini */}
        <div className="mt-12 flex items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-900">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 border-2 border-background" />
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 border-2 border-background" />
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 border-2 border-background" />
            </div>
            <span>30K+ Instagram followers</span>
          </div>
          <div className="w-px h-4 bg-border" />
          <span className="text-sm text-muted-foreground">Based in South Africa</span>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-in fade-in duration-1000 delay-1000">
        <div className="flex flex-col items-center gap-2 group cursor-pointer" onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>
          <span className="text-xs text-muted-foreground tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2 group-hover:border-accent/50 transition-colors">
            <div className="w-1 h-2 bg-muted-foreground/50 rounded-full animate-bounce group-hover:bg-accent transition-colors" />
          </div>
        </div>
      </div>
    </section>
  )
}
