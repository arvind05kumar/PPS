"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Sparkles, MessageCircle, Heart } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Hero() {
  const [personalizedGreeting, setPersonalizedGreeting] = useState<string | null>(null);
  const [headlineIndex, setHeadlineIndex] = useState(0);

  useEffect(() => {
    const forParam = new URLSearchParams(window.location.search).get("for");
    if (forParam) {
      // Decode name e.g. "Rahul-Priya" or "Rahul & Priya" -> "Rahul & Priya"
      const decoded = decodeURIComponent(forParam).replace(/-/g, " & ");
      setPersonalizedGreeting(`Hello ${decoded} 💍`);
    }
  }, []);

  // Automatically slide hero headline every few seconds
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || siteConfig.hero.headlines.length <= 1) return;

    const interval = window.setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % siteConfig.hero.headlines.length);
    }, 3500);

    return () => window.clearInterval(interval);
  }, []);

  const currentHeadline = siteConfig.hero.headlines[headlineIndex].en;

  return (
    <section className="relative min-h-[78svh] sm:min-h-[100svh] flex items-center justify-start overflow-hidden bg-studio-dark pt-24 pb-16 sm:pt-24 sm:pb-20">
      {/* Background Hero Image Layer with Left-Side Contrast Scrim */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={siteConfig.hero.videoPoster}
          alt="Prasad Photo & Video Studio — Wedding Photographer in Bhagalpur & Bihar"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover object-[28%_28%] md:object-[center_32%] scale-105 md:scale-[1.16] md:translate-x-[7%] filter brightness-[0.62] sm:brightness-[0.7] contrast-[1.06]"
        />

        {/* Cinematic Film-Grain Texture Overlay */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Left-focused gradient for crisp text contrast while keeping couple clear on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-studio-dark/95 via-studio-dark/65 sm:via-studio-dark/55 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-studio-dark via-transparent to-studio-dark/70" />
      </div>

      {/* Main Content (Left-Aligned) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-xl lg:max-w-2xl text-left flex flex-col items-start">
          {/* Personalized Guest / Client Banner (from ?for=Rahul-Priya) */}
          {personalizedGreeting && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-4 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-studio-gold/20 border border-studio-gold/60 text-studio-cream backdrop-blur-md shadow-xl"
            >
              <Heart className="w-4 h-4 fill-studio-gold text-studio-gold animate-pulse" />
              <span className="font-serif text-base tracking-wide font-medium">
                {personalizedGreeting}
              </span>
            </motion.div>
          )}

          {/* Big Headline (Left-aligned, uniform single color, auto-sliding) */}
          <div className="w-full overflow-hidden mb-5 sm:mb-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h1
                key={`${currentHeadline}-${headlineIndex}`}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -28 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
                className="font-heading text-[2.1rem] sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold text-studio-ivory tracking-tight leading-[1.08] drop-shadow-[0_2px_16px_rgba(0,0,0,0.8)]"
              >
                {currentHeadline}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Emotional Subtitle */}
          <p className="font-sans text-xs sm:text-base md:text-lg text-studio-ivory max-w-md sm:max-w-xl font-bold leading-relaxed mb-7 sm:mb-10 drop-shadow-[0_1px_10px_rgba(0,0,0,0.8)]">
            {siteConfig.hero.subtitles.en}
          </p>

          {/* Two High-Impact CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full max-w-[260px] sm:max-w-none sm:w-auto">
            {/* CTA 1: View Our Work */}
            <Link
              href="#portfolio"
              aria-label="View our photography portfolio"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full border border-studio-gold/70 bg-studio-card/70 backdrop-blur-md text-studio-ivory hover:text-studio-gold hover:border-studio-gold text-xs sm:text-sm font-semibold tracking-widest uppercase transition-all duration-300 hover:shadow-[0_0_25px_rgba(201,162,75,0.25)] hover:-translate-y-0.5"
            >
              <Sparkles className="w-4 h-4 text-studio-gold" aria-hidden="true" />
              <span>View Our Work</span>
            </Link>

            {/* CTA 2: Book Your Date (WhatsApp) */}
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=Namaste%20Bhaskendra%20Photography%2C%20I%20saw%20your%20portfolio%20and%20want%20to%20enquire%20about%20booking%20my%20wedding%20date.`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book your wedding date on WhatsApp"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-studio-goldLight via-studio-gold to-studio-cream text-studio-dark text-xs sm:text-sm font-bold tracking-widest uppercase shadow-xl hover:shadow-[0_0_30px_rgba(201,162,75,0.5)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
            >
              <MessageCircle className="w-4 h-4 fill-studio-dark" aria-hidden="true" />
              <span>Book Your Date</span>
            </a>
          </div>
        </div>
      </div>

      {/* Floating Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 pointer-events-none text-studio-gold/70"
      >
        <span className="text-[10px] font-sans uppercase tracking-[0.3em] font-medium">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}

