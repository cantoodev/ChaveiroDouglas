import type { BlogPostData } from "@/data/blog-posts"
import { siteConfig } from "@/lib/site"

type BlogPostJsonLdProps = {
  post: BlogPostData
}

export function BlogPostJsonLd({
  post,
}: BlogPostJsonLdProps) {
  const postUrl = `${siteConfig.url}/blog/${post.slug}`

  const wordCount = [
    post.introduction,
    ...post.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs,
      ...(section.bullets ?? []),
    ]),
    ...post.faq.flatMap((item) => [
      item.question,
      item.answer,
    ]),
  ]
    .join(" ")
    .trim()
    .split(/\s+/).length

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${postUrl}/#breadcrumb`,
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
            name: "Blog",
            item: `${siteConfig.url}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}/#article`,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": postUrl,
        },
        headline: post.title,
        description: post.metaDescription,
        articleSection: post.category,
        keywords: post.keywords.join(", "),
        wordCount,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        inLanguage: "pt-BR",
        url: postUrl,
        author: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
          logo: {
            "@type": "ImageObject",
            url: `${siteConfig.url}/logo-douglas.svg`,
          },
        },
        about: {
          "@id": `${siteConfig.url}/#local-business`,
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  )
}