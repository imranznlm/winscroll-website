import { useEffect } from "react";

/**
 * Smooth anchor scrolling for the marketing page.
 *
 * Uses native `scroll-behavior: smooth` so anchor links glide to their
 * section. GSAP remains installed as part of the `eb-invest-vite` matching
 * stack and is available for future animation work.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const onClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const link = event.target.closest('a[href^="#"]');
      if (!link) return;

      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();

      if (window.location.hash !== hash) {
        window.history.pushState(null, "", hash);
      }

      const top = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - 88,
      );

      if (reduceMotion) {
        window.scrollTo(0, top);
        return;
      }

      window.scrollTo({ top, behavior: "smooth" });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
