"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, X, Film, Clock, MessageCircle, Instagram } from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

const PLACEHOLDER_YOUTUBE_IDS = new Set([
  "dQw4w9WgXcQ",
  "LXb3EKWsInQ",
  "fJ9rUzIMcZQ",
]);

export function WeddingFilms() {
  const [activeFilm, setActiveFilm] = useState<(typeof siteConfig.weddingFilms)[0] | null>(null);

  const isPlaceholder = activeFilm ? PLACEHOLDER_YOUTUBE_IDS.has(activeFilm.youtubeId) : false;

  const openFilm = (film: (typeof siteConfig.weddingFilms)[0]) => {
    setActiveFilm(film);
  };

  return (
    <section id="films" className="relative py-7 sm:py-9 lg:py-10 bg-[#101010] text-studio-ivory border-t border-studio-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-studio-gold">
            <Film className="w-4 h-4" aria-hidden="true" />
            <span className="text-xs uppercase font-sans tracking-[0.3em] font-semibold">
              Cinematography
            </span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-studio-ivory">
            Moving Poetry in 4K Cinema
          </h2>
          <p className="text-sm sm:text-base text-studio-ivoryMuted font-light leading-relaxed">
            Signature 4K wedding cinematography in Bhagalpur &amp; Bihar — emotional wedding teasers, engagement highlights, and cinematic films graded in royal tones.
          </p>
        </div>

        {/* Video Thumbnails Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {siteConfig.weddingFilms.map((film) => (
            <div
              key={film.id}
              role="button"
              tabIndex={0}
              aria-label={`Preview ${film.title} (${film.category})`}
              onClick={() => openFilm(film)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  openFilm(film);
                }
              }}
              className="group relative cursor-pointer rounded-2xl overflow-hidden bg-studio-card border border-studio-border hover:border-studio-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-studio-gold transition-all duration-300 shadow-xl"
            >
              {/* Thumbnail with overlay */}
              <div className="relative h-44 sm:h-auto sm:aspect-video w-full overflow-hidden bg-studio-dark">
                <Image
                  src={film.thumbnail}
                  alt={`${film.title} — Wedding Cinematography in Bhagalpur by Prasad Studio`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover filter contrast-[1.05] brightness-90 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

                {/* Pulsing Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-studio-gold/90 text-studio-dark group-hover:scale-115 transition-transform shadow-lg shadow-studio-gold/30">
                    <span className="absolute inset-0 rounded-full bg-studio-gold animate-ping opacity-30" />
                    <Play className="w-6 h-6 fill-current translate-x-0.5" aria-hidden="true" />
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-black/75 text-[10px] font-sans font-medium text-studio-ivory flex items-center gap-1 backdrop-blur-sm">
                  <Clock className="w-3 h-3 text-studio-gold" aria-hidden="true" />
                  <span>{film.duration}</span>
                </div>

                {/* Category Badge */}
                <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-studio-dark/80 text-[10px] font-sans font-semibold text-studio-gold uppercase tracking-wider border border-studio-gold/25">
                  {film.category}
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-5 space-y-1">
                <h3 className="font-serif text-lg text-studio-ivory group-hover:text-studio-cream transition-colors">
                  {film.title}
                </h3>
                <p className="text-xs text-studio-gold font-sans tracking-wide">
                  {film.couple}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video / Private Sample Preview Modal */}
      {activeFilm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFilm.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-6 animate-fade-in"
        >
          <div className="relative w-full max-w-4xl bg-studio-dark border border-studio-gold/30 rounded-2xl overflow-hidden shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-studio-border">
              <div>
                <h3 className="font-serif text-lg text-studio-cream">
                  {activeFilm.title}
                </h3>
                <p className="text-xs text-studio-gold">
                  {activeFilm.couple} • {activeFilm.category} • {activeFilm.duration}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveFilm(null)}
                className="p-2 rounded-full bg-studio-surface text-studio-ivory hover:text-studio-gold transition-colors"
                aria-label="Close video"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {isPlaceholder ? (
              <div className="relative aspect-video w-full bg-studio-card overflow-hidden flex items-center justify-center">
                <Image
                  src={activeFilm.thumbnail}
                  alt={activeFilm.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover opacity-35"
                />
                <div className="relative z-10 max-w-lg mx-auto px-6 py-8 text-center space-y-4">
                  <span className="inline-block px-3 py-1 rounded-full text-[10px] uppercase tracking-widest font-semibold bg-studio-gold/20 text-studio-gold border border-studio-gold/40">
                    Client Privacy &amp; Full 4K Preview
                  </span>
                  <h4 className="font-heading text-2xl sm:text-3xl font-bold text-studio-ivory">
                    Watch Full 4K Wedding Film Samples Directly
                  </h4>
                  <p className="text-xs sm:text-sm text-studio-ivoryMuted leading-relaxed">
                    To protect family privacy, full client wedding teasers and 4K highlights from Bhagalpur &amp; Bihar are shared privately on WhatsApp or in our Badi Khanjarpur studio, with highlights posted on Instagram.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(`Namaste, please share 4K wedding film sample links like "${activeFilm.title}".`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEvent("whatsapp_click", {
                          source: "wedding_films_modal",
                          film: activeFilm.title,
                        })
                      }
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-studio-gold to-studio-cream text-studio-dark font-sans text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Request Film Sample on WhatsApp</span>
                    </a>
                    <a
                      href={siteConfig.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-studio-gold/40 bg-studio-dark/80 text-studio-cream hover:border-studio-gold font-sans text-xs font-semibold uppercase tracking-wider transition-all"
                    >
                      <Instagram className="w-4 h-4 text-studio-gold" aria-hidden="true" />
                      <span>Watch Reels ({siteConfig.contact.instagramHandle})</span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${activeFilm.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                  title={activeFilm.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
