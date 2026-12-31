# Project status

Updated 31 December 2026. The window design is published to production from `main`.

## Done

- Third design: windows, following the supplied reference, with glass folders in the Gallery.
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
| Chat, finder, player, folders, menu, dialog, form | 25 of 25 pass on the deployed preview |
| No JavaScript; reduced motion | All content visible |
| Slow phone simulation | Homepage headline 2.3s, picture 2.4s |

**Not checked:** a real phone, Safari or Firefox, a screen reader, or a real Supabase project. Form, gallery and admin sign-in were tested against a mocked Supabase before the second layout pass; their logic has not changed since.

## Needs the Trust

1. The three missing photographs (see `ASSET_MANIFEST.md`).
2. Supabase project details, so enquiries, gallery uploads and admin work. Until then the form prepares a text message and says so.
3. Confirmation of new wording: vision and mission, values, and the description of the emblem.
4. Confirmation of the SSC 2025 results and "10+ years" / "1,000+ students".
5. Institution addresses, official email, governing body. Update the admission year each season in `src/lib/site-content.ts` (`admissions.year`).
6. Verified donation details. Payments stay off.

## Known

- The Figma file shows the first layout, not this one.
- The glass folder component came without a licence. Confirm its terms before publishing.
- The line "Learning that feels like play, and values that stay for life" and the example chat questions are new wording to approve.
- Main address: `anushri-trust-live.vercel.app`. The older `anushri-trust-live-op-76b1.vercel.app` still works, but Vercel sends `noindex` there, so Google will not list it. When the Trust has its own domain, set `NEXT_PUBLIC_SITE_URL` in Vercel and redeploy.
- Admin reviewers see only a text description of pending uploads, not the picture. Fix this before real photographs of children are uploaded.
