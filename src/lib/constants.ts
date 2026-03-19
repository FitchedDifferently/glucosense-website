export const siteConfig = {
  name: "GlucoSense",
  description:
    "Delivering Personalized Diabetes Care at Population Scale. Your 24/7 AI Diabetes Companion.",
  url: "https://glucosense.ai",
  address: "848 Spring Street NW, Atlanta, GA 30308",
  hubspotUrl: "https://meetings.hubspot.com/jonathan-fitch1",
  social: {
    linkedin: "https://www.linkedin.com/company/glucosense-ai",
    tiktok: "https://www.tiktok.com/@glucosense",
    instagram: "https://www.instagram.com/glucosense.ai",
  },
  appStore: "https://apps.apple.com/app/glucosense",
  playStore: "https://play.google.com/store/apps/details?id=ai.glucosense",
} as const;

export const stats = {
  problem: [
    { value: 413, prefix: "$", suffix: "B", label: "Annual cost of diabetes in the U.S." },
    { value: 66, suffix: "%", label: "Of patients are non-compliant with their care plan" },
    { value: 18, prefix: "$", suffix: "K–$28K", label: "Cost per avoidable ER visit" },
  ],
  traction: [
    { value: 7, label: "Wellstar Clinics" },
    { value: 47, suffix: "%", label: "Weekly Engagement" },
    { value: 250, suffix: "K+", label: "Monthly Insights" },
    { value: 50, label: "States" },
  ],
  roi: [
    { value: 3.8, suffix: "x", label: "Payers", sublabel: "~$2,900 saved per patient" },
    { value: 2.3, suffix: "x", label: "Health Systems", sublabel: "~$2,000 saved per patient" },
    { value: 1.5, suffix: "x", label: "Medicare Advantage", sublabel: "Cost-effective coverage" },
  ],
} as const;

export const navigation = [
  { label: "For Patients", href: "/patients" },
  { label: "For Payers", href: "/payers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const partners = [
  "Dexcom",
  "Wellstar",
  "Portal Innovations",
  "Atlanta Diabetes Associates",
  "Georgia Tech",
  "ATDC",
  "StartUp Health",
] as const;

export const deviceIntegrations = [
  "Dexcom",
  "Libre",
  "Apple Watch",
  "Oura",
  "WHOOP",
  "Fitbit",
  "Garmin",
] as const;

export const testimonials = [
  {
    quote:
      "I'm no longer in the dark and I've regained control of my diabetes management.",
    author: "Patient",
    role: "GlucoSense User",
  },
  {
    quote:
      "It's Tyler in your pocket... you're not going to have to call me.",
    author: "Tyler W.",
    role: "Provider, Wellstar",
  },
] as const;

export const patientFeatures = [
  {
    title: "GlucoScore",
    description:
      "Your proprietary 1–10 daily metabolic health metric. One glance tells you where you stand.",
    badge: "Proprietary",
  },
  {
    title: "AI Companion",
    description:
      "Spots patterns, surfaces insights, and guides your daily decisions — like having an endocrinologist in your pocket.",
    badge: "24/7",
  },
  {
    title: "AI Carb Counter",
    description:
      "Snap a photo. Get nutritional estimates in under 4 seconds. No more guessing at meals.",
    badge: "< 4 sec",
  },
  {
    title: "Continuous Support Loop",
    description:
      "Assess → Guide → Reinforce → Adapt. A continuous cycle of personalized care that evolves with you.",
    badge: "Adaptive",
  },
] as const;

export const competitiveComparison = [
  {
    feature: "24/7 AI Support",
    glucosense: true,
    digitalCoaching: false,
    standardCare: false,
  },
  {
    feature: "Real-time Risk Scoring",
    glucosense: true,
    digitalCoaching: false,
    standardCare: false,
  },
  {
    feature: "Personalized Insights",
    glucosense: true,
    digitalCoaching: "Limited",
    standardCare: false,
  },
  {
    feature: "Device Integrations",
    glucosense: true,
    digitalCoaching: "Limited",
    standardCare: false,
  },
  {
    feature: "Cost per Patient/Month",
    glucosense: "~$50",
    digitalCoaching: "$100–$300",
    standardCare: "N/A",
  },
  {
    feature: "Proven ROI",
    glucosense: "3.8x",
    digitalCoaching: "Unproven",
    standardCare: "N/A",
  },
] as const;
