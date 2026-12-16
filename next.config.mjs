/** @type {import('next').NextConfig} */
const isHostingerExport = process.env.HOSTINGER_EXPORT === "1";

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  ...(isHostingerExport ? { output: "export", trailingSlash: true } : {}),
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  images: {
    ...(isHostingerExport ? { unoptimized: true } : {}),
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
  },
  ...(!isHostingerExport
    ? {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: securityHeaders,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
