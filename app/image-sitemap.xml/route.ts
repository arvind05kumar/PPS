import { SITE_URL, siteConfig } from "@/config/site";

export const dynamic = "force-static";

interface SitemapImage {
  loc: string;
  title: string;
}

interface SitemapPageEntry {
  url: string;
  lastModified: string;
  images: SitemapImage[];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalized}`;
}

export async function GET() {
  const lastModified = new Date().toISOString();

  const entries: SitemapPageEntry[] = [
    {
      url: SITE_URL,
      lastModified,
      images: [
        {
          loc: toAbsoluteUrl(siteConfig.hero.videoPoster),
          title: "Prasad Photo & Video Studio — Wedding Photographer in Bhagalpur & Bihar",
        },
        {
          loc: `${SITE_URL}/opengraph-image.png`,
          title: "Prasad Studio Bhagalpur Open Graph Banner",
        },
        ...siteConfig.galleryItems.map((item) => ({
          loc: toAbsoluteUrl(item.imageUrl),
          title: `${item.title} — ${item.location}`,
        })),
      ],
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified,
      images: [
        ...siteConfig.galleryPage.heroShowcase.map((item) => ({
          loc: toAbsoluteUrl(item.imageUrl),
          title: `${item.title} — ${item.location}`,
        })),
        ...siteConfig.galleryPage.items.map((item) => ({
          loc: toAbsoluteUrl(item.imageUrl),
          title: `${item.title}${item.location ? ` — ${item.location}` : ""}`,
        })),
      ],
    },
    {
      url: `${SITE_URL}/studio`,
      lastModified,
      images: [
        ...siteConfig.services.map((service) => ({
          loc: toAbsoluteUrl(service.image),
          title: `${service.titleEn} in Bhagalpur, Bihar — Prasad Studio`,
        })),
        {
          loc: `${SITE_URL}/images/Studio.jpg`,
          title: "Prasad Photo & Video Studio in Badi Khanjarpur, Bhagalpur",
        },
      ],
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
      images: [
        {
          loc: toAbsoluteUrl(siteConfig.ownerProfile.portraitUrl),
          title: `${siteConfig.owner} — Founder & Lead Wedding Photographer, Bhagalpur`,
        },
      ],
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      images: [
        {
          loc: toAbsoluteUrl(siteConfig.ownerProfile.portraitUrl),
          title: `${siteConfig.owner} — ${siteConfig.studioName}, Bhagalpur`,
        },
        {
          loc: `${SITE_URL}/images/Prasad%20Studio%20(3).png`,
          title: "Prasad Studio Official Logo",
        },
      ],
    },
  ];

  const xmlBody = entries
    .map((entry) => {
      const seen = new Set<string>();
      const uniqueImages = entry.images.filter((img) => {
        if (seen.has(img.loc)) return false;
        seen.add(img.loc);
        return true;
      });

      const imageTags = uniqueImages
        .map(
          (img) =>
            `    <image:image>\n      <image:loc>${escapeXml(img.loc)}</image:loc>\n      <image:title>${escapeXml(img.title)}</image:title>\n    </image:image>`
        )
        .join("\n");

      return `  <url>\n    <loc>${escapeXml(entry.url)}</loc>\n    <lastmod>${escapeXml(entry.lastModified)}</lastmod>\n${imageTags}\n  </url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${xmlBody}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
