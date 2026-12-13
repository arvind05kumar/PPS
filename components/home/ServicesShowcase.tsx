"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { FRONT_SERVICE_IDS, ServiceCard } from "@/components/home/ServiceCard";

export function ServicesShowcase() {
  const featuredServices = FRONT_SERVICE_IDS.map((id) =>
    siteConfig.services.find((service) => service.id === id)
  ).filter((service): service is (typeof siteConfig.services)[number] => Boolean(service));

  return (
    <section id="services" className="relative py-16 sm:py-24 lg:py-32 bg-studio-dark text-studio-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 text-studio-gold">
            <Sparkles className="w-4 h-4" />
            <span className="text-xs uppercase font-sans tracking-[0.3em] font-semibold">
              OUR SERVICES
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-studio-ivory">
            Photography for Every Special Moment
          </h2>
          <p className="font-sans text-sm sm:text-base text-studio-ivoryMuted font-normal leading-relaxed">
            From weddings to family events, we capture your special moments with care and creativity.
          </p>
        </div>

        {/* 3 Signature Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {featuredServices.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>

        {/* Link to remaining specialty & studio services */}
        <div className="mt-10 sm:mt-12 text-center">
          <Link
            href="/studio#more-services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-studio-gold/40 bg-studio-card hover:bg-studio-gold hover:text-studio-dark text-studio-gold text-xs uppercase font-sans font-semibold tracking-widest transition-all duration-300"
          >
            <span>View More Services &amp; Studio Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
