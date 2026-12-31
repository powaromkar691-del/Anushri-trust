# ANUSHRI CHARITABLE TRUST, SHAHUWADI

The website for Anushri Charitable Trust and its two educational institutions.

## Brand identity

- **Official name:** ANUSHRI CHARITABLE TRUST, SHAHUWADI
- **Established:** 2025
- **English motto:** SERVICE TO HUMANITY IS SERVICE TO GOD
- **Sanskrit companion motto:** मानवसेवा माधवसेवा — *Manava Seva, Madhava Seva* (a traditional expression of service to humanity as service to the Divine)
- **Location:** Ganesh Nagar, Shahuwadi, District Kolhapur, Maharashtra, India
- **Phone:** +91 9405262503

The logo is the emblem supplied by the Trust. See [ASSET_MANIFEST.md](ASSET_MANIFEST.md).

Project documents: [status](PROJECT_STATUS.md), [design system](DESIGN_SYSTEM.md), [animation map](ANIMATION_MAP.md), [assets](ASSET_MANIFEST.md), [skills audit](SKILLS_AUDIT.md).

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

- Next.js App Router, React, TypeScript
- Tailwind CSS v4 base with a bespoke stylesheet in `src/styles`
- GSAP and ScrollTrigger for scroll animation, fetched after the page is on screen (`src/lib/gsap.ts`)
- Supabase (optional until configured)
- Lucide icons

## Routes

- `/` — homepage, with a short first-visit intro
- `/about` — Trust, mission and governing body
- `/our-work` — focus areas
- `/academy` — Educational Academy
- `/school` — Bal Sanskar & Brain Development School
- `/gallery` — image/video gallery and lightbox
- `/contact` — contact details and enquiry form
- `/donate` — how to support the Trust; payments are off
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

## Pictures

Every picture is a crop of one illustrative scene supplied for the project. It does not show the Trust's buildings, students or events, and the site says so. Places for real photographs are visibly reserved.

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

GitHub Actions runs install, lint, type check and build on pushes and pull requests to `main`.

## Deployment

Vercel project `anushri-trust-live` deploys `main` to production and other branches to previews.
