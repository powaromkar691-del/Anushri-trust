import { trust, academy, school } from "@/lib/site-content";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://anushri-trust-live-op-76b1.vercel.app";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  "@id": baseUrl + "/#organization",
  name: trust.name,
  legalName: trust.name,
  foundingDate: "2025",
  description: "Anushri Charitable Trust promotes quality education, health awareness, social service and rural development, with a special focus on children and students from rural areas.",
  slogan: trust.motto,
  telephone: trust.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ganesh Nagar, Shahuwadi",
    addressLocality: "Shahuwadi",
    addressRegion: "Maharashtra",
    addressCountry: "IN"
  },
  subOrganization: [
    {
      "@type": "EducationalOrganization",
      name: academy.name,
      description: "Educational services for Standards 1–12, with SSC, CBSE, English and Semi-English medium, and competitive examination guidance."
    },
    {
      "@type": "EducationalOrganization",
      name: school.name,
      description: "Early-years education for Play Group, Nursery, Junior KG and Senior KG, for children aged 2–6."
    }
  ]
};

export default function StructuredData() {
  const safeJson = JSON.stringify(jsonLd).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />;
}
