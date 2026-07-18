import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { ServicePageTemplate } from "@/components/services/service-page-template"
import {
  getServiceBySlug,
  services,
} from "@/data/services"
import { siteConfig } from "@/lib/site"

type ServicePageProps = {
  params: Promise<{
    slug: string
  }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    return {}
  }

  const canonical = `/servicos/${service.slug}`

  return {
    title: service.metaTitle,
    description: service.metaDescription,

    alternates: {
      canonical,
    },

    openGraph: {
      type: "website",
      locale: "pt_BR",
      url: canonical,
      siteName: siteConfig.name,
      title: service.metaTitle,
      description: service.metaDescription,
    },

    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
    },
  }
}

export default async function ServicePage({
  params,
}: ServicePageProps) {
  const { slug } = await params
  const service = getServiceBySlug(slug)

  if (!service) {
    notFound()
  }

  return <ServicePageTemplate service={service} />
}