# ANUSHRI CHARITABLE TRUST, SHAHUWADI

A premium, photography-led institutional website for Anushri Charitable Trust and its two educational institutions.

## Brand identity

- **Official name:** ANUSHRI CHARITABLE TRUST, SHAHUWADI
- **Established:** 2025
- **English motto:** SERVICE TO HUMANITY IS SERVICE TO GOD
- **Sanskrit companion motto:** मानवसेवा माधवसेवा — *Manava Seva, Madhava Seva* (a traditional expression of service to humanity as service to the Divine)
- **Location:** Ganesh Nagar, Shahuwadi, District Kolhapur, Maharashtra, India
- **Phone:** +91 9405262503

The custom logo combines a traditional arch (shelter and continuity), an open book (education) and a flame (knowledge and service). The SVG files in `public/brand` are editable vector artwork. This is a proposed concept awaiting Trust approval, not a previously supplied official logo.

## Institutions

1. **ANUSHRI EDUCATIONAL ACADEMY, MALKAPUR**
   - Standards 1–12; SSC, CBSE, English and Semi-English medium.
   - Guidance for JEE, NEET, CET, NDA, NMMS and scholarship examinations.
   - 10+ years of teaching experience; 1,000+ students guided.
   - SSC 2025: 100% result; 22 Distinction, 41 First Class and 25 Second Class.

2. **ANUSHRI BAL SANSKAR & BRAIN DEVELOPMENT SCHOOL, SHAHUWADI**
   - Play Group, Nursery, Junior KG and Senior KG.
   - Age group 2–6 years.
   - Activity-based and play-led learning, brain development, values and personality development.

## Tech stack

- Next.js App Router, React and TypeScript
- Tailwind CSS v4 plus a bespoke editorial CSS design system
- Motion for React for interactions, in-view reveals and scroll-linked parallax
- GSAP for the intro sequence
- React Three Fiber + Three.js for a small brand-specific 3D open-book/flame crest
- Supabase PostgreSQL, Auth and Storage-ready integration
- Lucide React icons

Selected component ecosystems (React Bits, Magic UI, Aceternity UI, Motion Primitives, Cult UI and shadcn/ui) are documented in `docs/component-system.md`. The repo owns locally customised patterns rather than loading six overlapping component frameworks.

## Routes

- `/` — cinematic intro and homepage
- `/about` — Trust, mission and governing body
- `/our-work` — focus areas
- `/academy` — Educational Academy
- `/school` — Bal Sanskar & Brain Development School
- `/gallery` — image/video gallery and lightbox
- `/contact` — contact details and enquiry form
- `/donate` — UPI/card setup preview, not live payment collection
- `/admin` — Supabase-authenticated media upload/review console

## Run locally

Requires Node.js 20.9+ (Node 22 recommended).

1. Run `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Run `npm run dev`.
4. Open http://localhost:3000.

## Supabase setup

1. Create a Supabase project.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` to `.env.local`.
3. Run `supabase/schema.sql` in the SQL editor.
4. Create two Storage buckets:
   - `trust-gallery-pending` — private
   - `trust-gallery-public` — public, approved media only
5. Run `supabase/storage-policies.sql`.
6. Create the first Auth user, then insert its user UUID into `public.admin_profiles` with role `super_admin`.
7. Never expose the service-role key in browser code.

The admin route `/admin` supports authorised sign-in and private gallery uploads, a pending review queue, and approval/rejection. Test every Storage and RLS policy before using real photographs. Uploads are not public until reviewed and approved.

## Demo photography and authenticity

Current photo backgrounds use real Unsplash image CDN photographs as illustrative stock photography. They do not depict verified Anushri students, staff, facilities, trustees or Trust events. The interface labels these images as illustrative. Replace them with the Trust's original, permission-cleared photographs and videos before launch.

No invented trustees, student testimonials, programme counts, awards, Academy/School addresses or social-media URLs are included. Only the President and Secretary names supplied by the Trust are shown.

## Donations

The `/donate` page shows UPI and card options as setup-pending. Live payment collection is intentionally disabled until the Trust supplies verified bank details, required registration documents and payment-gateway onboarding. Do not claim 80G/12A tax benefits until the relevant approvals are verified.

## SEO

Page metadata, canonical routes, robots.txt, sitemap.xml, structured data and Open Graph artwork are included. Set `NEXT_PUBLIC_SITE_URL` to the real canonical domain before launch. Add verified Google Business Profile details, Search Console ownership, official social accounts, email and institution addresses as they become available.

## Items still required from the Trust

- Official logo approval / supplied logo
- Complete governing body and approved portraits
- Original institution and activity photos/videos
- Full Academy and School addresses and contact information
- Official email and verified social-media URLs
- Supabase project credentials and admin user
- Donation documents, bank details and payment-gateway onboarding
- Domain name and publication permissions

## Quality checks

GitHub Actions is configured to run `npm install`, `npm run lint`, `npm run typecheck` and `npm run build` on pushes and pull requests. Confirm the latest workflow result before production release. The first initial run surfaced lint failures; internal navigation and effect lifecycle fixes were subsequently committed, and the latest commit still requires an updated CI result.

## Deployment status

Source is committed to the `main` branch. Vercel Git project creation was attempted, but Vercel reported that its GitHub integration must first be installed for this repository. No production deployment is claimed. Connect the GitHub integration in Vercel, then link this repo to create automatic preview/production deployments.

