"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The only owner of generic scroll animation. Pages opt in with data attributes:
 *   data-reveal="lead" | ""   rise and settle once, on entry
 *   data-arch                 picture uncovers upwards inside its frame
 *   data-parallax="6"         picture drifts by that percentage, scrubbed
 *   data-grow                 bar segments wipe in from the left
 * Content is visible by default. Only elements still below the fold are ever
 * hidden, so no-JS, reduced-motion and slow devices always see everything.
 */
export default function ScrollMotion() {
  const pathname = usePathname();

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({ calm: "(prefers-reduced-motion: no-preference)", wide: "(min-width: 900px)" }, (context) => {
      const { calm, wide } = context.conditions as { calm: boolean; wide: boolean };
      if (!calm) return;
      const below = (selector: string) => gsap.utils.toArray<HTMLElement>(selector).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);

      below("[data-reveal]").forEach((el) => {
        const lead = el.dataset.reveal === "lead";
        gsap.from(el, {
          y: (lead ? 44 : 22) * (wide ? 1 : 0.6), autoAlpha: 0, duration: lead ? 1.1 : 0.8, ease: "expo.out", clearProps: "all",
          scrollTrigger: { trigger: el, start: "top 88%", once: true }
        });
      });

      below("[data-arch]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: wide ? 1.3 : 0.9, ease: "expo.out", clearProps: "clipPath",
          scrollTrigger: { trigger: el.parentElement, start: "top 78%", once: true }
        });
      });

      below("[data-grow]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(0% 100% 0% 0%)" }, {
          clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out", clearProps: "clipPath",
          scrollTrigger: { trigger: el, start: "top 85%", once: true }
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax || 5) * (wide ? 1 : 0.5);
        // Scale always covers twice the drift, so an edge can never show.
        gsap.fromTo(el, { yPercent: -amount, scale: 1 + (amount * 2.4) / 100 }, {
          yPercent: amount, scale: 1 + (amount * 2.4) / 100, ease: "none",
          scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true }
        });
      });
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => media.revert();
  }, { dependencies: [pathname], revertOnUpdate: true });

  return null;
}
