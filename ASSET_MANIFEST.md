# Asset manifest

Originals live in `O:\anushri trust\` and were not modified.

## Supplied files

| Original | What it is | Used? |
|---|---|---|
| `image_dc712989.jpg` (864×1152) | Logo sheet: emblem, two lockups, black version, app icon | Yes, source of every logo file |
| `Golden Banyan Courtyard at Sunrise-1.png` (1672×941) | Illustrative scene: banyan, courtyard, tiled verandah, hills | Yes, source of every picture |
| `Anushri Charitable Trust_ A Brighter Future-3.png` | Website mockup with "Add Trust Photos Here" placeholders | Reference only |
| `Anushri Charitable Trust_ Empowering Lives-2.png` | Website mockup with "Your Photos Here" placeholders | Reference only. Its small child and building pictures are part of the mockup, not photographs of the Trust |

## Not found

Searched all of `O:` plus Downloads, Pictures, Desktop and Documents (images modified since 15 Dec 2026). These are **missing**, and their places are visibly reserved:

| Missing photograph | Reserved at |
|---|---|
| Classroom / teacher | `/academy`, "How students are taught" |
| Student learning | `/gallery`, Academy slot |
| Preschool / community | `/school`, "Good sanskar, from the start"; `/gallery`, two slots |

To fill a slot: add the file to `public/images/approved/`, add an entry to `pictures` in `src/lib/site-content.ts`, and replace `<PhotoSlot …>` with `<Picture name="…" …>`.

## Pictures (`public/images/approved/`), all crops of the courtyard scene

| File | Size | Used on |
|---|---|---|
| `courtyard-wide.webp` | 2424×1364 | Home gateway and colonnade, About, Support, Gallery |
| `banyan-roots.webp` | 955×1257 | About, Gallery |
| `veranda.webp` | 1120×800 | Gallery |
| `hills-at-dawn.webp` | 1120×800 | Our Work, Gallery |
| `canopy.webp` | 1530×952 | Home |
| `hour-noon.webp`, `hour-dusk.webp`, `hour-night.webp` | 1700, 1900 and 2300 wide | The same scene recoloured for noon, dusk and night (stars drawn in). Windows across the site |

Resized copies are cached for 31 days, so give a replacement picture a new file name. Widths stop at 1920 (`next.config.ts`) because the original is 1672px wide; raise that if a larger original arrives.

Alt text is kept beside each picture in `src/lib/site-content.ts`; focal points are set where each picture is used.

Crops are enlarged 1.45 to 2 times from a 1672px original. A larger original would look sharper on big monitors. The scene appears to be generated artwork, so the site calls it illustrative.

## Logo (`public/brand/`)

| File | Use |
|---|---|
| `anushri-logo.svg` / `anushri-logo-light.svg` | Full lockup for light / dark backgrounds |
| `anushri-emblem.svg` / `anushri-emblem-light.svg` | Emblem alone |
| `social-cover.jpg` (1200×630) | Link previews |
| `../favicon.svg`, `../favicon.ico`, `src/app/apple-icon.png` | Browser, search result and phone icons. The `.ico` is made from the SVG |

The sheet is a small JPG, so vectors were derived from it. The emblem's centre lines were fitted to the original pixels (squared error 0.24% of the emblem's total). The lettering was traced. In page lockups the Sanskrit motto is outlined from Mukta Medium for sharpness. **If the designer has the original vector file, use it instead.** The earlier flame-and-book concept is kept in `docs/archive/previous-logo-concept/`.

## Font file (`src/fonts/`)

`tiro-devanagari-marathi-subset.woff2` (23 KB) holds the letters used in our own Marathi and Sanskrit text, with all their joined forms. If new text needs another letter, the browser fetches the full 62 KB face, which is still in the build, by itself, so nothing breaks. Remake the subset when that happens often.
