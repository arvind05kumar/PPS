import type { Metadata } from "next";
import dynamic from "next/dynamic";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { AudioProvider } from "@/components/providers/AudioProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { FontLoader } from "@/components/providers/FontLoader";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { IntroPreloader } from "@/components/home/IntroPreloader";

const ParticlesBackground = dynamic(
  () => import("@/components/ui/ParticlesBackground").then((m) => m.ParticlesBackground),
  { ssr: false }
);

export const metadata: Metadata = {
  title: `${siteConfig.studioName} | ${siteConfig.brandName}, ${siteConfig.locationName}`,
  description: `${siteConfig.tagline} — Premium Wedding Photography, 4K Cinematic Films, Pre-Wedding Shoots, Matrimonial Portraits, Photo Framing Shop, and Online Cafe Services in ${siteConfig.locationName}, Bhagalpur. Directed by ${siteConfig.owner}.`,
  keywords: [
    "Bhaskendra Photography",
    "Prasad Photo & Video Studio",
    "Wedding Photographer Bhagalpur",
    "Badi Khanjarpur Photo Studio",
    "Matrimonial Photography",
    "Pre Wedding Shoot Bihar",
    "Cinematic Wedding Films",
    "Photo Framing Badi Khanjarpur",
    "Online Cafe Bhagalpur",
    "Passport Photo Badi Khanjarpur",
    "Bhaskendra Prasad",
  ],
  authors: [{ name: siteConfig.owner }],
  creator: siteConfig.owner,
  metadataBase: new URL("https://bhaskendraphotography.com"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/images/Prasad%20Studio%20(3).png",
    shortcut: "/images/Prasad%20Studio%20(3).png",
    apple: "/images/Prasad%20Studio%20(3).png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://bhaskendraphotography.com",
    siteName: `${siteConfig.studioName} | ${siteConfig.brandName}`,
    title: `${siteConfig.studioName} | ${siteConfig.brandName}, ${siteConfig.locationName}`,
    description: `All Types of Photo Work. Royal wedding photography, cinematic 4K video, matrimonial portraits, framing & cyber cafe services in Badi Khanjarpur.`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${siteConfig.brandName} - Royal Indian Wedding Photography`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.studioName} | ${siteConfig.brandName}`,
    description: `Every Pheras. Every Smile. Every Memory. Cinematic wedding films & photo studio in ${siteConfig.locationName}.`,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// JSON-LD LocalBusiness Schema
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PhotographyStudio",
  name: "Prasad Photo & Video Studio | Bhaskendra Photography",
  alternateName: "Bhaskendra Photography",
  founder: {
    "@type": "Person",
    name: "Bhaskendra Prasad",
  },
  image: "https://bhaskendraphotography.com/opengraph-image",
  telephone: siteConfig.contact.primaryPhone,
  email: siteConfig.contact.email,
  priceRange: "₹₹",
  sameAs: [siteConfig.contact.instagramUrl],
  areaServed: ["Badi Khanjarpur", "Bhagalpur", "Bihar"],
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.line1,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.pincode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.2445,
    longitude: 86.9934,
  },
  url: "https://bhaskendraphotography.com",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:30",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Photo and Video Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Wedding Photography & Cinematic Film",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Matrimonial Photography",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Photo Framing & Albums",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Online Cafe & Passport Photo Services",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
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
        <IntroPreloader />
        <FontLoader />
        <ThemeProvider>
          <AudioProvider>
            <SmoothScrollProvider>
              {/* Top Golden Scroll-Progress Bar */}
              <ScrollProgress />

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
          </AudioProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

