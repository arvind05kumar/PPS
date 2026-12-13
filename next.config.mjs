/** @type {import('next').NextConfig} */
const isHostingerExport = process.env.HOSTINGER_EXPORT === "1";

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
};

export default nextConfig;
