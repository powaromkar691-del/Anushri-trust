"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import type { Item } from "../gallery";
import { PhotoSlot } from "../picture";
import { calm, settle } from "./motion";
import { wallRows } from "./wall-rows";

type Album = { id: string; label: string; page?: { name: string; href: string } };
type WallProps = { items: Item[]; albums: Album[]; album: string; onAlbum: (id: string) => void; onPick: (index: number, tile: HTMLElement) => void };

export const ALL = "all";
/* Pictures arrive a little turned, as they lie in the folders, and settle straight. */
const lifted = (order: number) => `translateY(64px) rotate(${order % 2 ? 1.6 : -1.6}deg)`;

export function Credit({ credit }: { credit: Item["credit"] }) {
  if (!credit) return null;
  return <p className="wall-credit">{credit.href ? <a href={credit.href} target="_blank" rel="noopener noreferrer">{credit.text}</a> : credit.text}</p>;
}

/** Every picture in uncropped rows, with a choice of album. Choosing one moves each picture to its new place. */
export default function PictureWall({ items, albums, album, onAlbum, onPick }: WallProps) {
  const bar = useRef<HTMLDivElement>(null);
  const wall = useRef<HTMLUListElement>(null);
  const leaving = useRef<HTMLDivElement>(null);
  const before = useRef<Map<string, { box: DOMRect; tile: HTMLElement }> | null>(null);
  const [said, setSaid] = useState("");
  const shown = album === ALL ? items : items.filter((item) => item.album === album);
  const shapes = shown.map((item) => item.width / item.height);
  const phone = wallRows(shapes, [1.3, 1.3, 2.3], 0.65);
  const tablet = wallRows(shapes, [2.1, 3.1], 1.7);
  const desk = wallRows(shapes, [2.5, 3.9], 2.25);
  const chosen = albums.find((entry) => entry.id === album);
  const choices = [{ id: ALL, label: "All" }, ...albums];

  const choose = (id: string) => {
    if (id === album) return;
    before.current = calm() ? null : new Map([...wall.current?.querySelectorAll<HTMLElement>(".wall-tile") ?? []].map((tile) => [tile.dataset.picture!, { box: tile.getBoundingClientRect(), tile }]));
    onAlbum(id);
    const many = id === ALL ? items.length : items.filter((item) => item.album === id).length;
    setSaid(many ? `Showing ${many} ${many === 1 ? "picture" : "pictures"}` : "Photographs to follow");
  };

  /* The black highlight is a second copy of the row of names, cut to the shape of the chosen one. */
  useLayoutEffect(() => {
    const row = bar.current!;
    const place = () => {
      const on = row.querySelector<HTMLElement>("[aria-pressed=true]")!;
      const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = on;
      row.style.setProperty("--cut", `inset(${y}px ${row.offsetWidth - x - w}px ${row.offsetHeight - y - h}px ${x}px round 999px)`);
      row.dataset.cut = "";
    };
    place();
    const resized = new ResizeObserver(place);
    resized.observe(row);
    return () => resized.disconnect();
  }, [album, albums.length]);

  /* Moves each picture from where it was to where it is. Nothing is cropped, so a picture only ever changes size evenly. */
  useLayoutEffect(() => {
    const was = before.current;
    const list = wall.current;
    before.current = null;
    if (!was) return;
    let arrived = 0;
    list?.querySelectorAll("li").forEach((li) => li.getAnimations().forEach((motion) => motion.cancel()));
    list?.querySelectorAll<HTMLElement>(".wall-tile").forEach((tile, order) => {
      const old = was.get(tile.dataset.picture!);
      was.delete(tile.dataset.picture!);
      tile.getAnimations().forEach((motion) => motion.cancel());
      if (!old) {
        tile.parentElement!.animate([{ opacity: 0, transform: lifted(order) }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: "none" }], { duration: 800, delay: Math.min(arrived++, 8) * 55, easing: settle, fill: "backwards" });
        return;
      }
      const now = tile.getBoundingClientRect();
      tile.animate([{ transform: `translate(${old.box.left - now.left}px, ${old.box.top - now.top}px) scale(${old.box.width / now.width})` }, { transform: "none" }], { duration: 680, easing: settle });
    });
    /* What is left has gone from the list: it fades where it stood. */
    const layer = leaving.current!;
    const origin = layer.getBoundingClientRect();
    was.forEach(({ box, tile }) => {
      if (box.top > window.innerHeight || box.bottom < 0) return;
      tile.style.cssText = `position:absolute;left:${box.left - origin.left}px;top:${box.top - origin.top}px;width:${box.width}px;height:${box.height}px`;
      layer.append(tile);
      const gone = () => tile.remove();
      tile.animate([{ opacity: 1 }, { opacity: 0, transform: "scale(.94)" }], { duration: 240, easing: "ease-out", fill: "forwards" }).finished.then(gone, gone);
    });
  }, [album]);

  /* Pictures still below the screen wait a little lower, and rise when reached. The server sends them in place. */
  useEffect(() => {
    if (calm() || !wall.current) return;
    const waiting = new Map<Element, Animation>();
    wall.current.querySelectorAll("li").forEach((li, order) => {
      if (li.getBoundingClientRect().top < window.innerHeight) return;
      const motion = li.animate([{ transform: lifted(order) }, { transform: "none" }], { duration: 1000, delay: (order % 3) * 70, easing: settle, fill: "backwards" });
      motion.pause();
      waiting.set(li, motion);
    });
    const arrive = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const motion = waiting.get(entry.target);
      if (motion?.playState === "paused") motion.play();
      arrive.unobserve(entry.target);
    }), { rootMargin: "100000px 0px 0px 0px" });
    waiting.forEach((_, li) => arrive.observe(li));
    return () => { arrive.disconnect(); waiting.forEach((motion) => motion.cancel()); };
  }, [items]);

  return (
    <section className="wall" id="pictures" aria-labelledby="pictures-title">
      <div className="wall-head">
        <h2 className="cnl-h2" id="pictures-title">All pictures</h2>
        <div className="wall-albums" role="group" aria-label="Choose an album" ref={bar}>
          {choices.map(({ id, label }) => <button key={id} type="button" aria-pressed={id === album} onClick={() => choose(id)}>{label}</button>)}
          <div className="wall-cut" aria-hidden="true">{choices.map(({ id, label }) => <span key={id}>{label}</span>)}</div>
        </div>
      </div>
      <p className="cnl-sr" role="status">{said}</p>
      <div className="wall-room">
        {shown.length ? (
          <ul className="wall-list" ref={wall}>
            {shown.map((item, index) => {
              const [a, b, c] = [phone[index], tablet[index], desk[index]];
              const name = item.caption || item.alt;
              return (
                <li key={item.src} style={{ "--a": a.part, "--ag": a.gaps, "--b": b.part, "--bg": b.gaps, "--c": c.part, "--cg": c.gaps } as CSSProperties}>
                  <button type="button" className="wall-tile" data-picture={item.src} style={{ aspectRatio: `${item.width} / ${item.height}` }}
                    onClick={(event) => onPick(index, event.currentTarget)} aria-label={(item.type === "video" ? "Play video: " : "View larger: ") + name}>
                    {item.type === "video"
                      ? <><video src={item.src} muted playsInline preload="metadata" /><span className="wall-play"><Play aria-hidden="true" /></span></>
                      : <Image src={item.src} alt={item.alt} width={item.width} height={item.height} unoptimized={item.remote}
                          sizes={`(max-width: 599px) ${Math.ceil(a.part * 92)}vw, (max-width: 1023px) ${Math.ceil(b.part * 94)}vw, ${Math.ceil(c.part * 1320)}px`} />}
                  </button>
                  {item.caption ? <p>{item.caption}</p> : null}
                  <Credit credit={item.credit} />
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="wall-empty">
            <PhotoSlot label="Photographs to follow" />
            {chosen?.page ? <Link className="text-link" href={chosen.page.href}>{chosen.page.name}</Link> : null}
          </div>
        )}
        <div className="wall-leaving" ref={leaving} inert aria-hidden="true" />
      </div>
    </section>
  );
}
