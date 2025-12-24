"use client";

import type React from "react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Eye,
  EyeOff,
  ArrowRight,
  Mail,
  Lock,
  User,
  Building2,
  Check,
  Rocket,
  Globe,
  Sparkles,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";

const passwordRequirements = [
  { label: "8+ chars", regex: /.{8,}/ },
  { label: "Uppercase", regex: /[A-Z]/ },
  { label: "Lowercase", regex: /[a-z]/ },
  { label: "Number", regex: /\d/ },
];

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [mounted, setMounted] = useState(false);

  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    // Example: wait for 1.5s simulating API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Navigate to waitlist after successful registration
    router.push("/waitlist");
  } catch (error) {
    console.error(error);
  } finally {
    setIsLoading(false);
  }
};


  const passwordStrength = passwordRequirements.filter((req) =>
    req.regex.test(password)
  ).length;

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="absolute -right-40 top-0 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-accent/15 via-accent/5 to-transparent blur-[100px]" />
        <div className="absolute -left-40 bottom-0 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-primary/15 via-primary/5 to-transparent blur-[100px]" />
      </div>

      <div className="relative flex min-h-screen flex-col lg:flex-row">
        {/* Form Section */}
        <div className="flex min-h-screen w-full items-center justify-center px-4 py-8 sm:px-6 lg:w-1/2 lg:px-12 lg:py-12">
          <div
            className={`w-full max-w-md transition-all duration-500 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
            }`}
          >
            {/* Mobile Logo */}
            <Link
              href="/"
              className="mb-6 flex cursor-pointer items-center gap-2 lg:hidden"
            >
              <div className="relative flex h-9 w-9 items-center justify-center">
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary to-accent opacity-90" />
                <span className="relative text-lg font-bold text-primary-foreground">
                  W
                </span>
              </div>
              <span className="text-lg font-semibold tracking-tight text-foreground">
                Conec<span className="text-primary">tra</span>
              </span>
            </Link>

            <div className="relative">
              <div className="absolute -inset-1 hidden rounded-2xl bg-gradient-to-br from-accent/20 via-transparent to-primary/20 opacity-50 blur-xl lg:block lg:rounded-[2rem]" />
              <div className="relative rounded-2xl border border-white/10 bg-card/80 p-6 shadow-xl backdrop-blur-sm sm:p-8 lg:rounded-[2rem] lg:p-10">
                <div className="mb-6">
                  <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Create account
                  </h1>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link
                      href="/login"
                      className="cursor-pointer font-medium text-primary underline underline-offset-4 hover:text-primary/80"
                    >
                      Sign in
                    </Link>
                  </p>
                </div>

                {/* Social buttons */}
                <div className="mb-5 grid grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="h-11 cursor-pointer gap-2 border-border/50 bg-white/5 text-sm hover:bg-white/10"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="currentColor"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66 2.84.81-.62z"
                      />
                      <path
                        fill="currentColor"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                    Google
                  </Button>
                  <Button
                    variant="outline"
                    className="h-11 cursor-pointer gap-2 border-border/50 bg-white/5 text-sm hover:bg-white/10"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    GitHub
                  </Button>
                </div>

                <div className="relative mb-5">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border/30" />
                  </div>
                  <div className="relative flex justify-center">
                    <span className="rounded-full bg-card px-3 text-[10px] uppercase text-muted-foreground sm:text-xs">
                      Or register with email
                    </span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 xs:grid-cols-2 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="firstName"
                        className="text-xs font-medium sm:text-sm"
                      >
                        First name
                      </Label>
                      <div className="relative">
                        <User
                          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <Input
                          id="firstName"
                          type="text"
                          placeholder="John"
                          className="h-10 border-border/30 bg-white/5 pl-9 text-sm placeholder:text-muted-foreground/50 focus:border-accent focus:ring-1 focus:ring-accent/30 sm:h-11 sm:pl-10"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="lastName"
                        className="text-xs font-medium sm:text-sm"
                      >
                        Last name
                      </Label>
                      <Input
                        id="lastName"
                        type="text"
                        placeholder="Doe"
                        className="h-10 border-border/30 bg-white/5 text-sm placeholder:text-muted-foreground/50 focus:border-accent focus:ring-1 focus:ring-accent/30 sm:h-11"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="company"
                      className="text-xs font-medium sm:text-sm"
                    >
                      Company name
                    </Label>
                    <div className="relative">
                      <Building2
                        className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <Input
                        id="company"
                        type="text"
                        placeholder="Acme Inc."
                        className="h-10 border-border/30 bg-white/5 pl-9 text-sm placeholder:text-muted-foreground/50 focus:border-accent focus:ring-1 focus:ring-accent/30 sm:h-11 sm:pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="email"
                      className="text-xs font-medium sm:text-sm"
                    >
                      Work email
                    </Label>
                    <div className="relative">
                      <Mail
                        className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        className="h-10 border-border/30 bg-white/5 pl-9 text-sm placeholder:text-muted-foreground/50 focus:border-accent focus:ring-1 focus:ring-accent/30 sm:h-11 sm:pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label
                      htmlFor="password"
                      className="text-xs font-medium sm:text-sm"
                    >
                      Password
                    </Label>
                    <div className="relative">
                      <Lock
                        className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Create a strong password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-10 border-border/30 bg-white/5 pl-9 pr-10 text-sm placeholder:text-muted-foreground/50 focus:border-accent focus:ring-1 focus:ring-accent/30 sm:h-11 sm:pl-10"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    {/* Password strength indicator */}
                    {password && (
                      <div className="mt-2 space-y-2">
                        <div className="flex gap-1">
                          {[1, 2, 3, 4].map((level) => (
                            <div
                              key={level}
                              className={`h-1 flex-1 rounded-full transition-colors ${
                                passwordStrength >= level
                                  ? passwordStrength <= 2
                                    ? "bg-red-500"
                                    : passwordStrength === 3
                                    ? "bg-yellow-500"
                                    : "bg-accent"
                                  : "bg-muted"
                              }`}
                            />
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-x-3 gap-y-1">
                          {passwordRequirements.map((req) => (
                            <div
                              key={req.label}
                              className="flex items-center gap-1"
                            >
                              <div
                                className={`flex h-3 w-3 items-center justify-center rounded-full transition-colors ${
                                  req.regex.test(password)
                                    ? "bg-accent"
                                    : "bg-muted"
                                }`}
                              >
                                {req.regex.test(password) && (
                                  <Check
                                    className="h-2 w-2 text-accent-foreground"
                                    aria-hidden="true"
                                  />
                                )}
                              </div>
                              <span
                                className={`text-[10px] ${
                                  req.regex.test(password)
                                    ? "text-foreground"
                                    : "text-muted-foreground"
                                }`}
                              >
                                {req.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-start gap-2 pt-1">
                    <Checkbox
                      id="terms"
                      className="mt-0.5 cursor-pointer border-border/50 data-[state=checked]:bg-accent data-[state=checked]:border-accent"
                      required
                    />
                    <Label
                      htmlFor="terms"
                      className="cursor-pointer text-xs leading-relaxed text-muted-foreground sm:text-sm"
                    >
                      I agree to the{" "}
                      <Link
                        href="/terms"
                        className="text-accent underline underline-offset-2 hover:text-accent/80"
                      >
                        Terms
                      </Link>{" "}
                      and{" "}
                      <Link
                        href="/privacy"
                        className="text-accent underline underline-offset-2 hover:text-accent/80"
                      >
                        Privacy Policy
                      </Link>
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    onClick={handleSubmit}
                    className="relative h-11 w-full cursor-pointer gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-accent via-accent to-primary text-accent-foreground shadow-lg shadow-accent/25 hover:shadow-accent/40 sm:h-12"
                  >
                    {isLoading ? (
                      <div className="h-5 w-5 animate-spin rounded-full border-2 border-accent-foreground/30 border-t-accent-foreground" />
                    ) : (
                      <div className="flex items-center gap-2 cursor-pointer">
                        Create account
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </div>
                    )}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Branding Section - Desktop only */}
        <div
          className={`hidden w-1/2 flex-col justify-between p-12 lg:flex transition-all duration-500 ${
            mounted ? "opacity-100" : "opacity-0"
          }`}
        >
          <Link
            href="/"
            className="group flex cursor-pointer items-center gap-3 self-end"
          >
            <div className="relative flex h-11 w-11 items-center justify-center">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary via-accent to-primary opacity-90 transition-transform duration-300 group-hover:scale-105" />
              <span className="relative text-xl font-bold text-primary-foreground">
                W
              </span>
            </div>
            <span className="text-xl font-semibold tracking-tight text-foreground">
              Conec<span className="gradient-text">tra</span>
            </span>
          </Link>

          <div className="max-w-lg self-end text-right">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-sm text-accent backdrop-blur-sm">
              <Rocket className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Get started free</span>
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-foreground xl:text-5xl">
              Begin your <span className="gradient-text">journey</span>
              <br />
              today
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground lg:text-lg">
              Create your account and start transforming how your team
              collaborates. No credit card required.
            </p>

            <div className="mt-6 flex justify-end gap-5">
              {[
                { icon: Users, label: "10K+ Teams" },
                { icon: Globe, label: "50+ Countries" },
                { icon: Sparkles, label: "99.9% Uptime" },
              ].map((feature) => (
                <div
                  key={feature.label}
                  className="flex items-center gap-2 text-muted-foreground"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent/10 to-primary/10">
                    <feature.icon
                      className="h-4 w-4 text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-sm">{feature.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial card */}
          <div className="glass-card max-w-lg self-end rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br from-accent/20 to-primary/20 p-[2px]">
                <div className="flex h-full w-full items-center justify-center rounded-xl bg-card">
                  <span className="text-sm font-semibold text-accent">MK</span>
                </div>
              </div>
              <div className="flex-1">
                <div className="mb-2 flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className="h-3.5 w-3.5 fill-yellow-400"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-foreground">
                  "Setting up took minutes. Our team was collaborating
                  effectively from day one."
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <p className="text-sm font-medium text-foreground">
                    Mark Kim
                  </p>
                  <span className="text-muted-foreground">·</span>
                  <p className="text-xs text-muted-foreground">
                    CTO at StartupXYZ
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
