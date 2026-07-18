import { siteConfig } from "@/lib/site"

const daysOfWeek = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
]

export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        alternateName: siteConfig.shortName,
        description: siteConfig.description,
        inLanguage: "pt-BR",
        publisher: {
          "@id": `${siteConfig.url}/#local-business`,
        },
      },

      {
        "@type": "Locksmith",
        "@id": `${siteConfig.url}/#local-business`,

        name: siteConfig.name,
        alternateName: siteConfig.shortName,

        url: siteConfig.url,

        logo: `${siteConfig.url}/logo-douglas.svg`,
        image: `${siteConfig.url}/logo-douglas.svg`,

        description: siteConfig.description,

        telephone: siteConfig.phoneInternational,

        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.streetAddress,
          addressLocality: siteConfig.address.addressLocality,
          addressRegion: siteConfig.address.addressRegion,
          postalCode: siteConfig.address.postalCode,
          addressCountry: siteConfig.address.addressCountry,
        },

        areaServed: siteConfig.serviceAreas.map((area) => ({
          "@type": area === "Osasco" ? "City" : "Place",
          name: area === "Osasco" ? "Osasco, São Paulo" : `${area}, Osasco`,
        })),

        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: daysOfWeek,
          opens: "00:00",
          closes: "23:59",
        },

        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Serviços de chaveiro",
          itemListElement: siteConfig.services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
              areaServed: {
                "@type": "City",
                name: "Osasco",
              },
              provider: {
                "@id": `${siteConfig.url}/#local-business`,
              },
            },
          })),
        },

        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.phoneInternational,
          contactType: "customer service",
          areaServed: "BR",
          availableLanguage: ["Portuguese"],
        },

        sameAs: [siteConfig.links.google],
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  )
}