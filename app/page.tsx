import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";

const ServicesShowcase = dynamic(() => import("@/components/home/ServicesShowcase").then((m) => m.ServicesShowcase));
const FeaturedGallery = dynamic(() => import("@/components/home/FeaturedGallery").then((m) => m.FeaturedGallery));
const WeddingFilms = dynamic(() => import("@/components/home/WeddingFilms").then((m) => m.WeddingFilms));
const TestimonialsCarousel = dynamic(() => import("@/components/home/TestimonialsCarousel").then((m) => m.TestimonialsCarousel));
const FinalCtaInquiry = dynamic(() => import("@/components/home/FinalCtaInquiry").then((m) => m.FinalCtaInquiry));

export default function HomePage() {
  return (
    <main className="min-h-screen bg-studio-dark text-studio-ivory selection:bg-studio-gold selection:text-studio-dark overflow-x-hidden">
      {/* 2. Hero with video background, letter-by-letter reveal & personalized param */}
      <Suspense fallback={<div className="min-h-screen bg-studio-dark flex items-center justify-center text-studio-gold">Loading...</div>}>
        <Hero />
      </Suspense>

      {/* 3. Marquee Strip */}
      <Marquee />

      {/* 5. Services Showcase (in exact order with 3D tilt hover) */}
      <ServicesShowcase />

      {/* 6. Featured Work / Portfolio Gallery (Masonry, category tabs & lightbox) */}
      <FeaturedGallery />

      {/* 7. Wedding Films (Thumbnails + Lazy-loaded video modal) */}
      <WeddingFilms />

      {/* 12. Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* 15. Final CTA + Save the Date tool & WhatsApp Inquiry Form */}
      <FinalCtaInquiry />
    </main>
  );
}

