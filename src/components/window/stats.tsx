"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
export type Stat = { value: number; suffix?: string; label: string; note?: string };
const format = (stat: Stat, value: number) => Math.round(value).toLocaleString("en-IN") + (stat.suffix || "");

/** Numbers count up on arrival. The real value is in the markup, so nothing depends on the animation. */
export default function Stats({ title, items, source }: { title: string; items: Stat[]; source?: string }) {
  const grid = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (!grid.current || grid.current.getBoundingClientRect().top < window.innerHeight) return;
      grid.current.querySelectorAll<HTMLElement>("[data-num]").forEach((el, index) => {
        const stat = items[index], state = { v: 0 };
        gsap.to(state, { v: stat.value, duration: 2, ease: "power3.out", delay: index * 0.12, onStart: () => { el.textContent = format(stat, 0); }, onUpdate: () => { el.textContent = format(stat, state.v); }, scrollTrigger: { trigger: grid.current, start: "top 82%", once: true } });
      });
    });
    return () => media.revert();
  }, { scope: grid });
  return (
    <section className="cnl-stats">
      <h2 className="cnl-h2" data-reveal="">{title}</h2>
      <div className="cnl-stat-grid" ref={grid}>
        {items.map((stat) => <div key={stat.label} className="cnl-stat" data-reveal=""><small>{stat.note}</small><b data-num="">{format(stat, stat.value)}</b><span>{stat.label}</span></div>)}
      </div>
      {source ? <p className="source">{source}</p> : null}
    </section>
  );
}
