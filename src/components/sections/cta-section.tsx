"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { AppStoreBadges } from "@/components/shared/app-store-badges";

export function CTASection() {
  return (
    <section className="relative overflow-hidden px-6 py-24 lg:py-32">
      {/* Gradient background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-teal/20 via-teal/5 to-transparent" />

      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
        {/* Patient CTA */}
        <ScrollReveal>
          <div>
            <h2 className="text-3xl font-bold">Ready to take control?</h2>
            <p className="mt-3 text-muted-foreground">
              Download GlucoSense and start your journey to better diabetes
              management today.
            </p>
            <AppStoreBadges className="mt-6" />
          </div>
        </ScrollReveal>

        {/* Payer CTA */}
        <ScrollReveal delay={0.15}>
          <div>
            <h2 className="text-3xl font-bold">Ready to reduce costs?</h2>
            <p className="mt-3 text-muted-foreground">
              See how GlucoSense delivers 3.8x ROI for payers. Schedule a
              personalized demo.
            </p>
            <Link
              href="/contact"
              className={buttonVariants({ size: "lg", className: "mt-6" })}
            >
              Schedule a Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
