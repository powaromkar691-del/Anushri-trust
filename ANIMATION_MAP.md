# Animation map

One memorable moment, one explanation, and quiet everywhere else. Sections do **not** fade in.

**Ownership:** CSS runs load, hover and menu motion. GSAP runs scroll motion. Motion for React runs only the gallery viewer.

| Where | What happens | Trigger | Timing | Phones | Reduced motion |
|---|---|---|---|---|---|
| **Gateway** (`hero.tsx`) | The arch widens until you are inside the courtyard, where the introduction appears | Scroll, 1.4 screens, CSS sticky | Scrubbed | Ordinary stacked sections | Stacked |
| **Emblem diagram** (`focus-scene.tsx`) | Sun, child and sheltering figure draw, each with a line to its label. Labels are always visible | Scroll | Scrubbed | Draws once | Complete |
| Opening (`opening.tsx`) | Emblem draws, panel lifts | First homepage visit in a tab | About 2.6s; any input ends it | Same | Never shown |
| `[data-parallax]` | Picture drifts 3 to 6% in its frame | Scroll | Scrubbed | Half | Still |
| `[data-drift]` | Courtyard slides behind the colonnade | Scroll | Scrubbed | Yes | Still |
| Bal Sanskar emblem | Draws on load | Load | 1.4s | Same | Complete |
| Page change | Fade | Navigation | 320ms | Same | Instant |
| Hanging emblem | Shrinks to 70% | After 40px of scroll | 260ms | Not shown | Instant |
| Menu | Rises from the bottom, where the button is | Tap | 300ms | Yes | Instant |
| Links, buttons | Underline, colour, 0.975 press | Pointer | 160 to 220ms; text link 420ms | Press only | Instant |
| Gallery viewer | Crossfade | Click, arrows, swipe | 280ms | Swipe | Fade only |

No Lenis, no GSAP pinning. The page is complete without JavaScript.
