"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ImageProtectionWrapper } from "@/components/ui/Watermark";
import { trackEvent } from "@/lib/analytics";

/** Ordered IDs shown on the front page ServicesShowcase; remaining services appear in /studio#all-services. */
export const FRONT_SERVICE_IDS = [
  "wedding-photography",
  "event-coverage",
  "pre-wedding",
] as const;

export function ServiceCard({
  service,
  index,
  showDetailsLink = true,
  cardHref,
}: {
  service: (typeof siteConfig.services)[number];
  index: number;
  showDetailsLink?: boolean;
  cardHref?: string;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  // 3D tilt physics values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 250, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 250, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["9deg", "-9deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-9deg", "9deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const cardInner = (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative h-full rounded-2xl bg-studio-card border border-studio-border hover:border-studio-gold/60 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)] ${
        cardHref ? "cursor-pointer" : ""
      }`}
    >
      {/* Card Header & Image (compact height on mobile so images don't dominate screen) */}
      <div className="relative h-44 sm:h-52 lg:h-60 w-full overflow-hidden bg-studio-dark">
        <ImageProtectionWrapper className="w-full h-full">
          <Image
            src={service.image}
            alt={`${service.titleEn} in Bhagalpur, Bihar — Prasad Studio`}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1200px) 48vw, 33vw"
            className="object-cover filter brightness-95 group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        </ImageProtectionWrapper>
        <div className="absolute inset-0 bg-gradient-to-t from-studio-card via-studio-card/30 to-transparent" />

        {/* Tag badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 rounded-full text-[10px] uppercase font-sans font-semibold tracking-widest bg-studio-dark/85 text-studio-gold border border-studio-gold/30 backdrop-blur-md">
            {service.tag}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <h3 className="font-serif text-xl sm:text-2xl text-studio-ivory group-hover:text-studio-cream transition-colors">
            {service.titleEn}
          </h3>
          <p className="text-xs sm:text-sm text-studio-ivoryMuted font-light leading-relaxed">
            {service.shortDescEn}
          </p>
        </div>

        {/* Feature checklist */}
        <div className="pt-2 border-t border-studio-border/60">
          <ul className="space-y-1.5">
            {service.features.map((feature, idx) => (
              <li key={idx} className="flex items-center gap-2 text-xs text-studio-ivoryMuted/90">
                <Check className="w-3.5 h-3.5 text-studio-gold flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Footer */}
        <div className="pt-4 flex items-center justify-between">
          {cardHref ? (
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-studio-gold group-hover:text-studio-cream transition-colors">
              <span>Inquire Service</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </span>
          ) : (
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=Namaste%2C%20I%20am%20interested%20in%20${encodeURIComponent(service.titleEn)}%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("whatsapp_click", {
                  source: "service_card",
                  service: service.titleEn,
                })
              }
              aria-label={`Inquire about ${service.titleEn} on WhatsApp`}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-studio-gold hover:text-studio-cream transition-colors"
            >
              <span>Inquire Service</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </a>
          )}

          {showDetailsLink && !cardHref && (
            <Link
              href="/studio"
              className="text-[11px] text-studio-ivoryMuted hover:text-studio-ivory transition-colors"
            >
              Details →
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      {cardHref ? (
        <Link
          href={cardHref}
          onClick={() =>
            trackEvent("service_card_click", {
              service: service.titleEn,
              destination: cardHref,
            })
          }
          className="block h-full"
        >
          {cardInner}
        </Link>
      ) : (
        cardInner
      )}
    </motion.div>
  );
}
