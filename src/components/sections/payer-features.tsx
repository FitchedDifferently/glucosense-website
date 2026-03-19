"use client";

import { Check, X, Minus } from "lucide-react";
import { GlassCard } from "@/components/shared/glass-card";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { AnimatedCounter } from "@/components/shared/animated-counter";
import { stats, competitiveComparison } from "@/lib/constants";

function ComparisonCell({ value }: { value: boolean | string }) {
  if (value === true)
    return <Check className="mx-auto h-5 w-5 text-teal" />;
  if (value === false) return <X className="mx-auto h-5 w-5 text-muted-foreground/40" />;
  return (
    <span className="text-sm text-muted-foreground">{value}</span>
  );
}

export function PayerFeatures() {
  return (
    <section className="bg-card-dark/50 px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            title="A New Standard of Care That Pays for Itself"
            subtitle="Structured as a medical expense to improve your MLR. Avoiding ONE incident covers service costs for years."
          />
        </ScrollReveal>

        {/* ROI cards */}
        <div className="mb-16 grid gap-6 md:grid-cols-3">
          {stats.roi.map((item, i) => (
            <ScrollReveal key={item.label} delay={i * 0.15}>
              <GlassCard className="text-center">
                <div className="text-4xl font-bold text-teal lg:text-5xl">
                  <AnimatedCounter
                    value={item.value}
                    suffix={item.suffix}
                    decimals={1}
                  />
                </div>
                <p className="mt-2 font-medium">{item.label}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.sublabel}
                </p>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Value props */}
        <ScrollReveal>
          <div className="mb-16 grid gap-6 md:grid-cols-2">
            {[
              {
                title: "40 Pages → 1-Page Action Guide",
                desc: "Transform complex patient data into clear, actionable insights for care teams.",
              },
              {
                title: "Real-time Risk Identification",
                desc: "GlucoScore flags high-risk patients before events occur, enabling proactive intervention.",
              },
              {
                title: "~$50/Patient/Month",
                desc: "Structured as a medical expense, improving your Medical Loss Ratio while reducing total cost of care.",
              },
              {
                title: "Prevent Costly Events",
                desc: "Avoiding ONE ER visit or hospitalization covers years of GlucoSense service costs.",
              },
            ].map((prop) => (
              <GlassCard key={prop.title}>
                <h4 className="font-semibold">{prop.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  {prop.desc}
                </p>
              </GlassCard>
            ))}
          </div>
        </ScrollReveal>

        {/* Competitive comparison */}
        <ScrollReveal>
          <h3 className="mb-6 text-center text-lg font-semibold">
            How GlucoSense Compares
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[500px] text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="py-3 text-left font-medium text-muted-foreground">
                    Feature
                  </th>
                  <th className="py-3 text-center font-semibold text-teal">
                    GlucoSense
                  </th>
                  <th className="py-3 text-center font-medium text-muted-foreground">
                    Digital Coaching
                  </th>
                  <th className="py-3 text-center font-medium text-muted-foreground">
                    Standard Care
                  </th>
                </tr>
              </thead>
              <tbody>
                {competitiveComparison.map((row) => (
                  <tr
                    key={row.feature}
                    className="border-b border-border/50"
                  >
                    <td className="py-3 font-medium">{row.feature}</td>
                    <td className="py-3 text-center">
                      <ComparisonCell value={row.glucosense} />
                    </td>
                    <td className="py-3 text-center">
                      <ComparisonCell value={row.digitalCoaching} />
                    </td>
                    <td className="py-3 text-center">
                      <ComparisonCell value={row.standardCare} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
