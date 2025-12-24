import { MessageSquare, CheckSquare, Users, BookOpen, ArrowRight } from "lucide-react"
import Link from "next/link"

const features = [
  {
    icon: MessageSquare,
    title: "Integrated Chat",
    description:
      "Real-time messaging with channels, direct messages, and threaded conversations to keep your team connected.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: CheckSquare,
    title: "Task Tracking",
    description: "Create, assign, and track tasks with deadlines, priorities, and progress updates all in one place.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Users,
    title: "Role Assignments",
    description: "Define roles and permissions to ensure the right people have access to the right information.",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: BookOpen,
    title: "Company Blogging",
    description: "Share updates, announcements, and knowledge through an internal blogging platform for your team.",
    color: "from-amber-500 to-orange-500",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 sm:px-4 sm:py-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-primary sm:text-xs">Features</span>
          </div>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            Everything you need for <span className="gradient-text">smarter teams</span>
          </h2>
          <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
            Manage your staff efficiently with integrated tools designed for teams of all sizes to stay connected,
            aligned, and motivated.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6 lg:mt-20 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-border hover:bg-card hover:shadow-2xl hover:shadow-primary/5 sm:rounded-3xl sm:p-8"
            >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div
                  className={`absolute -right-16 -top-16 h-32 w-32 rounded-full bg-gradient-to-br ${feature.color} opacity-10 blur-2xl sm:-right-20 sm:-top-20 sm:h-40 sm:w-40 sm:blur-3xl`}
                />
              </div>

              <div className="relative">
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} shadow-lg sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl`}
                >
                  <feature.icon className="h-6 w-6 text-white sm:h-7 sm:w-7" aria-hidden="true" />
                </div>

                <h3 className="text-lg font-semibold text-foreground sm:text-xl">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:mt-3">{feature.description}</p>

                <Link
                  href="#"
                  className="mt-4 flex cursor-pointer items-center gap-2 text-sm font-medium text-primary opacity-0 transition-all duration-300 group-hover:opacity-100 sm:mt-6"
                >
                  <span>Learn more</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
