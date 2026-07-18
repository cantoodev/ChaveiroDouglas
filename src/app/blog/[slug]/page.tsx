import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Clock3,
  MessageCircle,
} from "lucide-react"

import { BlogIcon } from "@/components/blog/blog-icon"
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { BlogPostJsonLd } from "@/components/seo/blog-post-json-ld"
import { FinalCtaSection } from "@/components/sections/final-cta-section"
import { ServiceIcon } from "@/components/services/service-icon"
import { MobileContactBar } from "@/components/shared/mobile-contact-bar"
import { ScrollReveal } from "@/components/shared/scroll-reveal"
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/shared/scroll-stagger"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import {
  blogPosts,
  formatBlogDate,
  getBlogPostBySlug,
} from "@/data/blog-posts"
import {
  getServiceBySlug,
  type ServicePageData,
} from "@/data/services"
import { getWhatsAppUrl, siteConfig } from "@/lib/site"

type BlogPostPageProps = {
  params: Promise<{
    slug: string
  }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return {}
  }

  const canonical = `/blog/${post.slug}`

  return {
    title: post.metaTitle,
    description: post.metaDescription,

    keywords: post.keywords,

    alternates: {
      canonical,
    },

    openGraph: {
      type: "article",
      locale: "pt_BR",
      url: canonical,
      siteName: siteConfig.name,
      title: post.title,
      description: post.metaDescription,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [siteConfig.name],
      section: post.category,
      tags: post.keywords,
    },

    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.metaDescription,
    },
  }
}

