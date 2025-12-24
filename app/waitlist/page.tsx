"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowBigRight, Mail } from "lucide-react";
import type React from "react";
import { useState, useEffect } from "react";

export default function waitListPage() {
  const [mounted, setMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
  };

  const saveEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Added to waitlist! ✅");
        setEmail(""); // reset input
      } else {
        alert(`Error: ${data.message || data.error}`);
      }
    } catch (err) {
      alert("Network error. Try again later.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="relative flex min-h-screen items-center justify-center px-4">
        <div
          className={`w-full max-w-md space-y-4 transition-all duration-500 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <Label htmlFor="email" className="text-xs font-medium sm:text-sm">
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
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 border-border/30 bg-white/5 pl-9 text-sm placeholder:text-muted-foreground/50 focus:border-accent focus:ring-1 focus:ring-accent/30 sm:h-11 sm:pl-10"
                required
              />
            </div>
            <Button
              type="submit"
              disabled={isLoading}
              onClick={saveEmail}
              className="relative h-11 w-full cursor-pointer gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-accent via-accent to-primary text-accent-foreground shadow-lg shadow-accent/25 hover:shadow-accent/40 sm:h-12"
            >
              {isLoading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-accent-foreground/30 border-t-accent-foreground" />
              ) : (
                <div className="flex items-center gap-2 cursor-pointer">
                  {isLoading ? "Submitting..." : "Join Waitlist"}
                  <ArrowBigRight className="h-4 w-4" aria-hidden="true" />
                </div>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
