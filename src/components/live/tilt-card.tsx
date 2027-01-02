"use client";

import type { PointerEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { pictures } from "@/lib/site-content";

type TiltCardProps = { picture: keyof typeof pictures; position?: string; tone?: "dark"; title: string; line: string; facts: readonly { name: string; value: string }[]; link: { label: string; href: string } };

const follow = (event: PointerEvent<HTMLElement>) => {
  if (event.pointerType !== "mouse") return;
  const { style } = event.currentTarget, box = event.currentTarget.getBoundingClientRect();
  const x = event.clientX - box.left, y = event.clientY - box.top;
  style.setProperty("--tx", (x / box.width - 0.5).toFixed(3));
  style.setProperty("--ty", (y / box.height - 0.5).toFixed(3));
  style.setProperty("--mx", Math.round(x) + "px");
  style.setProperty("--my", Math.round(y) + "px");
};
/* The light stays where it was left and fades there; only the tilt goes back. */
const rest = (event: PointerEvent<HTMLElement>) => { event.currentTarget.style.removeProperty("--tx"); event.currentTarget.style.removeProperty("--ty"); };

/**
 * A window that turns a few degrees to face the mouse, and presses in under a finger.
 * The link lies flat over the whole card, outside the part that turns, so its edge never slips from under the pointer.
 */
export default function TiltCard({ picture, position, tone, title, line, facts, link }: TiltCardProps) {
  return (
    <article className={"tilt" + (tone ? " is-" + tone : "")} onPointerMove={follow} onPointerLeave={rest}>
      <div className="tilt-in">
        <div className="cnl-vista tilt-view">
          <div className="cnl-vista-media" data-vista-media=""><div className="tilt-drift">
            <Image className="cnl-img" src={pictures[picture].src} alt="" fill sizes="(max-width: 700px) 94vw, (max-width: 1240px) 56vw, 720px" style={{ objectPosition: position }} />
          </div></div>
          <span className="tilt-edge" aria-hidden="true" />
        </div>
        <div className="tilt-card">
          <h3>{title}</h3>
          <p>{line}</p>
          <dl>{facts.map((fact) => <div key={fact.name}><dt>{fact.name}</dt><dd>{fact.value}</dd></div>)}</dl>
          <span className={"cnl-pill" + (tone ? " is-light" : "")} aria-hidden="true"><span className="cnl-roll" data-t={link.label}><span>{link.label}</span></span></span>
        </div>
      </div>
      <Link className="tilt-link" href={link.href}><span className="cnl-sr">{link.label}</span></Link>
    </article>
  );
}