export default async function BlogPostPage({
  params,
}: BlogPostPageProps) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedServices = post.relatedServiceSlugs
    .map((serviceSlug) =>
      getServiceBySlug(serviceSlug)
    )
    .filter(
      (service): service is ServicePageData =>
        Boolean(service)
    )

  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3)

  return (
    <>
      <BlogPostJsonLd post={post} />

      <Header />

      <main className="bg-[#080808] pb-[76px] lg:pb-0">
        <section className="relative isolate overflow-hidden border-b border-white/[0.07]">
          <div
            aria-hidden="true"
            className="absolute -top-72 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.07] blur-[160px]"
          />

          <div className="site-container relative flex min-h-[690px] flex-col items-center justify-center pt-32 pb-20 text-center md:min-h-[760px] md:pt-40">
            <nav
              aria-label="Navegação estrutural"
              className="mb-7 flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-500"
            >
              <Link
                href="/"
                className="transition-colors hover:text-white"
              >
                Início
              </Link>

              <ChevronRight className="size-3.5" />

              <Link
                href="/blog"
                className="transition-colors hover:text-white"
              >
                Blog
              </Link>

              <ChevronRight className="size-3.5" />

              <span className="max-w-[260px] truncate text-neutral-300 sm:max-w-md">
                {post.title}
              </span>
            </nav>

            <div className="flex size-14 items-center justify-center rounded-2xl border border-[#f5b800]/20 bg-[#f5b800]/[0.08] text-[#f5b800]">
              <BlogIcon
                name={post.icon}
                className="size-6"
              />
            </div>

            <p className="mt-6 text-xs font-extrabold tracking-[0.12em] text-[#f5b800] uppercase">
              {post.category}
            </p>

            <h1 className="text-balance mt-6 max-w-5xl text-4xl leading-[1.05] font-extrabold tracking-[-0.055em] text-white sm:text-5xl md:text-6xl lg:text-[4.3rem]">
              {post.title}
            </h1>

            <p className="text-balance mt-7 max-w-3xl text-base leading-8 text-neutral-400 md:text-xl md:leading-9">
              {post.excerpt}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-neutral-500 sm:text-sm">
              <time dateTime={post.publishedAt}>
                Publicado em{" "}
                {formatBlogDate(post.publishedAt)}
              </time>

              <span className="flex items-center gap-1.5">
                <Clock3 className="size-4" />
                {post.readingTime}
              </span>

              <span>Por {siteConfig.name}</span>
            </div>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-28">
          <div className="site-container">
            <article className="mx-auto max-w-4xl">
              <ScrollReveal>
                <p className="text-xl leading-9 font-medium text-neutral-300 md:text-2xl md:leading-10">
                  {post.introduction}
                </p>
              </ScrollReveal>

              <div className="mt-12 space-y-14">
                {post.sections.map(
                  (section, sectionIndex) => (
                    <ScrollReveal
                      key={section.title}
                      delay={sectionIndex * 0.02}
                    >
                      <section>
                        <h2 className="text-2xl leading-tight font-extrabold tracking-[-0.035em] text-white md:text-3xl">
                          {section.title}
                        </h2>

                        <div className="mt-6 space-y-5">
                          {section.paragraphs.map(
                            (paragraph) => (
                              <p
                                key={paragraph}
                                className="text-base leading-8 text-neutral-400 md:text-lg md:leading-9"
                              >
                                {paragraph}
                              </p>
                            )
                          )}
                        </div>

                        {section.bullets && (
                          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                            {section.bullets.map(
                              (item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-3 rounded-xl border border-white/[0.08] bg-white/[0.018] px-4 py-4 text-sm leading-6 text-neutral-400"
                                >
                                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                                  {item}
                                </li>
                              )
                            )}
                          </ul>
                        )}
                      </section>
                    </ScrollReveal>
                  )
                )}
              </div>

              <ScrollReveal className="mt-14">
                <div className="rounded-2xl border border-[#f5b800]/15 bg-[#f5b800]/[0.045] p-7 text-center md:p-9">
                  <MessageCircle className="mx-auto size-6 text-[#f5b800]" />

                  <h2 className="mt-5 text-xl font-extrabold text-white">
                    Precisa de orientação para sua situação?
                  </h2>

                  <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-neutral-400">
                    Envie uma descrição do problema, sua localização e
                    fotografias pelo WhatsApp.
                  </p>

                  <Button
                    asChild
                    className="mt-6 h-12 w-full rounded-xl bg-[#f5b800] px-6 font-extrabold text-neutral-950 hover:bg-[#e2aa00] sm:w-auto"
                  >
                    <a
                      href={getWhatsAppUrl(
                        `Olá, Douglas! Li o artigo "${post.title}" e preciso de orientação.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Falar com o Douglas
                      <ArrowRight className="size-4" />
                    </a>
                  </Button>
                </div>
              </ScrollReveal>
            </article>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#070707] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Dúvidas frequentes
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Perguntas sobre este assunto
              </h2>
            </ScrollReveal>

            <ScrollReveal className="mx-auto mt-12 max-w-4xl">
              <Accordion
                type="single"
                collapsible
                className="space-y-3"
              >
                {post.faq.map((item, index) => (
                  <AccordionItem
                    key={item.question}
                    value={`question-${index}`}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.018] px-5 data-[state=open]:border-[#f5b800]/20"
                  >
                    <AccordionTrigger className="py-5 text-left font-extrabold text-white hover:no-underline">
                      {item.question}
                    </AccordionTrigger>

                    <AccordionContent className="pb-6 text-sm leading-7 text-neutral-400">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </ScrollReveal>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Serviços relacionados
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Serviços que podem ajudar
              </h2>
            </ScrollReveal>

            <ScrollStagger
              className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3"
              stagger={0.08}
            >
              {relatedServices.map((service) => (
                <ScrollStaggerItem
                  key={service.slug}
                  className="h-full"
                >
                  <Link
                    href={`/servicos/${service.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 transition hover:border-[#f5b800]/25 hover:bg-white/[0.035]"
                  >
                    <ServiceIcon
                      name={service.icon}
                      className="text-[#f5b800]"
                    />

                    <h3 className="mt-6 font-extrabold text-white">
                      {service.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-neutral-500">
                      {service.shortDescription}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-extrabold text-[#f5b800]">
                      Ver serviço
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#070707] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Continue lendo
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Outros conteúdos do blog
              </h2>
            </ScrollReveal>

            <ScrollStagger
              className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-3"
              stagger={0.08}
            >
              {relatedPosts.map((relatedPost) => (
                <ScrollStaggerItem
                  key={relatedPost.slug}
                  className="h-full"
                >
                  <Link
                    href={`/blog/${relatedPost.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 transition hover:border-[#f5b800]/25 hover:bg-white/[0.035]"
                  >
                    <BlogIcon
                      name={relatedPost.icon}
                      className="text-[#f5b800]"
                    />

                    <p className="mt-6 text-xs font-bold text-neutral-600">
                      {relatedPost.category}
                    </p>

                    <h3 className="mt-3 text-lg leading-7 font-extrabold text-white">
                      {relatedPost.title}
                    </h3>

                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-extrabold text-[#f5b800]">
                      Ler artigo
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>

            <div className="mt-10 flex justify-center">
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-xl border-white/[0.1] bg-white/[0.02] px-6 text-white hover:bg-white/[0.06] hover:text-white"
              >
                <Link href="/blog">
                  Ver todos os artigos
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <FinalCtaSection />
      </main>

      <Footer />
      <MobileContactBar />
    </>
  )
}