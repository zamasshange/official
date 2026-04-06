"use client"

import { useRef, useEffect, useState } from "react"
import { MapPin, Calendar, Award, Rocket, Heart, Code2, Palette, Video, Sparkles } from "lucide-react"
import Image from "next/image"

const milestones = [
  {
    year: "Early Days",
    title: "The Spark",
    description: "Discovered a passion for technology and design in humble beginnings, teaching myself to code and create.",
    icon: Sparkles,
  },
  {
    year: "Growth",
    title: "Building Foundation",
    description: "Spent countless hours mastering full-stack development, UI/UX principles, and video production techniques.",
    icon: Code2,
  },
  {
    year: "Breakthrough",
    title: "Finding My Voice",
    description: "Combined technical skills with creative vision to develop a unique approach to digital experiences.",
    icon: Palette,
  },
  {
    year: "Present",
    title: "Making Impact",
    description: "Working with clients worldwide, building a community of 30K+ followers, and pushing creative boundaries daily.",
    icon: Rocket,
  },
]

const skills = [
  { label: "Full-Stack Development", icon: Code2 },
  { label: "UI/UX Design", icon: Palette },
  { label: "Video Production", icon: Video },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [activeTimeline, setActiveTimeline] = useState(0)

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

  // Auto-advance timeline
  useEffect(() => {
    if (!isVisible) return
    const interval = setInterval(() => {
      setActiveTimeline((prev) => (prev + 1) % milestones.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <section ref={sectionRef} id="about" className="py-32 px-6 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-radial from-accent/5 via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-sm text-accent tracking-widest uppercase mb-4">
            My Journey
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            The Story Behind
            <br />
            <span className="text-muted-foreground">the Pixels</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left side - Story */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            {/* Main story card */}
            <div className="relative p-8 sm:p-10 rounded-3xl bg-card border border-border/50 mb-8 overflow-hidden">
              {/* Decorative gradient */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-full" />
              
              <div className="relative">
                {/* Profile photo */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-accent/30 shadow-lg shadow-accent/10">
                    <Image
                      src="/images/zama-profile.jpg"
                      alt="Zama Shange"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Zama Shange</h3>
                    <p className="text-sm text-muted-foreground">Digital Creator & Developer</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-xs text-emerald-500 font-medium">Available for work</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-5 text-muted-foreground leading-relaxed">
                  <p className="text-lg text-foreground font-medium">
                    {"From humble beginnings to pioneering digital experiences—my journey is a testament to what's possible with relentless determination."}
                  </p>
                  
                  <p>
                    {"Growing up, I didn't have access to the resources many take for granted. What I did have was an insatiable curiosity and an old computer that became my gateway to a new world. I taught myself to code through online tutorials, designed interfaces that existed only in my imagination, and dreamed of creating experiences that would one day inspire others."}
                  </p>
                  
                  <p>
                    {"The path wasn't easy. There were countless nights of debugging, failed projects, and moments of doubt. But every setback became a stepping stone. Every challenge taught me resilience. I realized that success isn't about where you start—it's about the fire that keeps you moving forward."}
                  </p>
                  
                  <p>
                    {"Today, I work with clients and brands across the globe, helping them translate their visions into digital reality. Whether it's architecting complex applications, designing intuitive interfaces, or producing compelling video content, I bring the same hunger and dedication that got me here. My rapid ascent in this field isn't luck—it's the result of treating every project as an opportunity to grow and every client as a partner in something meaningful."}
                  </p>

                  <p className="text-foreground font-medium">
                    {"I believe that great work comes from great collaboration. Let's build something extraordinary together."}
                  </p>
                </div>

                {/* Skills badges */}
                <div className="flex flex-wrap gap-3 mt-8 pt-6 border-t border-border/50">
                  {skills.map((skill) => (
                    <div
                      key={skill.label}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border/50"
                    >
                      <skill.icon className="w-4 h-4 text-accent" />
                      <span className="text-sm font-medium">{skill.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Location & availability */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-card border border-border/50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Based In</p>
                  <p className="font-semibold">South Africa</p>
                </div>
              </div>
              <div className="p-5 rounded-2xl bg-card border border-border/50 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-emerald-500" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">Status</p>
                  <p className="font-semibold text-emerald-500">Available</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Timeline & Visual */}
          <div className={`transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            {/* Interactive timeline */}
            <div className="relative">
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-accent" />
                My Journey
              </h3>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-border" />
                <div 
                  className="absolute left-6 top-0 w-[2px] bg-accent transition-all duration-500"
                  style={{ height: `${((activeTimeline + 1) / milestones.length) * 100}%` }}
                />

                {/* Timeline items */}
                <div className="space-y-6">
                  {milestones.map((milestone, index) => (
                    <button
                      key={milestone.year}
                      onClick={() => setActiveTimeline(index)}
                      className={`relative flex gap-6 text-left w-full group transition-all duration-500 ${
                        index === activeTimeline ? 'opacity-100' : 'opacity-50 hover:opacity-75'
                      }`}
                    >
                      {/* Dot */}
                      <div className={`relative z-10 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        index === activeTimeline 
                          ? 'bg-accent text-background scale-100' 
                          : 'bg-secondary text-muted-foreground scale-90'
                      }`}>
                        <milestone.icon className="w-5 h-5" />
                      </div>

                      {/* Content */}
                      <div className={`flex-1 p-5 rounded-2xl transition-all duration-300 ${
                        index === activeTimeline 
                          ? 'bg-card border border-accent/30' 
                          : 'bg-transparent border border-transparent'
                      }`}>
                        <span className="text-xs text-accent font-semibold tracking-wider uppercase">{milestone.year}</span>
                        <h4 className="text-lg font-bold mt-1">{milestone.title}</h4>
                        <p className={`text-sm text-muted-foreground mt-2 transition-all duration-300 ${
                          index === activeTimeline ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                        }`}>
                          {milestone.description}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Values card */}
            <div className="mt-10 p-8 rounded-3xl bg-gradient-to-br from-accent/10 via-card to-card border border-accent/20">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-6 h-6 text-accent" />
                <h4 className="text-lg font-bold">What Drives Me</h4>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-accent">1</span>
                  </span>
                  <div>
                    <p className="font-medium">Authenticity Over Perfection</p>
                    <p className="text-sm text-muted-foreground">Real connections come from genuine work, not polished facades.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-accent">2</span>
                  </span>
                  <div>
                    <p className="font-medium">Continuous Growth</p>
                    <p className="text-sm text-muted-foreground">Every project is an opportunity to learn something new.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-accent">3</span>
                  </span>
                  <div>
                    <p className="font-medium">Impact That Matters</p>
                    <p className="text-sm text-muted-foreground">Creating work that inspires and empowers others.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
