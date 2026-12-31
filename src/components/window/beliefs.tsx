"use client";

import { useEffect, useRef, useState } from "react";
import { Emblem } from "@/components/brand";
import { trust } from "@/lib/site-content";

/** The Trust's own statements, in the place the reference design used customer quotes. */
const items = [
  { name: "Our belief", detail: trust.sanskritMotto, lang: "sa", text: "To serve people is to serve God. That is why we teach, and why we do not stop at teaching." },
  { name: "Our vision", detail: "What we hope for", text: "A society that develops as a whole, because its children have learning, care and opportunity within reach." },
  { name: "Our mission", detail: "What we do", text: "To advance quality education, health awareness, social service and rural development, starting with rural children." }
];

export default function Beliefs() {
  const [index, setIndex] = useState(0);
  /* The first statement is simply there. Words animate only once the statements have moved on. */
  const [turned, setTurned] = useState(false);
  const root = useRef<HTMLElement>(null);
  const item = items[index];
  const turn = (to: number) => { setTurned(true); setIndex(to); };

  /* Off screen the seven-second bar is paused, so nothing is redrawn where nobody can see it. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => el.toggleAttribute("data-away", !entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={root} className="cnl-quotes" aria-label="What we stand for">
      <div>
        <h2 className="belief-name" key={"n" + index}>{item.name}</h2>
        <p className={"cnl-quote" + (turned ? " is-turned" : "")} key={index}>{item.text.split(" ").map((word, k) => <span key={k}><span style={{ animationDelay: k * 22 + "ms" }}>{word}</span> </span>)}</p>
      </div>
      <div className="cnl-people" data-reveal="">
        {items.map((entry, n) => (
          <button key={entry.name} type="button" className="cnl-person" aria-pressed={n === index} aria-current={n === index || undefined} onClick={() => turn(n)}>
            <span className="cnl-avatar"><Emblem /></span>
            <span><b>{entry.name}</b><span lang={entry.lang}>{entry.detail}</span></span>
            <i aria-hidden="true" onAnimationEnd={() => turn((n + 1) % items.length)} />
          </button>
        ))}
      </div>
    </section>
  );
}
