"use client"

import { useRef, useEffect, useState } from "react"
import { ArrowLeft, CheckCircle, Phone, Mail, Instagram, Linkedin, Sparkles, ChevronDown, Code2, Palette, Monitor, Video, Youtube, Facebook, Twitter, Music, Headphones, Radio } from "lucide-react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { BrandLogo } from "@/components/brand-logos"
import { serviceDetails, contactInfo } from "@/lib/service-details"

interface ServiceDetailProps {
  service: {
    title: string
    description: string
    gradient: string
    iconBg: string
    stats: string[]
    number: string
    slug: string
    logoType?: string
  }
}

export function ServiceDetail({ service }: ServiceDetailProps) {
  const router = useRouter()
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const details = serviceDetails[service.slug]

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

  const scrollToContact = () => {
    // If on the same page, scroll to contact
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    } else {
      // Navigate to home and scroll to contact
      router.push('/#contact')
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={sectionRef} className="py-32 px-6 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className={`absolute top-1/4 -left-32 w-64 h-64 rounded-full bg-accent/5 blur-3xl transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />
        <div className={`absolute bottom-1/4 -right-32 w-64 h-64 rounded-full bg-accent/5 blur-3xl transition-opacity duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`} />

        <div className="max-w-4xl mx-auto relative">
          {/* Service Icon & Title */}
          <div className={`text-center mb-12 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="flex justify-center mb-8">
              <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${service.iconBg} flex items-center justify-center shadow-lg`}>
                {service.logoType ? (
                  <BrandLogo name={service.logoType} className="w-10 h-10" />
                ) : (
                  <Sparkles className="w-10 h-10 text-white" />
                )}
              </div>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6" style={{ fontFamily: 'var(--font-display)' }}>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-foreground via-foreground to-foreground/50">
                {service.title}
              </span>
            </h1>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
              {service.description}
            </p>
          </div>

          {/* Key Offerings */}
          <div className={`mb-16 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h2 className="text-2xl font-bold mb-8 text-center">Key Offerings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.stats.map((stat, index) => (
                <div key={stat} className="flex items-center gap-3 p-4 rounded-xl bg-secondary/30 border border-border/50">
                  <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                  <span className="text-sm font-medium">{stat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{ fontFamily: 'var(--font-display)' }}>Overview</h2>
          <p className="text-muted-foreground text-lg leading-relaxed text-center">
            {details.overview}
          </p>
          <div className="mt-8 rounded-3xl border border-border/50 bg-card p-8">
            <h3 className="text-xl font-bold mb-3">Delivery & Expectations</h3>
            <p className="text-muted-foreground leading-relaxed">{details.delivery}</p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center" style={{ fontFamily: 'var(--font-display)' }}>How It Works</h2>
          <div className="space-y-6">
            {details.howItWorks.map((step, index) => (
              <div key={index} className="flex items-start gap-6 p-6 rounded-xl bg-card border border-border/50">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-accent">{index + 1}</span>
                </div>
                <p className="text-muted-foreground leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center" style={{ fontFamily: 'var(--font-display)' }}>Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {details.benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4 p-6 rounded-xl bg-card border border-border/50">
                <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <p className="text-muted-foreground leading-relaxed">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center" style={{ fontFamily: 'var(--font-display)' }}>Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="space-y-4">
            {details.faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="bg-card border border-border/50 rounded-xl px-6">
                <AccordionTrigger className="text-left hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)' }}>Ready to Get Started?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss how I can help you achieve your goals. Get in touch to start your growth journey today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button onClick={scrollToContact} size="lg" className="px-8">
              I'm Interested
              <ChevronDown className="w-4 h-4 ml-2" />
            </Button>
            <Button variant="outline" size="lg" onClick={scrollToContact} className="px-8">
              Start Growing Today
            </Button>
          </div>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <a
              href={`tel:${contactInfo.phone}`}
              className="flex items-center justify-center gap-3 p-4 rounded-xl bg-card border border-border/50 hover:border-accent/50 transition-colors"
            >
              <Phone className="w-5 h-5 text-accent" />
              <div className="text-left">
                <div className="text-sm font-medium">Phone</div>
                <div className="text-xs text-muted-foreground">{contactInfo.phone}</div>
              </div>
            </a>

            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center justify-center gap-3 p-4 rounded-xl bg-card border border-border/50 hover:border-accent/50 transition-colors"
            >
              <Mail className="w-5 h-5 text-accent" />
              <div className="text-left">
                <div className="text-sm font-medium">Email</div>
                <div className="text-xs text-muted-foreground">{contactInfo.email}</div>
              </div>
            </a>

            <a
              href={`https://instagram.com/${contactInfo.instagram.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 p-4 rounded-xl bg-card border border-border/50 hover:border-accent/50 transition-colors"
            >
              <Instagram className="w-5 h-5 text-accent" />
              <div className="text-left">
                <div className="text-sm font-medium">Instagram</div>
                <div className="text-xs text-muted-foreground">{contactInfo.instagram}</div>
              </div>
            </a>

            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 p-4 rounded-xl bg-card border border-border/50 hover:border-accent/50 transition-colors"
            >
              <Linkedin className="w-5 h-5 text-accent" />
              <div className="text-left">
                <div className="text-sm font-medium">LinkedIn</div>
                <div className="text-xs text-muted-foreground">Zama Shange</div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}