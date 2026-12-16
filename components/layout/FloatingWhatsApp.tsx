"use client";

import React, { useState } from "react";
import { Phone, X, ChevronUp } from "lucide-react";
import { siteConfig } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

function WhatsAppIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16.04 2.67c-7.36 0-13.34 5.98-13.34 13.34 0 2.35.61 4.64 1.78 6.66L2.6 29.54l7.04-1.85a13.3 13.3 0 0 0 6.4 1.63h.01c7.36 0 13.34-5.98 13.34-13.34 0-3.56-1.39-6.91-3.91-9.43a13.25 13.25 0 0 0-9.44-3.88Zm0 24.4h-.01a11.04 11.04 0 0 1-5.63-1.54l-.4-.24-4.18 1.1 1.12-4.08-.26-.42a11.02 11.02 0 0 1-1.69-5.88c0-6.1 4.97-11.07 11.08-11.07 2.96 0 5.74 1.15 7.83 3.24a11.01 11.01 0 0 1 3.24 7.83c0 6.11-4.97 11.06-11.06 11.06Zm6.07-8.29c-.33-.17-1.97-.97-2.27-1.08-.31-.11-.53-.17-.75.17-.22.33-.86 1.08-1.05 1.3-.19.22-.39.25-.72.08-.33-.17-1.41-.52-2.68-1.66-.99-.88-1.66-1.97-1.85-2.3-.19-.33-.02-.51.15-.68.15-.15.33-.39.5-.58.17-.19.22-.33.33-.55.11-.22.06-.42-.03-.58-.08-.17-.75-1.81-1.03-2.48-.27-.65-.55-.56-.75-.57h-.64c-.22 0-.58.08-.89.42-.3.33-1.17 1.14-1.17 2.78 0 1.64 1.19 3.22 1.36 3.44.17.22 2.35 3.59 5.69 5.03.8.34 1.42.55 1.9.7.8.25 1.53.22 2.11.13.64-.1 1.97-.81 2.25-1.58.28-.78.28-1.45.19-1.58-.08-.14-.3-.22-.64-.39Z" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  const [isOpen, setIsOpen] = useState(false);

  const defaultMessage = encodeURIComponent(
    "Namaste, I saw your portfolio and want to enquire about wedding coverage."
  );

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end pointer-events-auto">
      {/* Expandable Quick Options Popover */}
      {isOpen && (
        <div className="mb-3 w-[calc(100vw-2rem)] max-w-72 bg-studio-card/95 backdrop-blur-md border border-studio-gold/40 rounded-2xl p-4 shadow-2xl shadow-black/60 text-studio-ivory animate-fade-in">
          <div className="flex items-center justify-between border-b border-studio-border pb-2.5 mb-3">
            <div>
              <p className="font-serif text-sm font-semibold text-studio-cream">
                Bhaskendra Photography
              </p>
              <p className="text-[10px] text-studio-gold">
                Typically replies within minutes
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-studio-ivoryMuted hover:text-studio-cream p-1"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2.5">
            {/* Primary WhatsApp */}
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${defaultMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { source: "floating_widget" })}
              aria-label={`Chat on WhatsApp ${siteConfig.contact.primaryPhoneFormatted}`}
              className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/50 border border-emerald-500/30 text-emerald-300 text-xs transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[#25D366] flex items-center justify-center text-white">
                  <WhatsAppIcon className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold block text-white">
                    Chat on WhatsApp
                  </span>
                  <span className="text-[10px] text-emerald-400">
                    {siteConfig.contact.primaryPhoneFormatted}
                  </span>
                </div>
              </div>
              <ChevronUp className="w-4 h-4 rotate-90 text-emerald-400" />
            </a>

            {/* Alternate Phone Call */}
            <a
              href={`tel:${siteConfig.contact.secondaryPhone}`}
              onClick={() => trackEvent("phone_click", { source: "floating_widget" })}
              aria-label={`Call alternate number ${siteConfig.contact.secondaryPhoneFormatted}`}
              className="flex items-center justify-between p-2.5 rounded-xl bg-studio-surface hover:bg-studio-dark border border-studio-gold/25 text-studio-cream text-xs transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-studio-gold/20 flex items-center justify-center text-studio-gold">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold block text-studio-ivory">
                    Call Alternate Number
                  </span>
                  <span className="text-[10px] text-studio-ivoryMuted">
                    {siteConfig.contact.secondaryPhoneFormatted}
                  </span>
                </div>
              </div>
              <ChevronUp className="w-4 h-4 rotate-90 text-studio-gold" />
            </a>
          </div>

          <div className="mt-3 pt-2 text-center text-[10px] text-studio-ivoryMuted border-t border-studio-border/50">
            Owner: Bhaskendra Prasad • Badi Khanjarpur
          </div>
        </div>
      )}

      {/* Main Floating Vibrating WhatsApp Icon Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="animate-whatsapp-vibrate relative group flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-[0_8px_28px_rgba(37,211,102,0.5)] hover:shadow-[0_10px_34px_rgba(37,211,102,0.7)] transition-colors duration-300"
        aria-label="Contact on WhatsApp or Call"
        title="Chat on WhatsApp"
      >
        <span className="animate-ping absolute inset-0 rounded-full bg-[#25D366] opacity-35 pointer-events-none" />
        <WhatsAppIcon className="relative z-10 w-7 h-7 sm:w-8 sm:h-8" />
      </button>
    </div>
  );
}

