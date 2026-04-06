"use client"

import { Instagram, Mail, Github, Linkedin, Heart, ArrowUp } from "lucide-react"
import { useState, useEffect } from "react"

const socialLinks = [
  { 
    icon: Instagram, 
    href: "https://instagram.com/drakeoftlm_", 
    label: "Instagram",
    gradient: "from-pink-500 to-orange-500",
    hoverGradient: "group-hover:from-pink-400 group-hover:to-orange-400"
  },
  { 
    icon: Mail, 
    href: "mailto:burdolar@gmail.com", 
    label: "Email",
    gradient: "from-blue-500 to-cyan-500",
    hoverGradient: "group-hover:from-blue-400 group-hover:to-cyan-400"
  },
  { 
    icon: Github, 
    href: "https://github.com/shangezama", 
    label: "GitHub",
    gradient: "from-gray-600 to-gray-400",
    hoverGradient: "group-hover:from-gray-500 group-hover:to-gray-300"
  },
  { 
    icon: Linkedin, 
    href: "https://linkedin.com/in/zama-shange-344166298", 
    label: "LinkedIn",
    gradient: "from-blue-600 to-blue-400",
    hoverGradient: "group-hover:from-blue-500 group-hover:to-blue-300"
  },
]

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative py-16 px-6 border-t border-border/50 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/30 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative">
        <div className="flex flex-col items-center gap-8">
          {/* Main content */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 w-full">
            {/* Logo and tagline */}
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
                Zama Shange
              </span>
              <span className="text-sm text-muted-foreground">
                Digital Creator & Developer
              </span>
            </div>

            {/* Social links with playful animations */}
            <div className="flex items-center gap-3">
              {socialLinks.map((link, index) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-12 h-12 rounded-full bg-secondary/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-white hover:border-transparent transition-all duration-500 overflow-hidden"
                  style={{ animationDelay: `${index * 100}ms` }}
                  aria-label={link.label}
                >
                  {/* Gradient background on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${link.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  {/* Icon with bounce animation */}
                  <link.icon className="w-5 h-5 relative z-10 group-hover:scale-110 group-hover:-rotate-12 transition-all duration-300" />
                  
                  {/* Ripple effect */}
                  <div className="absolute inset-0 rounded-full border-2 border-white/0 group-hover:border-white/20 group-hover:scale-150 transition-all duration-500 opacity-0 group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </div>

          {/* Divider with animation */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {/* Bottom row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 w-full text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <span>© {new Date().getFullYear()} Burdolar Inc.</span>
            </div>

            <div className="flex items-center gap-6">
              <span className="hover:text-foreground transition-colors cursor-default">
                Creating digital experiences
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 rounded-full bg-secondary/80 backdrop-blur-sm border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-accent/50 hover:bg-secondary transition-all duration-500 z-50 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </footer>
  )
}
