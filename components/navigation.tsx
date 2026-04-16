"use client"

import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"

const navItems = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
]

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Determine active section only on home page
      if (isHomePage) {
        const sections = navItems.map(item => item.href.replace("/#", ""))
        for (const section of sections.reverse()) {
          const element = document.getElementById(section)
          if (element) {
            const rect = element.getBoundingClientRect()
            if (rect.top <= 150) {
              setActiveSection(section)
              break
            }
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isHomePage])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    setMobileMenuOpen(false)
    
    // If we're on the home page and it's a hash link, scroll smoothly
    if (isHomePage && href.startsWith("/#")) {
      e.preventDefault()
      const element = document.getElementById(href.replace("/#", ""))
      if (element) {
        element.scrollIntoView({ behavior: "smooth" })
      }
    }
    // Otherwise, let the Link component handle navigation
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled 
            ? "bg-background/80 backdrop-blur-xl border-b border-border/50" 
            : "bg-transparent"
        )}
      >
        <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between"          {/* Logo */}
          <Link 
            href="/" 
            className="flex-shrink-0 flex items-center gap-2 group hover:opacity-80 transition-opacity"
            aria-label="Home"
          >
            <div className="relative w-10 h-10">
              <Image
                src="/images/logo.png"
                alt="ZS Logo"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="hidden sm:block text-lg font-bold text-foreground">Zama</span>
          </Link>
          {/* Nav Links - Desktop */}
          <ul className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={cn(
                    "text-sm transition-colors duration-300 relative py-1",
                    isHomePage && activeSection === item.href.replace("/#", "")
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                  <span 
                    className={cn(
                      "absolute bottom-0 left-0 h-px bg-accent transition-all duration-300",
                      isHomePage && activeSection === item.href.replace("/#", "") ? "w-full" : "w-0"
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button 
            className="md:hidden absolute right-6 p-2 text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <div 
        className={cn(
          "fixed inset-0 z-40 md:hidden transition-all duration-500",
          mobileMenuOpen 
            ? "opacity-100 pointer-events-auto" 
            : "opacity-0 pointer-events-none"
        )}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-background/95 backdrop-blur-xl"
          onClick={() => setMobileMenuOpen(false)}
        />
        
        {/* Menu content */}
        <nav className="relative z-10 flex flex-col items-center justify-center h-full">
          <ul className="flex flex-col items-center gap-8">
            {navItems.map((item, index) => (
              <li 
                key={item.href}
                className={cn(
                  "transition-all duration-500",
                  mobileMenuOpen 
                    ? "opacity-100 translate-y-0" 
                    : "opacity-0 translate-y-4"
                )}
                style={{ transitionDelay: mobileMenuOpen ? `${index * 100}ms` : "0ms" }}
              >
                <Link
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="text-2xl font-medium text-foreground hover:text-accent transition-colors"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
