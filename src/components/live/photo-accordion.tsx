"use client";

/* Adapted from "Hover Expand Gallery" by Kedhareswer Naidu, MIT licence.
   https://21st.dev/@kedhareswer/components/hover-expand-gallery. See THIRD_PARTY.md for what was changed. */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { pictures } from "@/lib/site-content";

const panels: { id: string; title: string; text: string; picture: keyof typeof pictures; position?: string; link: { label: string; href: string } }[] = [
  { id: "education", title: "Educational support", text: "Help with school subjects from Standard 1 to 12, and guidance for the examinations ahead.", picture: "noon", position: "50% 40%", link: { label: "More about educational support", href: "/our-work#education" } },
  { id: "children", title: "Child development", text: "Care for children aged 2 to 6, so that they begin primary school curious and confident.", picture: "canopy", position: "40% 50%", link: { label: "More about child development", href: "/our-work#children" } },
  { id: "community", title: "Community initiatives", text: "Health awareness and rural development, for the families and villages our students come from.", picture: "hills", link: { label: "More about community work", href: "/our-work#community" } },
  { id: "welfare", title: "Social welfare", text: "Social service is named in the Trust’s aims alongside education.", picture: "dusk", position: "40% 50%", link: { label: "More about social welfare", href: "/our-work#welfare" } },
  { id: "place", title: "Our home, Shahuwadi", text: "The Trust was established here in 2025, at Ganesh Nagar in Kolhapur district.", picture: "wide", link: { label: "More about the Trust", href: "/about" } }
];
const moves: Record<string, (index: number) => number> = { ArrowRight: (n) => n + 1, ArrowDown: (n) => n + 1, ArrowLeft: (n) => n - 1, ArrowUp: (n) => n - 1, Home: () => 0, End: () => panels.length - 1 };

/**
 * Five panels in a row, each a label on a rail, and one of them open on its picture. Each has an openness from 0 to 1, and live-home.css works out every
 * position from those five numbers, so the gaps hold still even when the visitor changes their mind halfway.
 */
export default function PhotoAccordion() {
  /* null: all five open by the same amount, which is how they wait below the screen. */
  const [active, setActive] = useState<number | null>(0);
  const row = useRef<HTMLUListElement>(null);
  const hover = useRef(0);

  /* The server sends the first one open. If the row is still further down, all five wait open by the same amount and the first one wins on arrival, which shows every picture and that the panels move. */
  useEffect(() => {
    const el = row.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return setActive(null);
      observer.disconnect();
      setActive((now) => now ?? 0);
    }, { rootMargin: "100000px 0px -35% 0px" });
    observer.observe(el);
    return () => { observer.disconnect(); window.clearTimeout(hover.current); };
  }, []);

  /* A short wait, so crossing the row on the way to something else does not open everything in between. */
  const enter = (event: PointerEvent, index: number) => {
    window.clearTimeout(hover.current);
    if (event.pointerType === "mouse") hover.current = window.setTimeout(() => setActive(index), 70);
  };
  const steer = (event: KeyboardEvent, index: number) => {
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    row.current?.querySelectorAll<HTMLElement>(".acc-btn")[(move(index) + panels.length) % panels.length].focus();
  };
  const openness = Object.fromEntries(panels.map((_, index) => ["--o" + index, active === null ? 1 / panels.length : Number(index === active)]));

  return (
    <section className="live-sec" aria-labelledby="work-title">
      <div className="live-head">
        <h2 className="cnl-h2" id="work-title" data-reveal="">What we do, and where</h2>
        <p data-reveal="">Most of our work today is education, with health awareness, social service and rural development around it.</p>
      </div>
      <ul className="acc" ref={row} style={openness as CSSProperties} onPointerLeave={() => window.clearTimeout(hover.current)}>
        {panels.map((panel, index) => {
          const before = panels.slice(0, index).map((_, n) => ` + var(--o${n})`).join("");
          return (
            <li key={panel.id} className={"acc-panel" + (index === active ? " is-on" : "")} style={{ "--i": index, "--own": `var(--o${index})`, "--before": `calc(0${before})` } as CSSProperties} onPointerEnter={(event) => enter(event, index)}>
              <h3><button type="button" className="acc-btn" aria-expanded={index === active} aria-controls={"work-" + panel.id} onClick={() => setActive(index)} onFocus={() => setActive(index)} onKeyDown={(event) => steer(event, index)}>
                <span className="acc-pic" aria-hidden="true"><Image src={pictures[panel.picture].src} alt="" fill sizes="(max-width: 700px) 440px, (max-width: 1023px) 94vw, 860px" style={{ objectPosition: panel.position }} /></span>
                <span className="acc-label"><span>{panel.title}</span></span>
              </button></h3>
              <div className="acc-card" id={"work-" + panel.id}>
                <p>{panel.text}</p>
                <Link className="text-link" href={panel.link.href}>{panel.link.label}</Link>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
