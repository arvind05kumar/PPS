"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  MessageSquare,
  MapPin,
  Sparkles,
  ChevronRight,
  Clock,
} from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile dropdown cleanly on route change or Escape key
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [mobileMenuOpen]);

  const navLinks: { href: string; label: string; subtitle: string; badge?: string }[] = [
    { href: "/", label: "Home", subtitle: "Showcase & Featured Work" },
    { href: "/studio", label: "Services", subtitle: "Weddings, Candid, Pre-Wedding & 4K Films" },
    { href: "/gallery", label: "Gallery", subtitle: "Weddings, Birthdays & Concerts" },
    { href: "/about", label: "About Us", subtitle: "Story, Owner & Testimonials" },
    { href: "/contact", label: "Contact", subtitle: "Date Check & Studio Map" },
  ];

  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=Namaste%20Bhaskendra%20Photography%2C%20I%20want%20to%20enquire%20about%20wedding%20coverage.`;

  return (
    <>
      <header className="fixed top-2.5 sm:top-3.5 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div
          className={cn(
            "pointer-events-auto max-w-5xl mx-auto rounded-full border backdrop-blur-xl transition-all duration-300 px-3 sm:px-5 py-1.5",
            isScrolled || mobileMenuOpen
              ? "bg-[#0a0a0a]/95 border-studio-gold/35 shadow-[0_12px_36px_rgba(0,0,0,0.8)]"
              : "bg-[#0a0a0a]/72 border-studio-gold/20 shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
          )}
        >
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Compact Logo - Never squished */}
            <div className="flex-shrink-0 pl-0.5">
              <Logo variant="compact" />
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2 flex-shrink-0">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative px-3 py-1.5 rounded-full text-[11px] tracking-[0.14em] uppercase transition-all duration-200 font-medium whitespace-nowrap",
                      isActive
                        ? "text-studio-gold bg-studio-gold/10"
                        : "text-studio-ivory/90 hover:text-studio-cream hover:bg-white/[0.05]"
                    )}
                  >
                    {link.label}
                    {link.badge && (
                      <span className="ml-1 px-1.5 py-0.5 text-[8.5px] font-sans font-bold uppercase bg-studio-gold text-studio-dark rounded-full tracking-normal">
                        {link.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-studio-gold" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Action CTA */}
            <div className="hidden lg:flex items-center flex-shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Reach us on WhatsApp"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-studio-gold to-studio-cream text-studio-dark font-sans text-[11px] font-semibold uppercase tracking-wider hover:shadow-[0_0_16px_rgba(201,162,75,0.45)] transition-all duration-200 whitespace-nowrap"
              >
                <Sparkles className="w-3 h-3" aria-hidden="true" />
                <span>Reach Us</span>
              </a>
            </div>

            {/* Mobile Controls (< 1024px): Mini Reach Us Pill + Cute Sandwich Toggle */}
            <div className="flex items-center gap-2 lg:hidden flex-shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Reach us on WhatsApp"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-gradient-to-r from-studio-gold to-studio-cream text-studio-dark font-sans text-[10px] font-semibold uppercase tracking-wider shadow-sm whitespace-nowrap"
              >
                <Sparkles className="w-2.5 h-2.5" aria-hidden="true" />
                <span>Reach Us</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center border transition-all duration-200",
                  mobileMenuOpen
                    ? "bg-studio-gold text-studio-dark border-studio-gold"
                    : "bg-studio-card/80 text-studio-ivory border-studio-gold/30 hover:border-studio-gold hover:text-studio-gold"
                )}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Sandwich Pill Dropdown Card + Soft Dim Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Tap-outside Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/65 backdrop-blur-sm lg:hidden"
            />

            {/* Floating Rounded Card Matching Top Pill */}
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="fixed top-[62px] sm:top-[72px] left-3 right-3 sm:left-6 sm:right-6 max-w-lg mx-auto z-50 rounded-3xl bg-[#0c0c0c]/95 backdrop-blur-2xl border border-studio-gold/30 shadow-[0_24px_60px_rgba(0,0,0,0.9)] p-4 sm:p-5 lg:hidden max-h-[calc(100dvh-84px)] overflow-y-auto"
            >
              {/* Navigation Links List */}
              <nav className="space-y-1.5">
                {navLinks.map((link, idx) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * idx }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between px-3.5 py-2.5 rounded-2xl border transition-all duration-200",
                          isActive
                            ? "bg-studio-gold/15 border-studio-gold/40 text-studio-gold"
                            : "bg-studio-card/45 border-transparent hover:border-studio-gold/25 hover:bg-studio-card/80 text-studio-ivory"
                        )}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-serif text-base font-medium tracking-wide">
                              {link.label}
                            </span>
                            {isActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-studio-gold" />
                            )}
                          </div>
                          <p className="text-[11px] text-studio-ivoryMuted/75 truncate">
                            {link.subtitle}
                          </p>
                        </div>

                        <ChevronRight
                          className={cn(
                            "w-4 h-4 flex-shrink-0",
                            isActive ? "text-studio-gold" : "text-studio-ivoryMuted/60"
                          )}
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {/* Compact Studio Quick Info & Direct Action Pills */}
              <div className="mt-4 pt-3.5 border-t border-studio-gold/20 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-studio-ivoryMuted">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-studio-gold flex-shrink-0" />
                    <span>{siteConfig.locationName}, {siteConfig.address.city}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-studio-cream/85">
                    <Clock className="w-3 h-3 text-studio-gold" />
                    <span>9 AM – 9:30 PM</span>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={`tel:${siteConfig.contact.primaryPhone}`}
                    aria-label={`Call studio on ${siteConfig.contact.primaryPhoneFormatted}`}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full border border-studio-gold/35 bg-studio-card/70 text-studio-cream text-xs font-sans font-medium tracking-wide hover:border-studio-gold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-studio-gold" aria-hidden="true" />
                    <span>Call Studio</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Chat with Prasad Studio on WhatsApp"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-gradient-to-r from-studio-gold to-studio-cream text-studio-dark text-xs font-sans font-semibold tracking-wide hover:brightness-105 transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
