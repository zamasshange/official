import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        {/* 404 Number */}
        <div className="relative mb-8">
          <span 
            className="text-[150px] sm:text-[200px] font-bold text-foreground/5 leading-none select-none"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center">
              <span className="text-4xl font-bold text-accent" style={{ fontFamily: 'var(--font-display)' }}>?</span>
            </div>
          </div>
        </div>

        <h1 
          className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Page Not Found
        </h1>
        
        <p className="text-muted-foreground mb-8 leading-relaxed">
          {"Oops! The page you're looking for seems to have wandered off. Let's get you back on track."}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="rounded-full">
            <Link href="/">
              <Home className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/#work">
              <ArrowLeft className="w-4 h-4 mr-2" />
              View Projects
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
