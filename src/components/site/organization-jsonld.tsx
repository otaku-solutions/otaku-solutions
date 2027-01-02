/*
 * Organization structured data (schema.org), rendered once by the site layout so every public
 * page carries it. The description is the company sentence, word for word.
 */

export const COMPANY_SENTENCE =
  "Otaku Solutions is a technology firm that educates, consults, and develops internal tools and automated workflows for businesses and organizations.";

export const ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Otaku Solutions",
  url: "https://otakusolutions.io",
  description: COMPANY_SENTENCE,
  founder: {
    "@type": "Person",
    name: "Tylan Miller",
    jobTitle: "CTAO",
    sameAs: ["https://chowderr.dev", "https://www.linkedin.com/in/tylanmiller"],
  },
};

export function OrganizationJsonLd() {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output from a constant; "<" is escaped so the script tag can't be closed early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION).replace(/</g, "\\u003c") }}
    />
  );
}
