# Project status

Updated 31 December 2026. Branch `feat/premium-redesign`; `main` is unchanged.

## Done

- All eight public routes redesigned, plus the 404 page. `/admin` restyled with its behaviour unchanged.
- Supplied logo in use everywhere, including icons and link previews.
- Sitemap and robots no longer point to `anushri-trust.example`.
- Removed: Three.js and React Three Fiber, all Unsplash images, visitor-facing developer notes.
- `package-lock.json` added.

## Checked on the production build

| Check | Result |
|---|---|
| Lint, types, build | Pass; one lint warning, an `<img>` in admin |
| 8 routes × 10 screen sizes: overflow, clipping, overlap, header, images, console | Clean |
| axe WCAG 2.2 AA at 390px and 1440px | No violations. Text over the hero picture was judged by eye |
| Intro, menu, viewer, form, resize mid-scene, repeat navigation | 21 of 21 pass |
| No JavaScript; reduced motion | All content visible |
| Slow phone simulation | Home headline 2.9s, About picture 1.4s, no layout shift |

**Not checked:** a real phone, Safari or Firefox, a screen reader, or a real Supabase project. Form, gallery and admin sign-in were tested against a mocked Supabase.

## Needs the Trust

1. The three missing photographs (see `ASSET_MANIFEST.md`).
2. Supabase project details, so enquiries, gallery uploads and admin work. Until then the form prepares a text message and says so.
3. Confirmation of new wording: vision and mission, values, and the description of the emblem.
4. Confirmation of the SSC 2025 results and "10+ years" / "1,000+ students".
5. Institution addresses, official email, social links, governing body.
6. Verified donation details. Payments stay off.

## Known

- `anushri-trust-live-op-76b1.vercel.app` sends `X-Robots-Tag: noindex`, so Google will not list it. `anushri-trust-live.vercel.app` does not. The canonical address is still the first, as the brief requires. Set `NEXT_PUBLIC_SITE_URL` to the final address to change it everywhere.
- Admin reviewers see only a text description of pending uploads, not the picture. Fix this before real photographs of children are uploaded.
