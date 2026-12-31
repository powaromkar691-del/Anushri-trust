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

| File | Size | Used on | Focal point desktop / mobile | Alt text |
|---|---|---|---|---|
| `courtyard-wide.webp` | 2424×1364 | Home hero (over 760px), Gallery | 78% 50% / n/a | A banyan tree spreading over a tiled-roof courtyard at sunrise, with hills behind |
| `courtyard-tall.webp` | 1024×1506 | Home hero (phones) | n/a / 50% 30% | shares the hero alt text |
| `banyan-roots.webp` | 955×1257 | Home, About, Gallery | centre | The trunk and hanging roots of a banyan tree beside a verandah |
| `veranda.webp` | 1120×800 | Home, Support (60% 50%), Gallery | centre | A long verandah with a tiled roof, seen across a courtyard |
| `hills-at-dawn.webp` | 1120×800 | Our Work, Gallery | centre | Mist over wooded hills at sunrise |
| `canopy.webp` | 1530×952 | Home (decorative), About, Academy | about 32% 50% | Sunlight breaking through the branches of a banyan tree |

Crops are enlarged 1.45 to 2 times from a 1672px original. A larger original would look sharper on big monitors. The scene appears to be generated artwork, so the site calls it illustrative.

## Logo (`public/brand/`)

| File | Use |
|---|---|
| `anushri-logo.svg` / `anushri-logo-light.svg` | Full lockup for light / dark backgrounds |
| `anushri-emblem.svg` / `anushri-emblem-light.svg` | Emblem alone |
| `social-cover.jpg` (1200×630) | Link previews |
| `../favicon.svg`, `src/app/apple-icon.png` | Browser and phone icons |

The sheet is a small JPG, so vectors were derived from it. The emblem's centre lines were fitted to the original pixels (squared error 0.24% of the emblem's total). The lettering was traced. In page lockups the Sanskrit motto is outlined from Mukta Medium for sharpness. **If the designer has the original vector file, use it instead.** The earlier flame-and-book concept is kept in `docs/archive/previous-logo-concept/`.
