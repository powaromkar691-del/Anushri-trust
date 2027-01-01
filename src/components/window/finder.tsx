"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Link from "next/link";
import type { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageSquareText, PencilLine, Phone } from "lucide-react";
import { openTextMessage } from "@/lib/enquiry";
import { motionNow, withMotion } from "@/lib/gsap";
import { academy, school, trust } from "@/lib/site-content";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { useTalk } from "./talk";
import { ScrubHeading, Vista } from "./vista";

const steps = [
  { title: "Tell us your child’s stage", text: "Choose the early years, or a standard from 1 to 12, to see which of our two places fits.", head: "Your child" },
  { title: "Choose how they will learn", text: "Pick a board, a medium and any examination guidance. For the early years, see what fills the day.", head: "How they learn" },
  { title: "See the Academy’s results", text: "Count the SSC 2025 result for yourself, one student at a time.", head: "SSC 2025" },
  { title: "Send your enquiry", text: "We put your choices into a message. You decide how to send it.", head: "Your enquiry" }
];
const total = academy.results.reduce((sum, row) => sum + row.students, 0);

/** Pinned walk-through: four steps that end in a real enquiry built from the visitor's own choices. */
export default function Finder() {
  const [active, setActive] = useState(0);
  const [place, setPlace] = useState<0 | 1>(1);
  const [stage, setStage] = useState<string>(school.stages[0]);
  const [standard, setStandard] = useState(9);
  const [board, setBoard] = useState<string>("SSC");
  const [medium, setMedium] = useState<string>("Semi-English");
  const [exams, setExams] = useState<string[]>([]);
  const [count, setCount] = useState(0);
  const [counting, setCounting] = useState(false);
  const [note, setNote] = useState("");
  const section = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const height = useRef(0);
  const reduced = useReducedMotion();
  const talk = useTalk();

  useLayoutEffect(() => withMotion(({ gsap, ScrollTrigger }) => {
    const el = section.current;
    if (!el || !pin.current) return;
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px) and (min-height: 660px) and (prefers-reduced-motion: no-preference)", () => {
      trigger.current = ScrollTrigger.create({
        trigger: el, start: "top top", end: () => "+=" + Math.round(window.innerHeight * steps.length * 0.7), pin: pin.current, anticipatePin: 1,
        onUpdate: (self) => {
          const at = self.progress * steps.length;
          const step = Math.min(steps.length - 1, Math.floor(at));
          setActive(step);
          el.style.setProperty("--cnl-sp", String(Math.min(1, at - step)));
        }
      });
      return () => { trigger.current = null; el.style.removeProperty("--cnl-sp"); };
    });
    return () => media.revert();
  }), []);

  /* The card changes height between steps and its content re-enters. */
  useLayoutEffect(() => {
    const el = body.current;
    if (!el) return;
    const to = el.offsetHeight;
    const from = height.current;
    height.current = to;
    const gsap = motionNow()?.gsap;
    if (!from || reduced || !gsap) return;
    const context = gsap.context(() => {
      if (Math.abs(from - to) > 1) gsap.fromTo(el, { height: from }, { height: to, duration: 0.7, ease: "expo.inOut", clearProps: "height" });
      gsap.fromTo(el.querySelectorAll("[data-st]"), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.045, delay: 0.08, ease: "power3.out", clearProps: "all" });
    }, el);
    return () => context.revert();
  }, [active, reduced]);

  useEffect(() => {
    if (!counting) return;
    const timer = window.setInterval(() => setCount((n) => {
      if (n + 1 >= total) { window.clearInterval(timer); setCounting(false); return total; }
      return n + 1;
    }), 26);
    return () => window.clearInterval(timer);
  }, [counting]);

  const choose = (step: number) => {
    const st = trigger.current;
    if (st) window.scrollTo({ top: st.start + (st.end - st.start) * ((step + 0.12) / steps.length), behavior: "smooth" });
    else setActive(step);
  };
  const run = () => { if (counting) return; if (reduced) { setCount(total); return; } setCount(0); setCounting(true); };
  const early = place === 0;
  const summary = early ? `${stage}, ${school.displayName}` : `Standard ${standard}, ${board}, ${medium}${exams.length ? ", " + exams.join(", ") : ""}, ${academy.displayName}`;
  const switchTab = (event: KeyboardEvent) => { if (event.key === "ArrowLeft" || event.key === "ArrowRight") { event.preventDefault(); const next = early ? 1 : 0; setPlace(next); (event.currentTarget.parentElement?.children[next] as HTMLElement).focus(); } };
  const chips = (label: string, options: readonly string[], on: (option: string) => boolean, pick: (option: string) => void) => (
    <div role="group" aria-label={label} data-st=""><div className="cnl-lbl"><b>{label}</b></div><div className="cnl-chips">{options.map((option) => <button key={option} type="button" className="cnl-chip" aria-pressed={on(option)} onClick={() => pick(option)}>{option}</button>)}</div></div>
  );
  const tiles = academy.results.map((row, group) => {
    const before = academy.results.slice(0, group).reduce((sum, earlier) => sum + earlier.students, 0);
    return { label: row.label, value: Math.max(0, Math.min(row.students, count - before)) };
  });

  return (
    <>
      <section className="cnl-way"><ScrubHeading text={"Find the right place\nfor your child"} id="finder-title" /></section>
      <section ref={section} className="cnl-canvas" aria-labelledby="finder-title">
        <div ref={pin} className="cnl-canvas-pin">
          <div>
            <p className="cnl-canvas-text">Two places to learn, one for the early years and one for school. Four short steps show you which fits, and write your enquiry for you.</p>
            <ol className="cnl-steps">
              {steps.map((step, index) => (
                <li key={step.title} className={index === active ? "is-on" : ""}>
                  <span className="cnl-step-bar" aria-hidden="true"><i /></span>
                  <button type="button" className="cnl-step-btn" aria-expanded={index === active} aria-controls="finder-card" onClick={() => choose(index)}><span className="cnl-step-num">{index + 1}</span>{step.title}</button>
                  <div className="cnl-step-body"><div><p>{step.text}</p></div></div>
                </li>
              ))}
            </ol>
          </div>
          <Vista picture="noon" className="cnl-canvas-vista" position="50% 40%">
            <div className="cnl-app" id="finder-card" role="region" aria-label={steps[active].head}>
              <div className="cnl-app-head"><span className="cnl-orb is-sm" aria-hidden="true" /><span className="cnl-app-title" key={active}>{steps[active].head}</span><span className="cnl-app-step">{active + 1} of {steps.length}</span></div>
              <div className="cnl-app-body" ref={body}>
                {active === 0 ? <>
                  <div className="cnl-seg is-two" role="tablist" aria-label="Stage" style={{ "--cnl-i": place } as CSSProperties} data-st="">
                    {["Ages 2 to 6", "Standards 1 to 12"].map((label, index) => <button key={label} type="button" role="tab" id={"finder-tab-" + index} aria-controls="finder-panel" aria-selected={place === index} tabIndex={place === index ? 0 : -1} onClick={() => setPlace(index as 0 | 1)} onKeyDown={switchTab}>{label}</button>)}
                  </div>
                  <div role="tabpanel" id="finder-panel" aria-labelledby={"finder-tab-" + place}>
                    {early ? chips("Which stage?", school.stages, (s) => s === stage, setStage) : (
                      <div className="cnl-range" data-st="">
                        <div className="cnl-range-top"><b id="standard-label">Which standard?</b><span>Standard {standard}</span></div>
                        <input type="range" min={1} max={12} value={standard} aria-labelledby="standard-label" aria-valuetext={"Standard " + standard} onChange={(event) => setStandard(Number(event.target.value))} />
                      </div>
                    )}
                    <p className="cnl-rule" data-st="">That is <em>{early ? school.displayName : academy.displayName}</em> in {early ? school.place : academy.place}.</p>
                  </div>
                </> : null}
                {active === 1 ? (early
                  ? school.approach.map((item) => <div key={item} className="cnl-row" data-st=""><b>{item}</b></div>)
                  : <>
                    {chips("Board", academy.boards, (b) => b === board, setBoard)}
                    {chips("Medium", academy.mediums, (m) => m === medium, setMedium)}
                    {chips("Examination guidance, if you want it", academy.exams.map((e) => e.short), (e) => exams.includes(e), (e) => setExams((list) => (list.includes(e) ? list.filter((x) => x !== e) : [...list, e])))}
                  </>) : null}
                {active === 2 ? <>
                  <div className="count-field" aria-hidden="true" data-st="">{academy.results.flatMap((row, group) => Array.from({ length: row.students }, (_, n) => ({ group, n }))).map((dot, index) => <i key={index} data-group={dot.group} data-on={index < count || undefined} />)}</div>
                  <div className="cnl-sim-top" data-st=""><span>Students counted</span><b>{count} / {total}</b></div>
                  <div className="cnl-tiles" data-st="">{tiles.map((tile) => <div key={tile.label} className="cnl-tile"><b>{tile.value}</b><span>{tile.label}</span></div>)}</div>
                  <button type="button" className="cnl-run" data-st="" aria-disabled={counting || undefined} onClick={run}>{counting ? "Counting…" : count === total ? "Count again" : `Count all ${total} students`}</button>
                  <p className="cnl-rule" role="status">{count === total ? "All 88 passed: a 100% result, as supplied by the Academy." : "Figures as supplied by the Academy."}</p>
                </> : null}
                {active === 3 ? <>
                  <p className="cnl-rule is-first" data-st="">Your choices: <em>{summary}</em></p>
                  <a className="cnl-row is-link" href={trust.phoneHref} data-st=""><span className="cnl-row-ico"><i aria-hidden="true"><Phone size={16} /></i><span><b>Call us</b><span>{trust.phone}</span></span></span></a>
                  <button type="button" className="cnl-row is-link" data-st="" onClick={() => talk(early ? 1 : 0)}><span className="cnl-row-ico"><i aria-hidden="true"><PencilLine size={16} /></i><span><b>Write to us</b><span>Opens the enquiry form</span></span></span></button>
                  <button type="button" className="cnl-run" data-st="" onClick={() => setNote(openTextMessage(`Admission enquiry: ${summary}`).text)}><MessageSquareText size={16} aria-hidden="true" /> Open as a text message</button>
                  <p className="cnl-rule" role="status">{note || <>Or read more about <Link href={early ? "/school" : "/academy"}>{early ? "the school" : "the Academy"}</Link>.</>}</p>
                </> : null}
              </div>
            </div>
          </Vista>
        </div>
      </section>
    </>
  );
}
