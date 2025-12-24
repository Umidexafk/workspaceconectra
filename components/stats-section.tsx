const stats = [
  { value: "50%", label: "Faster Communication", sublabel: "Average improvement" },
  { value: "10K+", label: "Active Teams", sublabel: "Worldwide" },
  { value: "99.9%", label: "Uptime", sublabel: "Enterprise SLA" },
  { value: "4.9", label: "User Rating", sublabel: "From 2,500+ reviews" },
]

export function StatsSection() {
  return (
    <section className="relative py-24">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="group relative flex flex-col items-center text-center">
              {/* Separator line */}
              {index > 0 && (
                <div className="absolute left-0 top-1/2 hidden h-16 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-border to-transparent lg:block" />
              )}

              <span className="bg-gradient-to-b from-foreground to-foreground/70 bg-clip-text text-5xl font-bold tracking-tight text-transparent lg:text-6xl">
                {stat.value}
              </span>
              <span className="mt-3 text-base font-medium text-foreground">{stat.label}</span>
              <span className="mt-1 text-sm text-muted-foreground">{stat.sublabel}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
