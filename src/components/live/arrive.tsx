"use client";

import { useEffect } from "react";

/** Only for browsers without scroll-driven CSS: marks each [data-arrive] as it comes into view, and CSS does the rest. */
export default function Arrive() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const waiting = [...document.querySelectorAll<HTMLElement>("[data-arrive]")].filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.75);
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      (entry.target as HTMLElement).dataset.arrive = "here";
      observer.unobserve(entry.target);
    }), { rootMargin: "100000px 0px -25% 0px" });
    waiting.forEach((el) => { el.dataset.arrive = "wait"; observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  return null;
}
