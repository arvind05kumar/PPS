"use client";

import { useEffect } from "react";

const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=Cormorant+Garamond:wght@400;500;600;700&family=Great+Vibes&family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap";

/**
 * Loads Google Fonts asynchronously after hydration so CSS never render-blocks
 * First Contentful Paint even if fonts.googleapis.com is slow or unreachable.
 */
export function FontLoader() {
  useEffect(() => {
    if (document.querySelector(`link[href="${GOOGLE_FONTS_HREF}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = GOOGLE_FONTS_HREF;
    document.head.appendChild(link);
  }, []);

  return null;
}
