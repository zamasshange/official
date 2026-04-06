import { Navigation } from "@/components/navigation"
import { Hero } from "@/components/hero"
import { FeaturedWork } from "@/components/featured-work"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { SocialProof } from "@/components/social-proof"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <FeaturedWork />
      <Services />
      <About />
      <SocialProof />
      <Contact />
      <Footer />
    </main>
  )
}
