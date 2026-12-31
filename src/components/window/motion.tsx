"use client";

import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll motion shared by every page. Load-time motion is CSS, so nothing flashes.
 * Only elements still below the screen are hidden before they rise, so the page is
 * complete without JavaScript and with reduced motion.
 */
export default function WindowMotion() {
  const pathname = usePathname();

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
      const undo: (() => void)[] = [];

      all(".cnl-hero-vista").forEach((view) => {
        const st = { start: 0, end: () => Math.max(220, view.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.08), scrub: 0.6 };
        gsap.to(view, { "--cnl-in": "0px", "--cnl-r": "0px", ease: "none", scrollTrigger: st });
        gsap.fromTo(view.querySelector("[data-vista-media]"), { scale: 1.16 }, { scale: 1, ease: "none", scrollTrigger: { ...st } });
        const drift = view.querySelector("[data-vista-drift]");
        const x = gsap.quickTo(drift, "x", { duration: 1.2, ease: "power3.out" });
        const y = gsap.quickTo(drift, "y", { duration: 1.2, ease: "power3.out" });
        const move = (event: PointerEvent) => {
          if (event.pointerType !== "mouse") return;
          const box = view.getBoundingClientRect();
          const nx = (event.clientX - box.left) / box.width - 0.5;
          const ny = (event.clientY - box.top) / box.height - 0.5;
          x(nx * -26);
          y(ny * -16);
          view.querySelectorAll<HTMLElement>("[data-depth]").forEach((el) => gsap.to(el, { xPercent: nx * Number(el.dataset.depth) * 3, yPercent: ny * Number(el.dataset.depth) * 4, duration: 1, ease: "power3.out", overwrite: "auto" }));
        };
        view.addEventListener("pointermove", move);
        undo.push(() => view.removeEventListener("pointermove", move));
      });

      all(".cnl-vista:not(.cnl-hero-vista)").forEach((view) => {
        const big = view.classList.contains("cnl-cta-vista");
        const pinnedContainer = view.closest<HTMLElement>(".cnl-canvas-pin") || undefined;
        gsap.fromTo(view, { clipPath: big ? "inset(12% 9% 12% 9% round 40px)" : "inset(7% 5% 7% 5% round 28px)" }, { clipPath: "inset(0% 0% 0% 0% round 14px)", ease: "none", scrollTrigger: { trigger: view, start: "top 96%", end: big ? "top 25%" : "top 45%", scrub: 0.5, pinnedContainer } });
        gsap.fromTo(view.querySelector("[data-vista-media]"), { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: view, start: "top bottom", end: "bottom top", scrub: true, pinnedContainer } });
      });

      all("[data-scrub]").forEach((heading) => {
        gsap.fromTo(heading.querySelectorAll("[data-word]"), { opacity: 0.25 }, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: heading, start: "top 88%", end: "top 48%", scrub: true } });
      });

      const rising = all("[data-reveal]").filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.95);
      /* The zone reaches far above the screen, so anything scrolled past, however fast, is revealed too. */
      if (rising.length) {
        gsap.set(rising, { opacity: 0, y: 28 });
        const reveal = new IntersectionObserver((entries) => {
          const arrived = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
          arrived.forEach((el) => reveal.unobserve(el));
          if (arrived.length) gsap.to(arrived, { opacity: 1, y: 0, duration: 1, ease: "expo.out", stagger: { amount: Math.min(0.4, arrived.length * 0.08) }, overwrite: true });
        }, { rootMargin: "100000px 0px -6% 0px" });
        rising.forEach((el) => reveal.observe(el));
        undo.push(() => reveal.disconnect());
      }

      all("[data-foot-word]").forEach((word) => gsap.fromTo(word, { yPercent: 70 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: word.parentElement, start: "top bottom", end: "bottom bottom", scrub: true } }));
      return () => undo.forEach((fn) => fn());
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => media.revert();
  }, { dependencies: [pathname], revertOnUpdate: true });

  return null;
}
