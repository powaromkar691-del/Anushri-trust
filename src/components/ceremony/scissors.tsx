"use client";

import { useEffect, useImperativeHandle, useRef, type CSSProperties, type Ref } from "react";

export type ScissorsHandle = {
  /** The point between the blades goes to this viewport point. `near` 0 to 1 opens the blades as the ribbon comes closer. */
  moveTo(x: number, y: number, near: number): void;
  /** Snaps the blades shut; the promise resolves when they meet (about 150 ms). They open again by themselves. */
  snip(): Promise<void>;
  hide(): void;
};

/** Seconds from the click to the moment the blades meet, and how long they then stay shut. */
const CLOSE = 0.13, HOLD = 0.12;
/** Half of the angle between the blades, in degrees: at rest, and what the nearness of the ribbon adds. */
const REST = 7, WIDER = 12;

const BOX = "-72 -124 144 210";
/** One drawing unit on screen. The point between the blades, 60 units above the screw, sits at the wrapper's origin. */
const unit = "clamp(.74px, .108vh, 1.3px)";
const half: CSSProperties = {
  position: "absolute", left: `calc(-72 * ${unit})`, top: `calc(-64 * ${unit})`, width: `calc(144 * ${unit})`, height: `calc(210 * ${unit})`,
  maxWidth: "none", overflow: "visible", transformOrigin: "50% 59.05%", willChange: "transform",
};
/** The filter stays still while the layer turns, so it is painted once. */
const shaded: CSSProperties = { ...half, filter: "drop-shadow(2px 5px 4px rgb(3 14 10 / .5))" };

const BLADE = "M-2.4 13L-2.4-16L-.7-113Q-.3-119 1.4-117.4C7-94 12.6-58 13.4-26C13.7-12 11.6 2 7.4 13Z";
const EDGE = "M-2.4-12L-.7-113Q-.3-119 1.4-117.4L2.6-12Z";
const SHANK = "M9.5 6.5C8.5 17-.5 21.5-7.5 32C-10 36-11 40-10.5 44L-20 36.5C-19.5 29-15.5 24-11 19C-7.5 15-6.5 11-6.6 5.5Z";

/** One blade with its handle. The second half is the mirror image, but its light still comes from the left. */
function Half({ side }: { side: "a" | "b" }) {
  return (
    <g transform={side === "b" ? "scale(-1 1)" : undefined}>
      <path d={BLADE} fill={`url(#sc-steel-${side})`} />
      <path d={EDGE} fill="#fbfdfd" opacity={side === "a" ? 0.85 : 0.5} />
      <path d="M2.8-14L1.9-108" stroke="#5f6c73" strokeWidth=".7" opacity=".7" />
      <path d="M8.6-16C8.4-42 6.2-66 3.9-88" fill="none" stroke="#4d5a61" strokeWidth="1.1" strokeLinecap="round" opacity=".55" />
      <path d="M9.7-16C9.5-42 7.2-66 4.8-88" fill="none" stroke="#fff" strokeWidth=".7" strokeLinecap="round" opacity=".8" />
      <path d="M1.4-117.4C7-94 12.6-58 13.4-26C13.7-12 11.6 2 7.4 13" fill="none" stroke={side === "a" ? "#56636a" : "#fff"} strokeWidth=".8" opacity=".75" />
      <path d={SHANK} fill={`url(#sc-gold-${side})`} stroke="#7d5717" strokeWidth=".6" />
      <path d="M5.5 10C3.5 18-5 23-11 32" fill="none" stroke="#fff6d2" strokeWidth="1.3" strokeLinecap="round" opacity=".75" />
      <path d="M-6.9 4.5Q1.5 8 10 5.2L9.3 10.4Q1.5 13-6.6 9.8Z" fill={`url(#sc-gold-${side})`} stroke="#7d5717" strokeWidth=".5" />
      <g transform="translate(-25.5 57) rotate(16)" fill="none">
        <ellipse rx="17.5" ry="21.5" stroke="#74500f" strokeWidth="8.6" />
        <ellipse rx="17.5" ry="21.5" stroke={`url(#sc-ring-${side})`} strokeWidth="7.4" />
        <ellipse rx="18.6" ry="22.6" stroke="#fff3c4" strokeWidth="1.1" opacity=".7" strokeDasharray="34 16 22 60" strokeDashoffset={side === "a" ? 78 : 12} strokeLinecap="round" />
        <ellipse rx="14.6" ry="18.6" stroke="#6b480c" strokeWidth=".9" opacity=".55" />
      </g>
      <circle cx="-14" cy="35.5" r="3.6" fill={`url(#sc-ring-${side})`} stroke="#74500f" strokeWidth=".6" />
    </g>
  );
}

