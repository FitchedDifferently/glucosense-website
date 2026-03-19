import type { Metadata } from "next";
import { GlassCard } from "@/components/shared/glass-card";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { partners } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description:
    "GlucoSense is on a mission to make personalized diabetes care accessible to everyone. Based in Atlanta, GA.",
};

export default function AboutPage() {
  return (
    <>
      <AuroraBackground>
        <section className="flex min-h-[50vh] flex-col items-center justify-center px-6 pt-24 text-center">
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Our Mission
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Making personalized diabetes care accessible to every patient, while
            giving payers and health systems the tools to deliver better
            outcomes at lower cost.
          </p>
        </section>
      </AuroraBackground>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-8 md:grid-cols-2">
            <GlassCard className="p-8">
              <h2 className="text-2xl font-bold">The Problem We Solve</h2>
              <p className="mt-4 text-muted-foreground">
                Diabetes affects over 37 million Americans, costing $413 billion
                annually. Two-thirds of patients are non-compliant with their
                care plans — not because they don&apos;t care, but because the
                system makes it too hard. We built GlucoSense to bridge that
                gap.
              </p>
            </GlassCard>

            <GlassCard className="p-8">
              <h2 className="text-2xl font-bold">Our Approach</h2>
              <p className="mt-4 text-muted-foreground">
                We combine AI-powered insights with continuous device
                integration to turn 40 pages of complex data into a simple,
                daily action plan. Our proprietary GlucoScore gives patients one
                number to track, and gives providers real-time risk
                identification.
              </p>
            </GlassCard>
          </div>

          <div className="mt-16">
            <h2 className="mb-8 text-center text-2xl font-bold">
              Our Partners
            </h2>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
              {partners.map((partner) => (
                <GlassCard key={partner} className="py-6 text-center">
                  <span className="text-sm font-medium">{partner}</span>
                </GlassCard>
              ))}
            </div>
          </div>

          <div className="mt-16">
            <GlassCard className="p-8 text-center">
              <h2 className="text-2xl font-bold">Based in Atlanta</h2>
              <p className="mt-4 text-muted-foreground">
                GlucoSense is headquartered at 848 Spring Street NW in the heart
                of Atlanta&apos;s innovation corridor, surrounded by Georgia
                Tech, the Advanced Technology Development Center (ATDC), and a
                thriving health-tech ecosystem.
              </p>
            </GlassCard>
          </div>
        </div>
      </section>
    </>
  );
}
