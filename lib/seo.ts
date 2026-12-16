import { SITE_URL, siteConfig } from "@/config/site";

export const LOCAL_SEO_KEYWORDS = [
  "Wedding Photographer near me",
  "Bhagalpur Wedding Photographer",
  "Wedding Photographer in Bhagalpur",
  "Best Wedding Photographer in Bhagalpur",
  "Pre Wedding Photographer Bhagalpur",
  "Candid Wedding Photography Bhagalpur",
  "Wedding Cinematography Bhagalpur",
  "Engagement Photographer Bhagalpur",
  "Wedding Photographer in Bihar",
  "Prasad Photo & Video Studio",
  "Prasad Studio Bhagalpur",
  "Bhaskendra Photography",
  "Badi Khanjarpur Photo Studio",
  "4K Wedding Films Bhagalpur",
  "Destination Wedding Photographer Bihar",
];

export const DEFAULT_SEO_TITLE =
  "Wedding Photographer in Bhagalpur | Prasad Studio — Candid, Pre-Wedding & 4K Cinematography in Bihar";

export const DEFAULT_SEO_DESCRIPTION =
  "Looking for a wedding photographer in Bhagalpur & Bihar? Prasad Studio in Badi Khanjarpur specializes in candid wedding photography, pre-wedding shoots, engagement photography, and 4K wedding cinematography.";

export const OG_IMAGE_PATH = "/opengraph-image.png";

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Prasad Photo & Video Studio | Bhagalpur Wedding Photographer",
        description: DEFAULT_SEO_DESCRIPTION,
        inLanguage: "en-IN",
        publisher: {
          "@id": `${SITE_URL}/#studio`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#founder`,
        name: siteConfig.owner,
        jobTitle: siteConfig.ownerProfile.role,
        image: `${SITE_URL}${siteConfig.ownerProfile.portraitUrl}`,
        worksFor: {
          "@id": `${SITE_URL}/#studio`,
        },
        sameAs: [siteConfig.contact.instagramUrl],
      },
      {
        "@type": ["PhotographyStudio", "LocalBusiness"],
        "@id": `${SITE_URL}/#studio`,
        name: `${siteConfig.studioName} | ${siteConfig.brandName}`,
        alternateName: ["Prasad Studio", "Prasad Studio Bhagalpur", siteConfig.brandName],
        description: DEFAULT_SEO_DESCRIPTION,
        founder: {
          "@id": `${SITE_URL}/#founder`,
        },
        image: `${SITE_URL}${OG_IMAGE_PATH}`,
        logo: `${SITE_URL}/images/Prasad%20Studio%20(3).png`,
        telephone: siteConfig.contact.primaryPhone,
        email: siteConfig.contact.email,
        priceRange: "₹₹",
        sameAs: [siteConfig.contact.instagramUrl],
        hasMap: siteConfig.address.googleMapsUrl,
        areaServed: [
          { "@type": "City", name: "Bhagalpur" },
          { "@type": "Place", name: "Badi Khanjarpur, Bhagalpur" },
          { "@type": "City", name: "Sabour" },
          { "@type": "City", name: "Kahalgaon" },
          { "@type": "City", name: "Naugachhia" },
          { "@type": "City", name: "Banka" },
          { "@type": "City", name: "Munger" },
          { "@type": "City", name: "Patna" },
          { "@type": "State", name: "Bihar" },
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.landmark}, ${siteConfig.address.area}`,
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
        url: SITE_URL,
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
        knowsAbout: [
          "Bhagalpur Wedding Photographer",
          "Wedding Photographer in Bhagalpur",
          "Candid Wedding Photography Bhagalpur",
          "Pre Wedding Photographer Bhagalpur",
          "Wedding Cinematography Bhagalpur",
          "Engagement Photographer Bhagalpur",
          "Wedding Photographer in Bihar",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Wedding Photography & Cinematography Services in Bhagalpur & Bihar",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Wedding & Candid Wedding Photography in Bhagalpur",
                areaServed: "Bhagalpur, Bihar",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Pre-Wedding Photographer & Couple Shoots in Bhagalpur & Bihar",
                areaServed: "Bhagalpur, Bihar",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "4K Wedding Cinematography & Drone Films in Bhagalpur",
                areaServed: "Bhagalpur, Bihar",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Engagement & Ring Ceremony Photographer in Bhagalpur",
                areaServed: "Bhagalpur, Bihar",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Destination Wedding Photographer in Bihar",
                areaServed: "Bihar",
              },
            },
          ],
        },
      },
    ],
  };
}

export function buildWebPageJsonLd({
  type = "WebPage",
  name,
  description,
  path,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
}) {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}/#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#studio` },
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.questionEn,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answerEn,
      },
    })),
  };
}
