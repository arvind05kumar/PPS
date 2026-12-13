"use client";

import React from "react";
import { Heart } from "lucide-react";
import { siteConfig } from "@/config/site";
import { TestimonialCardsGrid } from "@/components/ui/TestimonialCardsGrid";

export function TestimonialsCarousel() {
  return (
    <section
      id="testimonials"
      className="relative py-16 sm:py-24 lg:py-28 bg-studio-dark text-studio-ivory overflow-hidden border-t border-studio-border/50"
    >
      {/* Decorative background glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[580px] h-[320px] sm:h-[420px] bg-studio-gold/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 text-studio-gold">
            <Heart className="w-4 h-4 fill-studio-gold" />
            <span className="text-xs uppercase font-sans tracking-[0.3em] font-semibold">
              Testimonials
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-studio-ivory">
            Words from Our Beautiful Families
          </h2>
        </div>

        {/* 3 Testimonials Together in One Row */}
        <TestimonialCardsGrid items={siteConfig.testimonials.slice(0, 3)} />
      </div>
    </section>
  );
}
