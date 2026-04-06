import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Folder } from "lucide-react"

export default function ProjectNotFound() {
  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-8">
          <Folder className="w-10 h-10 text-accent" />
        </div>

        <h1 
          className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Project Not Found
        </h1>
        
        <p className="text-muted-foreground mb-8 leading-relaxed">
          {"This project doesn't exist or may have been removed. Check out my other work instead!"}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="rounded-full">
            <Link href="/projects">
              <Folder className="w-4 h-4 mr-2" />
              All Projects
            </Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
