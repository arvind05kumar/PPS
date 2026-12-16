"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import {
  Calendar,
  Sparkles,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Phone,
  Send,
  Heart,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { formatWhatsAppMessage } from "@/lib/utils";
import { trackEvent } from "@/lib/analytics";

const SERVICE_QUERY_TO_EVENT_TYPE: Record<string, string> = {
  "wedding-photography": "Wedding Photography & Film",
  "cinematic-video": "Cinematic Video (4K)",
  "pre-wedding": "Pre-Wedding Shoot",
  "matrimonial-photography": "Matrimonial Photography",
  videography: "Traditional Videography",
  "event-coverage": "Event Photo & Video Coverage",
};

export function FinalCtaInquiry() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    eventType: "Wedding Photography & Film",
    eventDate: "",
    city: "Bhagalpur",
    message: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (serviceParam && SERVICE_QUERY_TO_EVENT_TYPE[serviceParam]) {
      setFormData((prev) => ({
        ...prev,
        eventType: SERVICE_QUERY_TO_EVENT_TYPE[serviceParam],
      }));
    }
  }, []);

  const [dateStatus, setDateStatus] = useState<"idle" | "available" | "booked">("idle");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string>("");

  const partyColors = [
    "#ff2e63",
    "#08d9d6",
    "#ffde59",
    "#a855f7",
    "#22c55e",
    "#f97316",
    "#3b82f6",
    "#c9a24b",
  ];

  const triggerPartyPop = (inputEl?: HTMLInputElement | null) => {
    try {
      let originX = 0.5;
      let originY = 0.7;

      if (inputEl && typeof window !== "undefined") {
        const rect = inputEl.getBoundingClientRect();
        originX = Math.min(0.95, Math.max(0.05, (rect.left + rect.width / 2) / window.innerWidth));
        originY = Math.min(0.95, Math.max(0.1, (rect.top + rect.height / 2) / window.innerHeight));
      }

      confetti({
        particleCount: 90,
        spread: 95,
        startVelocity: 42,
        origin: { x: originX, y: originY },
        colors: partyColors,
        zIndex: 9999,
      });

      confetti({
        particleCount: 55,
        angle: 60,
        spread: 70,
        startVelocity: 55,
        origin: { x: 0.1, y: 0.85 },
        colors: partyColors,
        zIndex: 9999,
      });

      confetti({
        particleCount: 55,
        angle: 120,
        spread: 70,
        startVelocity: 55,
        origin: { x: 0.9, y: 0.85 },
        colors: partyColors,
        zIndex: 9999,
      });

      setTimeout(() => {
        confetti({
          particleCount: 50,
          spread: 120,
          scalar: 1.15,
          origin: { x: originX, y: Math.max(0.1, originY - 0.08) },
          colors: partyColors,
          zIndex: 9999,
        });
      }, 180);
    } catch {}
  };

  // Check date against booked dates config
  const handleDateChange = (selectedDate: string, inputEl?: HTMLInputElement | null) => {
    setFormData((prev) => ({ ...prev, eventDate: selectedDate }));
    if (!selectedDate) {
      setDateStatus("idle");
      return;
    }

    const isBooked = siteConfig.bookedDates.includes(selectedDate);
    if (isBooked) {
      setDateStatus("booked");
    } else {
      setDateStatus("available");
      triggerPartyPop(inputEl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = formData.name.trim();
    const digitsOnly = formData.phone.replace(/\D/g, "");
    if (trimmedName.length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    if (digitsOnly.length < 10) {
      setFormError("Please enter a valid 10-digit mobile or WhatsApp number.");
      return;
    }

    setSubmitting(true);

    const waText = formatWhatsAppMessage({ ...formData, name: trimmedName });
    const waUrl = `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${waText}`;
    setSubmittedWaUrl(waUrl);

    try {
      if (process.env.NEXT_PUBLIC_STATIC_EXPORT !== "1") {
        await fetch("/api/inquire", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData, name: trimmedName }),
        });
      }

      trackEvent("generate_lead", {
        service: formData.eventType,
        city: formData.city,
        date_status: dateStatus,
      });

      // Trigger grand celebratory confetti
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#c9a24b", "#e8d9a0", "#dfbe6f", "#d98282"],
        });
      } catch {}

      setSubmitted(true);

      // Open WhatsApp in new tab after brief feedback
      setTimeout(() => {
        window.open(waUrl, "_blank", "noopener,noreferrer");
        setSubmitting(false);
      }, 700);
    } catch {
      trackEvent("generate_lead", {
        service: formData.eventType,
        city: formData.city,
        fallback: true,
      });
      setSubmitted(true);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      setSubmitting(false);
    }
  };

  return (
    <section id="inquiry" className="relative py-7 sm:py-9 lg:py-10 bg-[#0d0d0d] text-studio-ivory overflow-hidden">
      {/* Background glow and subtle film texture */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-full max-w-[700px] h-[350px] sm:h-[500px] bg-studio-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* Left Column: Dramatic Copy & Contact Info */}
          <div className="lg:col-span-5 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-studio-gold">
              <Sparkles className="w-4 h-4" />
              <span className="text-xs uppercase font-sans tracking-[0.3em] font-semibold">
                Let&apos;s Connect
              </span>
            </div>

            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-studio-ivory leading-tight">
              Let&apos;s Create Your Forever Story
            </h2>

            <p className="text-sm sm:text-base text-studio-ivoryMuted font-light leading-relaxed">
              Dates for auspicious wedding seasons fill up months in advance. Share your celebration details or pick your date to verify availability instantly.
            </p>

            {/* Quick Contact & Studio Timings Cards */}
            <div className="pt-4 space-y-3">
              <div className="p-4 rounded-xl bg-studio-card/80 border border-studio-border text-xs flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-studio-gold/15 flex items-center justify-center text-studio-gold">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-studio-gold block">
                      Direct Studio Hotline
                    </span>
                    <a
                      href={`tel:${siteConfig.contact.primaryPhone}`}
                      aria-label={`Call primary studio hotline ${siteConfig.contact.primaryPhoneFormatted}`}
                      className="text-sm font-medium text-studio-cream hover:text-studio-gold transition-colors"
                    >
                      {siteConfig.contact.primaryPhoneFormatted}
                    </a>
                  </div>
                </div>
                <a
                  href={`tel:${siteConfig.contact.primaryPhone}`}
                  aria-label={`Call primary studio hotline ${siteConfig.contact.primaryPhoneFormatted} now`}
                  className="px-3 py-1.5 rounded-full bg-studio-surface text-[11px] font-sans text-studio-cream hover:bg-studio-gold hover:text-studio-dark transition-colors"
                >
                  Call Now
                </a>
              </div>

              <div className="p-4 rounded-xl bg-studio-card/80 border border-studio-border text-xs flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-studio-gold/15 flex items-center justify-center text-studio-gold">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-studio-gold block">
                      Alternate Line
                    </span>
                    <a
                      href={`tel:${siteConfig.contact.secondaryPhone}`}
                      aria-label={`Call alternate studio line ${siteConfig.contact.secondaryPhoneFormatted}`}
                      className="text-sm font-medium text-studio-cream hover:text-studio-gold transition-colors"
                    >
                      {siteConfig.contact.secondaryPhoneFormatted}
                    </a>
                  </div>
                </div>
                <a
                  href={`tel:${siteConfig.contact.secondaryPhone}`}
                  aria-label={`Call alternate studio line ${siteConfig.contact.secondaryPhoneFormatted} now`}
                  className="px-3 py-1.5 rounded-full bg-studio-surface text-[11px] font-sans text-studio-cream hover:bg-studio-gold hover:text-studio-dark transition-colors"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Date Checker + Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="relative bg-studio-card/90 border border-studio-gold/40 rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-md">
              <div className="mb-6 flex items-center justify-between border-b border-studio-border pb-4">
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-studio-cream">
                    Check Date &amp; Inquire
                  </h3>
                  <p className="text-xs text-studio-ivoryMuted">
                    Instant WhatsApp confirmation
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-studio-gold/10 flex items-center justify-center text-studio-gold">
                  <Heart className="w-4 h-4" />
                </div>
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-2xl text-studio-cream">
                    Thank You! Redirecting to WhatsApp...
                  </h4>
                  <p className="text-xs text-studio-ivoryMuted max-w-sm mx-auto">
                    Your wedding details have been compiled. Master artist Bhaskendra Prasad will review and connect with you directly.
                  </p>
                  {submittedWaUrl && (
                    <div className="pt-1">
                      <a
                        href={submittedWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-studio-gold to-studio-cream text-studio-dark font-sans text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all"
                      >
                        <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open WhatsApp Chat</span>
                      </a>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="block mx-auto text-xs text-studio-gold underline hover:text-studio-cream pt-2"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} aria-label="Wedding and Event Inquiry Form" className="space-y-4">
                  {formError && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" aria-hidden="true" />
                      <span>{formError}</span>
                    </div>
                  )}
                  {/* Name and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-name"
                        className="block text-[11px] uppercase tracking-wider font-sans font-semibold text-studio-cream mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        aria-required="true"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-4 py-2.5 rounded-xl bg-studio-surface border border-studio-border focus:border-studio-gold focus:outline-none text-studio-ivory text-sm placeholder:text-studio-ivoryMuted/65"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-phone"
                        className="block text-[11px] uppercase tracking-wider font-sans font-semibold text-studio-cream mb-1.5"
                      >
                        WhatsApp Number *
                      </label>
                      <input
                        id="inquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        aria-required="true"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-2.5 rounded-xl bg-studio-surface border border-studio-border focus:border-studio-gold focus:outline-none text-studio-ivory text-sm placeholder:text-studio-ivoryMuted/65"
                      />
                    </div>
                  </div>

                  {/* Event Type & City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="inquiry-service"
                        className="block text-[11px] uppercase tracking-wider font-sans font-semibold text-studio-cream mb-1.5"
                      >
                        Service Required *
                      </label>
                      <select
                        id="inquiry-service"
                        name="eventType"
                        aria-label="Service Required"
                        required
                        aria-required="true"
                        value={formData.eventType}
                        onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-studio-surface border border-studio-border focus:border-studio-gold focus:outline-none text-studio-ivory text-sm"
                      >
                        <option value="Wedding Photography & Film">Wedding Photography & Film</option>
                        <option value="Cinematic Video (4K)">Cinematic Video (4K UHD)</option>
                        <option value="Pre-Wedding Shoot">Pre-Wedding Shoot</option>
                        <option value="Matrimonial Photography">Matrimonial Photography</option>
                        <option value="Traditional Videography">Traditional Videography</option>
                        <option value="Event Photo & Video Coverage">Event Photo & Video Coverage</option>
                        <option value="Photo Framing & Albums">Photo Framing & Albums</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-city"
                        className="block text-[11px] uppercase tracking-wider font-sans font-semibold text-studio-cream mb-1.5"
                      >
                        Event City / Venue *
                      </label>
                      <input
                        id="inquiry-city"
                        name="city"
                        type="text"
                        autoComplete="address-level2"
                        required
                        aria-required="true"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Bhagalpur, Patna, etc."
                        className="w-full px-4 py-2.5 rounded-xl bg-studio-surface border border-studio-border focus:border-studio-gold focus:outline-none text-studio-ivory text-sm placeholder:text-studio-ivoryMuted/65"
                      />
                    </div>
                  </div>

                  {/* "Save the Date" Date Picker with Live Availability Checker */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5 gap-2">
                      <label
                        htmlFor="inquiry-date"
                        className="text-[11px] uppercase tracking-wider font-sans font-semibold text-studio-cream flex items-center gap-1.5"
                      >
                        <Calendar className="w-3.5 h-3.5 text-studio-gold" aria-hidden="true" />
                        <span>Select Wedding / Event Date *</span>
                      </label>
                      {dateStatus === "available" && (
                        <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                          <span>Date Available! 🎉</span>
                        </span>
                      )}
                      {dateStatus === "booked" && (
                        <span className="text-[10px] text-amber-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" aria-hidden="true" />
                          <span>High Demand / Limited Slots</span>
                        </span>
                      )}
                    </div>

                    <input
                      id="inquiry-date"
                      name="eventDate"
                      type="date"
                      autoComplete="off"
                      required
                      aria-required="true"
                      value={formData.eventDate}
                      onChange={(e) => handleDateChange(e.target.value, e.currentTarget)}
                      className="w-full min-w-0 px-4 py-2.5 rounded-xl bg-studio-surface border border-studio-border focus:border-studio-gold focus:outline-none text-studio-ivory text-sm"
                    />

                    {/* Date Status Banner */}
                    {dateStatus === "available" && (
                      <div className="mt-2 p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                        <span>
                          Great news! Our lead crew is currently available on this date. Lock your slot early.
                        </span>
                      </div>
                    )}
                    {dateStatus === "booked" && (
                      <div className="mt-2 p-2.5 rounded-lg bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
                        <span>
                          This date is an auspicious Muhurat with limited remaining slots. Please inquire via WhatsApp immediately.
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Message / Notes */}
                  <div>
                    <label
                      htmlFor="inquiry-message"
                      className="block text-[11px] uppercase tracking-wider font-sans font-semibold text-studio-cream mb-1.5"
                    >
                      Special Notes / Ritual Details
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      autoComplete="off"
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your wedding ceremonies, expected guests, or special requirements..."
                      className="w-full px-4 py-2.5 rounded-xl bg-studio-surface border border-studio-border focus:border-studio-gold focus:outline-none text-studio-ivory text-sm placeholder:text-studio-ivoryMuted/65"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 px-6 rounded-full bg-gradient-to-r from-studio-goldLight via-studio-gold to-studio-cream hover:opacity-95 text-studio-dark font-sans text-xs sm:text-sm font-bold uppercase tracking-widest shadow-xl hover:shadow-[0_0_25px_rgba(201,162,75,0.4)] transition-all flex items-center justify-center gap-2.5 disabled:opacity-50"
                  >
                    {submitting ? (
                      <span>Processing...</span>
                    ) : (
                      <>
                        <MessageSquare className="w-4 h-4 fill-studio-dark" />
                        <span>Submit Inquiry via WhatsApp</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-studio-ivoryMuted/70 pt-1">
                    No spam ever. We respect your sacred family occasions.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

