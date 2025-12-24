import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="relative overflow-hidden py-20 nsm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 hidden md:block">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-8 backdrop-blur-xl sm:rounded-[2rem] sm:p-12 lg:p-16 xl:p-20">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px] md:block" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-3 py-1 sm:mb-6 sm:px-4 sm:py-1.5">
              <Sparkles className="h-3 w-3 text-accent sm:h-3.5 sm:w-3.5" aria-hidden="true" />
              <span className="text-[10px] font-semibold uppercase tracking-wider text-accent sm:text-xs">
                Start for free
              </span>
            </div>

            <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
              Ready to transform how your team works?
            </h2>

            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
              Join thousands of teams already using Conectra to communicate better, manage tasks smarter, and achieve
              more together.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
              <Button
                size="lg"
                className="h-12 w-full cursor-pointer gap-2 bg-gradient-to-r from-primary via-primary to-accent px-6 text-base shadow-xl shadow-primary/25 transition-shadow hover:shadow-primary/40 sm:h-14 sm:w-auto sm:px-8"
                asChild
              >
                <Link href="/register">
                  Get Started Free
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-12 w-full cursor-pointer border-border/50 bg-transparent px-6 text-base backdrop-blur-sm hover:bg-muted/50 sm:h-14 sm:w-auto sm:px-8"
              >
                Schedule a Demo
              </Button>
            </div>

            <p className="mt-6 text-xs text-muted-foreground sm:mt-8 sm:text-sm">
              No credit card required. 14-day free trial. Cancel anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
