"use client";

import React from "react";
import {
  Camera,
  Video,
  Calendar,
  Frame,
  Printer,
  Monitor,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { FRONT_SERVICE_IDS, ServiceCard } from "@/components/home/ServiceCard";

const iconMap: Record<string, React.ElementType> = {
  Camera,
  Video,
  Calendar,
  Frame,
  Printer,
  Monitor,
};

export function ServicesDetailed() {
  const additionalServices = siteConfig.services.filter(
    (service) => !FRONT_SERVICE_IDS.includes(service.id as (typeof FRONT_SERVICE_IDS)[number])
  );

  return (
    <section id="services-detailed" className="my-16 space-y-16">
      {/* Specialty Services Moved from Home Front Grid */}
      {additionalServices.length > 0 && (
        <div id="more-services" className="space-y-8 scroll-mt-24">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 text-studio-gold">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs uppercase font-sans tracking-[0.3em] font-semibold">
                Specialty Photography &amp; Cinema
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-studio-cream">
              More Signature Services
            </h2>
            <p className="text-xs sm:text-sm text-studio-ivoryMuted font-light max-w-xl mx-auto">
              Dedicated 4K cinematic wedding films, gentle matrimonial portraiture, and end-to-end traditional ritual coverage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {additionalServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                showDetailsLink={false}
              />
            ))}
          </div>
        </div>
      )}

      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-2 text-studio-gold">
          <Sparkles className="w-4 h-4" />
          <span className="text-xs uppercase font-sans tracking-[0.3em] font-semibold">
            Comprehensive Capabilities
          </span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-studio-cream">
          Every Service Under One Roof
        </h2>
        <p className="text-xs sm:text-sm text-studio-ivoryMuted font-light max-w-xl mx-auto">
          Explore our full catalog categorized across photography, cinematography, events, framing, printing, and digital utility.
        </p>
      </div>

      {/* Categories Detailed Cards */}
      <div className="space-y-12">
        {siteConfig.studioServicesCategories.map((category, catIdx) => {
          const IconComp = iconMap[category.iconName] || Sparkles;

          return (
            <div
              key={category.id}
              className="rounded-3xl bg-studio-card border border-studio-border p-6 sm:p-10 shadow-xl space-y-6"
            >
              {/* Category Top Banner */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-studio-border pb-6">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-studio-gold/15 border border-studio-gold/30 flex items-center justify-center text-studio-gold flex-shrink-0">
                    <IconComp className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-sans uppercase tracking-[0.25em] text-studio-gold font-semibold">
                      Category 0{catIdx + 1}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-studio-cream">
                      {category.titleEn}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-studio-ivoryMuted font-light max-w-md">
                  {category.summaryEn}
                </p>
              </div>

              {/* Items Inside Category Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {category.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="p-4 rounded-xl bg-studio-surface border border-studio-border/70 hover:border-studio-gold/40 transition-all flex flex-col justify-between space-y-3 group"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <h4 className="font-serif text-base text-studio-ivory group-hover:text-studio-gold transition-colors font-medium">
                          {item.nameEn}
                        </h4>
                        {item.popular && (
                          <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-studio-gold text-studio-dark font-sans font-bold">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-studio-ivoryMuted font-light leading-relaxed">
                        {item.descEn}
                      </p>
                    </div>

                    {item.startingPrice && (
                      <div className="pt-2 border-t border-studio-border/50 flex items-center justify-between text-xs">
                        <span className="text-studio-ivoryMuted/70 text-[10px] uppercase tracking-wider">
                          From:
                        </span>
                        <span className="font-sans font-semibold text-studio-gold">
                          {item.startingPrice}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

