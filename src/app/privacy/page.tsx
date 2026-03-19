import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "GlucoSense privacy policy. How we collect, use, and protect your data.",
};

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-32">
      <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Last updated: March 2026
      </p>

      <div className="mt-8 space-y-8 text-muted-foreground">
        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Introduction
          </h2>
          <p>
            GlucoSense (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
            &ldquo;us&rdquo;) respects your privacy and is committed to
            protecting the personal and health information you share with us.
            This Privacy Policy describes how we collect, use, disclose, and
            safeguard your information when you use our mobile application and
            website.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Information We Collect
          </h2>
          <p>
            We collect information you provide directly, including account
            registration data, health and glucose data from connected devices,
            meal and activity logs, and communications with our AI companion.
            We also collect usage data, device information, and analytics
            automatically.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            How We Use Your Information
          </h2>
          <p>
            We use your information to provide personalized diabetes management
            insights, generate your GlucoScore, improve our AI models,
            communicate with you about your care, and comply with legal
            obligations. Your health data is never sold to third parties.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Data Security
          </h2>
          <p>
            We implement industry-standard security measures to protect your
            data, including encryption in transit and at rest, access controls,
            and regular security audits. We comply with HIPAA requirements for
            protected health information.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Your Rights
          </h2>
          <p>
            You may request access to, correction of, or deletion of your
            personal data at any time. You may also opt out of non-essential
            data collection. To exercise these rights, contact us at
            privacy@glucosense.ai.
          </p>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-semibold text-foreground">
            Contact Us
          </h2>
          <p>
            If you have questions about this Privacy Policy, please contact us
            at privacy@glucosense.ai or write to us at 848 Spring Street NW,
            Atlanta, GA 30308.
          </p>
        </div>
      </div>
    </section>
  );
}
