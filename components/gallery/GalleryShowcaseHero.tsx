"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Eye, MapPin } from "lucide-react";
import { GalleryItem, siteConfig } from "@/config/site";
import { ImageProtectionWrapper } from "@/components/ui/Watermark";
import { cn } from "@/lib/utils";

const LightboxModal = dynamic(
  () => import("@/components/home/LightboxModal").then((m) => m.LightboxModal),
  { ssr: false }
);

interface CoverflowSlotProps {
  item: GalleryItem;
  index: number;
  diff: number;
  isWrapJump: boolean;
  onSelectCard: (index: number, isCenter: boolean) => void;
}

/**
 * Renders one card in the 7-card fanned 3D coverflow stack.
 * Handles silent z-depth teleport when wrapping around the circular queue so
 * off-stage cards never sweep visibly across the hero centerpiece.
 */
function CoverflowCard({
  item,
  index,
  diff,
  isWrapJump,
  onSelectCard,
}: CoverflowSlotProps) {
  const absDiff = Math.abs(diff);
  const isCenter = diff === 0;

  let xPercent = 0;
  let scale = 1;
  let zIndex = 50;
  let opacity = 1;
  let brightness = 1;

  if (absDiff === 0) {
    xPercent = 0;
    scale = 1;
    zIndex = 50;
    opacity = 1;
    brightness = 1;
  } else if (absDiff === 1) {
    xPercent = diff * 42;
    scale = 0.86;
    zIndex = 40;
    opacity = 0.72;
    brightness = 0.8;
  } else if (absDiff === 2) {
    xPercent = diff * 39;
    scale = 0.73;
    zIndex = 30;
    opacity = 0.4;
    brightness = 0.62;
  } else if (absDiff === 3) {
    xPercent = diff * 36.5;
    scale = 0.6;
    zIndex = 20;
    opacity = 0.14;
    brightness = 0.45;
  } else {
    xPercent = diff > 0 ? 125 : -125;
    scale = 0.45;
    zIndex = 5;
    opacity = 0;
    brightness = 0.35;
  }

  return (
    <motion.div
      initial={false}
      animate={{
        x: `${xPercent}%`,
        scale,
        opacity: isWrapJump ? 0 : opacity,
        filter: `brightness(${brightness})`,
      }}
      transition={
        isWrapJump
          ? { duration: 0 }
          : {
              x: { duration: 0.3, ease: "easeInOut" },
              scale: { duration: 0.3, ease: "easeInOut" },
              opacity: { duration: 0.3, ease: "easeInOut" },
              filter: { duration: 0.3, ease: "easeInOut" },
            }
      }
      style={{ zIndex }}
      role="button"
      tabIndex={absDiff <= 3 ? 0 : -1}
      aria-label={`View ${item.title}${item.location ? ` at ${item.location}` : ""}`}
      onClick={() => onSelectCard(index, isCenter)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelectCard(index, isCenter);
        }
      }}
      className={cn(
        "absolute w-[180px] h-[246px] sm:w-[240px] sm:h-[325px] md:w-[278px] md:h-[372px] lg:w-[310px] lg:h-[416px] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-gold",
        isCenter
          ? "shadow-[0_24px_75px_rgba(0,0,0,0.9)] ring-1 ring-studio-gold/45"
          : "shadow-[0_14px_40px_rgba(0,0,0,0.75)] ring-1 ring-white/10 hover:ring-studio-gold/30",
        absDiff > 3 && "pointer-events-none"
      )}
      aria-hidden={absDiff > 3}
    >
      <ImageProtectionWrapper
        showWatermark={isCenter}
        className="relative w-full h-full bg-studio-card"
      >
        <Image
          src={item.imageUrl}
          alt={`${item.title}${item.location ? ` — ${item.location}` : ""} — Bhagalpur Wedding & Event Photography`}
          fill
          priority={absDiff <= 2}
          sizes="(max-width: 640px) 180px, (max-width: 1024px) 278px, 310px"
          className="object-cover"
        />

        {/* Subtle bottom vignette on center frame */}
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent transition-opacity duration-500",
            isCenter ? "opacity-75 hover:opacity-95" : "opacity-35"
          )}
        />

        {isCenter && (
          <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5 flex flex-col justify-end">
            <span className="inline-block w-fit px-2 py-0.5 rounded text-[9px] uppercase font-sans tracking-widest bg-studio-gold text-studio-dark font-bold mb-1.5">
              {item.category.replace("-", " ")}
            </span>
            <h2 className="font-serif text-base sm:text-xl text-studio-ivory leading-tight line-clamp-1">
              {item.title}
            </h2>
            <div className="mt-1 flex items-center justify-between gap-2 text-[10px] sm:text-xs text-studio-ivoryMuted/90">
              {item.location && (
                <span className="flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-studio-gold flex-shrink-0" />
                  <span className="truncate">{item.location}</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-studio-gold font-medium whitespace-nowrap">
                <Eye className="w-3 h-3" />
                <span>View</span>
              </span>
            </div>
          </div>
        )}
      </ImageProtectionWrapper>
    </motion.div>
  );
}

