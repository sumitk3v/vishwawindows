/**
 * Shared schema.org graph. The business and website nodes are emitted once per
 * page from the root route; page schemas point to them by @id.
 */
import {
  business,
  businessPostalAddress,
  businessSameAs,
  serviceCategories,
} from "@/config/business";

export const businessId = `${business.siteUrl}/#business`;
export const websiteId = `${business.siteUrl}/#website`;
export const businessRef = { "@id": businessId };

const services = serviceCategories
  .flatMap((c) => [...c.items])
  .filter((s, i, all) => all.findIndex((x) => x.path === s.path) === i);

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "HomeAndConstructionBusiness",
      "@id": businessId,
      name: business.name,
      alternateName: business.alternateNames,
      description:
        "Aluminium and window workshop at IIT Market, Powai, Mumbai. Window and sliding door repair, new aluminium, Domal, uPVC and soundproof windows, mosquito nets, pigeon nets, invisible grills and partitions.",
      url: `${business.siteUrl}/`,
      logo: `${business.siteUrl}${business.logoPath}`,
      image: `${business.siteUrl}/og-image.jpg`,
      telephone: business.phoneE164,
      priceRange: "₹₹",
      founder: { "@type": "Person", name: business.founder },
      address: businessPostalAddress,
      hasMap: business.googleBusinessProfileUrl,
      sameAs: businessSameAs,
      areaServed: business.serviceAreas.map((a) => ({ "@type": "Place", name: `${a}, Mumbai` })),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: business.phoneE164,
        url: `https://wa.me/${business.whatsappNumber}`,
      },
      knowsAbout: services.map((s) => s.name),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Window services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, url: `${business.siteUrl}${s.path}` },
        })),
      },
      ...(business.hours ? { openingHours: business.hours } : {}),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: business.name,
      alternateName: business.alternateNames,
      url: `${business.siteUrl}/`,
      inLanguage: "en-IN",
      publisher: businessRef,
    },
  ],
};

/** WebPage node that marks the answer block as the quotable part of the page. */
export function webPageSchema(url: string, name: string, description: string) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@id": websiteId },
      about: businessRef,
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["#quick-answer"] },
    }),
  };
}
