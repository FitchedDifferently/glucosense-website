import type { Metadata } from "next";
import { PayerFeatures } from "@/components/sections/payer-features";
import { CTASection } from "@/components/sections/cta-section";
import { AuroraBackground } from "@/components/shared/aurora-background";

export const metadata: Metadata = {
  title: "For Payers & Health Systems",
  description:
    "3.8x ROI for payers. Real-time risk identification via GlucoScore. ~$50/patient/month structured as medical expense.",
};

export default function PayersPage() {
  return (
    <>
      <AuroraBackground>
        <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-24 text-center">
          <span className="mb-4 inline-block rounded-full bg-purple/10 px-4 py-1.5 text-sm font-medium text-purple">
            For Payers & Health Systems
          </span>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            A New Standard of Care
            <span className="text-purple"> That Pays for Itself</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Identify high-risk patients before costly events occur. GlucoSense
            delivers proven 3.8x ROI while improving patient outcomes and your
            Medical Loss Ratio.
          </p>
        </section>
      </AuroraBackground>
      <PayerFeatures />
      <CTASection />
    </>
  );
}
