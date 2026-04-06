import Link from "next/link"
import { services } from "@/lib/services-data"
import { Sparkles, ArrowRight } from "lucide-react"

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 mb-6 px-4 py-2 rounded-full border border-border/50 bg-secondary/20">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm uppercase tracking-[0.24em] text-muted-foreground">Social Growth Services</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6" style={{ fontFamily: 'var(--font-display)' }}>
            Growth services for social media and streaming platforms
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl mx-auto">
            Explore growth solutions designed to increase visibility, engagement and audience quality across the platforms that matter most. Each service page explains the process, expected timelines and how you can connect with us directly.
          </p>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group relative rounded-3xl bg-card border border-border/50 p-8 overflow-hidden transition hover:-translate-y-1 hover:border-accent/30 hover:shadow-xl"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-10 pointer-events-none`} />
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-3xl bg-gradient-to-br ${service.iconBg} flex items-center justify-center mb-6 shadow-lg`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'var(--font-display)' }}>{service.title}</h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.stats.map((stat) => (
                    <span key={stat} className="px-3 py-1.5 rounded-full bg-secondary/50 text-xs font-medium text-muted-foreground border border-border/50">
                      {stat}
                    </span>
                  ))}
                </div>
                <div className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                  View details
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
