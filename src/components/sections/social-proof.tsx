"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { testimonials, stats, partners } from "@/lib/constants";

export function SocialProof() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading title="Trusted by Patients and Providers" />
        </ScrollReveal>

        {/* Testimonials */}
        <ScrollReveal>
          <div className="mx-auto mb-16 max-w-2xl">
            <GlassCard className="relative min-h-[180px] p-8">
              <Quote className="absolute right-6 top-6 h-8 w-8 text-teal/20" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-lg italic leading-relaxed">
                    &ldquo;{testimonials[currentTestimonial].quote}&rdquo;
                  </p>
                  <div className="mt-4">
                    <p className="font-semibold">
                      {testimonials[currentTestimonial].author}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {testimonials[currentTestimonial].role}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
              {/* Dots */}
              <div className="mt-6 flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      i === currentTestimonial
                        ? "bg-teal"
                        : "bg-muted-foreground/30"
                    }`}
                    aria-label={`Show testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </GlassCard>
          </div>
        </ScrollReveal>

        {/* Traction stats */}
        <div className="mb-16 grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.traction.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal lg:text-4xl">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={"suffix" in stat ? stat.suffix : undefined}
                  />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Partner logos */}
        <ScrollReveal>
          <h3 className="mb-8 text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Our Partners
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {partners.map((partner) => (
              <span
                key={partner}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {partner}
              </span>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
