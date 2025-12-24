"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { Menu, X, Sparkles } from "lucide-react"

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#platform", label: "Platform" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#pricing", label: "Pricing" },
]

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled ? "border-b border-border/50 bg-background/80 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3 cursor-pointer">
          <div className="relative flex h-10 w-10 items-center justify-center">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-accent opacity-90" />
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-accent blur-lg opacity-50 group-hover:opacity-70 transition-opacity" />
            <span className="relative text-xl font-bold text-primary-foreground">C</span>
          </div>
          <span className="text-xl font-semibold tracking-tight text-foreground">
            Conec<span className="text-primary">tra</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-border/50 bg-muted/30 px-2 py-1.5 backdrop-blur-sm md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="sm"
            className="cursor-pointer text-muted-foreground hover:text-foreground"
            asChild
          >
            <Link href="/workspaces">Dashboard</Link>
          </Button>
          <Button
            size="sm"
            className="cursor-pointer gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg shadow-primary/20"
            asChild
          >
            <Link href="/register">
              <Sparkles className="h-3.5 w-3.5" />
              Start Free Trial
            </Link>
          </Button>
        </div>

        <button
          className="cursor-pointer rounded-lg p-2 hover:bg-muted md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="absolute inset-x-0 top-20 border-b border-border/50 bg-background/95 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-1 p-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="cursor-pointer rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
              <div className="px-4 py-2">
                <ThemeToggle />
              </div>
              <Button variant="ghost" size="sm" className="cursor-pointer justify-start" asChild>
                <Link href="/workspaces">Dashboard</Link>
              </Button>
              <Button size="sm" className="cursor-pointer gap-2" asChild>
                <Link href="/register">
                  <Sparkles className="h-3.5 w-3.5" />
                  Start Free Trial
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
