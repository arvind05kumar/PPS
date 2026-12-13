import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";

const FeaturedGallery = dynamic(() => import("@/components/home/FeaturedGallery").then((m) => m.FeaturedGallery));
const ServicesShowcase = dynamic(() => import("@/components/home/ServicesShowcase").then((m) => m.ServicesShowcase));
const WeddingFilms = dynamic(() => import("@/components/home/WeddingFilms").then((m) => m.WeddingFilms));
const TestimonialsCarousel = dynamic(() => import("@/components/home/TestimonialsCarousel").then((m) => m.TestimonialsCarousel));
const FinalCtaInquiry = dynamic(() => import("@/components/home/FinalCtaInquiry").then((m) => m.FinalCtaInquiry));

export default function HomePage() {
  return (
    <main className="min-h-screen bg-studio-dark text-studio-ivory selection:bg-studio-gold selection:text-studio-dark overflow-x-hidden">
      {/* 1. Hero with image/video background & personalized greeting */}
      <Suspense fallback={<div className="min-h-screen bg-studio-dark flex items-center justify-center text-studio-gold">Loading...</div>}>
        <Hero />
      </Suspense>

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
