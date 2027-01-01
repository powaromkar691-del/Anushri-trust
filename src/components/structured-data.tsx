import { trust, academy, school } from "@/lib/site-content";
import { siteUrl } from "@/lib/site";

const trustId = siteUrl + "/#organization";
const academyId = siteUrl + "/academy#organization";
const schoolId = siteUrl + "/school#organization";
const parent = { "@type": "NGO", "@id": trustId, name: trust.displayName, url: siteUrl };

/**
 * What search engines are told, page by page. Each page describes only what it shows.
 * Missing because the Trust has not supplied them: street addresses for the two institutions,
 * the district of Malkapur, PIN codes, opening hours and email.
 */
const pages = {
  home: [
    { "@type": "WebSite", "@id": siteUrl + "/#website", name: trust.displayName, url: siteUrl, inLanguage: "en-IN", publisher: { "@id": trustId } },
    {
      "@type": "NGO",
      "@id": trustId,
      name: trust.displayName,
      legalName: trust.name,
      foundingDate: trust.year,
      description: "Anushri Charitable Trust promotes quality education, health awareness, social service and rural development, with a special focus on children and students from rural areas.",
      slogan: trust.motto,
      url: siteUrl,
      logo: siteUrl + "/apple-icon.png",
      telephone: trust.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ganesh Nagar",
        addressLocality: "Shahuwadi, District Kolhapur",
        addressRegion: "Maharashtra",
        addressCountry: "IN"
      },
      subOrganization: [
        { "@type": "EducationalOrganization", "@id": academyId, name: academy.displayName, url: siteUrl + "/academy" },
        { "@type": "Preschool", "@id": schoolId, name: school.displayName, alternateName: "बालसंस्कार व ब्रेन डेव्हलपमेंट स्कूल", url: siteUrl + "/school" }
      ]
    }
  ],
  academy: [{
    "@type": "EducationalOrganization",
    "@id": academyId,
    name: academy.displayName,
    description: "Educational services for Standards 1–12, with SSC, CBSE, Marathi, English and Semi-English medium, and competitive examination guidance.",
    url: siteUrl + "/academy",
    telephone: trust.phone,
    address: { "@type": "PostalAddress", addressLocality: academy.place, addressCountry: "IN" },
    parentOrganization: parent,
    sameAs: [academy.links.instagram, academy.links.youtube, academy.links.information]
  }],
  school: [{
    "@type": "Preschool",
    "@id": schoolId,
    name: school.displayName,
    description: "Early-years education for Play Group, Nursery, Junior KG and Senior KG, for children aged 2–6.",
    url: siteUrl + "/school",
    telephone: trust.phone,
    address: { "@type": "PostalAddress", addressLocality: school.place, addressRegion: "Maharashtra", addressCountry: "IN" },
    parentOrganization: parent
  }]
};

export default function StructuredData({ page }: { page: keyof typeof pages }) {
  const safeJson = JSON.stringify({ "@context": "https://schema.org", "@graph": pages[page] }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJson }} />;
}
