"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { pictures } from "@/lib/site-content";
import { GALLERY_BUCKET, isSupabaseConfigured } from "@/lib/supabase-config";
import GlassFolder, { type ArtRecipe, type FolderFile } from "./glass-folder";
import { PageTop } from "./window/vista";

type Item = { album: string; src: string; alt: string; caption: string; type: "image" | "video"; width: number; height: number; remote?: boolean };

const illustrative: Item[] = [
  { ...pictures.wide, album: "courtyard", caption: "The courtyard at sunrise", type: "image" },
  { ...pictures.noon, album: "courtyard", caption: "The courtyard by day", type: "image" },
  { ...pictures.dusk, album: "courtyard", caption: "The courtyard at dusk", type: "image" },
  { ...pictures.roots, album: "courtyard", caption: "Banyan roots", type: "image" },
  { ...pictures.veranda, album: "courtyard", caption: "The verandah", type: "image" },
  { ...pictures.hills, album: "courtyard", caption: "Hills at dawn", type: "image" }
];

const leaf: ArtRecipe = { style: "marble", colors: ["#0f2c23", "#1d6a4f", "#8fb39f", "#173f32", "#b69558", "#ecdcae"], scale: 0.7, warp: 3.2, angle: 0.6, gloss: 0.4, veins: 0.3 };
const morning: ArtRecipe = { style: "streak", colors: ["#f5f0e6", "#e4c98f", "#b69558", "#dde5da", "#8fb39f", "#ffffff"], scale: 0.7, warp: 1.5, angle: 0.4, gloss: 0.25, veins: 0 };

/* Ids match gallery_assets.institution, so approved uploads land in the right folder. */
const albums: { id: string; label: string; page?: { name: string; href: string }; art?: ArtRecipe; seed?: number }[] = [
  { id: "courtyard", label: "The courtyard" },
  { id: "academy", label: "Academy", page: { name: "About the Academy", href: "/academy" }, art: leaf, seed: 4 },
  { id: "school", label: "Bal Sanskar", page: { name: "About the school", href: "/school" }, art: morning, seed: 9 },
  { id: "trust", label: "Community work", page: { name: "About our work", href: "/our-work" }, art: leaf, seed: 21 }
];
/* 384 suits the sheets inside a folder, 640 its cover. Both must be widths that next/image serves. */
const thumb = (item: Item, width: 384 | 640 = 384) => (item.remote ? item.src : `/_next/image?url=${encodeURIComponent(item.src)}&w=${width}&q=75`);

