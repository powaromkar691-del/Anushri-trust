"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Check, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Emblem } from "@/components/brand";
import { Lines, Vista } from "./vista";

/** The Trust's story in its own supplied facts. Each line can add a fact to the card beside the player. */
const lines = [
  { chapter: "Where we began", fact: "Established in 2025", rise: 0.12, text: "Anushri Charitable Trust was established in 2025 at Ganesh Nagar, Shahuwadi, in Kolhapur district." },
  { chapter: "What we believe", fact: "Service to humanity", rise: 0.3, text: "Our belief is an old one. Service to humanity is service to God." },
  { chapter: "The youngest", fact: "Bal Sanskar, ages 2 to 6", rise: 0.52, text: "In Shahuwadi, children aged two to six begin with play, activity and good values." },
  { chapter: "The students", fact: "Academy, Standards 1 to 12", rise: 0.74, text: "In Malkapur, our Academy supports students from Standard one to Standard twelve." },
  { chapter: "The community", fact: "Health, service, rural development", rise: 0.95, text: "And beyond the classroom, we work for health awareness, social service and rural development." }
];
const marks = lines.reduce<{ start: number; end: number }[]>((list, line) => {
  const start = (list.at(-1)?.end ?? -0.3) + 0.7;
  return [...list, { start, end: start + line.text.split(" ").length / 2.5 }];
}, []);
const total = marks[marks.length - 1].end + 0.7;
const BARS = 54;
const time = (s: number) => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");

