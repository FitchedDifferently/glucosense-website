import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "GlucoSense terms of service. Terms governing your use of our platform.",
};

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-32">
      <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Last updated: March 2026
      </p>

      <div className="mt-8 space-y-8 text-muted-foreground">
        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Acceptance of Terms
          </h2>
          <p>
            By accessing or using GlucoSense&apos;s mobile application, website,
            or services, you agree to be bound by these Terms of Service. If you
            do not agree, please do not use our services.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Description of Service
          </h2>
          <p>
            GlucoSense provides AI-powered diabetes management tools including
            personalized insights, glucose data analysis, nutritional guidance,
            and health metric tracking. Our service is intended to support — not
            replace — professional medical advice.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Medical Disclaimer
          </h2>
          <p>
            GlucoSense is not a medical device and does not provide medical
            diagnoses or treatment recommendations. Always consult your
            healthcare provider before making changes to your diabetes
            management plan. In case of emergency, call 911 or your local
            emergency services.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            User Responsibilities
          </h2>
          <p>
            You are responsible for maintaining the accuracy of your account
            information, the security of your login credentials, and complying
            with applicable laws when using our services.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Intellectual Property
          </h2>
          <p>
            All content, features, and functionality of GlucoSense — including
            our GlucoScore algorithm, AI models, and user interfaces — are owned
            by GlucoSense and protected by intellectual property laws.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Contact
          </h2>
          <p>
            Questions about these Terms should be directed to legal@glucosense.ai
            or 848 Spring Street NW, Atlanta, GA 30308.
          </p>
        </div>
      </div>
    </section>
  );
}