export function GalleryShowcaseHero() {
  const { title, subtitle, heroShowcase } = siteConfig.galleryPage;
  const total = heroShowcase.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeLightboxId, setActiveLightboxId] = useState<string | null>(null);
  const prevDiffsRef = useRef<Record<string, number>>({});
  const touchStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-advance the fanned photo showcase every 0.5s (with 0.30s fade-in/fade-out)
  useEffect(() => {
    if (activeLightboxId) return;
    const timer = setInterval(goNext, 1000);
    return () => clearInterval(timer);
  }, [goNext, activeLightboxId]);

  const computeCircularDiff = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  // Record previous diffs after render so wrap-around teleport frames skip x-interpolation
  const currentDiffs = heroShowcase.map((item, idx) => {
    const diff = computeCircularDiff(idx);
    const prevDiff = prevDiffsRef.current[item.id];
    const isWrapJump =
      prevDiff !== undefined && Math.abs(diff - prevDiff) > 2;
    return { item, idx, diff, isWrapJump };
  });

  useEffect(() => {
    const nextMap: Record<string, number> = {};
    for (const entry of currentDiffs) {
      nextMap[entry.item.id] = entry.diff;
    }
    prevDiffsRef.current = nextMap;
  });

  const handleSelectCard = (index: number, isCenter: boolean) => {
    if (isCenter) {
      setActiveLightboxId(heroShowcase[index].id);
    } else {
      setActiveIndex(index);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (delta > 45) goNext();
    else if (delta < -45) goPrev();
    touchStartX.current = null;
  };

  return (
    <section className="relative pt-28 sm:pt-32 lg:pt-36 pb-10 sm:pb-14 bg-studio-dark overflow-hidden">
      {/* Soft warm radial aura behind hero centerpiece */}
      <div className="pointer-events-none absolute top-44 left-1/2 -translate-x-1/2 w-[520px] h-[340px] rounded-full bg-studio-gold/10 blur-[110px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Header Matching Reference Layout */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto space-y-3 sm:space-y-4 mb-10 sm:mb-14"
        >
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-studio-ivory">
            {title}
          </h1>
          <p className="text-xs sm:text-sm md:text-base text-studio-ivoryMuted/85 font-light leading-relaxed px-2">
            {subtitle}
          </p>
        </motion.div>

        {/* Auto-Moving 3D Stepped Coverflow Stage with Edge Fade-In / Fade-Out */}
        <div
          className="relative w-full h-[270px] sm:h-[350px] md:h-[400px] lg:h-[450px] flex items-center justify-center overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 lg:w-36 z-40 bg-gradient-to-r from-studio-dark via-studio-dark/70 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 lg:w-36 z-40 bg-gradient-to-l from-studio-dark via-studio-dark/70 to-transparent" />
          {currentDiffs.map(({ item, idx, diff, isWrapJump }) => (
            <CoverflowCard
              key={item.id}
              item={item}
              index={idx}
              diff={diff}
              isWrapJump={isWrapJump}
              onSelectCard={handleSelectCard}
            />
          ))}

          {/* Subtle Side Navigation Arrows (Desktop & Tablet) */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous highlight photo"
            className="hidden sm:flex items-center justify-center absolute left-2 md:left-6 z-50 w-10 h-10 rounded-full bg-studio-dark/70 hover:bg-studio-gold text-studio-ivory hover:text-studio-dark border border-studio-gold/30 backdrop-blur-md transition-all duration-300 shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next highlight photo"
            className="hidden sm:flex items-center justify-center absolute right-2 md:right-6 z-50 w-10 h-10 rounded-full bg-studio-dark/70 hover:bg-studio-gold text-studio-ivory hover:text-studio-dark border border-studio-gold/30 backdrop-blur-md transition-all duration-300 shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Minimal Carousel Progress Indicators */}
        <div className="mt-5 sm:mt-6 flex items-center justify-center gap-1.5">
          {heroShowcase.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View slide ${idx + 1}: ${item.title}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  isCurrent
                    ? "w-7 bg-studio-gold"
                    : "w-1.5 bg-studio-ivoryMuted/30 hover:bg-studio-gold/60"
                )}
              />
            );
          })}
        </div>
      </div>

      {/* Lightbox Viewer */}
      {activeLightboxId && (
        <LightboxModal
          isOpen={!!activeLightboxId}
          activeId={activeLightboxId}
          items={heroShowcase}
          onClose={() => setActiveLightboxId(null)}
          onSelect={(id) => setActiveLightboxId(id)}
        />
      )}
    </section>
  );
}