export default function Story() {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const wave = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const now = useRef(0);
  const speaking = useRef(false);
  const started = useRef(false);
  const reduced = useReducedMotion();
  const index = marks.reduce((found, mark, n) => (mark.start <= t ? n : found), 0);
  const ended = t >= total - 0.05;

  const draw = useCallback((at: number) => {
    const bars = wave.current?.children;
    if (!bars) return;
    const talking = marks.some((mark) => at >= mark.start && at < mark.end);
    for (let k = 0; k < bars.length; k++) {
      const shape = Math.sin((k / (BARS - 1)) * Math.PI) * 0.7 + 0.3;
      const level = talking ? Math.abs(Math.sin(k * 0.73 + at * 9.1) * Math.sin(k * 0.21 + at * 4.7)) * shape * 0.92 + 0.08 : 0.07;
      (bars[k] as HTMLElement).style.transform = `scaleY(${level.toFixed(3)})`;
    }
  }, []);

  useEffect(() => {
    if (!playing) return;
    let frame = 0, last = performance.now(), shown = now.current;
    const loop = (stamp: number) => {
      let next = now.current + Math.min(0.05, (stamp - last) / 1000);
      last = stamp;
      const line = marks.reduce((found, mark, n) => (mark.start <= now.current ? n : found), 0);
      if (speaking.current && next > marks[line].end) next = marks[line].end; // wait for the voice
      now.current = Math.min(next, total);
      if (!reduced) draw(now.current);
      if (now.current >= total) { setT(total); setPlaying(false); return; }
      if (Math.floor(now.current * 12) !== Math.floor(shown * 12)) { shown = now.current; setT(shown); }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [playing, draw, reduced]);

  useEffect(() => {
    if (!box.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current && !reduced) { started.current = true; setPlaying(true); }
      if (!entry.isIntersecting) setPlaying(false);
    }, { threshold: 0.35 });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [reduced]);

  /* Reads the line aloud with the device's own voice. Off until the visitor asks for it. */
  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    speaking.current = false;
    if (!sound || !playing) return;
    const speech = new SpeechSynthesisUtterance(lines[index].text);
    const voices = synth.getVoices();
    speech.voice = voices.find((v) => v.lang === "en-IN") || voices.find((v) => v.lang.startsWith("en")) || null;
    speech.lang = "en-IN";
    speech.onend = speech.onerror = () => { speaking.current = false; };
    speaking.current = true;
    synth.speak(speech);
    return () => synth.cancel();
  }, [index, sound, playing]);

  useLayoutEffect(() => {
    const el = track.current?.children[index] as HTMLElement | undefined;
    if (el) gsap.to(track.current, { y: -Math.max(0, el.offsetTop - 26), duration: reduced ? 0 : 0.7, ease: "expo.out" });
  }, [index, reduced]);
  useEffect(() => draw(now.current), [draw]);

  const seek = (to: number) => { now.current = to; setT(to); draw(to); speaking.current = false; window.speechSynthesis?.cancel(); };
  const toggle = () => { if (!playing && ended) seek(0); started.current = true; setPlaying((on) => !on); };
  const w = 250, h = 64;
  const path = lines.map((line, n) => ({ x: ((marks[n].end) / total) * w, y: h - line.rise * (h - 8) - 4 }));
  const upto = [{ x: 0, y: h - 4 }, ...path.slice(0, index + (t >= marks[index].start ? 1 : 0))];

  return (
    <section className="cnl-call" aria-labelledby="story-title">
      <div className="cnl-sec-head">
        <h2 className="cnl-h2" id="story-title" data-reveal=""><Lines text={"Hear our story,\nin under a minute."} /></h2>
        <p className="cnl-sec-text" data-reveal="">Read along, or turn on the speaker to have your phone or computer read it aloud.</p>
      </div>
      <Vista picture="dusk" className="cnl-call-vista" position="60% 40%">
        <div className="cnl-call-in" ref={box}>
          <div className="cnl-player" role="group" aria-label="Our story">
            <div className="cnl-player-head">
              <span className="cnl-avatar"><Emblem /></span>
              <div className="cnl-player-who"><b>Anushri Charitable Trust</b><span>Our story</span></div>
              <button type="button" className="cnl-icon-btn" aria-pressed={sound} aria-label="Read aloud" onClick={() => { setSound((on) => !on); if (!playing && !ended) setPlaying(true); }}>{sound ? <Volume2 size={19} aria-hidden="true" /> : <VolumeX size={19} aria-hidden="true" />}</button>
            </div>
            <div className="cnl-wave" ref={wave} data-who="agent" aria-hidden="true">{Array.from({ length: BARS }, (_, k) => <i key={k} />)}</div>
            <div className="cnl-tx">
              <div className="cnl-tx-track" ref={track}>
                {lines.map((line, n) => {
                  const words = line.text.split(" ");
                  const lit = n < index ? words.length : n > index ? 0 : Math.ceil(words.length * Math.max(0, Math.min(1, (t - marks[n].start) / (marks[n].end - marks[n].start))));
                  return <div key={line.chapter} className={"cnl-tx-line" + (n < index ? " is-past" : n > index ? " is-next" : "")}><p>{words.map((word, k) => <span key={k} className={k < lit ? "is-lit" : ""}>{word} </span>)}</p></div>;
                })}
              </div>
            </div>
            <div className="cnl-controls">
              <button type="button" className="cnl-play" aria-label={playing ? "Pause" : ended ? "Play again" : "Play"} onClick={toggle}>{playing ? <Pause size={17} aria-hidden="true" /> : ended ? <RotateCcw size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}</button>
              <input className="cnl-scrub" type="range" min={0} max={Math.round(total * 10)} value={Math.round(t * 10)} aria-label="Position in the story" aria-valuetext={`${time(t)} of ${time(total)}, ${lines[index].chapter}`} onChange={(event) => seek(Number(event.target.value) / 10)} />
              <span className="cnl-time">{time(t)} / {time(total)}</span>
            </div>
          </div>
          <aside className="cnl-mem" aria-label="Facts from the story">
            <h3>Worth remembering</h3>
            <ul className="cnl-mem-list">{lines.map((line, n) => <li key={line.fact} data-heard={n <= index || undefined}><Check size={15} aria-hidden="true" />{line.fact}</li>)}</ul>
            <h3>Now</h3>
            <div className="cnl-mood"><b>{lines[index].chapter}</b></div>
            <svg className="cnl-spark" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
              <path d={"M" + upto.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L")} fill="none" stroke="var(--cnl-agent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx={upto.at(-1)!.x} cy={upto.at(-1)!.y} r="4" fill="var(--cnl-card)" stroke="var(--cnl-agent)" strokeWidth="2" />
            </svg>
          </aside>
        </div>
      </Vista>
    </section>
  );
}
