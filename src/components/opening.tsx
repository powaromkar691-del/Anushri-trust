"use client";

import { useEffect } from "react";
import { trust } from "@/lib/site-content";
import { Emblem } from "./brand";

/**
 * First-visit opening. Shown only when the inline script in the root layout sets
 * data-opening, and driven entirely by CSS, so it can never trap a visitor if
 * JavaScript stalls. Any key, click, scroll or the button ends it at once.
 */
export default function Opening() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.opening) return;
    const end = () => { delete root.dataset.opening; };
    const timer = window.setTimeout(end, 2700);
    const events = ["pointerdown", "keydown", "wheel", "touchmove"] as const;
    events.forEach((name) => window.addEventListener(name, end, { once: true, passive: true }));
    return () => {
      window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, end));
    };
  }, []);

  return (
    <div className="opening">
      <div className="opening-mark" aria-hidden="true">
        <Emblem draw />
        <p lang="sa">{trust.sanskritMotto}</p>
      </div>
      <button type="button" className="opening-skip">Skip intro</button>
    </div>
  );
}
