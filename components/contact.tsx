"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail, Instagram, Send, ArrowUpRight, Phone, Github, Linkedin, Sparkles, CheckCircle } from "lucide-react"

const contactMethods = [
  {
    icon: Phone,
    label: "Phone",
    value: "+27 50 024 1799",
    href: "tel:+27500241799",
    color: "from-emerald-500/20 to-emerald-500/5",
  },
  {
    icon: Mail,
    label: "Primary Email",
    value: "burdolar@gmail.com",
    href: "mailto:burdolar@gmail.com",
    color: "from-blue-500/20 to-blue-500/5",
  },
  {
    icon: Mail,
    label: "Secondary Email",
    value: "burdolar@icloud.com",
    href: "mailto:burdolar@icloud.com",
    color: "from-sky-500/20 to-sky-500/5",
  },
]

const socialLinks = [
  {
    icon: Instagram,
    label: "Instagram",
    value: "@drakeoftlm_",
    href: "https://instagram.com/drakeoftlm_",
    color: "from-pink-500/20 via-purple-500/20 to-orange-500/20",
    followers: "30K+",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "@shangezama",
    href: "https://github.com/shangezama",
    color: "from-neutral-500/20 to-neutral-500/5",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "Zama Shange",
    href: "https://linkedin.com/in/zama-shange-344166298",
    color: "from-blue-600/20 to-blue-600/5",
  },
]

export function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: "", email: "", subject: "", message: "" })
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  return (
    <section ref={sectionRef} id="contact" className="py-32 px-6 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm text-accent font-medium">{"Let's Connect"}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Get In Touch
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            {"Have a project in mind or just want to say hello? I'm always excited to connect with fellow creatives and potential collaborators."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left side - Contact info */}
          <div className={`lg:col-span-2 space-y-8 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            {/* Contact methods */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-accent" />
                Contact Details
              </h3>
              <div className="space-y-3">
                {contactMethods.map((method, index) => (
                  <a
                    key={method.label}
                    href={method.href}
                    className="group relative flex items-center gap-4 p-4 rounded-2xl bg-card border border-border/50 hover:border-accent/50 transition-all duration-500 overflow-hidden"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {/* Gradient background on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${method.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    
                    <div className="relative w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <method.icon className="w-5 h-5 text-foreground" />
                    </div>
                    <div className="relative flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{method.label}</p>
                      <p className="font-medium truncate">{method.value}</p>
                    </div>
                    <ArrowUpRight className="relative w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* Social links */}
            <div>
              <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-accent" />
                Social Media
              </h3>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center gap-4 p-4 rounded-2xl bg-card border border-border/50 hover:border-accent/50 transition-all duration-500 overflow-hidden"
                    style={{ transitionDelay: `${(index + 3) * 100}ms` }}
                  >
                    {/* Gradient background on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${social.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                    
                    <div className="relative w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <social.icon className="w-5 h-5 text-foreground" />
                    </div>
                    <div className="relative flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{social.label}</p>
                      <p className="font-medium truncate">{social.value}</p>
                    </div>
                    {social.followers && (
                      <span className="relative px-2 py-1 text-xs font-medium bg-accent/20 text-accent rounded-full">
                        {social.followers}
                      </span>
                    )}
                    <ArrowUpRight className="relative w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-accent/10 to-transparent border border-accent/20 text-center">
                <p className="text-2xl font-bold text-accent" style={{ fontFamily: 'var(--font-display)' }}>24h</p>
                <p className="text-xs text-muted-foreground">Avg. Response</p>
              </div>
              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20 text-center">
                <p className="text-2xl font-bold text-emerald-500" style={{ fontFamily: 'var(--font-display)' }}>Open</p>
                <p className="text-xs text-muted-foreground">For Projects</p>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div className={`lg:col-span-3 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <form onSubmit={handleSubmit} className="relative p-8 sm:p-10 rounded-3xl bg-card border border-border/50 overflow-hidden">
              {/* Decorative corner elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-accent/10 to-transparent rounded-bl-full" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent/5 to-transparent rounded-tr-full" />
              
              <div className="relative space-y-6">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
                    <Send className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Send a Message</h3>
                    <p className="text-sm text-muted-foreground">{"I'll get back to you within 24 hours"}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm text-muted-foreground">
                      Your Name <span className="text-accent">*</span>
                    </label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="h-12 bg-secondary/50 border-border/50 focus:border-accent rounded-xl transition-all duration-300 focus:shadow-[0_0_0_4px_rgba(255,200,150,0.1)]"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm text-muted-foreground">
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="h-12 bg-secondary/50 border-border/50 focus:border-accent rounded-xl transition-all duration-300 focus:shadow-[0_0_0_4px_rgba(255,200,150,0.1)]"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm text-muted-foreground">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    type="text"
                    placeholder="Project inquiry, collaboration, or just saying hi..."
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="h-12 bg-secondary/50 border-border/50 focus:border-accent rounded-xl transition-all duration-300 focus:shadow-[0_0_0_4px_rgba(255,200,150,0.1)]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm text-muted-foreground">
                    Your Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    placeholder="Tell me about your project, your vision, and how I can help bring it to life..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full min-h-[180px] p-4 bg-secondary/50 border border-border/50 focus:border-accent rounded-xl resize-none text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-0 transition-all duration-300 focus:shadow-[0_0_0_4px_rgba(255,200,150,0.1)]"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className={`w-full h-14 rounded-xl font-semibold text-base transition-all duration-500 ${
                    isSubmitted
                      ? 'bg-emerald-500 hover:bg-emerald-500 text-white'
                      : 'bg-foreground text-background hover:bg-foreground/90 hover:scale-[1.02] hover:shadow-xl'
                  }`}
                >
                  {isSubmitted ? (
                    <span className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5" />
                      Message Sent Successfully!
                    </span>
                  ) : isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      Send Message
                      <Send className="w-5 h-5" />
                    </span>
                  )}
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  {"By submitting, you agree to a friendly conversation about your project."}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
