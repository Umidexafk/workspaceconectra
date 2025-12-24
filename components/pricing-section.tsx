"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Sparkles, Zap, Crown, Building2 } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

const plans = [
  {
    name: "Starter",
    description: "Perfect for small teams getting started",
    icon: Zap,
    monthlyPrice: 12,
    yearlyPrice: 9,
    popular: false,
    features: [
      "Up to 10 team members",
      "Basic chat & messaging",
      "Task management",
      "5 GB file storage",
      "Email support",
      "Basic analytics",
    ],
    cta: "Start Free Trial",
    gradient: "from-slate-500 to-slate-600",
  },
  {
    name: "Professional",
    description: "For growing teams that need more power",
    icon: Crown,
    monthlyPrice: 29,
    yearlyPrice: 24,
    popular: true,
    features: [
      "Up to 50 team members",
      "Advanced chat with threads",
      "Role-based permissions",
      "25 GB file storage",
      "Priority support",
      "Advanced analytics",
      "Company blog",
      "Custom integrations",
    ],
    cta: "Start Free Trial",
    gradient: "from-primary to-accent",
  },
  {
    name: "Enterprise",
    description: "For large organizations with custom needs",
    icon: Building2,
    monthlyPrice: 79,
    yearlyPrice: 69,
    popular: false,
    features: [
      "Unlimited team members",
      "Full communication suite",
      "Advanced security & SSO",
      "Unlimited storage",
      "24/7 dedicated support",
      "Custom analytics & reports",
      "White-label options",
      "Custom development",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    gradient: "from-violet-500 to-purple-600",
  },
]

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(true)

  return (
    <section id="pricing" className="relative overflow-hidden py-20 sm:py-24 lg:py-32">
      {/* Background - hidden on mobile */}
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        <div className="absolute left-1/4 top-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[100px]" />
        <div className="absolute right-1/4 bottom-0 h-[300px] w-[300px] rounded-full bg-accent/5 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/50 bg-muted/30 px-3 py-1.5 backdrop-blur-sm sm:mb-6 sm:px-4 sm:py-2">
            <Sparkles className="h-3.5 w-3.5 text-primary sm:h-4 sm:w-4" aria-hidden="true" />
            <span className="text-xs font-medium text-muted-foreground sm:text-sm">Simple, transparent pricing</span>
          </div>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-4xl lg:text-5xl">
            Choose the plan that <span className="gradient-text">fits your team</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:mt-6 sm:text-lg">
            Start with a 14-day free trial. No credit card required. Cancel anytime.
          </p>

          <div className="mt-8 flex items-center justify-center gap-3 sm:mt-10 sm:gap-4">
            <span
              className={cn(
                "text-xs font-medium transition-colors sm:text-sm",
                !isYearly ? "text-foreground" : "text-muted-foreground",
              )}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={cn(
                "relative h-7 w-12 cursor-pointer rounded-full transition-colors sm:h-8 sm:w-14",
                isYearly ? "bg-primary" : "bg-muted",
              )}
              aria-label={isYearly ? "Switch to monthly billing" : "Switch to yearly billing"}
            >
              <div
                className={cn(
                  "absolute top-1 h-5 w-5 rounded-full bg-white shadow-md transition-transform sm:h-6 sm:w-6",
                  isYearly ? "translate-x-6 sm:translate-x-7" : "translate-x-1",
                )}
              />
            </button>
            <span
              className={cn(
                "text-xs font-medium transition-colors sm:text-sm",
                isYearly ? "text-foreground" : "text-muted-foreground",
              )}
            >
              Yearly
            </span>
            <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent sm:px-3 sm:py-1 sm:text-xs">
              Save 20%
            </span>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="mt-12 grid gap-6 sm:mt-16 lg:grid-cols-3 lg:gap-8">
          {plans.map((plan) => {
            const Icon = plan.icon
            const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice

            return (
              <div
                key={plan.name}
                className={cn(
                  "group relative flex flex-col rounded-2xl border transition-all duration-300 sm:rounded-3xl",
                  plan.popular
                    ? "border-primary/30 bg-gradient-to-b from-primary/5 to-transparent shadow-2xl shadow-primary/10"
                    : "border-border/50 bg-card/50 hover:border-border hover:bg-card/80",
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 sm:-top-4">
                    <div className="flex items-center gap-1 rounded-full bg-gradient-to-r from-primary to-accent px-3 py-1 text-[10px] font-semibold text-primary-foreground shadow-lg shadow-primary/25 sm:gap-1.5 sm:px-4 sm:py-1.5 sm:text-xs">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      Most Popular
                    </div>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br sm:h-12 sm:w-12 sm:rounded-2xl",
                        plan.gradient,
                      )}
                    >
                      <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground sm:text-xl">{plan.name}</h3>
                      <p className="text-xs text-muted-foreground sm:text-sm">{plan.description}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-baseline gap-1 sm:mt-8 sm:gap-2">
                    <span className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">${price}</span>
                    <span className="text-sm text-muted-foreground">/ user / month</span>
                  </div>
                  {isYearly && (
                    <p className="mt-1 text-xs text-muted-foreground sm:mt-2 sm:text-sm">
                      Billed annually at ${price * 12}/user
                    </p>
                  )}

                  <div className="my-6 h-px bg-gradient-to-r from-transparent via-border to-transparent sm:my-8" />

                  <ul className="flex-1 space-y-3 sm:space-y-4">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 sm:gap-3">
                        <div
                          className={cn(
                            "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full sm:h-5 sm:w-5",
                            plan.popular ? "bg-primary/20" : "bg-muted",
                          )}
                        >
                          <Check
                            className={cn(
                              "h-2.5 w-2.5 sm:h-3 sm:w-3",
                              plan.popular ? "text-primary" : "text-muted-foreground",
                            )}
                            aria-hidden="true"
                          />
                        </div>
                        <span className="text-xs text-muted-foreground sm:text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={cn(
                      "mt-6 h-11 w-full cursor-pointer text-sm font-medium transition-all duration-300 sm:mt-8 sm:h-12 sm:text-base",
                      plan.popular
                        ? "bg-gradient-to-r from-primary to-primary/80 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
                        : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
                    )}
                    asChild
                  >
                    <Link href="/register">{plan.cta}</Link>
                  </Button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-col items-center gap-4 sm:mt-20 sm:gap-6">
          <p className="text-xs text-muted-foreground sm:text-sm">Trusted by teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 opacity-50 grayscale sm:gap-x-12 sm:gap-y-6">
            {["Vercel", "Stripe", "Notion", "Linear", "Figma"].map((company) => (
              <span key={company} className="text-sm font-semibold text-foreground sm:text-lg">
                {company}
              </span>
            ))}
          </div>
        </div>

        {/* FAQ teaser */}
        <div className="mx-auto mt-16 max-w-2xl rounded-xl border border-border/50 bg-muted/30 p-6 text-center backdrop-blur-sm sm:mt-20 sm:rounded-2xl sm:p-8">
          <h3 className="text-base font-semibold text-foreground sm:text-lg">Have questions?</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Our team is ready to help you find the right plan for your organization.
          </p>
          <div className="mt-4 flex flex-col items-center justify-center gap-3 sm:mt-6 sm:flex-row sm:gap-4">
            <Button variant="outline" className="w-full cursor-pointer gap-2 bg-transparent sm:w-auto">
              View FAQ
            </Button>
            <Button variant="ghost" className="w-full cursor-pointer text-primary hover:text-primary/80 sm:w-auto">
              Contact Sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
