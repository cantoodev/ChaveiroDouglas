import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  BookOpenText,
  ChevronRight,
  Clock3,
  MessageCircle,
} from "lucide-react"

import { BlogIcon } from "@/components/blog/blog-icon"
import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { FinalCtaSection } from "@/components/sections/final-cta-section"
import { MobileContactBar } from "@/components/shared/mobile-contact-bar"
import { ScrollReveal } from "@/components/shared/scroll-reveal"
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/shared/scroll-stagger"
import { Button } from "@/components/ui/button"
import {
  blogPosts,
  formatBlogDate,
} from "@/data/blog-posts"
import { getWhatsAppUrl, siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Blog de Chaveiro: Dicas para Portas, Chaves e Veículos",
  description:
    "Conteúdos sobre fechaduras, chaves automotivas, abertura de portas, preços e segurança produzidos pelo Chaveiro Douglas em Osasco.",

  alternates: {
    canonical: "/blog",
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/blog",
    siteName: siteConfig.name,
    title: "Blog do Chaveiro Douglas",
    description:
      "Dicas e orientações sobre chaves, fechaduras, portas e veículos.",
  },
}

export default function BlogPage() {
  const featuredPost =
    blogPosts.find((post) => post.featured) ??
    blogPosts[0]

  const remainingPosts = blogPosts.filter(
    (post) => post.slug !== featuredPost.slug
  )

  return (
    <>
      <Header />

      <main className="bg-[#080808] pb-[76px] lg:pb-0">
        <section className="relative isolate overflow-hidden border-b border-white/[0.07]">
          <div
            aria-hidden="true"
            className="absolute -top-72 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.07] blur-[160px]"
          />

          <div className="site-container relative flex min-h-[610px] flex-col items-center justify-center pt-32 pb-20 text-center md:min-h-[670px] md:pt-40">
            <nav
              aria-label="Navegação estrutural"
              className="mb-7 flex items-center gap-2 text-xs text-neutral-500"
            >
              <Link
                href="/"
                className="transition-colors hover:text-white"
              >
                Início
              </Link>

              <ChevronRight className="size-3.5" />

              <span className="text-neutral-300">
                Blog
              </span>
            </nav>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#f5b800]/20 bg-[#f5b800]/[0.07] px-4 py-2 text-xs font-extrabold tracking-[0.12em] text-[#f5b800] uppercase">
              <BookOpenText className="size-4" />
              Conteúdos e orientações
            </span>

            <h1 className="text-balance mt-7 max-w-5xl text-4xl leading-[1.05] font-extrabold tracking-[-0.055em] text-white sm:text-5xl md:text-6xl lg:text-[4.5rem]">
              Informações para cuidar melhor das suas{" "}
              <span className="bg-gradient-to-r from-[#f5b800] via-[#ffd65c] to-[#e5a900] bg-clip-text text-transparent">
                chaves e fechaduras.
              </span>
            </h1>

            <p className="text-balance mt-7 max-w-3xl text-base leading-8 text-neutral-400 md:text-xl md:leading-9">
              Orientações sobre portas, fechaduras, chaves automotivas,
              segurança e atendimento de chaveiro em Osasco.
            </p>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group mx-auto grid max-w-6xl overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] transition duration-300 hover:border-[#f5b800]/25 hover:bg-white/[0.035] lg:grid-cols-[0.8fr_1.2fr]"
              >
                <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden border-b border-white/[0.08] bg-[#0c0c0c] lg:border-r lg:border-b-0">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-[0.02]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                      backgroundSize: "52px 52px",
                    }}
                  />

                  <div
                    aria-hidden="true"
                    className="absolute size-72 rounded-full bg-[#f5b800]/10 blur-[100px]"
                  />

                  <div className="relative flex size-24 items-center justify-center rounded-3xl border border-[#f5b800]/20 bg-[#f5b800]/[0.08] text-[#f5b800]">
                    <BlogIcon
                      name={featuredPost.icon}
                      className="size-10"
                    />
                  </div>
                </div>

                <article className="flex flex-col p-7 sm:p-9 lg:p-12">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="rounded-full border border-[#f5b800]/20 bg-[#f5b800]/[0.07] px-3 py-1.5 font-bold text-[#f5b800]">
                      Em destaque
                    </span>

                    <span className="text-neutral-500">
                      {featuredPost.category}
                    </span>
                  </div>

                  <h2 className="mt-6 text-3xl leading-tight font-extrabold tracking-[-0.04em] text-white transition-colors group-hover:text-[#ffd65c] md:text-4xl">
                    {featuredPost.title}
                  </h2>

                  <p className="mt-5 text-base leading-8 text-neutral-400">
                    {featuredPost.excerpt}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-neutral-500">
                    <time dateTime={featuredPost.publishedAt}>
                      {formatBlogDate(
                        featuredPost.publishedAt
                      )}
                    </time>

                    <span className="flex items-center gap-1.5">
                      <Clock3 className="size-3.5" />
                      {featuredPost.readingTime}
                    </span>
                  </div>

                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-extrabold text-[#f5b800]">
                    Ler artigo
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </article>
              </Link>
            </ScrollReveal>

            <ScrollStagger
              className="mx-auto mt-5 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3"
              stagger={0.08}
            >
              {remainingPosts.map((post) => (
                <ScrollStaggerItem
                  key={post.slug}
                  className="h-full"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group flex h-full min-h-[370px] flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#f5b800]/25 hover:bg-white/[0.04]"
                  >
                    <div className="flex items-start justify-between gap-5">
                      <div className="flex size-12 items-center justify-center rounded-xl border border-[#f5b800]/15 bg-[#f5b800]/[0.07] text-[#f5b800]">
                        <BlogIcon name={post.icon} />
                      </div>

                      <span className="text-xs text-neutral-600">
                        {post.readingTime}
                      </span>
                    </div>

                    <p className="mt-7 text-xs font-extrabold tracking-[0.1em] text-[#f5b800] uppercase">
                      {post.category}
                    </p>

                    <h2 className="mt-4 text-xl leading-8 font-extrabold tracking-[-0.025em] text-white transition-colors group-hover:text-[#ffd65c]">
                      {post.title}
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-neutral-500">
                      {post.excerpt}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-extrabold text-[#f5b800]">
                      Ler artigo
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>

            <ScrollReveal className="mx-auto mt-12 flex max-w-4xl flex-col items-center rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 text-center md:p-9">
              <BadgeCheck className="size-6 text-emerald-400" />

              <h2 className="mt-5 text-xl font-extrabold text-white">
                Está enfrentando um problema agora?
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-500">
                O conteúdo ajuda na orientação inicial, mas uma situação
                específica pode exigir avaliação profissional.
              </p>

              <Button
                asChild
                className="mt-6 h-12 w-full rounded-xl bg-[#f5b800] px-6 font-extrabold text-neutral-950 hover:bg-[#e2aa00] sm:w-auto"
              >
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="size-4" />
                  Falar com o chaveiro
                </a>
              </Button>
            </ScrollReveal>
          </div>
        </section>

        <FinalCtaSection />
      </main>

      <Footer />
      <MobileContactBar />
    </>
  )
}