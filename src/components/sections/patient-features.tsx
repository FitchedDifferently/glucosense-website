"use client";

import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { ScrollReveal } from "@/components/shared/scroll-reveal";
import { PhoneMockup } from "@/components/shared/phone-mockup";
import { LogoMarquee } from "@/components/shared/logo-marquee";
import { patientFeatures, deviceIntegrations } from "@/lib/constants";

export function PatientFeatures() {
  return (
    <section className="px-6 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal>
          <SectionHeading
            title="You Don't Need a Faster Car. You Need a Better Route."
            subtitle="GlucoSense transforms complex diabetes data into clear, daily guidance."
          />
        </ScrollReveal>

        <div className="space-y-20 lg:space-y-32">
          {patientFeatures.map((feature, i) => {
            const isReversed = i % 2 === 1;
            return (
              <div
                key={feature.title}
                className={`flex flex-col items-center gap-8 lg:flex-row lg:gap-16 ${
                  isReversed ? "lg:flex-row-reverse" : ""
                }`}
              >
                <ScrollReveal
                  direction={isReversed ? "right" : "left"}
                  className="flex-1"
                >
                  <Badge variant="secondary" className="mb-4">
                    {feature.badge}
                  </Badge>
                  <h3 className="text-2xl font-bold lg:text-3xl">
                    {feature.title}
                  </h3>
                  <p className="mt-3 max-w-md text-muted-foreground">
                    {feature.description}
                  </p>
                </ScrollReveal>

                <ScrollReveal
                  direction={isReversed ? "left" : "right"}
                  className="flex-shrink-0"
                >
                  <PhoneMockup />
                </ScrollReveal>
              </div>
            );
          })}
        </div>

        {/* Device integrations marquee */}
        <ScrollReveal className="mt-20">
          <h3 className="mb-6 text-center text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Integrates with your devices
          </h3>
          <LogoMarquee items={deviceIntegrations} />
        </ScrollReveal>
      </div>
    </section>
  );
}
