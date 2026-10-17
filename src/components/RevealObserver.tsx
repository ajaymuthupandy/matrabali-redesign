"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const shown = new WeakSet<Element>();

/**
 * Fades in every [data-reveal] element as it scrolls into view. Without JS, everything is simply visible.
 * Uses the Web Animations API instead of toggling classes: this runs from the root layout, often before the
 * page segment has hydrated, and touching React-owned attributes there causes a hydration mismatch.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.classList.add("reveal-ready");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          shown.add(el);
          const i = Number(getComputedStyle(el).getPropertyValue("--i")) || 0;
          el.animate(
            [
              { opacity: 0, transform: "translateY(18px)" },
              { opacity: 1, transform: "none" },
            ],
            {
              duration: reduced ? 0 : 700,
              delay: reduced ? 0 : i * 70,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "both",
            },
          );
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      if (!shown.has(el)) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
