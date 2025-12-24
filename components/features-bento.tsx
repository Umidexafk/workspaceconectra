import { MessageSquare, BarChart3, Shield, Zap, Calendar, Workflow, Globe } from "lucide-react"

const bentoFeatures = [
  {
    icon: MessageSquare,
    title: "Real-time Collaboration",
    description: "Chat, share files, and collaborate with your team in real-time. Built for seamless teamwork.",
    className: "md:col-span-2 md:row-span-2",
    gradient: "from-blue-500/20 via-transparent to-transparent",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Track team performance and productivity metrics at a glance.",
    className: "md:col-span-1",
    gradient: "from-emerald-500/20 via-transparent to-transparent",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption and compliance features.",
    className: "md:col-span-1",
    gradient: "from-violet-500/20 via-transparent to-transparent",
  },
  {
    icon: Zap,
    title: "Instant Sync",
    description: "Changes reflect instantly across all devices.",
    className: "md:col-span-1",
    gradient: "from-amber-500/20 via-transparent to-transparent",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "AI-powered scheduling that finds the best times.",
    className: "md:col-span-1",
    gradient: "from-rose-500/20 via-transparent to-transparent",
  },
  {
    icon: Workflow,
    title: "Workflow Automation",
    description: "Automate repetitive tasks and focus on what matters most.",
    className: "md:col-span-1",
    gradient: "from-cyan-500/20 via-transparent to-transparent",
  },
  {
    icon: Globe,
    title: "Global Teams",
    description: "Built for distributed teams across every timezone.",
    className: "md:col-span-1",
    gradient: "from-indigo-500/20 via-transparent to-transparent",
  },
]

export function FeaturesBento() {
  return (
    <section id="platform" className="relative py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 via-background to-background" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">Platform</span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            A complete suite for <span className="gradient-text">modern teams</span>
          </h2>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Everything you need to transform how your team works together, all in one powerful platform.
          </p>
        </div>

        <div className="mt-20 grid gap-4 md:grid-cols-4 md:grid-rows-3">
          {bentoFeatures.map((feature, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-3xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm transition-all duration-500 hover:border-border hover:bg-card/60 ${feature.className}`}
            >
              {/* Gradient overlay */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />

              <div className="relative z-10 flex h-full flex-col">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/80 text-foreground transition-colors group-hover:bg-primary/10 group-hover:text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>

                {/* Visual element for large card */}
                {feature.className?.includes("col-span-2") && (
                  <div className="mt-auto pt-6">
                    <div className="rounded-2xl border border-border/50 bg-background/50 p-4 backdrop-blur-sm">
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/20" />
                          <div className="flex-1 space-y-1">
                            <div className="h-2 w-32 rounded-full bg-muted" />
                            <div className="h-2 w-24 rounded-full bg-muted/50" />
                          </div>
                        </div>
                        <div className="flex items-start justify-end gap-3">
                          <div className="flex-1 space-y-1 text-right">
                            <div className="ml-auto h-2 w-28 rounded-full bg-primary/30" />
                            <div className="ml-auto h-2 w-20 rounded-full bg-primary/20" />
                          </div>
                          <div className="h-8 w-8 rounded-full bg-accent/20" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
