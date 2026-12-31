"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Emblem } from "./brand";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Order follows the drawing: light, child, shelter. */
const areas = [
  { id: "sun", title: "Education", text: "School support from Standard 1 to 12, and guidance for competitive and scholarship examinations.", mark: "The light above", href: "/academy", link: "About the Academy" },
  { id: "child", title: "Child development", text: "Activity-based, play-led early years for children aged 2 to 6, with room for values to grow.", mark: "The child at the centre", href: "/school", link: "About Bal Sanskar" },
  { id: "figure", title: "Community welfare", text: "Health awareness, social service and rural development, beyond the classroom.", mark: "The figure that shelters them", href: "/our-work", link: "About our work" }
];

/** The emblem as a labelled diagram of the Trust's work. Text is always visible; scrolling draws the mark. */
export default function FocusScene() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({ wide: "(min-width: 1100px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", rest: "(prefers-reduced-motion: no-preference)" }, (context) => {
      const { wide } = context.conditions as { wide: boolean };
      const el = root.current;
      if (!el) return;
      const undrawn = { strokeDasharray: 1, strokeDashoffset: 1.002 };
      const timeline = gsap.timeline({
        defaults: { ease: wide ? "none" : "power2.inOut" },
        scrollTrigger: wide ? { trigger: el, start: "top 55%", end: "bottom bottom", scrub: 0.5 } : { trigger: ".mark-emblem", start: "top 75%", once: true }
      });
      if (wide) el.classList.add("is-staged");
      timeline
        .fromTo(".mark-live .emblem-sun", { y: 110, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0)
        .fromTo(".mark-lead-sun", { scaleX: 0 }, { scaleX: 1, duration: 0.25 }, 0.4)
        .fromTo(".mark-live .emblem-child > *", undrawn, { strokeDashoffset: 0, duration: 0.6 }, 0.65)
        .fromTo(".mark-lead-child", { scaleX: 0 }, { scaleX: 1, duration: 0.25 }, 1.15)
        .fromTo(".mark-live .emblem-line", undrawn, { strokeDashoffset: 0, duration: 1 }, 1.35)
        .fromTo(".mark-lead-figure", { scaleX: 0 }, { scaleX: 1, duration: 0.25 }, 2.25)
        .to({}, { duration: 0.35 });
      return () => el.classList.remove("is-staged");
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section ref={root} className="mark" aria-labelledby="mark-title">
      <div className="wrap mark-stage">
        <h2 id="mark-title">Three commitments, one shelter.</h2>
        <div className="mark-emblem" aria-hidden="true">
          <Emblem className="mark-ghost" />
          <Emblem className="mark-live" draw />
          {areas.map((area) => <i key={area.id} className={"mark-lead mark-lead-" + area.id} />)}
        </div>
        {areas.map((area) => (
          <article key={area.id} className={"mark-area mark-area-" + area.id}>
            <h3>{area.title}</h3>
            <p className="mark-note">{area.mark}</p>
            <p>{area.text}</p>
            <Link className="link" href={area.href}>{area.link}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
