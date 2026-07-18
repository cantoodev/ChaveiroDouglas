import type { ServicePageData } from "@/data/services"
import { siteConfig } from "@/lib/site"

type ServiceJsonLdProps = {
  service: ServicePageData
}

export function ServiceJsonLd({
  service,
}: ServiceJsonLdProps) {
  const serviceUrl = `${siteConfig.url}/servicos/${service.slug}`

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${serviceUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: siteConfig.url,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Serviços",
            item: `${siteConfig.url}/servicos`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.name,
            item: serviceUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${serviceUrl}/#service`,
        name: service.name,
        serviceType: service.name,
        description: service.metaDescription,
        url: serviceUrl,
        inLanguage: "pt-BR",
        provider: {
          "@id": `${siteConfig.url}/#local-business`,
        },
        areaServed: {
          "@type": "City",
          name: "Osasco",
          containedInPlace: {
            "@type": "State",
            name: "São Paulo",
          },
        },
        availableChannel: {
          "@type": "ServiceChannel",
          servicePhone: {
            "@type": "ContactPoint",
            telephone: siteConfig.phoneInternational,
            contactType: "customer service",
            availableLanguage: "Portuguese",
          },
        },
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