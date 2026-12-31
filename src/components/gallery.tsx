"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { pictures } from "@/lib/site-content";
import { GALLERY_BUCKET, supabase } from "@/lib/supabase";
import { PhotoSlot } from "./picture";

type Item = { src: string; alt: string; caption: string; type: "image" | "video"; width: number; height: number; remote?: boolean };

const illustrative: Item[] = [
  { ...pictures.roots, caption: "Banyan roots", type: "image" },
  { ...pictures.wide, caption: "The courtyard at sunrise", type: "image" },
  { ...pictures.veranda, caption: "The verandah", type: "image" },
  { ...pictures.hills, caption: "Hills at dawn", type: "image" }
];

/** Shows approved uploads from Supabase when there are any, otherwise the illustrative set. */
export default function Gallery() {
  const [approved, setApproved] = useState<Item[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const reduced = useReducedMotion();
  const items = approved.length ? approved : illustrative;

  useEffect(() => {
    const client = supabase;
    if (!client) return;
    let mounted = true;
    void client.from("gallery_assets")
      .select("storage_path, alt_text, caption, media_type")
      .eq("approved_for_publication", true)
      .order("sort_order", { ascending: true })
      .then(({ data, error }) => {
        if (!mounted || error || !data?.length) return;
        setApproved(data.map((row) => ({
          src: client.storage.from(GALLERY_BUCKET).getPublicUrl(row.storage_path).data.publicUrl,
          alt: row.alt_text, caption: row.caption || "", type: row.media_type === "video" ? "video" : "image", width: 1200, height: 900, remote: true
        })));
      });
    return () => { mounted = false; };
  }, []);

  const open = (index: number) => { setActive(index); dialog.current?.showModal(); };
  const close = () => dialog.current?.close();
  const step = useCallback((by: number) => setActive((now) => (now === null ? now : (now + by + items.length) % items.length)), [items.length]);
  const current = active === null ? null : items[active];

  return (
    <>
      <div className="gallery-head">
        <h1>Gallery</h1>
        <p className="lead">{approved.length
          ? "Photographs and videos from the Academy, the school and the Trust’s work."
        : "For now, these are illustrative pictures. They do not show the Trust’s own buildings, students or events."}</p>
      </div>
      <ul className={"gallery-grid" + (approved.length ? " is-approved" : "")}>
        {items.map((item, index) => (
          <li key={item.src}>
            <button type="button" onClick={() => open(index)} aria-label={"View larger: " + (item.caption || item.alt)}>
              {item.type === "video"
                ? <video src={item.src} muted playsInline preload="metadata" />
                : <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 760px) 100vw, 60vw" unoptimized={item.remote} preload={index === 0} />}
            </button>
            {item.caption ? <p>{item.caption}</p> : null}
          </li>
        ))}
      </ul>

      {approved.length ? null : (
        <section className="gallery-next" aria-labelledby="next-title">
          <h2 id="next-title">Our own photographs come next</h2>
          <p>Photographs of the Academy, the school and our community work will appear here once the Trust has approved them.</p>
          <div className="slots">
            <PhotoSlot label="Academy" shape="left" />
            <PhotoSlot label="Bal Sanskar school" shape="arch" />
            <PhotoSlot label="Community work" shape="right" />
          </div>
        </section>
      )}

      <dialog ref={dialog} className="lightbox" aria-label="Picture viewer" onClose={() => setActive(null)}
        onKeyDown={(event) => { if (event.key === "ArrowRight") step(1); if (event.key === "ArrowLeft") step(-1); }}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
        onPointerDown={(event) => { touchX.current = event.pointerType === "touch" ? event.clientX : null; }}
        onPointerUp={(event) => {
          if (touchX.current === null) return;
          const moved = event.clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
        }}>
        <LazyMotion features={domAnimation}>
          <div className="lightbox-stage">
            <AnimatePresence initial={false}>
              {current ? (
                <m.figure key={current.src} initial={{ opacity: 0, scale: reduced ? 1 : 0.985 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}>
                  {current.type === "video"
                    ? <video src={current.src} controls autoPlay playsInline />
                    : <Image src={current.src} alt={current.alt} width={current.width} height={current.height} sizes="96vw" unoptimized={current.remote} />}
                </m.figure>
              ) : null}
            </AnimatePresence>
          </div>
        </LazyMotion>
        <div className="lightbox-bar">
          <p aria-live="polite">{current ? `${current.caption || current.alt} (${(active ?? 0) + 1} of ${items.length})` : ""}</p>
          <button type="button" onClick={() => step(-1)} aria-label="Previous picture"><ChevronLeft aria-hidden="true" /></button>
          <button type="button" onClick={() => step(1)} aria-label="Next picture"><ChevronRight aria-hidden="true" /></button>
          <button type="button" onClick={close} aria-label="Close viewer"><X aria-hidden="true" /></button>
        </div>
      </dialog>
    </>
  );
}