/** Glass folders by album, then every picture. Approved Supabase uploads replace the illustrative set. */
export default function Gallery() {
  const [approved, setApproved] = useState<Item[]>([]);
  const [active, setActive] = useState<number | null>(null);
  /* The picture just left, kept while it fades out. A video goes at once, so its sound stops. */
  const [leaving, setLeaving] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const items = approved.length ? approved : illustrative;

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let mounted = true;
    const fetchApproved = async () => {
      const client = (await import("@/lib/supabase")).supabase!;
      const { data, error } = await client.from("gallery_assets")
        .select("storage_path, alt_text, caption, media_type, institution")
        .eq("approved_for_publication", true)
        .order("sort_order", { ascending: true });
      if (!mounted || error || !data?.length) return;
      setApproved(data.map((row) => ({
        src: client.storage.from(GALLERY_BUCKET).getPublicUrl(row.storage_path).data.publicUrl,
        album: row.institution, alt: row.alt_text, caption: row.caption || "", type: row.media_type === "video" ? "video" : "image", width: 1200, height: 900, remote: true
      })));
      /* A viewer that is already open moves to the first approved picture: its old place may not exist in the new list. */
      setActive((now) => (now === null ? now : 0));
    };
    fetchApproved().catch(() => { /* The illustrative pictures stay. */ });
    return () => { mounted = false; };
  }, []);

  const open = (index: number) => { setLeaving(null); setActive(index); dialog.current?.showModal(); };
  const close = () => dialog.current?.close();
  const show = (index: number | null) => { setLeaving(active !== null && items[active]?.type === "image" ? active : null); setActive(index); };
  const step = (by: number) => { if (active !== null && items.length > 1) show((active + by + items.length) % items.length); };
  const current = active === null ? null : items[active];

  return (
    <div className="gallery-page">
      <PageTop title="Gallery" sub={approved.length
        ? "Open a folder to look inside. Photographs and videos from the Academy, the school and the Trust’s work."
        : "Open a folder to look inside. For now the pictures are illustrative, and do not show the Trust’s own buildings, students or events."} />
      <div className="folders">
        {albums.filter((album) => album.id !== "courtyard" || !approved.length).map((album, order) => {
          const inside = items.filter((item) => item.album === album.id);
          const files: FolderFile[] = inside.length
            ? inside.map((item) => ({ name: item.caption || item.alt, image: item.type === "image" ? thumb(item) : undefined, meta: item.type === "video" ? "Video" : undefined }))
            : [{ name: album.page?.name || album.label, meta: "Read the page", href: album.page?.href }];
          return (
            <GlassFolder key={album.id + inside.length} label={album.label} files={files} width={300} appearDelay={order * 90}
              meta={inside.length ? undefined : "Photographs to follow"} image={album.id === "courtyard" ? thumb(illustrative[0], 640) : undefined} art={album.art} seed={album.seed}
              action={inside.length ? "more" : "none"} menu={[{ label: "View as large pictures", onSelect: () => open(items.indexOf(inside[0])) }]}
              onFileSelect={(_, index) => { if (inside[index]) open(items.indexOf(inside[index])); }} />
          );
        })}
      </div>

      <h2 className="cnl-h2 all-title">All pictures</h2>
      <ul className="gallery-grid">
        {items.map((item, index) => (
          <li key={item.src}>
            <button type="button" onClick={() => open(index)} aria-label={"View larger: " + (item.caption || item.alt)}>
              {item.type === "video"
                ? <video src={item.src} muted playsInline preload="metadata" />
                : <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 760px) 100vw, 33vw" unoptimized={item.remote} />}
            </button>
            {item.caption ? <p>{item.caption}</p> : null}
          </li>
        ))}
      </ul>

      <dialog ref={dialog} className="lightbox" aria-label="Picture viewer" onClose={() => show(null)}
        onKeyDown={(event) => { if (event.key === "ArrowRight") step(1); if (event.key === "ArrowLeft") step(-1); }}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
        onPointerDown={(event) => { touchX.current = event.pointerType === "touch" ? event.clientX : null; }}
        onPointerUp={(event) => {
          if (touchX.current === null) return;
          const moved = event.clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
        }}>
        <div className="lightbox-stage">
          {[leaving, active].map((index, layer) => {
            const item = index === null || (layer === 0 && index === active) ? undefined : items[index];
            if (!item) return null;
            const gone = layer === 0;
            return (
              <figure key={item.src} className={gone ? "is-leaving" : undefined} aria-hidden={gone || undefined} onAnimationEnd={gone ? () => setLeaving(null) : undefined}>
                {item.type === "video"
                  ? <video src={item.src} controls autoPlay playsInline />
                  : <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="96vw" unoptimized={item.remote} />}
              </figure>
            );
          })}
        </div>
        <div className="lightbox-bar">
          <p aria-live="polite">{current ? `${current.caption || current.alt} (${(active ?? 0) + 1} of ${items.length})` : ""}</p>
          <button type="button" onClick={() => step(-1)} aria-label="Previous picture"><ChevronLeft aria-hidden="true" /></button>
          <button type="button" onClick={() => step(1)} aria-label="Next picture"><ChevronRight aria-hidden="true" /></button>
          <button type="button" onClick={close} aria-label="Close viewer"><X aria-hidden="true" /></button>
        </div>
      </dialog>
    </div>
  );
}