/** Light falls from the left, so the mirrored half gets its gradients the other way round. */
function Metals({ side }: { side: "a" | "b" }) {
  const x = side === "a" ? { x1: -4, x2: 14 } : { x1: 14, x2: -4 };
  const gold = side === "a" ? { x1: -44, y1: 20, x2: 2, y2: 70 } : { x1: 2, y1: 20, x2: -44, y2: 70 };
  const ring = side === "a" ? { x1: -18, y1: -22, x2: 18, y2: 22 } : { x1: 18, y1: -22, x2: -18, y2: 22 };
  return (
    <>
      <linearGradient id={`sc-steel-${side}`} gradientUnits="userSpaceOnUse" y1="-60" y2="-54" {...x}>
        <stop stopColor="#eef3f4" /><stop offset=".3" stopColor="#c9d2d6" /><stop offset=".5" stopColor="#98a5ab" />
        <stop offset=".66" stopColor="#dfe6e9" /><stop offset=".82" stopColor="#a9b5ba" /><stop offset="1" stopColor="#6b787f" />
      </linearGradient>
      <linearGradient id={`sc-gold-${side}`} gradientUnits="userSpaceOnUse" {...gold}>
        <stop stopColor="#f5dd9a" /><stop offset=".35" stopColor="#e6c06a" /><stop offset=".6" stopColor="#b8862f" /><stop offset=".8" stopColor="#f0d184" /><stop offset="1" stopColor="#a5731f" />
      </linearGradient>
      <linearGradient id={`sc-ring-${side}`} gradientUnits="userSpaceOnUse" {...ring}>
        <stop stopColor="#fbe9b4" /><stop offset=".25" stopColor="#e6c06a" /><stop offset=".48" stopColor="#a97722" /><stop offset=".62" stopColor="#d9ae52" /><stop offset=".78" stopColor="#f5dd9a" /><stop offset="1" stopColor="#8f6217" />
      </linearGradient>
    </>
  );
}

/** Ceremonial scissors that stand in for the cursor. Moved by script only, because the site switches CSS motion off for some visitors. */
export default function Scissors({ ref }: { ref: Ref<ScissorsHandle> }) {
  const root = useRef<HTMLDivElement>(null);
  const a = useRef<SVGSVGElement>(null);
  const b = useRef<SVGSVGElement>(null);
  const state = useRef({ x: 0, y: 0, near: 0, led: false, hidden: false, snip: -1, from: REST, angle: REST, met: [] as (() => void)[] });

  useImperativeHandle(ref, () => ({
    moveTo(x, y, near) { Object.assign(state.current, { x, y, near: Math.min(1, Math.max(0, near)), led: true }); },
    snip: () => new Promise<void>((resolve) => {
      const s = state.current;
      s.met.push(resolve);
      if (s.snip < 0 || s.snip > CLOSE) { s.snip = 0; s.from = s.angle; }
    }),
    hide() { state.current.hidden = true; },
  }), []);

  useEffect(() => {
    const s = state.current;
    let frame = 0, last = 0, x = innerWidth * 0.72, y = innerHeight * 0.74, tilt = 0, led = 0, clock = 0;
    const meet = () => s.met.splice(0).forEach((resolve) => resolve());
    const loop = (now: number) => {
      if (s.hidden) { root.current!.style.visibility = "hidden"; meet(); return; }
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now; clock += dt;
      let tx = innerWidth * 0.72, ty = innerHeight * 0.74 + Math.sin(clock * 1.5) * 5, lean = Math.sin(clock * 1.1) * 2.5;
      // The first move glides over from the resting place; after that the scissors stay on the pointer.
      const follow = s.led ? 1 - Math.exp(-dt * (led < 0.35 ? 8 + led * 200 : 90)) : 1;
      if (s.led) { led += dt; tx = s.x; ty = s.y; }
      const before = x;
      x += (tx - x) * follow; y += (ty - y) * follow;
      if (s.led) lean = Math.min(9, Math.max(-9, (x - before) / dt * 0.006));
      tilt += (lean - tilt) * (1 - Math.exp(-dt * 9));
      if (s.snip >= 0) {
        s.snip += dt;
        const k = Math.min(1, s.snip / CLOSE);
        s.angle = s.from * (1 - k * k);
        if (k === 1) meet();
        if (s.snip > CLOSE + HOLD) s.snip = -1;
      } else s.angle += (REST + WIDER * s.near - s.angle) * (1 - Math.exp(-dt * 11));
      root.current!.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${tilt.toFixed(3)}deg)`;
      a.current!.style.transform = `rotate(${s.angle.toFixed(3)}deg)`;
      b.current!.style.transform = `rotate(${(-s.angle).toFixed(3)}deg)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={root} aria-hidden="true" style={{ position: "fixed", left: 0, top: 0, width: 0, height: 0, zIndex: 60, pointerEvents: "none", transform: "translate3d(72vw,74vh,0)", willChange: "transform" }}>
      <svg ref={b} viewBox={BOX} style={shaded} focusable="false">
        <defs><Metals side="a" /><Metals side="b" /></defs>
        <Half side="b" />
      </svg>
      <svg ref={a} viewBox={BOX} style={shaded} focusable="false"><Half side="a" /></svg>
      <svg viewBox={BOX} style={half} focusable="false">
        <circle r="6.2" cx="1" cy="-1" fill="#5d4210" opacity=".45" />
        <circle r="5.6" fill="url(#sc-ring-a)" stroke="#74500f" strokeWidth=".7" />
        <circle r="3.9" fill="none" stroke="#fff3c4" strokeWidth=".6" opacity=".7" />
        <path d="M-3 2.1L3-2.1" stroke="#5d4210" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    </div>
  );
}
