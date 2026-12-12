"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Continuous vertical drift tied to scroll, the same idea as the homepage parallax.
 * The animated node should overflow its section so the edges stay covered.
 * `prefers-reduced-motion` leaves the layer still.
 */
export function useScrubY(
  scope: RefObject<HTMLElement | null>,
  target: RefObject<HTMLElement | null>,
  from = -6,
  to = 6,
) {
  useGSAP(
    () => {
      const section = scope.current;
      const element = target.current;
      if (!section || !element) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          element,
          { yPercent: from },
          {
            yPercent: to,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope },
  );
}
