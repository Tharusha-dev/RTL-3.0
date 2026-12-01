import { SOCIALS } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// schema.org data for search engines: the organiser and the site.
// An Event block can be added once the summit date and venue are announced (Google requires a startDate).
export default function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organizer`,
        name: "IEEE Student Branch, University of Sri Jayewardenepura",
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        parentOrganization: { "@type": "CollegeOrUniversity", name: "University of Sri Jayewardenepura" },
        sameAs: SOCIALS.filter((x) => x.icon !== "i-wa").map((x) => x.href),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#organizer` },
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
