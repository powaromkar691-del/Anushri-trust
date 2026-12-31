# Design system

**Idea: shelter.** The emblem shows one figure sheltering another; the banyan shelters the courtyard. The emblem's arch frames pictures, its half-arches frame the two institutions, and its line is what animates.

Tokens live in `src/styles/tokens.css`.

## Colour: green leads

| Token | Value | Use |
|---|---|---|
| `--forest` | #173F32 | Header, openings, main bands, buttons on light |
| `--forest-deep` | #0F2C23 | Footer arch, picture viewer |
| `--sage` / `--sand` | #B9CBBE / #DDE5DA | Bal Sanskar, second halves, notices |
| `--ivory` | #F5F0E6 | Reading sections; text and buttons on green |
| `--gold` / `--gold-light` | #B69558 / #D8BE8A | The emblem's sun, the emblem diagram's lines, the smallest nested stage |
| `--charcoal`, `--ink-soft` | #232A27, #4B5650 | Body text |

Copper is no longer used.

## Type

- **Tiro Devanagari Marathi** (headings, motto) and **Mukta** (everything else). Both come from Indian type foundries and draw Latin and Devanagari together, so a Marathi version needs no new fonts.
- Fluid `clamp()` scale from `--t-hero` to `--t-small`. Nothing is smaller than 16px.
- Only Latin is preloaded. Devanagari loads when a page uses it.

## Layout: each page takes its shape from its content

| Page | Structure |
|---|---|
| Home | An arch you scroll through; the emblem as a labelled diagram; two institutions under one full-width arch; 88 arches for 88 SSC students; the courtyard through a colonnade |
| About | Large type over a panorama; vision and mission as two halves; values climbing like steps |
| Our Work | Opens as an index of the four areas |
| Academy | The twelve standards are the opening, with the picture inside the steps |
| Bal Sanskar | The emblem's child under an arch; four stages as nested arches |
| Gallery | Collage; collapses to one column |
| Contact | Two full-height halves: phone number, form |
| Support | An ivory arch standing in front of the picture |

Header: links either side of a hanging emblem (1180px and up), menu button (tablets), fixed Call / Write / Menu bar (phones). Every page ends under one wide footer arch (`--arch`).

## Components

| Component | File |
|---|---|
| Header, menu | `site-header.tsx` |
| Closing motto and footer | `site-footer.tsx` |
| Emblem, lockup, shared outlines | `brand.tsx` |
| Picture and reserved photo slot | `picture.tsx` |
| Results, one arch per student | `results.tsx` |
| Gallery and viewer | `gallery.tsx` |
| Colonnade | `colonnade.tsx` |
| Enquiry form | `contact-form.tsx` |

## Avoid

Glows, gradient text, glass panels, icon-card grids, labels above headings, decorative numbering, all-caps labels, sections that fade in as you scroll, and any fact the Trust has not supplied.
