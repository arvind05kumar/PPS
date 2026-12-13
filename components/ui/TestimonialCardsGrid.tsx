"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { siteConfig } from "@/config/site";

export function TestimonialCardsGrid({
  items = siteConfig.testimonials.slice(0, 3),
}: {
  items?: typeof siteConfig.testimonials;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
      {items.map((item, idx) => (
        <motion.article
          key={item.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          className="relative flex flex-col justify-between rounded-2xl bg-studio-card/90 border border-studio-gold/25 hover:border-studio-gold/55 p-6 sm:p-7 shadow-xl backdrop-blur-md transition-all duration-300"
        >
          <Quote className="absolute top-5 right-5 w-10 h-10 text-studio-gold/10 pointer-events-none" />

          <div className="space-y-4">
            {/* 5 Stars */}
            <div className="flex items-center gap-1">
              {Array.from({ length: item.rating }).map((_, starIdx) => (
                <Star
                  key={starIdx}
                  className="w-3.5 h-3.5 fill-studio-gold text-studio-gold"
                />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="font-serif text-base sm:text-[17px] text-studio-ivory/95 italic leading-relaxed">
              &ldquo;{item.quote}&rdquo;
            </blockquote>
          </div>

          {/* Couple Info */}
          <div className="mt-6 pt-4 border-t border-studio-border/70 flex items-center gap-3.5">
            <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 p-[2px] bg-gradient-to-tr from-studio-gold to-studio-cream">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-studio-dark">
                <Image
                  src={item.image}
                  alt={item.coupleName}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="min-w-0">
              <p className="font-serif text-base font-medium text-studio-cream truncate">
                {item.coupleName}
              </p>
              <p className="text-[11px] text-studio-gold truncate">
                {item.weddingType} &bull; {item.location}
              </p>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
