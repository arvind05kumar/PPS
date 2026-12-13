import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { GalleryShowcaseHero } from "@/components/gallery/GalleryShowcaseHero";
import { GalleryMasonrySection } from "@/components/gallery/GalleryMasonrySection";

export const metadata: Metadata = {
  title: `Our Gallery | ${siteConfig.studioName} | ${siteConfig.brandName}`,
  description: `Explore the photography portfolio of ${siteConfig.studioName} (${siteConfig.brandName}) in ${siteConfig.locationName}, Bhagalpur — Weddings, Birthdays, Anniversaries, Corporate & Family Events, and College Concerts.`,
  alternates: {
    canonical: "/gallery",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `Our Gallery | ${siteConfig.brandName}`,
    description: `Weddings, Birthdays, Anniversaries, Events & College Concerts captured with cinematic elegance by ${siteConfig.studioName}.`,
    url: "https://bhaskendraphotography.com/gallery",
    siteName: siteConfig.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `Our Gallery - ${siteConfig.brandName}`,
      },
    ],
  },
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-studio-dark text-studio-ivory selection:bg-studio-gold selection:text-studio-dark overflow-x-hidden">
      {/* Centered "Our Gallery" Headline + Auto-Moving Fanned 3D Coverflow Showcase */}
      <GalleryShowcaseHero />

      {/* Category Filter Bar (Wedding, Birthdays, Anniversaries, Events, College Concerts) + Staggered Asymmetric Grid */}
      <GalleryMasonrySection />
    </main>
  );
}
