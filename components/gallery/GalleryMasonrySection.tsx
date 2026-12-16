"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, MapPin, Sparkles, ArrowRight } from "lucide-react";
import { GalleryItem, siteConfig } from "@/config/site";
import { ImageProtectionWrapper } from "@/components/ui/Watermark";
import { cn } from "@/lib/utils";

const LightboxModal = dynamic(
  () => import("@/components/home/LightboxModal").then((m) => m.LightboxModal),
  { ssr: false }
);

/**
 * Maps semantic aspect ratio tags + deterministic position variation so
 * adjacent columns never align horizontally on the same row baseline.
 */
function getStaggeredAspectClass(
  aspectRatio: GalleryItem["aspectRatio"],
  colIdx: number,
  rowIdx: number
): string {
  switch (aspectRatio) {
    case "tall":
      return "aspect-[3/4.5]";
    case "portrait":
      return "aspect-[3/4]";
    case "landscape":
      return "aspect-[4/3]";
    case "wide":
      return "aspect-[16/10]";
    case "square":
      return "aspect-square";
    default: {
      const pattern = [
        "aspect-[3/4.4]",
        "aspect-[4/3]",
        "aspect-[3/4]",
        "aspect-square",
        "aspect-[16/10]",
      ];
      return pattern[(colIdx * 2 + rowIdx) % pattern.length];
    }
  }
}

