import { Quote } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    content:
      "Conectra has completely transformed how our team collaborates. The integrated chat and task tracking have eliminated the need for multiple tools.",
    author: "Sarah Johnson",
    role: "VP of Operations",
    company: "TechFlow Inc",
    image: 1,
  },
  {
    content:
      "Finally, a platform that understands what modern teams actually need. The role assignments feature has made our workflows significantly cleaner.",
    author: "Michael Chen",
    role: "Engineering Lead",
    company: "InnovateCo",
    image: 2,
  },
  {
    content:
      "Our team communication improved by 50% in just the first month. The company blogging feature keeps everyone aligned on updates.",
    author: "Emily Rodriguez",
    role: "Chief People Officer",
    company: "ScaleUp Solutions",
    image: 3,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 sm:px-4 sm:py-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-primary sm:text-xs">
              Testimonials
            </span>
          </div>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            Trusted by <span className="gradient-text">industry leaders</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-3 lg:mt-20 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card/30 p-6 backdrop-blur-sm transition-all duration-300 hover:border-border hover:bg-card/60 hover:shadow-2xl hover:shadow-primary/5 sm:rounded-3xl sm:p-8"
            >
              <div className="mb-4 flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 sm:mb-6 sm:h-10 sm:w-10 sm:rounded-xl">
                <Quote className="h-4 w-4 text-primary sm:h-5 sm:w-5" aria-hidden="true" />
              </div>

              <blockquote className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                {`"${testimonial.content}"`}
              </blockquote>

              <div className="mt-6 flex items-center gap-3 border-t border-border/50 pt-4 sm:mt-8 sm:gap-4 sm:pt-6">
                <Image
                  src={`/professional-headshot-business-person-.jpg?height=56&width=56&query=professional headshot business person ${testimonial.image}`}
                  alt={testimonial.author}
                  width={56}
                  height={56}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-border/50 sm:h-14 sm:w-14"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground sm:text-base">{testimonial.author}</p>
                  <p className="text-xs text-muted-foreground sm:text-sm">{testimonial.role}</p>
                  <p className="text-xs font-medium text-primary sm:text-sm">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border/50 pt-10 sm:mt-16 sm:pt-12 lg:mt-20 lg:pt-16">
          <p className="text-center text-xs font-medium text-muted-foreground sm:text-sm">
            Trusted by forward-thinking companies worldwide
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:mt-8 sm:gap-x-12 sm:gap-y-6">
            {["Stripe", "Notion", "Linear", "Vercel", "Figma"].map((company) => (
              <div
                key={company}
                className="text-base font-bold text-muted-foreground/40 transition-colors hover:text-muted-foreground/60 sm:text-lg lg:text-xl"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
