import { SITE } from "@/constants";

/** Organization structured data for SEO (rendered as a JSON-LD script). */
export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    sameAs: Object.values(SITE.social),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
