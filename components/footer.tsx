import Link from "next/link"
import { Twitter, Linkedin, Github, Youtube } from "lucide-react"

const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Integrations", href: "#" },
    { label: "Changelog", href: "#" },
    { label: "Roadmap", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Press", href: "#" },
    { label: "Contact", href: "#" },
  ],
  resources: [
    { label: "Documentation", href: "#" },
    { label: "Help Center", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Community", href: "#" },
    { label: "Status", href: "#" },
  ],
  legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Security", href: "#" },
  ],
}

const socialLinks = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Youtube, label: "YouTube", href: "#" },
]

export function Footer() {
  return (
    <footer className="relative border-t border-border/50">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid gap-8 sm:gap-10 lg:grid-cols-6 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="group flex cursor-pointer items-center gap-2 sm:gap-3">
              <div className="relative flex h-9 w-9 items-center justify-center sm:h-10 sm:w-10">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary to-accent opacity-90 sm:rounded-xl" />
                <span className="relative text-lg font-bold text-primary-foreground sm:text-xl">C</span>
              </div>
              <span className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                Conec<span className="text-primary">tra</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground sm:mt-4 sm:text-sm">
              The premium all-in-one platform for unified team communication, intelligent task management, and seamless
              collaboration.
            </p>

            <div className="mt-4 flex gap-2 sm:mt-6 sm:gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border/50 bg-card/50 text-muted-foreground transition-all hover:border-border hover:bg-card hover:text-foreground sm:h-10 sm:w-10 sm:rounded-xl"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns - 2x2 grid on mobile */}
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:col-span-4 lg:grid-cols-4">
            <div>
              <h3 className="text-xs font-semibold text-foreground sm:text-sm">Product</h3>
              <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
                {footerLinks.product.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="cursor-pointer text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-foreground sm:text-sm">Company</h3>
              <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="cursor-pointer text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-foreground sm:text-sm">Resources</h3>
              <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="cursor-pointer text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold text-foreground sm:text-sm">Legal</h3>
              <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
                {footerLinks.legal.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="cursor-pointer text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-6 sm:mt-16 sm:flex-row sm:pt-8">
          <p className="text-xs text-muted-foreground sm:text-sm">
            © {new Date().getFullYear()} Conectra. All rights reserved.
          </p>
          <div className="flex items-center gap-4 sm:gap-6">
            <Link
              href="#"
              className="cursor-pointer text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
            >
              System Status
            </Link>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="text-xs text-muted-foreground sm:text-sm">All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
