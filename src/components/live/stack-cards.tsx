"use client";

import { Fragment, useLayoutEffect, useRef, type FocusEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { withMotion } from "@/lib/gsap";
import { pictures } from "@/lib/site-content";

export type StackCard = { id: string; title: string; text: string; picture: keyof typeof pictures; position: string; card: string; rows: readonly string[]; link?: { label: string; href: string } };

/**
 * The movement is adapted from "Scroll Stacking Cards" by Kedhareswer Naidu, MIT licence,
 * https://21st.dev/@kedhareswer/components/tilt-stack-scroll. See THIRD_PARTY.md.
 *
 * Here the cards keep their own place on the page and the movement is CSS, in live-pages.css. This script only
 * measures the tallest card, so all are the same size and one taller than the screen is scrolled to its end
 * before it is covered. Without it the cards follow one another as ordinary sections.
 */
export default function StackCards({ items }: { items: readonly StackCard[] }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const panels = [...el.querySelectorAll<HTMLElement>(".stack-panel")];
    const measure = () => el.style.setProperty("--panel", Math.max(...panels.map((panel) => panel.offsetHeight)) + "px");
    measure();
    /* The heights have just changed, so a link straight to one area has to find its place again. */
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target && el.contains(target)) target.scrollIntoView();
    const observer = new ResizeObserver(measure);
    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);

  /* Browsers without scroll-driven CSS get the same movement from GSAP, which the page has loaded anyway. */
  useLayoutEffect(() => CSS.supports("(animation-timeline: view()) and (timeline-scope: none)") ? undefined : withMotion(({ gsap, ScrollTrigger }) => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (min-height: 501px)", () => {
      const all = (name: string) => gsap.utils.toArray<HTMLElement>(name, root.current);
      const cards = all(".stack-in"), marks = all(".stack-mark"), limit = gsap.utils.clamp(0, 1);
      const pose = () => {
        const stop = parseFloat(getComputedStyle(cards[0].parentElement!).top);
        const tops = marks.map((mark) => mark.getBoundingClientRect().top);
        cards.forEach((card, index) => {
          const landing = (1 - limit((window.innerHeight - tops[index]) / (window.innerHeight - stop))) ** 3;
          const depth = Math.max(0, Math.min(cards.length - 1, (stop - tops[index]) / (tops[1] - tops[0]) - 0.35));
          card.style.transform = `translateY(${depth * -15}px) perspective(1400px) rotateX(${depth * -9}deg) rotate(${landing * (index % 2 ? 5 : -5)}deg) scale(${(1 - depth * 0.07) * (1 - landing * 0.1)})`;
          (card.lastElementChild as HTMLElement).style.opacity = String(Math.min(depth, 2) * 0.34);
        });
      };
      ScrollTrigger.create({ trigger: root.current, start: "top bottom", end: "bottom top", onUpdate: pose, onRefresh: pose });
      return () => cards.forEach((card) => { card.style.transform = ""; (card.lastElementChild as HTMLElement).style.opacity = ""; });
    });
    return () => media.revert();
  }), []);

  /* A covered card still counts as on screen, so the browser would leave keyboard focus hidden under the pile. */
  const uncover = (event: FocusEvent<HTMLElement>, id: string) => {
    const box = event.target.getBoundingClientRect();
    const top = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    if (top && !event.currentTarget.contains(top)) document.getElementById(id)?.scrollIntoView();
  };

  return (
    <div ref={root} className="stack">
      <div className="stack-rail" aria-hidden="true"><b><span>{items.map((item, index) => <span key={item.id}>{index + 1}</span>)}</span></b>of {items.length}<i /></div>
      {items.map((item) => (
        <Fragment key={item.id}>
          {/* Links land here: the card itself is sticky, so its own place on the page is not where it is drawn. */}
          <span id={item.id} className="stack-mark" />
          <section className="stack-card" aria-labelledby={item.id + "-title"} onFocus={(event) => uncover(event, item.id)}>
            <div className="stack-in">
              <Image className="stack-photo" src={pictures[item.picture].src} alt="" fill sizes="(max-width: 760px) 150vw, 100vw" style={{ objectPosition: item.position }} />
              <div className="stack-panel">
                <h2 className="cnl-h2" id={item.id + "-title"}>{item.title}</h2>
                <p>{item.text}</p>
                <h3>{item.card}</h3>
                <ul>{item.rows.map((row) => <li key={row}>{row}</li>)}</ul>
                {item.link ? <Link className="cnl-pill is-lg" href={item.link.href}>{item.link.label}</Link> : null}
              </div>
              <span className="stack-dim" aria-hidden="true" />
            </div>
          </section>
        </Fragment>
      ))}
    </div>
  );
}
