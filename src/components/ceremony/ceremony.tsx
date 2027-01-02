"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Lockup } from "@/components/brand";
import { clearConfetti, fireConfetti } from "./confetti";
import { paintGarland, paintVelvet } from "./garland";
import { startRibbon, type Ribbon } from "./ribbon";
import Scissors, { type ScissorsHandle } from "./scissors";

/*
 * The ribbon cutting at /inauguration. Everything that moves here uses the Web Animations API, canvas and timers, never
 * CSS animations or transitions: many Windows laptops have animations switched off, and this page is opened only for the
 * ceremony, so it always plays in full.
 */

const LINE = 0.58;
const FESTIVE = ["#f08a1c", "#ffc23d", "#d8b45a", "#a81f36", "#3f8f5f", "#ffffff"];
const PETALS = ["#f08a1c", "#f5a02a", "#ffc23d", "#ffd266", "#e5700f"];
const SETTLE = "cubic-bezier(.16, 1, .3, 1)";

/** Decoration may fail, the opening may not. */
function attempt<T>(run: () => T): T | undefined {
  try { return run(); } catch (error) { console.error(error); }
}

export default function Ceremony({ children }: { children: ReactNode }) {
  const [over, setOver] = useState(false);
  const [full, setFull] = useState(false);
  const site = useRef<HTMLDivElement>(null);
  const cover = useRef<HTMLDivElement>(null);
  const band = useRef<HTMLButtonElement>(null);
  const scissors = useRef<ScissorsHandle>(null);
  const cutHere = useRef(() => {});

  useEffect(() => {
    const root = cover.current, page = site.current;
    if (over || !root || !page) return;
    const find = <T extends Element>(name: string) => root.querySelector<T>(".cer-" + name);
    const timers = new Set<number>();
    const later = (ms: number, run: () => void) => { timers.add(window.setTimeout(() => attempt(run), ms)); };
    const move = (name: string, frames: Keyframe[], options: KeyframeAnimationOptions) => attempt(() => find(name)?.animate(frames, { fill: "both", ...options }));
    const listening = new AbortController();
    const on = { signal: listening.signal };
    const skip = document.querySelector(".skip-link");
    let ribbon: Ribbon | undefined, cut = false, busy = false, resizing = 0;
    /* Where the scissors are. They wait at this resting place, set in scissors.tsx, until the mouse moves. */
    const here = { x: window.innerWidth * 0.72, y: window.innerHeight * 0.74 };

    /* Set here and not in the HTML, so the page still works without JavaScript. */
    page.inert = true;
    skip?.toggleAttribute("inert", true);
    band.current?.focus({ preventScroll: true });

    root.querySelectorAll<HTMLCanvasElement>(".cer-half canvas").forEach((canvas, i) => attempt(() => {
      paintVelvet(canvas, 11 + i * 23);
      canvas.animate([{ opacity: 0 }, { opacity: 1 }], 500);
    }));
    const garland = find<HTMLCanvasElement>("garland"), cloth = find<HTMLCanvasElement>("ribbon");
    if (garland) attempt(() => paintGarland(garland));
    if (cloth) attempt(() => { ribbon = startRibbon(cloth, LINE); });

    const point = (x: number, y: number) => attempt(() => {
      /* During the cut the scissors belong to the ceremony, not to the mouse. */
      if (busy) return;
      Object.assign(here, { x, y });
      const away = cut ? 999 : ribbon?.distance(x, y) ?? Math.abs(y - window.innerHeight * LINE);
      scissors.current?.moveTo(x, y, Math.min(1, Math.max(0, (260 - away) / 200)));
    });

    const celebrate = (x: number, y: number) => {
      const { innerWidth: w, innerHeight: h } = window;
      const size = Math.min(1.5, Math.max(1, h / 720));
      const fire = { colors: FESTIVE, scalar: size, respectReducedMotion: false };
      attempt(() => fireConfetti({ ...fire, origin: { x, y }, particleCount: 130, spread: 360, startVelocity: h * 0.045, ticks: 170 }));
      for (const ms of [150, 800, 1500, 2300]) later(ms, () => {
        for (const side of [0, 1]) fireConfetti({ ...fire, origin: { x: side ? w + 10 : -10, y: h + 10 }, particleCount: 62, angle: side ? 117 : 63, spread: 46, startVelocity: h * 0.088, ticks: 250 });
      });
      for (let ms = 500; ms < 5400; ms += 110) later(ms, () => fireConfetti({
        ...fire, colors: PETALS, shapes: ["petal"], origin: { x: Math.random() * w, y: -20 }, particleCount: 2, angle: 270, spread: 80,
        startVelocity: 5, gravity: (h / 300) * (0.75 + Math.random() * 0.5) / 3, drift: (Math.random() - 0.5) * 1.4, ticks: 320
      }));
    };

    const open = () => {
      root.dataset.open = "";
      page.inert = false;
      skip?.toggleAttribute("inert", false);
      attempt(() => scissors.current?.hide());
      for (const name of ["light", "quiet", "ribbon"]) move(name, [{ opacity: 1 }, { opacity: 0 }], { duration: 500 });
      move("open", [{ opacity: 1, scale: 1 }, { opacity: 0, scale: 1.06 }], { duration: 420, easing: "ease-in" });
      move("garland", [{ translate: "0 0" }, { translate: "0 -104%" }], { duration: 1500, delay: 120, easing: "cubic-bezier(.6, 0, .6, 1)" });
      for (const [name, side] of [["left", -1], ["right", 1]] as const) {
        /* The rail pulls the top away first and the floor end trails behind it, as heavy cloth does. */
        move(name, [{ scale: "1 1", translate: "0 0" }, { scale: ".26 1", translate: side * 32 + "% 0" }], { duration: 1900, easing: "cubic-bezier(.62, .02, .24, 1)" });
        move(name, [{ transform: "skewX(0deg)", easing: "ease-in-out" }, { transform: `skewX(${side * -9}deg)`, offset: 0.42, easing: "ease-in-out" }, { transform: "skewX(0deg)" }], { duration: 1900 });
      }
    };

    const start = async (x: number) => {
      if (cut) return;
      cut = true;
      root.dataset.cut = "";
      /* The ribbon is never cut through its bow or at its very ends, so from there the scissors first glide to the place of the cut. */
      const from = { ...here }, to = attempt(() => ribbon?.aim(x)) ?? { x, y: window.innerHeight * LINE };
      const glide = Math.abs(to.x - from.x) > 12 ? Math.min(460, 160 + Math.hypot(to.x - from.x, to.y - from.y) * 0.7) : 0;
      /* These come first and alone: whatever fails below, the curtain opens. The blades need about 130 ms to meet, and everything else counts from there. */
      later(3030 + glide, open);
      later(4980 + glide, () => setOver(true));

      busy = true;
      if (glide) {
        const began = performance.now();
        const step = () => {
          const t = Math.min(1, (performance.now() - began) / glide), k = t * t * (3 - 2 * t);
          attempt(() => scissors.current?.moveTo(from.x + (to.x - from.x) * k, from.y + (to.y - from.y) * k, 1));
          if (t < 1 && !listening.signal.aborted) requestAnimationFrame(step);
        };
        step();
        await new Promise((done) => later(glide + 30, () => done(null)));
      }
      attempt(() => scissors.current?.moveTo(to.x, to.y, 1));
      await Promise.race([attempt(() => scissors.current?.snip())?.catch(() => {}), new Promise((done) => later(260, () => done(null)))]);
      if (listening.signal.aborted) return;
      const at = attempt(() => ribbon?.cut(x)) ?? to;
      later(350, () => { busy = false; });
      celebrate(at.x, at.y);
      attempt(() => {
        root.style.setProperty("--x", at.x + "px");
        root.style.setProperty("--y", at.y + "px");
      });
      move("flash", [{ opacity: 0, scale: 0.2 }, { opacity: 1, scale: 0.7, offset: 0.14 }, { opacity: 0, scale: 1.5 }], { duration: 900, easing: "ease-out" });
      move("glow", [{ opacity: 0 }, { opacity: 1, offset: 0.25 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], { duration: 3200, easing: "ease-in-out" });
      later(250, () => {
        move("before", [{ opacity: 1, translate: "0 0" }, { opacity: 0, translate: "0 -18px" }], { duration: 300, easing: "ease-in" });
        move("hint", [{ opacity: 1 }, { opacity: 0 }], { duration: 250 });
        move("open", [{ opacity: 0, scale: 0.9, translate: "0 26px", visibility: "visible" }, { opacity: 1, scale: 1, translate: "0 0", visibility: "visible" }], { duration: 1100, delay: 320, easing: SETTLE });
      });
      later(1400, () => ribbon?.release());
    };
    cutHere.current = () => void start(here.x);

    const quiet = (event: Event) => event.target instanceof Element && !!event.target.closest(".cer-quiet");
    window.addEventListener("pointermove", (event) => { if (!quiet(event)) point(event.clientX, event.clientY); }, on);
    window.addEventListener("pointerdown", (event) => {
      delete root.dataset.keys;
      if (event.button || !event.isPrimary || quiet(event)) return;
      /* Keeps the focus on the ribbon, so Enter still cuts after a click that missed. */
      event.preventDefault();
      point(event.clientX, event.clientY);
      if (!cut && event.target === band.current) void start(event.clientX);
      else attempt(() => void scissors.current?.snip().catch(() => {}));
    }, on);
    window.addEventListener("keydown", (event) => {
      if (event.key === "Tab") root.dataset.keys = "";
      if ((event.key !== "Enter" && event.key !== " ") || quiet(event) || root.dataset.open !== undefined) return;
      event.preventDefault();
      cutHere.current();
    }, on);
    window.addEventListener("resize", () => {
      window.clearTimeout(resizing);
      resizing = window.setTimeout(() => { if (garland && !cut) attempt(() => paintGarland(garland)); }, 120);
    }, on);
    document.addEventListener("fullscreenchange", () => setFull(!!document.fullscreenElement), on);

    return () => {
      listening.abort();
      timers.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(resizing);
      attempt(() => ribbon?.destroy());
      page.inert = false;
      skip?.toggleAttribute("inert", false);
    };
  }, [over]);

  useEffect(() => {
    if (!over) return;
    /* A refresh from here on shows the ordinary website. */
    window.history.replaceState(null, "", "/");
    const main = document.getElementById("main-content");
    if (!main) return;
    /* The keyboard starts at the content, without a ring around the whole page. */
    main.style.outline = "none";
    main.addEventListener("blur", () => { main.style.outline = ""; }, { once: true });
    main.focus({ preventScroll: true });
  }, [over]);
  useEffect(() => clearConfetti, []);

  const fullScreen = async () => {
    band.current?.focus({ preventScroll: true });
    try { await (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()); } catch { /* Not allowed here. The ceremony works in a window too. */ }
  };

  return (
    <>
      <div ref={site}>{children}</div>
      {over ? null : (
        <div ref={cover} className="cer" onContextMenu={(event) => event.preventDefault()}>
          <div className="cer-half cer-left"><canvas aria-hidden="true" /></div>
          <div className="cer-half cer-right"><canvas aria-hidden="true" /></div>
          <div className="cer-light" />
          <div className="cer-glow" />
          <canvas className="cer-garland" aria-hidden="true" />
          <div className="cer-before">
            <Lockup />
            <h1>Inauguration of our website</h1>
          </div>
          <canvas className="cer-ribbon" aria-hidden="true" />
          <p className="cer-hint" id="cer-hint">Bring the scissors to the ribbon and click to cut it</p>
          <div className="cer-open" role="status">
            <Lockup />
            <p>Our website is open</p>
          </div>
          <div className="cer-flash" />
          {/* The mouse cuts on press, above. This click is the one a screen reader sends. */}
          <button ref={band} type="button" className="cer-band" aria-label="Cut the ribbon" aria-describedby="cer-hint" onClick={(event) => { if (!event.detail) cutHere.current(); }} />
          <Scissors ref={scissors} />
          <div className="cer-quiet">
            <button type="button" onClick={fullScreen}>{full ? "Leave full screen" : "Full screen"}</button>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load works even if the script here has failed */}
            <a href="/">Go to the website</a>
          </div>
        </div>
      )}
    </>
  );
}
