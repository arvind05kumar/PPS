import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AboutSnippet } from "@/components/home/AboutSnippet";
import { AboutDetailsSections } from "@/components/about/AboutDetailsSections";
import { siteConfig, SITE_URL } from "@/config/site";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd, OG_IMAGE_PATH } from "@/lib/seo";

const aboutBreadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
]);
const aboutWebPageJsonLd = buildWebPageJsonLd({
  type: "AboutPage",
  name: `About Prasad Studio | Trusted Wedding Photographer in Bhagalpur & Bihar Since 2000`,
  description: `Serving Bhagalpur & Bihar for over 16 years from Badi Khanjarpur under ${siteConfig.owner} — ${siteConfig.studioName} specializes in candid wedding photography, engagement portraits, and 4K wedding cinematography.`,
  path: "/about",
});

export const metadata: Metadata = {
  title: `About Prasad Studio | Trusted Wedding Photographer in Bhagalpur & Bihar Since 2000`,
  description: `Serving Bhagalpur & Bihar for over 16 years from Badi Khanjarpur under ${siteConfig.owner} — ${siteConfig.studioName} specializes in candid wedding photography, engagement portraits, and 4K wedding cinematography.`,
  alternates: {
    canonical: "/about",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `About ${siteConfig.studioName} | Wedding Photographer in Bhagalpur, Bihar`,
    description: `16+ years of wedding photography, candid storytelling, and 4K cinematography in Badi Khanjarpur, Bhagalpur.`,
    url: `${SITE_URL}/about`,
    siteName: siteConfig.brandName,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: OG_IMAGE_PATH,
        width: 1200,
        height: 630,
        alt: `About ${siteConfig.studioName} — Bhagalpur Wedding Photographer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `About ${siteConfig.studioName} | Bhagalpur Wedding Photographer`,
    description: `Over 16 years of wedding photography and 4K cinematography in Bhagalpur, Bihar.`,
    images: [OG_IMAGE_PATH],
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-studio-dark text-studio-ivory selection:bg-studio-gold selection:text-studio-dark pt-24 sm:pt-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutWebPageJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutBreadcrumbJsonLd) }}
      />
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
