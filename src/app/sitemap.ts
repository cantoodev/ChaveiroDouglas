import type { MetadataRoute } from "next"

import { blogPosts } from "@/data/blog-posts"
import { services } from "@/data/services"
import { siteConfig } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const defaultLastModified = new Date(
    siteConfig.lastUpdated
  )

  const servicePages: MetadataRoute.Sitemap =
    services.map((service) => ({
      url: `${siteConfig.url}/servicos/${service.slug}`,
      lastModified: defaultLastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    }))

  const blogPages: MetadataRoute.Sitemap =
    blogPosts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly",
      priority: 0.7,
    }))

  return [
    {
      url: siteConfig.url,
      lastModified: defaultLastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteConfig.url}/servicos`,
      lastModified: defaultLastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/sobre`,
      lastModified: defaultLastModified,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/areas-atendidas`,
      lastModified: defaultLastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/blog`,
      lastModified: defaultLastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${siteConfig.url}/contato`,
      lastModified: defaultLastModified,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    ...servicePages,
    ...blogPages,
  ]
}