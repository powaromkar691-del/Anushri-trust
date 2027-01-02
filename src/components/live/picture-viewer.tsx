"use client";

import { useEffectEvent, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Item } from "../gallery";
import { calm, settle } from "./motion";
import { Credit } from "./picture-wall";

/** The small copy already on the page, shown until the large one arrives, and the picture's true shape. */
export type Small = { src: string; shape: number } | null;
type ViewerProps = { list: Item[]; at: number; small: Small; placeOf: (item: Item) => HTMLElement | null; onStep: (at: number) => void; onClose: () => void };

/** The room a picture takes inside its frame, and the same picture laid over `place` on the page, turned and cut as it is there. */
function pose(frame: DOMRect, shape: number, place?: HTMLElement | null) {
  const width = Math.min(frame.width, frame.height * shape);
  const height = width / shape;
  const full = { transform: "none", clipPath: `inset(${(frame.height - height) / 2}px ${(frame.width - width) / 2}px round 0px)` };
  const box = place?.getBoundingClientRect();
  if (!place || !box?.width || box.bottom < 60 || box.top > window.innerHeight - 20) return { full, there: null };
  const matrix = new DOMMatrix(getComputedStyle(place).transform);
  const turn = Math.atan2(matrix.b, matrix.a);
  const drawn = box.width / (place.offsetWidth * Math.cos(turn) + place.offsetHeight * Math.abs(Math.sin(turn)));
  const [w, h] = [place.offsetWidth * drawn, place.offsetHeight * drawn];
  const scale = Math.max(w / width, h / height);
  const x = box.left + box.width / 2 - frame.left - frame.width / 2;
  const y = box.top + box.height / 2 - frame.top - frame.height / 2;
  return { full, there: {
    transform: `translate(${x}px, ${y}px) rotate(${turn}rad) scale(${scale})`,
    clipPath: `inset(${(frame.height - h / scale) / 2}px ${(frame.width - w / scale) / 2}px round ${16 / scale}px)`
  } };
}

