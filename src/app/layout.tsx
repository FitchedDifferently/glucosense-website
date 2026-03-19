import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "GlucoSense — Personalized Diabetes Care at Population Scale",
    template: "%s | GlucoSense",
  },
  description:
    "Your 24/7 AI diabetes companion. GlucoSense delivers personalized insights, real-time risk scoring, and proven 3.8x ROI for payers.",
  metadataBase: new URL("https://glucosense.ai"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://glucosense.ai",
    siteName: "GlucoSense",
    title: "GlucoSense — Personalized Diabetes Care at Population Scale",
    description:
      "Your 24/7 AI diabetes companion. Personalized insights, real-time risk scoring, and proven 3.8x ROI for payers.",
  },
  twitter: {
    card: "summary_large_image",
    title: "GlucoSense — Personalized Diabetes Care at Population Scale",
    description:
      "Your 24/7 AI diabetes companion. Personalized insights, real-time risk scoring, and proven 3.8x ROI for payers.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
