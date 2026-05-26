import { BUSINESS } from "@/lib/constants";
import { SERVICES } from "@/lib/services";

export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: BUSINESS.website,
    telephone: BUSINESS.phones.main.raw,
    email: BUSINESS.email,
    foundingDate: String(BUSINESS.founded),
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.locations.primary.address,
      addressLocality: BUSINESS.locations.primary.city,
      addressRegion: BUSINESS.locations.primary.state,
      postalCode: BUSINESS.locations.primary.zip,
      addressCountry: "US",
    },
    openingHours: BUSINESS.hours.schemaHours,
    areaServed: BUSINESS.serviceAreas.map((city) => ({
      "@type": "City",
      name: city,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Commercial Roofing Services",
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: s.title,
          description: s.description,
          url: `${BUSINESS.website}/services/${s.slug}`,
        },
      })),
    },
    sameAs: [BUSINESS.social.facebook],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
