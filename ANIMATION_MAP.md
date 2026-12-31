# Animation map

CSS runs load motion. GSAP runs scroll motion, the hero chat and the finder. Motion for React runs the picture viewer.

| Where | What happens | Trigger | Reduced motion |
|---|---|---|---|
| Page opening | Headline lines rise from a mask, the window lifts in | Load | Still |
| Main window | Opens from framed to full width; picture and cards drift with the mouse | Scroll, mouse | Still |
| Hero chat | Question, typing dots that become the answer, follow-up. Pauses on hover, keyboard focus or off screen | Automatic | Finished state |
| Examination names | Endless row, pauses on hover | Automatic | Static row |
| Headings | Words brighten as they arrive | Scroll | Full colour |
| Finder | Pinned four steps on screens 1024px and wider; the card changes height | Scroll or click | Click only |
| Story player | Waveform and words follow the voice. Sound is off until asked for | First view | Does not start by itself |
| Counters | Count up | First view | Final value |
| Beliefs | Move on every 7 seconds; pause on hover or focus | Automatic | Click only |
| Other windows | Open from a smaller frame | Scroll | Still |
| Giant name | Rises | Scroll | Still |
| Glass folders | Lean, lift and fan their files | Hover, click | Instant |

Content waiting to appear stays reachable by keyboard, and anything scrolled past quickly is always revealed.
