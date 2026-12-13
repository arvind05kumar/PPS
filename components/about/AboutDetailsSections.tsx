"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Phone,
  MessageSquare,
  Star,
  Quote,
  Award,
  ArrowUpRight,
  Camera,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ImageProtectionWrapper } from "@/components/ui/Watermark";

export function AboutDetailsSections() {
  const { ownerProfile, aboutPhilosophy, testimonials, address, timings, contact } =
    siteConfig;

  return (
    <div className="bg-studio-dark text-studio-ivory">
      {/* 1. OWNER PROFILE SECTION */}
      <section className="relative py-16 sm:py-24 bg-[#0d0d0d] border-t border-studio-border/60 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/3 w-80 h-80 rounded-full bg-studio-gold/5 blur-3xl" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-14 items-center">
            {/* Founder Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="lg:col-span-5"
            >
              <div className="relative max-w-[280px] sm:max-w-sm mx-auto">
                <div className="absolute -inset-2.5 sm:-inset-3.5 rounded-2xl border border-studio-gold/30 -translate-x-2.5 translate-y-2.5 pointer-events-none" />
                <ImageProtectionWrapper className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-studio-card border border-studio-gold/25 shadow-2xl">
                  <Image
                    src={ownerProfile.portraitUrl}
                    alt={`${ownerProfile.name} — ${ownerProfile.role}`}
                    fill
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 384px, 38vw"
                    className="object-cover object-top filter contrast-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-studio-dark/80 backdrop-blur-md border border-studio-gold/25 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-studio-gold/15 flex items-center justify-center text-studio-gold flex-shrink-0">
                      <Award className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-studio-cream truncate">
                        {ownerProfile.experience}
                      </p>
                      <p className="text-[10px] text-studio-ivoryMuted truncate">
                        Prasad Photo &amp; Video Studio
                      </p>
                    </div>
                  </div>
                </ImageProtectionWrapper>
              </div>
            </motion.div>

            {/* Founder Bio & Craft Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
              className="lg:col-span-7 space-y-5"
            >
              <div className="inline-flex items-center gap-2 text-studio-gold">
                <Camera className="w-4 h-4" />
                <span className="text-xs uppercase font-sans tracking-[0.28em] font-semibold">
                  Owner Profile
                </span>
              </div>

              <div>
                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-studio-ivory">
                  {ownerProfile.name}
                </h2>
                <p className="text-xs sm:text-sm uppercase tracking-[0.2em] text-studio-gold font-sans font-medium mt-1.5">
                  {ownerProfile.role}
                </p>
              </div>

              <blockquote className="pl-4 border-l-2 border-studio-gold/60 font-serif italic text-lg sm:text-xl text-studio-cream/95 leading-relaxed">
                &ldquo;{ownerProfile.quote}&rdquo;
              </blockquote>

              <p className="text-sm sm:text-base text-[#cbd0d6] font-light leading-relaxed">
                {ownerProfile.bio}
              </p>

              {/* Specialties Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {ownerProfile.specialties.map((specialty) => (
                  <span
                    key={specialty}
                    className="px-3.5 py-1.5 rounded-full bg-studio-card border border-studio-gold/25 text-xs text-studio-cream font-sans tracking-wide"
                  >
                    {specialty}
                  </span>
                ))}
              </div>

              {/* Direct Owner Contact Row */}
              <div className="flex flex-wrap items-center gap-3 pt-3">
                <a
                  href={`https://wa.me/${contact.whatsappNumber}?text=Namaste%20Bhaskendra%20ji%2C%20I%20visited%20your%20About%20page%20and%20would%20love%20to%20discuss%20our%20upcoming%20celebration.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-studio-gold to-studio-cream text-studio-dark font-sans text-xs font-semibold uppercase tracking-wider hover:shadow-[0_0_20px_rgba(201,162,75,0.4)] transition-all"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Message Bhaskendra Ji</span>
                </a>
                <a
                  href={`tel:${contact.primaryPhone}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-studio-gold/35 bg-studio-card hover:border-studio-gold text-studio-cream font-sans text-xs font-medium tracking-wide transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-studio-gold" />
                  <span>{contact.primaryPhoneFormatted}</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TESTIMONIALS — 3 CARDS TOGETHER IN ONE ROW */}
      <section className="relative py-16 sm:py-24 bg-[#111111] border-t border-studio-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-2.5">
            <span className="text-xs uppercase font-sans tracking-[0.3em] text-studio-gold font-semibold">
              Testimonials
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-studio-ivory">
              Stories Shared by Our Families
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
            {testimonials.slice(0, 3).map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative flex flex-col justify-between rounded-2xl bg-studio-card/90 border border-studio-gold/25 hover:border-studio-gold/55 p-6 sm:p-7 shadow-xl transition-all duration-300"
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
        </div>
      </section>

      {/* 3. MOTTO / TAGLINE BAND */}
      <section className="relative py-14 sm:py-20 bg-studio-dark border-t border-studio-border/60">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-studio-gold to-transparent mx-auto" />
          <p className="text-[11px] uppercase font-sans tracking-[0.35em] text-studio-gold font-semibold">
            {aboutPhilosophy.mottoEyebrow}
          </p>
          <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-studio-cream leading-snug font-light">
            &ldquo;{aboutPhilosophy.mottoHeadline}&rdquo;
          </p>
          <p className="text-xs sm:text-sm text-studio-ivoryMuted tracking-wider uppercase font-sans pt-1">
            {aboutPhilosophy.mottoSubline}
          </p>
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-studio-gold to-transparent mx-auto pt-1" />
        </div>
      </section>

      {/* 4. SINGLE-LINE ELEGANT CLOSING HEADLINE + COMPACT LOCATION */}
      <section className="relative py-14 sm:py-20 bg-[#0b0b0b] border-t border-studio-border/60 overflow-hidden">
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-40 bg-studio-gold/5 blur-3xl" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          {/* "Let's Make Memories" on One Elegant Line */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            <h2 className="font-display italic font-medium tracking-wide whitespace-nowrap text-[clamp(1.7rem,5.3vw,4.25rem)] leading-tight gold-shimmer">
              {aboutPhilosophy.closingHeadline}
            </h2>

            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-studio-gold to-studio-cream text-studio-dark font-sans text-xs font-semibold uppercase tracking-widest hover:shadow-[0_0_20px_rgba(201,162,75,0.4)] transition-all"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Book Your Date</span>
              </Link>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-studio-gold/35 text-studio-cream hover:border-studio-gold text-xs uppercase font-sans font-semibold tracking-widest transition-colors"
              >
                <span>Explore Gallery</span>
              </Link>
            </div>
          </motion.div>

          {/* Compact Subtle Studio Location Block */}
          <div className="max-w-xl mx-auto pt-4">
            <div className="rounded-2xl bg-studio-card/70 border border-studio-gold/20 px-4 py-3.5 sm:px-6 sm:py-4 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-1.5 text-studio-gold text-[11px] font-semibold uppercase tracking-wider">
                  <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{siteConfig.studioName}</span>
                </div>
                <p className="text-xs text-studio-ivoryMuted leading-relaxed">
                  {address.line1}, {address.area}, {address.city} ({address.pincode})
                </p>
                <p className="flex items-center gap-1.5 text-[11px] text-studio-ivoryMuted/80">
                  <Clock className="w-3 h-3 text-studio-gold flex-shrink-0" />
                  <span>{timings.displayString}</span>
                </p>
              </div>

              <a
                href={address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold text-studio-gold hover:text-studio-cream whitespace-nowrap self-start sm:self-center transition-colors"
              >
                <span>Open Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
