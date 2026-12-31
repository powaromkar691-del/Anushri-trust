"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { withMotion } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-reduced-motion";

/** Questions a family might ask, answered only with facts the Trust has supplied. */
const scenes = [
  { label: "Academy", ask: "My son is starting Standard 9. Can you help with his studies?", reply: "Yes. Our Academy in Malkapur supports Standards 1 to 12, in SSC and CBSE, Marathi, English and Semi-English.", link: { label: "See the Academy", href: "/academy" }, then: "And he can prepare for JEE or NEET?" },
  { label: "Bal Sanskar", ask: "My daughter is only three. Is she too young for school?", reply: "Not at all. Our school in Shahuwadi welcomes children from 2 to 6, and learning begins with play.", link: { label: "See the school", href: "/school" }, then: "So she starts in Play Group?" },
  { label: "The Trust", ask: "Is the Trust only about teaching?", reply: "Education is where it starts. We also work for health awareness, social service and rural development.", link: { label: "See our work", href: "/our-work" }, then: "How can I help?" }
];

const Words = ({ text }: { text: string }) => text.split(" ").map((word, index) => <span key={index}><span data-w="">{word}</span> </span>);
const clock = () => new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date());

export default function HeroChat() {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const [time, setTime] = useState("");
  const root = useRef<HTMLDivElement>(null);
  /* The first conversation is on screen before any script runs, so it is left standing instead of being hidden and replayed. */
  const opening = useRef(true);
  const resting = useRef(true);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const reduced = useReducedMotion();
  const scene = scenes[index];

  useEffect(() => {
    const show = () => setTime(clock());
    const first = window.setTimeout(show, 0);
    const timer = window.setInterval(show, 20000);
    return () => { window.clearTimeout(first); window.clearInterval(timer); };
  }, []);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || reduced) return;
    return withMotion(({ gsap }) => {
      /* Written on the bar alone. On the chat itself it would restyle every word on every frame. */
      const bar = el.querySelector<HTMLElement>("[aria-pressed=true] > i");
      const next = () => { opening.current = false; setIndex((n) => (n + 1) % scenes.length); };
      const context = gsap.context((self) => {
        const [ask, answer, typing, body, then] = [".cnl-b-alert", ".cnl-b-agent", ".cnl-typing", ".cnl-b-in", ".cnl-voice"].map((s) => self.selector!(s)[0] as HTMLElement);
        const tl = gsap.timeline({ onUpdate: () => bar?.style.setProperty("--cnl-cp", String(tl.progress())), onComplete: next });
        if (opening.current) tl.to({}, { duration: 6 });
        else {
          const [aw, ah, tw, th] = [answer.offsetWidth, answer.offsetHeight, then.offsetWidth, then.offsetHeight];
          tl.set([ask, answer, then, body], { autoAlpha: 0 }).set(typing, { autoAlpha: 1 })
            .fromTo(ask, { y: 26, scale: 0.92, filter: "blur(10px)" }, { autoAlpha: 1, y: 0, scale: 1, filter: "blur(0px)", duration: 0.85, ease: "expo.out" }, 0.25)
            .fromTo(answer, { width: 64, height: 40, y: 18, scale: 0.86 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.7)" }, 1.2)
            .to(typing, { autoAlpha: 0, duration: 0.2 }, 2.4)
            .to(answer, { width: aw, height: ah, duration: 0.85, ease: "expo.inOut" }, 2.35)
            .set(body, { autoAlpha: 1 }, 2.75)
            .fromTo(body.querySelectorAll("[data-w],[data-link]"), { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.024, ease: "power2.out" }, 2.75)
            .fromTo(then, { width: th, y: 16, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, 4.15)
            .to(then, { width: tw, duration: 0.8, ease: "expo.inOut" }, 4.5)
            .fromTo(then.querySelectorAll("[data-w]"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.18, stagger: 0.07 }, 4.85)
            .set([answer, then], { clearProps: "width,height" }, 5.8)
            .to({}, { duration: 4.2 });
        }
        tl.to([ask, answer, then], { autoAlpha: 0, y: -18, filter: "blur(8px)", duration: 0.5, stagger: 0.07, ease: "power2.in" });
        tl.paused(resting.current);
        timeline.current = tl;
      }, el);
      return () => { context.revert(); bar?.style.removeProperty("--cnl-cp"); timeline.current = null; };
    });
  }, [index, reduced]);

  useEffect(() => {
    resting.current = held || !visible;
    timeline.current?.paused(resting.current);
  }, [held, visible, index, reduced]);

  return (
    <div className="cnl-chat" ref={root} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={(event) => { if (event.target.matches(":focus-visible")) setHeld(true); }} onBlur={() => setHeld(false)}>
      {time ? <p className="cnl-live"><b>{time}</b> in Shahuwadi</p> : null}
      <div className="cnl-b cnl-b-alert" data-depth="1.4"><span className="cnl-b-dot" aria-hidden="true" /><p>{scene.ask}</p></div>
      <div className="cnl-b cnl-b-agent" data-depth="0.8">
        <div className="cnl-typing" aria-hidden="true"><i /><i /><i /></div>
        <div className="cnl-b-in">
          <span className="cnl-b-dot" aria-hidden="true" />
          <div>
            <p className="cnl-b-text"><Words text={scene.reply} /></p>
            <Link className="cnl-b-link" data-link="" href={scene.link.href}>{scene.link.label}</Link>
          </div>
        </div>
      </div>
      <div className="cnl-voice" data-depth="0.4"><span className="cnl-eq" aria-hidden="true"><i /><i /><i /><i /></span><span><Words text={scene.then} /></span></div>
      <p className="cnl-powered">Example questions families ask</p>
      <div className="cnl-scenes" role="group" aria-label="Choose a question">
        {scenes.map((item, n) => <button key={item.label} type="button" className="cnl-scene" aria-pressed={n === index} onClick={() => { opening.current = false; setIndex(n); }}>{item.label}<i aria-hidden="true" /></button>)}
      </div>
    </div>
  );
}
