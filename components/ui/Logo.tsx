"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "horizontal" | "compact" | "mark" | "preloader";
  className?: string;
  showLink?: boolean;
}

const NEW_LOGO_SRC = "/images/Prasad Studio (3).png";

function CroppedLogoArtwork({ className }: { className: string }) {
  return (
    <div className={cn("relative aspect-[5/2] overflow-hidden", className)}>
      <Image
        src={NEW_LOGO_SRC}
        alt="Prasad Studio"
        width={2000}
        height={2000}
        sizes="(max-width: 640px) 240px, 340px"
        priority
        className="absolute left-1/2 top-1/2 w-[186%] max-w-none h-auto -translate-x-[49.7%] -translate-y-[46.4%] object-contain hover:brightness-110 transition-all duration-300 filter drop-shadow-[0_0_14px_rgba(201,162,75,0.28)]"
      />
    </div>
  );
}

export function Logo({ variant = "horizontal", className = "", showLink = true }: LogoProps) {
  const content = (
    <div
      className={cn(
        "group flex items-center transition-opacity duration-300 select-none",
        variant === "full" ? "w-full max-w-full" : "flex-shrink-0 whitespace-nowrap",
        className
      )}
    >
      {variant === "mark" && (
        <CroppedLogoArtwork className="w-24 sm:w-28" />
      )}

      {variant === "horizontal" && (
        <CroppedLogoArtwork className="w-32 sm:w-40 2xl:w-44" />
      )}

      {variant === "compact" && (
        <CroppedLogoArtwork className="w-[88px] sm:w-28" />
      )}

      {variant === "full" && (
        <div className="flex flex-col items-center text-center w-full max-w-full">
          <CroppedLogoArtwork className="w-48 sm:w-56 max-w-full" />
          <span className="text-[10px] sm:text-[11px] tracking-[0.16em] text-studio-ivoryMuted/80 font-sans mt-3 uppercase whitespace-normal leading-relaxed">
            Prasad Photo &amp; Video Studio • Badi Khanjarpur
          </span>
        </div>
      )}

      {variant === "preloader" && (
        <div className="flex flex-col items-center text-center">
          <CroppedLogoArtwork className="w-64 sm:w-80" />
          <p className="text-xs tracking-[0.3em] text-studio-cream/90 uppercase mt-3 font-sans">
            Prasad Photo &amp; Video Studio
          </p>
        </div>
      )}
    </div>
  );

  if (showLink) {
    return (
      <Link
        href="/"
        aria-label="Prasad Photo & Video Studio - Home"
        className={cn(
          "inline-flex items-center",
          variant === "full" ? "w-full max-w-full" : "flex-shrink-0"
        )}
      >
        {content}
      </Link>
    );
  }

  return content;
}
