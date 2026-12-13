import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import dynamic from "next/dynamic";
import { siteConfig } from "@/config/site";
import { FinalCtaInquiry } from "@/components/home/FinalCtaInquiry";
import { StudioOwnerProfile } from "@/components/contact/StudioOwnerProfile";

const StudioContactMap = dynamic(() =>
  import("@/components/studio/StudioContactMap").then((m) => m.StudioContactMap)
);

export const metadata: Metadata = {
  title: `Contact Us | ${siteConfig.studioName} | ${siteConfig.brandName}`,
  description: `Contact ${siteConfig.studioName} (${siteConfig.brandName}) in ${siteConfig.locationName}, Bhagalpur. Check wedding date availability, meet owner ${siteConfig.owner}, and find our studio location on the map.`,
  alternates: {
    canonical: "/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `Contact Us | ${siteConfig.studioName}`,
    description: `Connect with ${siteConfig.owner} at ${siteConfig.studioName}, ${siteConfig.locationName}, Bhagalpur for wedding photography, events, and pre-wedding bookings.`,
    url: "https://bhaskendraphotography.com/contact",
    siteName: siteConfig.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `Contact ${siteConfig.studioName}`,
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-studio-dark text-studio-ivory selection:bg-studio-gold selection:text-studio-dark pt-24 sm:pt-28">
      {/* Breadcrumb Header */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-2">
        <div className="flex items-center gap-2 text-xs text-studio-gold uppercase tracking-widest font-semibold">
          <Link href="/" className="hover:text-studio-cream transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-studio-cream">Contact</span>
        </div>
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
