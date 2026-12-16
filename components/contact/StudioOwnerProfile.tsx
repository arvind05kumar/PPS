"use client";

import React from "react";
import Image from "next/image";
import { Award, Phone, Mail, Clock, Instagram, MessageSquare } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ImageProtectionWrapper } from "@/components/ui/Watermark";

export function StudioOwnerProfile() {
  return (
    <section
      id="owner-profile"
      className="py-16 sm:py-24 bg-[#121212] text-studio-ivory border-t border-b border-studio-border/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Owner Photo */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-[260px] sm:max-w-sm lg:max-w-none">
              <div className="absolute -inset-2.5 sm:-inset-4 rounded-2xl border border-studio-gold/30 translate-x-2.5 translate-y-2.5 sm:translate-x-3 sm:translate-y-3 pointer-events-none" />

              <ImageProtectionWrapper className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/80 aspect-[3/4] sm:aspect-[4/5] bg-studio-dark border border-studio-gold/25">
                <Image
                  src="/images/Owner1.jpg"
                  alt={`${siteConfig.owner} - Founder & Proprietor, ${siteConfig.studioName}`}
                  fill
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 384px, 40vw"
                  className="object-cover object-top filter contrast-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 p-3 sm:p-4 rounded-xl bg-studio-dark/85 backdrop-blur-md border border-studio-gold/30">
                  <p className="font-serif text-base sm:text-lg font-semibold text-studio-cream">
                    {siteConfig.owner}
                  </p>
                  <p className="text-[11px] sm:text-xs text-studio-gold mt-0.5">
                    Founder &amp; Master Photographer • Since 2000
                  </p>
                </div>
              </ImageProtectionWrapper>
            </div>
          </div>

          {/* Owner Profile Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-studio-gold">
                <Award className="w-4 h-4" />
                <span className="text-xs uppercase font-sans tracking-[0.3em] font-semibold">
                  Studio Owner Profile
                </span>
              </div>

              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-studio-ivory">
                {siteConfig.owner}
              </h2>

              <p className="text-sm sm:text-base text-studio-gold font-serif italic">
                Proprietor &amp; Lead Cinematographer — {siteConfig.studioName}
              </p>

              <p className="font-sans text-base sm:text-[17px] text-[#cbd0d6] font-normal leading-[1.65]">
                Guiding {siteConfig.studioName} in {siteConfig.locationName} for over 16 years, {siteConfig.owner} personally oversees wedding direction, portrait sessions, and final color grading so every family receives natural, timeless memories.
              </p>
            </div>

            {/* Direct Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <a
                href={`tel:${siteConfig.contact.primaryPhone}`}
                aria-label={`Call primary contact ${siteConfig.contact.primaryPhoneFormatted}`}
                className="p-4 rounded-xl bg-studio-card border border-studio-border hover:border-studio-gold/50 transition-colors flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-full bg-studio-gold/15 flex items-center justify-center text-studio-gold flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-wider text-studio-gold block">
                    Primary Contact
                  </span>
                  <span className="text-sm font-medium text-studio-cream">
                    {siteConfig.contact.primaryPhoneFormatted}
                  </span>
                </div>
              </a>

              <a
                href={`tel:${siteConfig.contact.secondaryPhone}`}
                aria-label={`Call alternate contact ${siteConfig.contact.secondaryPhoneFormatted}`}
                className="p-4 rounded-xl bg-studio-card border border-studio-border hover:border-studio-gold/50 transition-colors flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-full bg-studio-gold/15 flex items-center justify-center text-studio-gold flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-wider text-studio-gold block">
                    Alternate Number
                  </span>
                  <span className="text-sm font-medium text-studio-cream">
                    {siteConfig.contact.secondaryPhoneFormatted}
                  </span>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                aria-label={`Email ${siteConfig.contact.email}`}
                className="p-4 rounded-xl bg-studio-card border border-studio-border hover:border-studio-gold/50 transition-colors flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-full bg-studio-gold/15 flex items-center justify-center text-studio-gold flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-wider text-studio-gold block">
                    Email
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-studio-cream break-all">
                    {siteConfig.contact.email}
                  </span>
                </div>
              </a>

              <div className="p-4 rounded-xl bg-studio-card border border-studio-border flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-studio-gold/15 flex items-center justify-center text-studio-gold flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-wider text-studio-gold block">
                    Studio Hours
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-studio-cream">
                    {siteConfig.timings.displayString}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=Namaste%20Bhaskendra%20ji%2C%20I%20would%20like%20to%20discuss%20a%20booking.`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat with ${siteConfig.owner} on WhatsApp`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-studio-gold via-[#dfbe6f] to-studio-gold text-studio-dark text-xs uppercase font-sans font-semibold tracking-widest hover:brightness-110 transition-all"
              >
                <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Chat with {siteConfig.owner}</span>
              </a>

              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow Prasad Studio on Instagram (${siteConfig.contact.instagramHandle})`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-studio-gold/40 bg-studio-surface hover:border-studio-gold text-studio-cream text-xs uppercase font-sans font-semibold tracking-widest transition-all"
              >
                <Instagram className="w-3.5 h-3.5 text-studio-gold" aria-hidden="true" />
                <span>{siteConfig.contact.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