export function GalleryMasonrySection() {
  const { categories, items } = siteConfig.galleryPage;
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeLightboxId, setActiveLightboxId] = useState<string | null>(null);
  const [columnCount, setColumnCount] = useState<number>(3);

  // Sync responsive column count cleanly (2 columns on mobile/tablet, 3 on lg+)
  useEffect(() => {
    const updateCols = () => {
      setColumnCount(window.innerWidth >= 1024 ? 3 : 2);
    };
    updateCols();
    window.addEventListener("resize", updateCols, { passive: true });
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "all") return items;
    return items.filter((item) => item.category === selectedCategory);
  }, [items, selectedCategory]);

  // Distribute items across asymmetric columns to avoid symmetrical horizontal rows
  const columns = useMemo(() => {
    const cols: GalleryItem[][] = Array.from({ length: columnCount }, () => []);
    filteredItems.forEach((item, index) => {
      cols[index % columnCount].push(item);
    });
    return cols;
  }, [filteredItems, columnCount]);

  // Different top offsets per column give the signature staggered "upar niche" silhouette
  const getColumnOffsetClass = (colIndex: number) => {
    if (columnCount === 2) {
      return colIndex === 1 ? "mt-8 sm:mt-14" : "mt-0";
    }
    if (colIndex === 1) return "lg:mt-16";
    if (colIndex === 2) return "lg:mt-7";
    return "lg:mt-0";
  };

  return (
    <section
      id="collections"
      className="relative py-8 sm:py-12 lg:py-16 bg-gradient-to-b from-studio-dark via-[#0c0c0c] to-studio-dark text-studio-ivory"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <h2 className="sr-only">Curated Photography Collections in Bhagalpur &amp; Bihar</h2>
        {/* Compact Category Navigation Bar */}
        <div className="flex justify-center mb-10 sm:mb-14">
          <div
            role="tablist"
            aria-label="Gallery event categories"
            className="inline-flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 p-1.5 rounded-2xl sm:rounded-full bg-studio-card/90 border border-studio-gold/25 backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "relative px-3.5 sm:px-5 py-2 rounded-xl sm:rounded-full text-[11px] sm:text-xs font-sans font-semibold uppercase tracking-wider transition-colors duration-300 whitespace-nowrap",
                    isActive
                      ? "text-studio-dark"
                      : "text-studio-ivoryMuted hover:text-studio-cream"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="galleryFilterActivePill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl sm:rounded-full bg-gradient-to-r from-studio-gold to-studio-cream shadow-[0_0_18px_rgba(201,162,75,0.45)]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Staggered Asymmetric Multi-Column Masonry Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${columnCount}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className={cn(
              "grid gap-3.5 sm:gap-6 lg:gap-7 items-start",
              columnCount === 3 ? "grid-cols-3" : "grid-cols-2"
            )}
          >
            {columns.map((colItems, colIdx) => (
              <div
                key={`col-${colIdx}`}
                className={cn(
                  "flex flex-col gap-3.5 sm:gap-6 lg:gap-7",
                  getColumnOffsetClass(colIdx)
                )}
              >
                {colItems.map((item, rowIdx) => {
                  const aspectClass = getStaggeredAspectClass(
                    item.aspectRatio,
                    colIdx,
                    rowIdx
                  );

                  return (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: Math.min((colIdx * 0.08 + rowIdx * 0.07), 0.4),
                        ease: "easeOut",
                      }}
                      onClick={() => setActiveLightboxId(item.id)}
                      role="button"
                      tabIndex={0}
                      aria-label={`View ${item.title}${item.location ? ` — ${item.location}` : ""}`}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveLightboxId(item.id);
                        }
                      }}
                      className="group relative rounded-xl sm:rounded-2xl overflow-hidden bg-studio-card border border-studio-border/80 hover:border-studio-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-gold cursor-pointer shadow-xl transition-all duration-500"
                    >
                      <ImageProtectionWrapper
                        className={cn("relative w-full overflow-hidden", aspectClass)}
                      >
                        <Image
                          src={item.thumbnailUrl || item.imageUrl}
                          alt={`${item.title}${item.location ? ` — ${item.location}` : ""} — Bhagalpur Photography by Prasad Studio`}
                          fill
                          sizes="(max-width: 1024px) 48vw, 32vw"
                          className="object-cover filter contrast-[1.04] brightness-95 group-hover:scale-105 group-hover:brightness-105 transition-transform duration-700 ease-out"
                        />

                        {/* Dark gradient for legible editorial labels */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-65 sm:opacity-50 group-hover:opacity-90 transition-opacity duration-300" />

                        {/* Hover / Card Overlay Info */}
                        <div className="absolute inset-0 p-2.5 sm:p-5 flex flex-col justify-end transform sm:translate-y-2 sm:group-hover:translate-y-0 transition-transform duration-300">
                          <div className="flex items-center gap-1.5 mb-1 sm:mb-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                            <span className="px-2 py-0.5 rounded text-[8px] sm:text-[9px] uppercase font-sans tracking-widest bg-studio-gold text-studio-dark font-bold">
                              {item.category.replace("-", " ")}
                            </span>
                            {item.location && (
                              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-studio-cream truncate">
                                <MapPin className="w-3 h-3 text-studio-gold flex-shrink-0" />
                                <span className="truncate">{item.location}</span>
                              </span>
                            )}
                          </div>

                          <h3 className="font-serif text-xs sm:text-lg lg:text-xl text-studio-ivory group-hover:text-studio-cream transition-colors line-clamp-2 leading-snug">
                            {item.title}
                          </h3>

                          <div className="hidden sm:flex items-center gap-1.5 mt-2 text-[11px] font-sans uppercase tracking-widest text-studio-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Full Frame</span>
                          </div>
                        </div>
                      </ImageProtectionWrapper>
                    </motion.article>
                  );
                })}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Booking Callout */}
        <div className="mt-16 sm:mt-24 pt-10 border-t border-studio-border/60 text-center max-w-2xl mx-auto space-y-5">
          <p className="font-serif text-xl sm:text-2xl text-studio-cream">
            Planning a Wedding, Birthday, Anniversary or Campus Fest?
          </p>
          <p className="text-xs sm:text-sm text-studio-ivoryMuted font-light">
            Let {siteConfig.brandName} frame every smile, stage light, and sacred moment with signature cinematic artistry.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=Namaste%20Bhaskendra%20Photography%2C%20I%20explored%20your%20gallery%20and%20want%20to%20enquire%20about%20booking%20an%20event.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-studio-gold to-studio-cream text-studio-dark font-sans text-xs font-semibold uppercase tracking-wider hover:shadow-[0_0_24px_rgba(201,162,75,0.45)] transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>Book Your Date</span>
            </a>
            <Link
              href="/studio#all-services"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-studio-gold/40 text-studio-cream hover:bg-studio-gold/10 font-sans text-xs font-semibold uppercase tracking-wider transition-all"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4 text-studio-gold" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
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
