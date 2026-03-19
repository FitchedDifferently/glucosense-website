import type { Metadata } from "next";
import { GlassCard } from "@/components/shared/glass-card";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Schedule a demo with GlucoSense. See how we deliver 3.8x ROI for payers and personalized care for patients.",
};

export default function ContactPage() {
  return (
    <>
      <AuroraBackground>
        <section className="flex min-h-[40vh] flex-col items-center justify-center px-6 pt-24 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Let&apos;s Talk
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            Whether you&apos;re a patient, provider, or payer — we&apos;d love
            to show you what GlucoSense can do.
          </p>
        </section>
      </AuroraBackground>

      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-8 md:grid-cols-2">
            {/* HubSpot meeting scheduler */}
            <GlassCard className="p-8">
              <h2 className="text-2xl font-bold">Schedule a Demo</h2>
              <p className="mt-3 text-muted-foreground">
                See GlucoSense in action. Book a 30-minute personalized demo
                with our team.
              </p>
              <div className="mt-6 overflow-hidden rounded-lg">
                <iframe
                  src={siteConfig.hubspotUrl}
                  title="Schedule a Demo"
                  className="h-[600px] w-full border-0"
                  loading="lazy"
                />
              </div>
            </GlassCard>

            {/* Contact info */}
            <div className="space-y-6">
              <GlassCard className="p-8">
                <h2 className="text-2xl font-bold">Get in Touch</h2>
                <div className="mt-4 space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      Address
                    </h3>
                    <p className="mt-1">{siteConfig.address}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      Social
                    </h3>
                    <div className="mt-1 flex flex-col gap-2">
                      <a
                        href={siteConfig.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal hover:underline"
                      >
                        LinkedIn
                      </a>
                      <a
                        href={siteConfig.social.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal hover:underline"
                      >
                        Instagram
                      </a>
                      <a
                        href={siteConfig.social.tiktok}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal hover:underline"
                      >
                        TikTok
                      </a>
                    </div>
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-8">
                <h2 className="text-lg font-bold">For Payers</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Interested in enabling GlucoSense for your member population?
                  Schedule a demo to see our ROI calculator and learn about our
                  ~$50/patient/month pricing structured as medical expense.
                </p>
              </GlassCard>

              <GlassCard className="p-8">
                <h2 className="text-lg font-bold">For Providers</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Want to see how GlucoSense turns 40 pages of patient data into
                  a 1-page action guide? Let us show you how our provider
                  dashboard works.
                </p>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
