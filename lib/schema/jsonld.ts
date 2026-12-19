import { ADXVERSE, SITE_URL, getVerifiedSameAs } from "@/lib/site";
import { DIVISIONS, type Division } from "@/content/divisions";

export function organizationSchema() {
  const sameAs = getVerifiedSameAs();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ADXVERSE.organizationId,
    name: ADXVERSE.name,
    url: `${SITE_URL}/`,
    description:
      "A technology, creativity and engineering group operating through five business divisions.",
    email: ADXVERSE.contact.publicEmail,
    telephone: `+91-${ADXVERSE.contact.phoneRaw}`,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: `+91-${ADXVERSE.contact.phoneRaw}`,
        email: ADXVERSE.contact.publicEmail,
        areaServed: "IN",
        availableLanguage: ["en"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: ADXVERSE.contact.address.streetAddress,
      addressLocality: ADXVERSE.contact.address.addressLocality,
      addressRegion: ADXVERSE.contact.address.addressRegion,
      postalCode: ADXVERSE.contact.address.postalCode,
      addressCountry: ADXVERSE.contact.address.addressCountry,
    },
    areaServed: [
      { "@type": "City", name: "Kolkata" },
      { "@type": "AdministrativeArea", name: "West Bengal" },
      { "@type": "Country", name: "India" },
    ],
    subOrganization: DIVISIONS.map((division) => ({
      "@type": "Organization",
      name: division.name,
      url: `${SITE_URL}/businesses/${division.slug}`,
    })),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": ADXVERSE.websiteId,
    url: `${SITE_URL}/`,
    name: ADXVERSE.name,
    publisher: { "@id": ADXVERSE.organizationId },
    inLanguage: ADXVERSE.inLanguage,
  };
}

export function serviceSchema(division: Division) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/businesses/${division.slug}#service`,
    name: `${division.name} — ${division.shortTagline}`,
    serviceType: division.serviceType,
    url: `${SITE_URL}/businesses/${division.slug}`,
    provider: { "@id": ADXVERSE.organizationId },
    areaServed: [
      { "@type": "City", name: "Kolkata" },
      { "@type": "AdministrativeArea", name: "West Bengal" },
      { "@type": "Country", name: "India" },
    ],
    description: division.directAnswer,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}
