"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * Local, source-owned components informed by the selected registries:
 * React Bits (split typography), Magic UI (number ticker),
 * Motion Primitives (viewport reveal), Aceternity UI (hover treatment),
 * Cult UI (shimmer action), and shadcn/ui (small composable primitives).
 * These are intentionally customised to Anushri instead of pasted as unrelated demos.
 */

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduced ? 0 : 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SplitText({ children, className = "" }: { children: string; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <span className={className} aria-label={children}>
      {children.split(" ").map((word, index) => (
        <motion.span
          aria-hidden="true"
          key={word + index}
          style={{ display: "inline-block", marginRight: ".23em" }}
          initial={reduced ? false : { opacity: 0, y: 32, rotateX: -12 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : .7, delay: index * .055, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

export function NumberTicker({ value, suffix = "", label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const count = useMotionValue(0);
  const display = useTransform(count, (latest) => Math.round(latest).toLocaleString("en-IN"));
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    if (reduced) {
      count.set(value);
      return;
    }
    const controls = animate(count, value, { duration: 1.5, ease: "easeOut" });
    return () => controls.stop();
  }, [count, isInView, reduced, value]);

  return (
    <motion.strong initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .8, ease: "easeOut" }}>
      <motion.span ref={ref}>{display}</motion.span>{suffix}
      <span className="sr-only"> {label}</span>
    </motion.strong>
  );
}
export function ShimmerAction({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <motion.a
      href={href}
      className={"btn " + (light ? "btn-light" : "btn-copper")}
      whileHover={{ y: -3 }}
      whileTap={{ scale: .98 }}
    >
      {children}
    </motion.a>
  );
}

export function SectionIntro({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-head">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="section-title">{title}</h2>
      </div>
      {copy ? <p className="section-copy">{copy}</p> : null}
    </div>
  );
}
