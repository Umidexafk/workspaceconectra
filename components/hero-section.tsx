import { Button } from "@/components/ui/button"
import { ArrowRight, Play, CheckCircle2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:px-8 lg:pt-40 lg:pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)]" />

        {/* Gradient orbs - hidden on mobile */}
        <div className="absolute left-1/4 top-1/4 hidden h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[100px] md:block" />
        <div className="absolute right-1/4 bottom-1/4 hidden h-[400px] w-[400px] translate-x-1/2 translate-y-1/2 rounded-full bg-accent/10 blur-[80px] md:block" />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_40%,var(--background)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_70%)]" />
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col items-start">
            <div className="mb-6 inline-flex cursor-pointer items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 backdrop-blur-sm transition-colors hover:bg-primary/10 sm:gap-3 sm:px-4 sm:py-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="text-xs font-medium text-foreground/80 sm:text-sm">Introducing AI-powered insights</span>
              <ArrowRight className="h-3 w-3 text-primary sm:h-3.5 sm:w-3.5" />
            </div>

            <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
              <span className="text-foreground">Your teams.</span>
              <br />
              <span className="gradient-text">Unified.</span>
            </h1>

            <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg lg:text-xl">
              The premium all-in-one platform that brings together communication, task management, and team
              collaboration into a seamless experience.
            </p>

            <div className="mt-6 flex flex-col gap-2 sm:mt-8 sm:gap-3">
              {["Real-time collaboration", "Smart task automation", "Enterprise-grade security"].map((feature) => (
                <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground sm:gap-3">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-accent sm:h-5 sm:w-5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:w-auto sm:flex-row sm:gap-4">
              <Button
                size="lg"
                className="h-12 w-full cursor-pointer gap-2 bg-gradient-to-r from-primary via-primary to-accent px-6 text-base shadow-xl shadow-primary/25 transition-all hover:shadow-primary/40 sm:h-14 sm:w-auto sm:px-8"
                asChild
              >
                <Link href="/register">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="group h-12 w-full cursor-pointer gap-2 border-border/50 bg-transparent px-6 text-base backdrop-blur-sm hover:bg-muted/50 sm:h-14 sm:w-auto sm:px-8"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted sm:h-8 sm:w-8">
                  <Play className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" />
                </div>
                Watch Demo
              </Button>
            </div>

            {/* Social proof */}
            <div className="mt-10 flex flex-col items-start gap-4 border-t border-border/50 pt-8 sm:mt-12 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex -space-x-2 sm:-space-x-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Image
                    key={i}
                    src={`/professional-business-person-avatar-.jpg?height=40&width=40&query=professional business person avatar ${i}`}
                    alt={`Team member ${i}`}
                    width={40}
                    height={40}
                    className="h-9 w-9 rounded-full border-2 border-background object-cover ring-1 ring-border/50 sm:h-11 sm:w-11"
                  />
                ))}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg
                      key={i}
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400 sm:h-4 sm:w-4"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  <span className="font-semibold text-foreground">4.9/5</span> from 2,500+ teams
                </p>
              </div>
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="relative mt-8 lg:ml-8 lg:mt-0">
            <div className="relative">
              <div className="glass-card relative rounded-2xl p-2 shadow-2xl shadow-primary/10 sm:rounded-3xl sm:p-3">
                <div className="overflow-hidden rounded-xl bg-card sm:rounded-2xl">
                  <Image
                    src="/modern-dark-dashboard-interface-with-analytics-cha.jpg"
                    alt="Conectra Dashboard showing team collaboration features"
                    width={800}
                    height={600}
                    className="h-auto w-full"
                    priority
                  />
                </div>
              </div>

              {/* Floating cards - hidden on mobile */}
              <div className="absolute -bottom-6 -left-6 hidden animate-float rounded-xl glass-card p-3 shadow-xl md:block lg:-bottom-8 lg:-left-8 lg:rounded-2xl lg:p-4">
                <div className="flex items-center gap-3 lg:gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/20 lg:h-12 lg:w-12 lg:rounded-xl">
                    <svg
                      className="h-5 w-5 text-accent lg:h-6 lg:w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground lg:text-base">Task Completed</p>
                    <p className="text-xs text-muted-foreground lg:text-sm">Q4 Report submitted</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-3 -top-3 hidden animate-float-delayed rounded-xl glass-card p-3 shadow-xl md:block lg:-right-4 lg:-top-4 lg:rounded-2xl lg:p-4">
                <div className="flex items-center gap-3 lg:gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 lg:h-12 lg:w-12 lg:rounded-xl">
                    <svg
                      className="h-5 w-5 text-primary lg:h-6 lg:w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground lg:text-base">New Message</p>
                    <p className="text-xs text-muted-foreground lg:text-sm">Sarah: Meeting at 3pm</p>
                  </div>
                </div>
              </div>

              {/* Stats card - hidden on tablet and below */}
              <div
                className="absolute -right-10 bottom-1/4 hidden animate-float rounded-2xl glass-card p-4 shadow-xl lg:block"
                style={{ animationDelay: "1s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-2xl font-bold text-foreground">+42%</p>
                    <p className="text-xs text-muted-foreground">Productivity</p>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {[80, 60, 90, 70, 95].map((h, i) => (
                      <div key={i} className="h-1 rounded-full bg-accent/60" style={{ width: `${h * 0.4}px` }} />
                    ))}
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
