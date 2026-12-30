# Launch checklist

## Trust verification
- Confirm the official Trust name, registration wording and spelling.
- Obtain all governing-body names, titles and approved portraits.
- Confirm the Academy's full address and distinct contact details.
- Confirm the School's full address and distinct contact details.
- Confirm the official logo or approve the proposed SVG concept.
- Verify each result / achievement statement before launch.

## Real content and image permissions
- Replace Unsplash demo imagery with original Trust photographs and videos.
- Obtain written parent/guardian and institutional permissions for identifiable children.
- Remove EXIF geolocation and unnecessary personal metadata.
- Add meaningful alt text and neutral captions.
- Confirm rights for every non-Trust image used in the final website.

## Supabase
- Create project and set publishable key / project URL.
- Run schema.sql.
- Create private trust-gallery-pending bucket.
- Create public trust-gallery-public bucket.
- Run storage-policies.sql.
- Create administrator in Supabase Auth.
- Insert that user's UUID into admin_profiles as super_admin using the SQL editor.
- Test upload, review, approve/publish, reject and public display flows.
- Test Row Level Security with anonymous and authenticated sessions.

## Donations
- Obtain Trust deed / registration documents and PAN / bank information as required by the selected payment gateway.
- Complete merchant onboarding.
- Confirm legal name and bank-account beneficiary exactly.
- Confirm whether any tax benefit may lawfully be advertised and obtain proof before using 80G language.
- Add server-side order creation, signature verification and webhook verification.
- Test success, pending, failure, refund and duplicate webhook cases.
- Do not enable live collection until verified.

## SEO and domain
- Set NEXT_PUBLIC_SITE_URL to the actual canonical domain.
- Verify ownership in Google Search Console.
- Submit sitemap.xml.
- Create / verify official Google Business Profiles where eligible.
- Add the exact institution addresses, contact details and hours after confirmation.
- Add official social links.
- Test metadata, canonical URLs, robots, structured data and mobile rendering.

## Quality assurance
- Run npm install.
- Run npm run lint.
- Run npm run typecheck.
- Run npm run build.
- Test 360px mobile, tablet and desktop layouts.
- Test keyboard navigation, visible focus, reduced motion and screen-reader labels.
- Test intro Skip and Enter behaviour.
- Check gallery, contact, navigation and all page routes.
- Test Core Web Vitals using field data after launch.
