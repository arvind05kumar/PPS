import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Script from "next/script";
import "./globals.css";
import { GA_MEASUREMENT_ID } from "@/lib/analytics";
import { siteConfig, SITE_URL } from "@/config/site";
import {
  buildLocalBusinessJsonLd,
  DEFAULT_SEO_DESCRIPTION,
  DEFAULT_SEO_TITLE,
  LOCAL_SEO_KEYWORDS,
  OG_IMAGE_PATH,
} from "@/lib/seo";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { FontLoader } from "@/components/providers/FontLoader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { IntroPreloader } from "@/components/home/IntroPreloader";

const ParticlesBackground = dynamic(
  () => import("@/components/ui/ParticlesBackground").then((m) => m.ParticlesBackground),
  { ssr: false }
);

export const metadata: Metadata = {
  title: DEFAULT_SEO_TITLE,
  description: DEFAULT_SEO_DESCRIPTION,
  keywords: LOCAL_SEO_KEYWORDS,
  authors: [{ name: siteConfig.owner }],
  creator: siteConfig.owner,
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: "/images/Prasad%20Studio%20(3).png",
    shortcut: "/images/Prasad%20Studio%20(3).png",
    apple: "/images/Prasad%20Studio%20(3).png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: `${siteConfig.studioName} | ${siteConfig.brandName}`,
    title: DEFAULT_SEO_TITLE,
    description: DEFAULT_SEO_DESCRIPTION,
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
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

// JSON-LD WebSite + PhotographyStudio LocalBusiness Schema
const jsonLd = buildLocalBusinessJsonLd();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-studio-dark text-studio-ivory font-sans antialiased overflow-x-hidden selection:bg-studio-gold selection:text-studio-dark">
        {GA_MEASUREMENT_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
        <IntroPreloader />
        <FontLoader />
        <ThemeProvider>
          <SmoothScrollProvider>
            {/* Subtle Floating Ambient Bokeh Particles */}
            <ParticlesBackground />

            {/* Sticky Hide/Show Navbar with blur */}
            <Navbar />

            {/* Page Content */}
            {children}

            {/* Unified Brand Footer */}
            <Footer />

            {/* Floating WhatsApp Quick Action with Alternate Call Button */}
            <FloatingWhatsApp />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