/** Full-screen viewer. It is on the page only while open, so nothing of the last picture can stay behind. */
export default function PictureViewer({ list, at, small, placeOf, onStep, onClose }: ViewerProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const shade = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const figure = useRef<HTMLElement>(null);
  /* The place on the page a picture is flying from or to, hidden meanwhile. */
  const empty = useRef<HTMLElement | null>(null);
  const closing = useRef(false);
  const drag = useRef<{ id: number; x: number } | null>(null);
  const [turn, setTurn] = useState(0);
  /* The picture just left, kept while it fades. A video goes at once, so its sound stops. */
  const [left, setLeft] = useState<{ item: Item; from: number } | null>(null);
  const item = list[at];
  const many = list.length > 1;

  const vacate = (place: HTMLElement | null) => {
    if (empty.current) empty.current.style.visibility = "";
    empty.current = place;
    if (place) place.style.visibility = "hidden";
  };
  const shapeNow = () => small?.shape || item.width / item.height;

  const opened = useEffectEvent(() => {
    const box = dialog.current!;
    if (!box.open) box.showModal();
    bar.current!.querySelector<HTMLElement>("button[data-first]")?.focus();
    if (calm()) return;
    const place = item.type === "image" ? placeOf(item) : null;
    const { full, there } = pose(figure.current!.getBoundingClientRect(), shapeNow(), place);
    shade.current!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: "ease-out" });
    bar.current!.animate([{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 160, easing: settle, fill: "backwards" });
    if (!there) { figure.current!.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: settle }); return; }
    vacate(place);
    const back = () => { if (!closing.current) vacate(null); };
    figure.current!.animate([there, full], { duration: 520, easing: settle }).finished.then(back, back);
  });
  const removed = useEffectEvent(() => vacate(null));
  useLayoutEffect(() => { opened(); return () => removed(); }, []);

  const close = () => {
    if (closing.current) return;
    closing.current = true;
    const frame = figure.current!;
    frame.querySelector("video")?.pause();
    const done = () => { vacate(null); dialog.current?.close(); };
    if (calm()) { done(); return; }
    const place = item.type === "image" ? placeOf(item) : null;
    const { full, there } = pose(frame.getBoundingClientRect(), shapeNow(), place);
    const out: KeyframeAnimationOptions = { duration: there ? 360 : 220, easing: there ? settle : "ease-out", fill: "forwards" };
    frame.getAnimations().forEach((motion) => motion.cancel());
    shade.current!.animate([{ opacity: 1 }, { opacity: 0 }], out);
    bar.current!.animate([{ opacity: 1 }, { opacity: 0 }], { ...out, duration: 120 });
    if (there) vacate(place);
    frame.animate(there ? [full, there] : [{ opacity: 1 }, { opacity: 0, transform: "scale(.96)" }], out).finished.then(done, done);
  };

  const step = (by: number, from = 0) => {
    if (!many || closing.current) return;
    setTurn(by);
    setLeft(item.type === "image" && !calm() ? { item, from } : null);
    onStep((at + by + list.length) % list.length);
  };

  const moved = (event: PointerEvent) => (drag.current?.id === event.pointerId ? event.clientX - drag.current.x : 0);
  const follow = (x: number) => { if (figure.current) figure.current.style.translate = x ? x + "px" : ""; };
  const drop = (event: PointerEvent, by: number) => {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    follow(0);
    if (Math.abs(by) > 50) step(by < 0 ? 1 : -1, by);
    else if (Math.abs(by) > 4 && !calm()) figure.current?.animate([{ translate: by + "px" }, { translate: "0px" }], { duration: 260, easing: settle });
  };

  return (
    <dialog ref={dialog} className="viewer" aria-label="Picture viewer" onClose={onClose}
      onCancel={(event) => { event.preventDefault(); close(); }}
      onKeyDown={(event) => { if (event.key === "ArrowRight") step(1); if (event.key === "ArrowLeft") step(-1); }}
      onPointerDown={(event) => { drag.current = event.pointerType === "touch" && event.isPrimary && many ? { id: event.pointerId, x: event.clientX } : null; }}
      onPointerMove={(event) => { if (drag.current) follow(moved(event)); }}
      onPointerUp={(event) => drop(event, moved(event))}
      onPointerCancel={(event) => drop(event, 0)}>
      <div className="viewer-shade" ref={shade} />
      <div className="viewer-stage" onClick={(event) => {
        /* The dark space around a picture closes the viewer. */
        const box = figure.current!.getBoundingClientRect();
        const width = Math.min(box.width, box.height * shapeNow());
        const off = { x: Math.abs(event.clientX - box.left - box.width / 2), y: Math.abs(event.clientY - box.top - box.height / 2) };
        if (item.type === "image" && (off.x > width / 2 || off.y > width / shapeNow() / 2)) close();
      }}>
        {left && left.item !== item ? (
          <figure key={left.item.src} className="is-leaving" aria-hidden="true" style={{ "--turn": turn, "--from": left.from + "px" } as CSSProperties} onAnimationEnd={() => setLeft(null)}>
            <Image src={left.item.src} alt="" width={left.item.width} height={left.item.height} sizes="96vw" loading="eager" unoptimized={left.item.remote} />
          </figure>
        ) : null}
        <figure key={item.src} ref={figure} className={turn ? "is-next" : undefined} style={{ "--turn": turn, backgroundImage: small ? `url("${small.src}")` : undefined } as CSSProperties}>
          {item.type === "video"
            ? <video src={item.src} controls autoPlay playsInline />
            : <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="96vw" loading="eager" draggable={false} unoptimized={item.remote} />}
        </figure>
      </div>
      <div className="viewer-bar" ref={bar}>
        <div className="viewer-keys">
          {many ? <button type="button" onClick={() => step(-1)} aria-label="Previous picture"><ChevronLeft aria-hidden="true" /></button> : null}
          {many ? <button type="button" data-first="" onClick={() => step(1)} aria-label="Next picture"><ChevronRight aria-hidden="true" /></button> : null}
          <button type="button" data-first={many ? undefined : ""} onClick={close} aria-label="Close viewer"><X aria-hidden="true" /></button>
        </div>
        <div className="viewer-words">
          <p aria-live="polite">{item.caption || item.alt} {many ? <span>({at + 1} of {list.length})</span> : null}</p>
          <Credit credit={item.credit} />
        </div>
      </div>
    </dialog>
  );
}
