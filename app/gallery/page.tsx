import React from "react";
import type { Metadata } from "next";
import { siteConfig, SITE_URL } from "@/config/site";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd, OG_IMAGE_PATH } from "@/lib/seo";
import { GalleryShowcaseHero } from "@/components/gallery/GalleryShowcaseHero";
import { GalleryMasonrySection } from "@/components/gallery/GalleryMasonrySection";

const galleryBreadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Gallery", path: "/gallery" },
]);
const galleryWebPageJsonLd = buildWebPageJsonLd({
  type: "CollectionPage",
  name: `Wedding, Candid & Pre-Wedding Photography Gallery Bhagalpur | ${siteConfig.studioName}, Bihar`,
  description: `Explore candid wedding photography, engagement portraits, pre-wedding shoots, and milestone celebrations across Bhagalpur and Bihar by ${siteConfig.studioName}.`,
  path: "/gallery",
});

export const metadata: Metadata = {
  title: `Wedding, Candid & Pre-Wedding Photography Gallery Bhagalpur | ${siteConfig.studioName}, Bihar`,
  description: `Explore candid wedding photography, engagement portraits, pre-wedding shoots, and milestone celebrations across Bhagalpur and Bihar by ${siteConfig.studioName}.`,
  alternates: {
    canonical: "/gallery",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `Wedding & Candid Photography Gallery in Bhagalpur | ${siteConfig.brandName}`,
    description: `Candid wedding photography, engagement moments, birthdays, anniversaries & events captured across Bhagalpur and Bihar.`,
    url: `${SITE_URL}/gallery`,
    siteName: siteConfig.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `Wedding & Event Gallery in Bhagalpur — ${siteConfig.brandName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Wedding, Candid & Event Gallery Bhagalpur | ${siteConfig.studioName}`,
    description: `Real wedding photography, candid bridal portraits, and celebration galleries from Bhagalpur, Bihar.`,
    images: [OG_IMAGE_PATH],
  },
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-studio-dark text-studio-ivory selection:bg-studio-gold selection:text-studio-dark overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryWebPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(galleryBreadcrumbJsonLd) }}
      />
      {/* Centered "Our Gallery" Headline + Auto-Moving Fanned 3D Coverflow Showcase */}
      <GalleryShowcaseHero />

      {/* Category Filter Bar (Wedding, Birthdays, Anniversaries, Events, College Concerts) + Staggered Asymmetric Grid */}
      <GalleryMasonrySection />
    </main>
  );
}
