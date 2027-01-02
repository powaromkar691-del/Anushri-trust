"use client";

import { useEffect, useRef, useState } from "react";
import { pictures } from "@/lib/site-content";
import { GALLERY_BUCKET, isSupabaseConfigured } from "@/lib/supabase-config";
import GlassFolder, { type ArtRecipe, type FolderFile } from "./glass-folder";
import { calm } from "./live/motion";
import PictureViewer, { type Small } from "./live/picture-viewer";
import PictureWall, { ALL } from "./live/picture-wall";
import { Pill } from "./window/pill";
import { PageTop } from "./window/vista";

/** `credit` is optional: the small line under a caption that says whose photograph it is. */
export type Item = { album: string; src: string; alt: string; caption: string; type: "image" | "video"; width: number; height: number; credit?: { text: string; href?: string }; remote?: boolean };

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

const describe = (inside: Item[]) => {
  const videos = inside.filter((item) => item.type === "video").length;
  const count = (many: number, one: string) => (many ? [`${many} ${one}${many === 1 ? "" : "s"}`] : []);
  return [...count(inside.length - videos, "picture"), ...count(videos, "video")].join(", ");
};
/* The glass shows the last four files, nearest last. This puts the second picture in front, and the cover at the back. */
const fanned = (inside: Item[]) => [...inside.slice(0, 1), ...inside.slice(1).reverse()];

/** An opened folder lifts its pictures above itself. Scrolls only if some of it would be off the screen or under the header. */
const bringIntoView = (folder: HTMLElement | null) => {
  if (!folder) return;
  const box = folder.getBoundingClientRect();
  const above = box.top - (box.width / 340) * 62 - 76;
  const below = box.bottom + 20 - window.innerHeight;
  const by = above < 0 ? above : Math.max(0, Math.min(below, above));
  if (by) window.scrollBy({ top: by, behavior: calm() ? "auto" : "smooth" });
};

/** Glass folders by album, then every picture. Approved Supabase uploads replace the illustrative set. */
export default function Gallery() {
  const [approved, setApproved] = useState<Item[]>([]);
  const [album, setAlbum] = useState(ALL);
  /* The open picture: its place in an album, or in all pictures. `folder` is the one it was picked from, if any. */
  const [viewed, setViewed] = useState<{ album: string; at: number; folder: Element | null; small: Small } | null>(null);
  const page = useRef<HTMLDivElement>(null);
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
      setAlbum(ALL);
      /* A viewer that is already open moves to the first approved picture: its old place may not exist in the new list. */
      setViewed((now) => now && { album: ALL, at: 0, folder: null, small: null });
    };
    fetchApproved().catch(() => { /* The illustrative pictures stay. */ });
    return () => { mounted = false; };
  }, []);

  /* A finger cannot hover, so on touch screens the folder in the middle of the screen leans as if a mouse were over it. */
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const near = new IntersectionObserver((entries) => entries.forEach((entry) => entry.target.toggleAttribute("data-near", entry.isIntersecting)), { rootMargin: "-46% 0px -46% 0px" });
    page.current?.querySelectorAll(".gf-root").forEach((folder) => near.observe(folder));
    return () => near.disconnect();
  }, [approved]);

  const inAlbum = (id: string) => (id === ALL ? items : items.filter((item) => item.album === id));
  const copies = (item: Item, within: Element | null) => [...within?.querySelectorAll<HTMLElement>(`[data-picture="${CSS.escape(item.src)}"]`) ?? []];
  /* The largest copy of the picture that the page has already loaded. */
  const smallOf = (item: Item): Small => {
    const loaded = copies(item, page.current).flatMap((copy) => copy.querySelector("img") ?? []).filter((img) => img.complete && img.naturalWidth).sort((a, b) => b.naturalWidth - a.naturalWidth)[0];
    return loaded ? { src: loaded.currentSrc, shape: loaded.naturalWidth / loaded.naturalHeight } : null;
  };
  const open = (id: string, item: Item, from: Element | null = null) => setViewed({ album: id, at: inAlbum(id).indexOf(item), folder: from?.closest(".gf-root") ?? null, small: smallOf(item) });
  const shelf = albums.filter((album) => !approved.length || !illustrative.some((item) => item.album === album.id)).map((album) => ({ ...album, inside: items.filter((item) => item.album === album.id) }));
  const filled = shelf.filter((album) => album.inside.length);
  /* While only one album has pictures, its folder opens the page at full size and the others wait below. */
  const first = filled.length === 1 ? filled[0] : undefined;
  const folder = ({ id, label, page: link, art, seed, inside }: (typeof shelf)[number], order = 0) => {
    const sheets = fanned(inside);
    const files: FolderFile[] = inside.length
      ? sheets.map((item) => ({ id: item.src, name: item.caption || item.alt, image: item.type === "image" ? thumb(item, id === first?.id ? 640 : 384) : undefined, meta: item.type === "video" ? "Video" : undefined }))
      : [{ name: link?.name || label, meta: "Read the page", href: link?.href }];
    return (
      <GlassFolder key={id + inside.length} label={label} files={files} appearDelay={order * 110}
        meta={describe(inside) || "Photographs to follow"} image={!art && inside.length ? thumb(inside[0], 640) : undefined} art={art} seed={seed}
        action={inside.length ? "more" : "none"} menu={[{ label: "View as large pictures", onSelect: () => open(id, inside[0]) }]}
        onOpenChange={(opened, element) => { if (opened) bringIntoView(element); }}
        onFileSelect={(_, index, sheet) => { if (sheets[index]) open(id, sheets[index], sheet); }} />
    );
  };

  return (
    <div className="gallery-page" ref={page}>
      <div className="gallery-top" data-first={first ? "" : undefined}>
        <PageTop title="Gallery" actions={<Pill label="See all pictures" href="#pictures" />} sub={approved.length
          ? "Open a folder to look inside. Photographs and videos from the Academy, the school and the Trust’s work."
          : "Open a folder to look inside. For now the pictures are illustrative, and do not show the Trust’s own buildings, students or events."} />
        {first ? <div className="folders">{folder(first)}</div> : null}
      </div>
      <div className="folders">{shelf.filter((album) => album !== first).map(folder)}</div>

      <PictureWall items={items} albums={shelf} album={album} onAlbum={setAlbum} onPick={(index, tile) => open(album, inAlbum(album)[index], tile)} />
      {viewed ? (
        <PictureViewer list={inAlbum(viewed.album)} at={viewed.at} small={viewed.small} onClose={() => setViewed(null)}
          onStep={(at) => setViewed({ ...viewed, at, small: smallOf(inAlbum(viewed.album)[at]) })}
          placeOf={(item) => copies(item, viewed.folder ?? page.current!.querySelector(".wall"))[0] ?? null} />
      ) : null}
    </div>
  );
}
