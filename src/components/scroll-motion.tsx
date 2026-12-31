"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Quiet depth for pictures, and nothing else. Sections do not fade in: the gateway and
 * the emblem are the moments, and text is simply there when the reader arrives.
 *   data-parallax="4"   picture drifts by that percentage inside its frame
 *   data-drift          picture slides sideways behind a fixed colonnade
 */
export default function ScrollMotion() {
  const pathname = usePathname();

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({ calm: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 900px)" }, (context) => {
      const { calm, wide } = context.conditions as { calm: boolean; wide: boolean };
      if (!calm) return;
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax || 4) * (wide ? 1 : 0.5);
        const scale = 1 + (amount * 2.4) / 100; // always covers the drift, so an edge never shows
        gsap.fromTo(el, { yPercent: -amount, scale }, { yPercent: amount, scale, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        gsap.fromTo(el, { xPercent: 0 }, { xPercent: wide ? -12 : -20, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => media.revert();
  }, { dependencies: [pathname], revertOnUpdate: true });

  return null;
}
