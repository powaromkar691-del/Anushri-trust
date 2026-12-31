# Design system

**Idea: shelter.** The emblem shows one figure sheltering another; the banyan shelters the courtyard. The emblem's arch frames pictures, its half-arches frame the two institutions, and its line is what animates.

Tokens live in `src/styles/tokens.css`.

## Colour

| Token | Value | Use |
|---|---|---|
| `--forest` | #173F32 | Headings, solid buttons, dark bands |
| `--gold` | #B69558 | Emblem sun, chart. Too light for text on ivory |
| `--ivory` | #F5F0E6 | Page |
| `--forest-deep` | #0F2C23 | Footer, viewer |
| `--gold-light` | #D8BE8A | Gold for text and buttons on forest |
| `--sand` | #E9DFCB | Alternate bands, form |
| `--copper` | #87492C | Phone number, exam names, motto in header, focus ring |
| `--charcoal`, `--ink-soft` | #232A27, #4B5650 | Body text |

## Type

- **Tiro Devanagari Marathi** (headings, motto) and **Mukta** (everything else). Both come from Indian type foundries and draw Latin and Devanagari together, so a Marathi version needs no new fonts.
- Fluid `clamp()` scale from `--t-hero` to `--t-small`. Nothing is smaller than 16px.
- Only Latin is preloaded. Devanagari loads when a page uses it.

## Layout

82rem maximum width, fluid gutter (`--gutter`), section rhythm (`--s-section`, `--s-block`). Buttons have 4px corners; large curves are reserved for emblem shapes: `.frame-arch`, `.frame-left`, `.frame-right`.

## Components

| Component | File |
|---|---|
| Header, menu | `site-header.tsx` |
| Closing motto and footer | `site-footer.tsx` |
| Emblem, lockup, shared outlines | `brand.tsx` |
| Picture and reserved photo slot | `picture.tsx` |
| Inner page opening | `page-intro.tsx` |
| Results bar (to scale) | `results.tsx` |
| Gallery and viewer | `gallery.tsx` |
| Enquiry form | `contact-form.tsx` |

## Avoid

Glows, gradient text, glass panels, icon-card grids, labels above headings, decorative numbering, all-caps labels, and any fact the Trust has not supplied.
