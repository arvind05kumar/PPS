"use client";

import React, { useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Eye, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ImageProtectionWrapper } from "@/components/ui/Watermark";
import { cn } from "@/lib/utils";

const LightboxModal = dynamic(
  () => import("@/components/home/LightboxModal").then((m) => m.LightboxModal),
  { ssr: false }
);

export function FeaturedGallery() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeLightboxId, setActiveLightboxId] = useState<string | null>(null);

  const filteredItems =
    selectedCategory === "all"
      ? siteConfig.galleryItems
      : siteConfig.galleryItems.filter((item) => item.category === selectedCategory);

  // Ensure each half of the marquee track is wide enough to loop seamlessly on any category
  const repeatedSet = React.useMemo(() => {
    if (filteredItems.length === 0) return [];
    const targetCount = Math.max(filteredItems.length, 6);
    const out: typeof filteredItems = [];
    while (out.length < targetCount) {
      out.push(...filteredItems);
    }
    return out;
  }, [filteredItems]);

  const marqueeDurationSec = Math.max(24, repeatedSet.length * 4.2);

  return (
    <section id="portfolio" className="relative py-7 sm:py-9 lg:py-10 bg-[#101010] text-studio-ivory overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-5 sm:mb-7 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-studio-gold">
            <Camera className="w-4 h-4" />
            <span className="text-xs uppercase font-sans tracking-[0.3em] font-semibold">
              Our Work
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-studio-ivory">
            Moments Frozen in Sacred Radiance
          </h2>
          <p className="text-sm sm:text-base text-studio-ivoryMuted font-light leading-relaxed">
            Explore candid wedding photography in Bhagalpur, engagement ceremonies, joyous Baraats, Haldi rituals, and timeless celebrations across Bihar.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-5 sm:mb-7">
          {siteConfig.portfolioCategories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                type="button"
                className={cn(
                  "relative px-4 sm:px-5 py-2 rounded-full text-xs uppercase tracking-widest font-sans font-semibold transition-all duration-300",
                  isActive
                    ? "bg-studio-gold text-studio-dark shadow-[0_0_15px_rgba(201,162,75,0.4)]"
                    : "bg-studio-card/80 text-studio-ivoryMuted hover:text-studio-cream hover:bg-studio-surface border border-studio-border"
                )}
              >
                {cat.labelEn}
              </button>
            );
          })}
        </div>
      </div>

      {/* Single-Line Moving Marquee with Soft Left & Right Fade-In / Fade-Out */}
      <div className="relative w-full overflow-hidden group/marquee">
        {/* Left & Right Smooth Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-24 lg:w-40 z-20 bg-gradient-to-r from-[#101010] via-[#101010]/70 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-24 lg:w-40 z-20 bg-gradient-to-l from-[#101010] via-[#101010]/70 to-transparent" />

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="w-full"
            style={{
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, transparent 0%, black 7%, black 93%, transparent 100%)",
            }}
          >
            <div
              className="flex flex-nowrap w-max animate-marquee group-hover/marquee:[animation-play-state:paused] py-2"
              style={{ animationDuration: `${marqueeDurationSec}s` }}
            >
              {[...repeatedSet, ...repeatedSet].map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${item.title} (${item.location})`}
                  onClick={() => setActiveLightboxId(item.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveLightboxId(item.id);
                    }
                  }}
                  className="group relative flex-shrink-0 w-[185px] sm:w-[260px] lg:w-[310px] mr-4 sm:mr-7 cursor-pointer rounded-2xl overflow-hidden bg-studio-card border border-studio-border hover:border-studio-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-gold transition-all duration-500 shadow-xl"
                >
                  <ImageProtectionWrapper className="relative w-full aspect-[4/5] sm:aspect-[3/4] overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={`${item.title} — ${item.location}, Bhagalpur Wedding Photography`}
                      fill
                      sizes="(max-width: 640px) 185px, (max-width: 1024px) 260px, 310px"
                      className="object-cover filter contrast-[1.05] brightness-95 group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                    {/* Hover Overlay Content */}
                    <div className="absolute inset-0 p-3.5 sm:p-6 flex flex-col justify-end transform sm:translate-y-3 sm:group-hover:translate-y-0 transition-transform duration-300">
                      <div className="hidden sm:flex items-center gap-2 mb-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="px-2 py-0.5 rounded text-[9px] uppercase font-sans tracking-widest bg-studio-gold text-studio-dark font-bold">
                          {item.category.replace("-", " ")}
                        </span>
                        {item.location && (
                          <span className="text-[10px] text-studio-cream flex items-center gap-1 truncate">
                            <MapPin className="w-3 h-3 text-studio-gold flex-shrink-0" />
                            <span className="truncate">{item.location}</span>
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-sm sm:text-xl text-studio-ivory group-hover:text-studio-cream transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="hidden sm:line-clamp-2 text-xs text-studio-ivoryMuted font-light mt-1">
                        {item.caption}
                      </p>

                      {/* View Button hint */}
                      <div className="mt-2 sm:mt-3 flex items-center gap-1 text-[10px] sm:text-[11px] font-sans uppercase tracking-widest text-studio-gold sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                        <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        <span>Tap to View</span>
                      </div>
                    </div>
                  </ImageProtectionWrapper>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox Modal (loaded only when opened) */}
      {activeLightboxId && (
        <LightboxModal
          isOpen={!!activeLightboxId}
          activeId={activeLightboxId}
          items={filteredItems}
          onClose={() => setActiveLightboxId(null)}
          onSelect={(id) => setActiveLightboxId(id)}
        />
      )}
    </section>
  );
}

