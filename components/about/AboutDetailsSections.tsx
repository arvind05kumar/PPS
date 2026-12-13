"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Clock, ArrowRight, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";

export function AboutDetailsSections() {
  return (
    <section className="py-14 sm:py-20 bg-studio-dark border-t border-studio-border/60">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-studio-card border border-studio-gold/30 p-6 sm:p-10 lg:p-12 shadow-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <span className="text-xs uppercase font-sans tracking-[0.25em] text-studio-gold font-semibold">
              Visit Our Studio
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-studio-ivory">
              Let&apos;s Meet Over Chai &amp; Plan Your Story
            </h2>
            <div className="space-y-2 text-xs sm:text-sm text-studio-ivoryMuted">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-studio-gold flex-shrink-0 mt-0.5" />
                <span>
                  {siteConfig.address.line1}, {siteConfig.address.landmark}, {siteConfig.address.area}, {siteConfig.address.city} ({siteConfig.address.pincode})
                </span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-studio-gold flex-shrink-0" />
                <span>{siteConfig.timings.displayString}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto">
            <Link
              href="/#inquiry"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-studio-gold via-[#dfbe6f] to-studio-gold text-studio-dark text-xs uppercase font-sans font-semibold tracking-widest hover:brightness-110 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Book Your Date</span>
            </Link>
            <Link
              href="/studio"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-studio-gold/40 bg-studio-surface hover:border-studio-gold text-studio-cream text-xs uppercase font-sans font-semibold tracking-widest transition-all"
            >
              <span>Explore Studio &amp; Rates</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
