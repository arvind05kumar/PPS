"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Award, ArrowRight, Camera } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ImageProtectionWrapper } from "@/components/ui/Watermark";

function CounterItem({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!isInView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;
    let start = 0;
    const duration = 1200; // ms
    const increment = Math.max(1, Math.ceil(value / (duration / 25)));
    setCount(0);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 25);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center sm:text-left">
      <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-studio-cream">
        {count}
        <span className="text-studio-gold font-normal">{suffix}</span>
      </div>
      <p className="text-xs sm:text-sm font-sans text-studio-ivoryMuted tracking-wider uppercase mt-1">
        {label}
      </p>
    </div>
  );
}

export function AboutSnippet() {
  return (
    <section className="relative py-12 sm:py-20 lg:py-24 bg-[#121212] text-studio-ivory overflow-hidden">
      {/* Background ambient accents */}
      <div className="absolute top-1/4 -right-40 w-72 sm:w-96 h-72 sm:h-96 bg-studio-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-40 w-72 sm:w-96 h-72 sm:h-96 bg-studio-blush/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Column: Image with Mask & Gold Border (always visible on mount) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-[260px] sm:max-w-sm lg:max-w-none">
              {/* Outer decorative gold frame offset */}
              <div className="absolute -inset-2.5 sm:-inset-4 rounded-2xl border border-studio-gold/30 translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 pointer-events-none" />

              {/* Main Image */}
              <ImageProtectionWrapper className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/80 aspect-[4/5] bg-studio-dark">
                <Image
                  src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=1000&q=85"
                  alt="Bhaskendra Prasad - Prasad Photo & Video Studio, Badi Khanjarpur"
                  fill
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 384px, 45vw"
                  className="object-cover filter contrast-[1.08] hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                {/* Floating badge inside image */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 p-3 sm:p-4 rounded-xl bg-studio-dark/80 backdrop-blur-md border border-studio-gold/30">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-studio-gold/20 flex items-center justify-center text-studio-gold flex-shrink-0">
                      <Camera className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-serif text-sm font-semibold text-studio-cream">
                        {siteConfig.owner}
                      </p>
                      <p className="text-[11px] text-studio-ivoryMuted">
                        Founder & Master Photographer
                      </p>
                    </div>
                  </div>
                </div>
              </ImageProtectionWrapper>
            </div>
          </motion.div>

          {/* Right Column: Story & Animated Counters (always visible on mount) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            {/* Category tag */}
            <div className="inline-flex items-center gap-2 text-studio-gold">
              <Award className="w-4 h-4" />
              <span className="text-xs uppercase font-sans tracking-[0.3em] font-semibold">
                Capturing Your Special Moments Since 2000
              </span>
            </div>

            {/* Heading */}
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-studio-ivory leading-tight">
              About Prasad Studio
            </h2>

            {/* Story Paragraphs */}
            <div className="space-y-4 font-sans text-base sm:text-[17px] text-[#cbd0d6] font-normal leading-[1.65]">
              <p>
                Prasad Studio, located in Badi Khanjarpur, has been providing photography and videography services for over 16 years under the guidance of Bhaskendra Prasad.
              </p>
              <p>
                We specialize in wedding photography, videography, and capturing special moments. Our focus is on quality work, natural photos, and making every customer&apos;s experience memorable.
              </p>
            </div>

            {/* Animated Counters Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-studio-border">
              {siteConfig.stats.map((stat, idx) => (
                <CounterItem
                  key={idx}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.labelEn}
                />
              ))}
            </div>

            {/* Link to Studio Details */}
            <div className="pt-2">
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-studio-gold hover:text-studio-cream transition-colors group"
              >
                <span>Discover Our Complete Studio Shop &amp; Services</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

