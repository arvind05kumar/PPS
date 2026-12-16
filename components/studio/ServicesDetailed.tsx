"use client";

import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ServiceCard } from "@/components/home/ServiceCard";

export function ServicesDetailed() {
  return (
    <section id="all-services" className="my-16 space-y-8 scroll-mt-24">
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 text-studio-gold">
          <Sparkles className="w-4 h-4" aria-hidden="true" />
          <span className="text-xs uppercase font-sans tracking-[0.3em] font-semibold">
            Our Services
          </span>
        </div>
        <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-studio-cream">
          All Photography &amp; Video Services
        </h2>
        <p className="text-xs sm:text-sm text-studio-ivoryMuted font-light max-w-xl mx-auto">
          Explore our complete range of wedding, candid, pre-wedding, engagement, matrimonial, and 4K cinematic video coverage in Bhagalpur &amp; Bihar.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {siteConfig.services.map((service, index) => (
          <ServiceCard
            key={service.id}
            service={service}
            index={index}
            showDetailsLink={false}
            cardHref={`/contact?service=${encodeURIComponent(service.id)}#inquiry`}
          />
        ))}
      </div>

      <div className="text-center pt-2">
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-studio-gold hover:text-studio-cream transition-colors"
        >
          <span>See Real Wedding &amp; Event Photography in Gallery</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
