import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { StudioHero } from "@/components/studio/StudioHero";
import { siteConfig } from "@/config/site";

const ServicesDetailed = dynamic(() => import("@/components/studio/ServicesDetailed").then((m) => m.ServicesDetailed));
const MatrimonialSpotlight = dynamic(() => import("@/components/studio/MatrimonialSpotlight").then((m) => m.MatrimonialSpotlight));
const OnlineCafeFilterableGrid = dynamic(() => import("@/components/studio/OnlineCafeFilterableGrid").then((m) => m.OnlineCafeFilterableGrid));
const RateCardSection = dynamic(() => import("@/components/studio/RateCardSection").then((m) => m.RateCardSection));
const FaqSection = dynamic(() => import("@/components/studio/FaqSection").then((m) => m.FaqSection));
const StudioContactMap = dynamic(() => import("@/components/studio/StudioContactMap").then((m) => m.StudioContactMap));

export const metadata: Metadata = {
  title: `Studio Details & All Services | ${siteConfig.studioName}, Badi Khanjarpur`,
  description: `Complete services of ${siteConfig.studioName} (Bhaskendra Photography) in Badi Khanjarpur, Bhagalpur. Wedding photography, 4K video, matrimonial portraits, custom frames, photo printing, Xerox & online cyber cafe services.`,
  alternates: {
    canonical: "/studio",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${siteConfig.studioName} | Bhaskendra Photography, Badi Khanjarpur`,
    description: `All Types of Photo Work: Wedding photography, cinematography, custom frames, passport photos, and online cafe services.`,
    url: "https://bhaskendraphotography.com/studio",
    siteName: siteConfig.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.studioName} - All Studio Services`,
      },
    ],
  },
};

export default function StudioPage() {
  return (
    <main className="min-h-screen bg-studio-dark text-studio-ivory selection:bg-studio-gold selection:text-studio-dark">
      <StudioHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* All 6 Service Categories */}
        <ServicesDetailed />

        {/* Dedicated Matrimonial Photography Block */}
        <MatrimonialSpotlight />

        {/* Searchable / Filterable Online Cafe Services */}
        <OnlineCafeFilterableGrid />

        {/* Mini Price List / Rate Card */}
        <RateCardSection />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Map, Timings, Directions & CTAs */}
        <StudioContactMap />
      </div>
    </main>
  );
}

