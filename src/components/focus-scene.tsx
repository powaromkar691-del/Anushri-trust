"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Emblem } from "./brand";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const areas = [
  {
    title: "Education",
    text: "School support from Standard 1 to 12, and guidance for competitive and scholarship examinations, through Anushri Educational Academy in Malkapur.",
    mark: "In our emblem, the light above.",
    href: "/academy", link: "About the Academy"
  },
  {
    title: "Child development",
    text: "Activity-based, play-led early years for children aged 2 to 6, with room for values and personality to grow, at our Bal Sanskar school in Shahuwadi.",
    mark: "In our emblem, the child at the centre.",
    href: "/school", link: "About Bal Sanskar"
  },
  {
    title: "Community welfare",
    text: "Health awareness, social service and rural development. The Trust’s purpose reaches beyond the classroom to the communities its students come from.",
    mark: "In our emblem, the figure that shelters them both.",
    href: "/our-work", link: "About our work"
  }
];

/** Scroll story: each focus area draws its own part of the Trust's emblem. */
export default function FocusScene() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({ wide: "(min-width: 900px) and (prefers-reduced-motion: no-preference)", small: "(max-width: 899px) and (prefers-reduced-motion: no-preference)" }, (context) => {
      const { wide } = context.conditions as { wide: boolean };
      const live = ".focus-live ";
      const parts = [
        { targets: live + ".emblem-sun", from: { y: 90, opacity: 0 }, to: { y: 0, opacity: 1 } },
        { targets: live + ".emblem-child > *", from: { strokeDasharray: 1, strokeDashoffset: 1.002 }, to: { strokeDashoffset: 0 } },
        { targets: live + ".emblem-line", from: { strokeDasharray: 1, strokeDashoffset: 1.002 }, to: { strokeDashoffset: 0 } }
      ];
      if (wide) {
        const articles = gsap.utils.toArray<HTMLElement>(".focus-area");
        parts.forEach((part, index) => {
          gsap.fromTo(part.targets, part.from, { ...part.to, ease: "none", scrollTrigger: { trigger: articles[index], start: index ? "top 80%" : "top 72%", end: index === 2 ? "center 52%" : "top 28%", scrub: 0.5 } });
        });
      } else {
        const timeline = gsap.timeline({ scrollTrigger: { trigger: ".focus-mark", start: "top 78%", once: true } });
        [parts[2], parts[1], parts[0]].forEach((part, index) => {
          timeline.fromTo(part.targets, part.from, { ...part.to, duration: index ? 0.7 : 1.5, ease: index ? "expo.out" : "power2.inOut" }, index ? "-=0.45" : 0);
        });
      }
    });
    return () => media.revert();
  }, { scope: root });

  return (
    <section ref={root} className="focus" aria-labelledby="focus-title">
      <div className="wrap focus-grid">
        <div className="focus-mark" aria-hidden="true">
          <div className="focus-emblem">
            <Emblem className="focus-ghost" />
            <Emblem className="focus-live" draw />
          </div>
        </div>
        <div className="focus-list">
          <h2 id="focus-title">Three commitments, one shelter.</h2>
          {areas.map((area) => (
            <article className="focus-area" key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.text}</p>
              <p className="focus-note">{area.mark}</p>
              <Link className="link" href={area.href}>{area.link}</Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
