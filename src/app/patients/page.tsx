import type { Metadata } from "next";
import { PatientFeatures } from "@/components/sections/patient-features";
import { CTASection } from "@/components/sections/cta-section";
import { SocialProof } from "@/components/sections/social-proof";
import { AuroraBackground } from "@/components/shared/aurora-background";

export const metadata: Metadata = {
  title: "For Patients",
  description:
    "Your 24/7 AI diabetes companion. GlucoScore, AI-powered insights, carb counting, and continuous glucose monitoring integration.",
};

export default function PatientsPage() {
  return (
    <>
      <AuroraBackground>
        <section className="flex min-h-[60vh] flex-col items-center justify-center px-6 pt-24 text-center">
          <span className="mb-4 inline-block rounded-full bg-teal/10 px-4 py-1.5 text-sm font-medium text-teal">
            For Patients
          </span>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Your GPS for
            <span className="text-teal"> Diabetes Management</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Stop drowning in data. GlucoSense transforms your glucose readings,
            meals, and activity into clear, daily guidance — like having an
            endocrinologist in your pocket, 24/7.
          </p>
        </section>
      </AuroraBackground>
      <PatientFeatures />
      <SocialProof />
      <CTASection />
    </>
  );
}
