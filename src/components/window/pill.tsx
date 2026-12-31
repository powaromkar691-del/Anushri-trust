"use client";

import { useRef, type PointerEvent } from "react";
import Link from "next/link";
import { motionNow } from "@/lib/gsap";
import { useTalk } from "./talk";

type PillProps = { label: string; href?: string; tone?: "light" | "ghost"; size?: "lg"; talk?: number | true };

/** Rolling-label button that leans toward the pointer. `talk` opens the enquiry dialog. */
export function Pill({ label, href, tone, size, talk }: PillProps) {
  const ref = useRef<HTMLElement | null>(null);
  const open = useTalk();
  const lean = (event: PointerEvent) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = el.getBoundingClientRect();
    motionNow()?.gsap.to(el, { x: (event.clientX - box.left - box.width / 2) * 0.22, y: (event.clientY - box.top - box.height / 2) * 0.3, duration: 0.4, ease: "power3.out" });
  };
  const rest = () => { if (ref.current) motionNow()?.gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.45)" }); };
  const props = { className: "cnl-pill" + (size ? " is-lg" : "") + (tone ? " is-" + tone : ""), onPointerMove: lean, onPointerLeave: rest };
  const inner = <span className="cnl-roll" data-t={label}><span>{label}</span></span>;
  const attach = (node: HTMLElement | null) => { ref.current = node; };
  if (href?.startsWith("/")) return <Link ref={attach} href={href} {...props}>{inner}</Link>;
  if (href) return <a ref={attach} href={href} {...props}>{inner}</a>;
  return <button ref={attach} type="button" aria-haspopup="dialog" onClick={() => open(talk === true ? undefined : talk)} {...props}>{inner}</button>;
}
