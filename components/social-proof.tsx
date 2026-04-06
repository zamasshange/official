"use client"

import { Instagram, Users, Heart, Sparkles } from "lucide-react"
import { useState, useEffect, useRef } from "react"

const instagramPosts = [
  { id: 1, gradient: "from-rose-500/30 to-orange-500/30", likes: "2.4K" },
  { id: 2, gradient: "from-blue-500/30 to-cyan-500/30", likes: "1.8K" },
  { id: 3, gradient: "from-emerald-500/30 to-teal-500/30", likes: "3.1K" },
  { id: 4, gradient: "from-amber-500/30 to-yellow-500/30", likes: "2.7K" },
]

function AnimatedCounter({ target, duration = 2000 }: { target: number, duration?: number }) {
  const [count, setCount] = useState(0)
  const counterRef = useRef<HTMLSpanElement>(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true)
          let startTime: number
          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime
            const progress = Math.min((currentTime - startTime) / duration, 1)
            const easeOut = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(easeOut * target))
            if (progress < 1) {
              requestAnimationFrame(animate)
            }
          }
          requestAnimationFrame(animate)
        }
      },
      { threshold: 0.5 }
    )

    if (counterRef.current) {
      observer.observe(counterRef.current)
    }

    return () => observer.disconnect()
  }, [target, duration, hasAnimated])

  return <span ref={counterRef}>{count.toLocaleString()}</span>
}

export function SocialProof() {
  const [hoveredPost, setHoveredPost] = useState<number | null>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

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

  return (
    <section ref={sectionRef} className="py-32 px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/30 to-background pointer-events-none" />
      
      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-pink-500/5 blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full bg-orange-500/5 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <div className={`flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gradient-to-r from-pink-500 to-orange-500" />
              <span className="text-sm text-muted-foreground tracking-widest uppercase flex items-center gap-2">
                <Users className="w-4 h-4" />
                Community
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
                Join the Journey
              </span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-md">
              Follow along as I share behind-the-scenes content, design inspiration, and creative insights.
            </p>
          </div>

          {/* Follower count card */}
          <div className="group p-6 rounded-3xl bg-card border border-border/50 hover:border-pink-500/30 transition-all duration-500 relative overflow-hidden">
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 via-transparent to-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative flex items-center gap-5">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center shadow-lg shadow-pink-500/20 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  <Instagram className="w-8 h-8 text-white" />
                </div>
                {/* Notification badge */}
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-card flex items-center justify-center">
                  <Sparkles className="w-2 h-2 text-white" />
                </div>
              </div>
              <div>
                <p className="text-4xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
                  <AnimatedCounter target={30000} />+
                </p>
                <p className="text-sm text-muted-foreground">Followers on Instagram</p>
              </div>
            </div>
          </div>
        </div>

        {/* Instagram grid with enhanced animations */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instagramPosts.map((post, index) => (
            <a
              key={post.id}
              href="https://instagram.com/drakeoftlm_"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredPost(post.id)}
              onMouseLeave={() => setHoveredPost(null)}
              className={`group aspect-square rounded-3xl overflow-hidden relative transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              } ${hoveredPost && hoveredPost !== post.id ? "scale-95 opacity-60" : "scale-100"}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Placeholder gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${post.gradient} transition-all duration-500`} />
              
              {/* Animated mesh background */}
              <div 
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.1) 0%, transparent 50%),
                                    radial-gradient(circle at 70% 70%, rgba(255,255,255,0.05) 0%, transparent 50%)`
                }}
              />
              
              {/* Grid pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] opacity-50" />
              
              {/* Hover overlay with slide animation */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                    {post.likes}
                  </div>
                  <Instagram className="w-5 h-5 text-foreground" />
                </div>
              </div>

              {/* Center icon on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                  <Instagram className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Border */}
              <div className="absolute inset-0 rounded-3xl border border-white/10 group-hover:border-white/20 transition-colors duration-300" />
              
              {/* Shine effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </a>
          ))}
        </div>

        {/* CTA with playful animation */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <a
            href="https://instagram.com/drakeoftlm_"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 text-white font-medium hover:shadow-lg hover:shadow-pink-500/25 hover:scale-105 transition-all duration-300"
          >
            <Instagram className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            Follow @drakeoftlm_
            <span className="px-2 py-0.5 rounded-full bg-white/20 text-xs">30K+</span>
          </a>
        </div>
      </div>
    </section>
  )
}
