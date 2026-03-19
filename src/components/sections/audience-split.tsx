"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/glass-card";
import { ScrollReveal } from "@/components/shared/scroll-reveal";

export function AudienceSplit() {
  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        {/* Patients card */}
        <ScrollReveal delay={0}>
          <GlassCard className="group relative flex h-full flex-col overflow-hidden border-teal/20 p-8">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-teal/10 text-teal">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold">For Patients</h3>
            <p className="mt-2 flex-1 text-muted-foreground">
              Your GPS for diabetes — a 24/7 AI companion that turns
              overwhelming data into simple, actionable guidance.
            </p>
            <Link
              href="/patients"
              className={buttonVariants({ className: "mt-6 w-fit" })}
            >
              Download the App
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </GlassCard>
        </ScrollReveal>

        {/* Payers card */}
        <ScrollReveal delay={0.15}>
          <GlassCard className="group relative flex h-full flex-col overflow-hidden border-purple/20 p-8">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-purple/10 text-purple">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold">For Payers & Health Systems</h3>
            <p className="mt-2 flex-1 text-muted-foreground">
              Identify high-risk patients. Prevent costly events. Proven 3.8x
              ROI at ~$50/patient/month.
            </p>
            <Link
              href="/contact"
              className={buttonVariants({
                className: "mt-6 w-fit bg-purple text-white hover:bg-purple/80",
              })}
            >
              Schedule a Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </GlassCard>
        </ScrollReveal>
      </div>
    </section>
  );
}
