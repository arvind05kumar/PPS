import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";

import { SITE_URL, siteConfig } from "@/config/site";
import {
  buildWebPageJsonLd,
  DEFAULT_SEO_DESCRIPTION,
  DEFAULT_SEO_TITLE,
  OG_IMAGE_PATH,
} from "@/lib/seo";

const homeWebPageJsonLd = buildWebPageJsonLd({
  type: "WebPage",
  name: DEFAULT_SEO_TITLE,
  description: DEFAULT_SEO_DESCRIPTION,
  path: "/",
});

export const metadata: Metadata = {
  title: DEFAULT_SEO_TITLE,
  description: DEFAULT_SEO_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: DEFAULT_SEO_TITLE,
    description: DEFAULT_SEO_DESCRIPTION,
    url: SITE_URL,
    siteName: `${siteConfig.studioName} | ${siteConfig.brandName}`,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: "Prasad Studio — Wedding Photographer in Bhagalpur & Bihar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_SEO_TITLE,
    description: DEFAULT_SEO_DESCRIPTION,
    images: [OG_IMAGE_PATH],
  },
};

const FeaturedGallery = dynamic(() => import("@/components/home/FeaturedGallery").then((m) => m.FeaturedGallery));
const ServicesShowcase = dynamic(() => import("@/components/home/ServicesShowcase").then((m) => m.ServicesShowcase));
const WeddingFilms = dynamic(() => import("@/components/home/WeddingFilms").then((m) => m.WeddingFilms));
const TestimonialsCarousel = dynamic(() => import("@/components/home/TestimonialsCarousel").then((m) => m.TestimonialsCarousel));
const FinalCtaInquiry = dynamic(() => import("@/components/home/FinalCtaInquiry").then((m) => m.FinalCtaInquiry));

export default function HomePage() {
  return (
    <main className="min-h-screen bg-studio-dark text-studio-ivory selection:bg-studio-gold selection:text-studio-dark overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeWebPageJsonLd) }}
      />
      {/* 1. Hero with image/video background & personalized greeting */}
      <Hero />

      {/* 2. Marquee Strip */}
      <Marquee />

      {/* 3. Our Work / Portfolio Marquee & Lightbox */}
      <FeaturedGallery />

      {/* 4. Services Showcase */}
      <ServicesShowcase />

      {/* 5. Wedding Films (YouTube Video Thumbnails + Modal Player) */}
      <WeddingFilms />

      {/* 6. Testimonials (3 Cards in One Row) */}
      <TestimonialsCarousel />

      {/* 7. Let's Connect + Save the Date & WhatsApp Inquiry Form */}
      <FinalCtaInquiry />
    </main>
  );
}
