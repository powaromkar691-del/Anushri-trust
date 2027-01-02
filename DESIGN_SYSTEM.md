# Design system

**Idea: windows.** Every section opens onto the same courtyard at a different hour: sunrise, noon, dusk, night. Calm white and dark cards float inside. The structure follows the "Cairn" landing page the owner supplied (see THIRD_PARTY.md), with the Trust's own content, colours and logo.

## Files

- `src/styles/kit.css`: the adapted kit. `src/styles/site.css`: our additions. `tokens.css`: shared values.
- `src/components/window/`: header, windows, buttons, dialog, hero chat, finder, story player, counters, beliefs, night window, footer.
- `src/components/live/` and `src/styles/live-pages.css`: the card pile on Our Work and the learning path on the Academy and school pages.
- `src/components/live/` and `src/styles/live-home.css`: the two places to learn and the row of five panels on the homepage.
- `src/components/glass-folder.tsx`: supplied folder component, used in the Gallery.

## Colour

| Use | Value |
|---|---|
| Page | #F7F7F5 |
| Text and main buttons | #111211 |
| Brand green: logo, giant name, results | #173F32 |
| Links, switches, progress | #1D6A4F |
| Accent dots and step numbers | #8F6A22 |
| Dark cards | #0B0B0C |

## Type

Newsreader for headings, Inter for everything else, JetBrains Mono for the badge, clock and counters, Tiro Devanagari Marathi for the motto. Text and touch targets are larger than in the reference.

## Replaced from the reference

| Reference | Here |
|---|---|
| AI support chat | Example questions families ask, answered with supplied facts |
| Live call counter | The time in Shahuwadi |
| Customer logos | Examination names |
| Build, test and deploy an agent | Find the right place for your child, ending in a real enquiry |
| "Run 500 calls" | Count the 88 SSC 2025 students |
| Recorded support call | The Trust's story, read along or aloud |
| Customer quotes | Belief, vision and mission |
| Email capture | A question that opens as a text message |

Never add testimonials, numbers, offices or partners the Trust has not supplied.
