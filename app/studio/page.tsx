import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { StudioHero } from "@/components/studio/StudioHero";
import { siteConfig, SITE_URL } from "@/config/site";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildWebPageJsonLd, OG_IMAGE_PATH } from "@/lib/seo";

const ServicesDetailed = dynamic(() => import("@/components/studio/ServicesDetailed").then((m) => m.ServicesDetailed));
const FaqSection = dynamic(() => import("@/components/studio/FaqSection").then((m) => m.FaqSection));
const StudioContactMap = dynamic(() => import("@/components/studio/StudioContactMap").then((m) => m.StudioContactMap));

const studioBreadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/studio" },
]);
const studioWebPageJsonLd = buildWebPageJsonLd({
  type: "WebPage",
  name: `Wedding, Candid, Pre-Wedding & Engagement Photographer in Bhagalpur | Services — Prasad Studio`,
  description: `Book candid wedding photography, pre-wedding shoots, engagement photography, event coverage, and 4K wedding cinematography in Bhagalpur & across Bihar with ${siteConfig.studioName}.`,
  path: "/studio",
});
const faqJsonLd = buildFaqJsonLd();

export const metadata: Metadata = {
  title: `Wedding, Candid, Pre-Wedding & Engagement Photographer in Bhagalpur | Services — Prasad Studio`,
  description: `Book candid wedding photography, pre-wedding shoots, engagement photography, event coverage, and 4K wedding cinematography in Bhagalpur & across Bihar with ${siteConfig.studioName}.`,
  alternates: {
    canonical: "/studio",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `Wedding Photography, Pre-Wedding & Cinematography in Bhagalpur | ${siteConfig.studioName}`,
    description: `Candid wedding photography, engagement shoots, pre-wedding sessions, and 4K wedding cinematography in Bhagalpur & Bihar.`,
    url: `${SITE_URL}/studio`,
    siteName: siteConfig.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `${siteConfig.studioName} — Wedding Photographer in Bhagalpur, Bihar`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Wedding, Candid & Pre-Wedding Photographer in Bhagalpur | ${siteConfig.studioName}`,
    description: `Candid wedding photography, pre-wedding shoots, engagement coverage, and 4K wedding cinematography across Bhagalpur & Bihar.`,
    images: [OG_IMAGE_PATH],
  },
};

export default function StudioPage() {
  return (
    <main className="min-h-screen bg-studio-dark text-studio-ivory selection:bg-studio-gold selection:text-studio-dark">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(studioWebPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(studioBreadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <StudioHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Additional Signature Services */}
        <ServicesDetailed />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Map, Timings, Directions & Get in Touch */}
        <StudioContactMap showCtaCards={false} showGetInTouchHeading={true} />
      </div>
    </main>
  );
}

