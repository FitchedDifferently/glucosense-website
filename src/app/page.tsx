import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { AudienceSplit } from "@/components/sections/audience-split";
import { PatientFeatures } from "@/components/sections/patient-features";
import { PayerFeatures } from "@/components/sections/payer-features";
import { SocialProof } from "@/components/sections/social-proof";
import { CTASection } from "@/components/sections/cta-section";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <AudienceSplit />
      <PatientFeatures />
      <PayerFeatures />
      <SocialProof />
      <CTASection />
    </>
  );
}
