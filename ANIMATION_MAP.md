# Animation map

CSS runs load motion. It also runs the picture viewer and the story text. GSAP runs scroll motion, the hero chat and the finder. It is fetched after the page is on screen, and not at all with reduced motion, so start it with `withMotion` from `src/lib/gsap.ts` and never import it directly.

The headline and the main window move in but do not fade in. Starting them transparent delays the largest paint.

| Where | What happens | Trigger | Reduced motion |
|---|---|---|---|
| Page opening | Headline lines rise from a mask, the window lifts in | Load | Still |
| Main window | Opens from framed to full width; picture and cards drift with the mouse | Scroll, mouse | Still |
| Hero chat | The first conversation is there from the start. Then: question, typing dots that become the answer, follow-up. Pauses on hover, keyboard focus or off screen | Automatic | Finished state |
| Examination names | Endless row, pauses on hover | Automatic | Static row |
| Two places to learn | The card turns a few degrees to face the mouse and its rim is lit there; on touch it presses in. CSS, with the mouse position from `tilt-card.tsx` | Mouse, touch | Still |
| Headings | Words brighten as they arrive | Scroll | Full colour |
| Finder | Pinned four steps on screens 1024px and wider; the card changes height | Scroll or click | Click only |
| Story player | Waveform and words follow the voice. Sound is off until asked for | First view | Does not start by itself |
| Counters | Count up | First view | Final value |
| Beliefs | Move on every 7 seconds; pause on hover, focus or off screen | Automatic | Click only |
| Our Work cards | Each picture card arrives tilted and lands flat while the ones below tip back, shrink and darken | Scroll; not on screens under 500px high | Plain list |
| Learning path, Academy and school | One line draws itself around a window for each stage, and each window lights up as the line passes | Scroll | Drawn and lit |
| What we do, and where | Five panels wait open by the same amount, the first opens on arrival, then the one pointed at, focused or tapped. CSS only, from five registered numbers in `live-home.css` | First view, mouse, tap, keys | First one open, others open at once |
| Other windows | Open from a smaller frame | Scroll | Still |
| Giant name | Rises | Scroll | Still |
| Glass folders | Lean, lift and fan their files | Hover, click | Instant |
| Ribbon cutting, `/inauguration` only | The cursor is a pair of scissors; the cut ribbon falls, confetti and petals fly, the curtain opens on the homepage. Web Animations, canvas and timers, no CSS motion | Click, tap, Enter or Space | Plays in full, on purpose: the page is opened only for the ceremony |

Content waiting to appear stays reachable by keyboard, and anything scrolled past quickly is always revealed.
