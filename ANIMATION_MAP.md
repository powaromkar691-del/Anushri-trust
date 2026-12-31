# Animation map

**Ownership:** CSS runs load, hover and menu motion. GSAP runs anything tied to scroll. Motion for React runs only the gallery viewer. No element is animated by two of them.

| Where | What happens | Trigger | Timing | Phones | Reduced motion |
|---|---|---|---|---|---|
| Opening (`opening.tsx`, `home.css`) | Emblem draws, sun rises, motto fades in, panel lifts | First homepage visit in a tab | about 2.6s; any tap, key, scroll or "Skip intro" ends it | Same | Never shown |
| Home hero load | Picture settles from 1.07; heading, text, buttons rise | Load | 1 to 1.8s | Same | Instant |
| **Home hero scroll** (`hero.tsx`) | Full-width picture closes into the emblem arch as the introduction takes over | Scroll, over 1.3 screens, CSS sticky | Scrubbed | Two ordinary stacked sections | Stacked sections |
| **Emblem story** (`focus-scene.tsx`) | Sun, child, then sheltering figure draw as each commitment is read | Scroll | Scrubbed | Draws once on entry | Complete emblem |
| `[data-reveal]` | Rise and fade; headings travel further than text | 88% of screen, once | 0.8 / 1.1s | 60% distance | Visible |
| `[data-arch]` | Picture uncovers upward in its frame | 78%, once | 1.3s | 0.9s | Visible |
| `[data-parallax]` | Picture drifts 3 to 4% inside its frame | Scroll | Scrubbed | Half distance | Still |
| `[data-grow]` | Results bar wipes in | 85%, once | 1.4s | Same | Visible |
| School page emblem | Draws on load | Load | 1.7s | Same | Complete |
| Page change | 320ms fade | Navigation | 320ms | Same | Instant |
| Header | Clear to solid; link underline | Scroll / hover | 260ms | Same | Instant |
| Menu | Unrolls from the top | Tap | 380ms | Phones and tablets | Instant |
| Buttons | Colour on hover, 0.975 press | Pointer | 160 to 180ms | Press only | Instant |
| Gallery viewer | Crossfade between pictures | Click, arrows, swipe | 280ms | Swipe | Fade only |

## Decisions

- **No Lenis.** Native scrolling is smoother on low-cost phones and nothing here needs it.
- **No GSAP pinning.** CSS `position: sticky` does the job and survives resizing.
- **The parallax is one flat picture** moving within its frame. It is not layered depth.
- **Visible by default.** GSAP hides only what is still below the screen, so the page is complete without JavaScript.
- **Clean-up:** `useGSAP` scopes and reverts everything on unmount; `ScrollMotion` re-runs per route.
