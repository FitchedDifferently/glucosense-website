"use client";

import { stats } from "@/lib/constants";
import { GlassCard } from "@/components/shared/glass-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { AnimatedCounter } from "@/components/shared/animated-counter";

export function Problem() {
  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            title="Diabetes Care is Failing the Patient"
            subtitle="Patients are struggling. Providers are buried. Payers are overpaying."
          />
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {stats.problem.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.15}>
              <GlassCard className="text-center">
                <div className="text-4xl font-bold text-teal lg:text-5xl">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={"prefix" in stat ? stat.prefix : undefined}
                    suffix={"suffix" in stat ? stat.suffix : undefined}
                  />
                </div>
                <p className="mt-3 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
