import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AboutSnippet } from "@/components/home/AboutSnippet";
import { AboutDetailsSections } from "@/components/about/AboutDetailsSections";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.studioName} | ${siteConfig.brandName}`,
  description: `Learn about the legacy of ${siteConfig.studioName} (${siteConfig.brandName}), founded by ${siteConfig.owner} in ${siteConfig.locationName}, Bhagalpur — over a decade of wedding photography and cinematic storytelling.`,
  alternates: {
    canonical: "/about",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `About Us | ${siteConfig.studioName}`,
    description: `The legacy of ${siteConfig.studioName} (${siteConfig.brandName}) in ${siteConfig.locationName}, Bhagalpur.`,
    url: "https://bhaskendraphotography.com/about",
    siteName: siteConfig.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `About ${siteConfig.studioName}`,
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-studio-dark text-studio-ivory selection:bg-studio-gold selection:text-studio-dark pt-24 sm:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="flex items-center gap-2 text-xs text-studio-gold uppercase tracking-widest font-semibold mb-3">
          <Link href="/" className="hover:text-studio-cream transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-studio-cream">About Us</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-studio-ivory">
          About Us
        </h1>
      </div>

      <AboutSnippet />
      <AboutDetailsSections />
    </main>
  );
}
