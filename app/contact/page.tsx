import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import { siteConfig, SITE_URL } from "@/config/site";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd, OG_IMAGE_PATH } from "@/lib/seo";
import { FinalCtaInquiry } from "@/components/home/FinalCtaInquiry";
import { StudioOwnerProfile } from "@/components/contact/StudioOwnerProfile";

const StudioContactMap = dynamic(() =>
  import("@/components/studio/StudioContactMap").then((m) => m.StudioContactMap)
);

const contactBreadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Contact", path: "/contact" },
]);
const contactWebPageJsonLd = buildWebPageJsonLd({
  type: "ContactPage",
  name: `Book Best Wedding Photographer in Bhagalpur & Bihar | Contact Prasad Studio`,
  description: `Contact ${siteConfig.studioName} in Badi Khanjarpur, Bhagalpur. Check date availability and book candid wedding photography, pre-wedding shoots, engagement coverage, and 4K wedding cinematography across Bihar.`,
  path: "/contact",
});

export const metadata: Metadata = {
  title: `Book Best Wedding Photographer in Bhagalpur & Bihar | Contact Prasad Studio`,
  description: `Contact ${siteConfig.studioName} in Badi Khanjarpur, Bhagalpur. Check date availability and book candid wedding photography, pre-wedding shoots, engagement coverage, and 4K wedding cinematography across Bihar.`,
  alternates: {
    canonical: "/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `Contact ${siteConfig.studioName} | Bhagalpur & Bihar Wedding Photographer`,
    description: `Book your wedding, pre-wedding, engagement, or 4K cinematography dates with ${siteConfig.owner} in Bhagalpur, Bihar.`,
    url: `${SITE_URL}/contact`,
    siteName: siteConfig.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `Contact ${siteConfig.studioName} — Wedding Photographer in Bhagalpur`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact ${siteConfig.studioName} | Book Wedding Photographer in Bhagalpur`,
    description: `Check wedding & event date availability in Bhagalpur & Bihar with Prasad Studio.`,
    images: [OG_IMAGE_PATH],
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-studio-dark text-studio-ivory selection:bg-studio-gold selection:text-studio-dark pt-24 sm:pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactWebPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactBreadcrumbJsonLd) }}
      />
      {/* Breadcrumb & Primary Page Heading */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-2">
        <div className="flex items-center gap-2 text-xs text-studio-gold uppercase tracking-widest font-semibold mb-3">
          <Link href="/" className="hover:text-studio-cream transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-studio-cream">Contact</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-studio-ivory">
          Contact Prasad Studio
        </h1>
      </div>

      {/* 1. Let's Connect + Enquiry */}
      <FinalCtaInquiry />

      {/* 2. Studio Owner Profile Details with Photo */}
      <StudioOwnerProfile />

      {/* 3. Studio Location */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <StudioContactMap showCtaCards={false} />
      </div>
    </main>
  );
}
