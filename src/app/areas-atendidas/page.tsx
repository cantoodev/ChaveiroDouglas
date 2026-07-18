import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  MapPin,
  MapPinned,
  MessageCircle,
} from "lucide-react"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"
import { FinalCtaSection } from "@/components/sections/final-cta-section"
import { MobileContactBar } from "@/components/shared/mobile-contact-bar"
import { ScrollReveal } from "@/components/shared/scroll-reveal"
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/shared/scroll-stagger"
import { Button } from "@/components/ui/button"
import {
  allServiceAreas,
  featuredAreas,
} from "@/data/service-areas"
import { getWhatsAppUrl, siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Áreas Atendidas pelo Chaveiro em Osasco",
  description:
    "Consulte os bairros atendidos pelo Douglas Chaveiro em Osasco. Atendimento residencial, comercial e automotivo 24 horas.",

  alternates: {
    canonical: "/areas-atendidas",
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/areas-atendidas",
    siteName: siteConfig.name,
    title: "Áreas Atendidas pelo Chaveiro Douglas",
    description:
      "Atendimento de chaveiro 24 horas em bairros de todas as regiões de Osasco.",
  },
}

export default function ServiceAreasPage() {
  const pageUrl = `${siteConfig.url}/areas-atendidas`

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}/#webpage`,
    url: pageUrl,
    name: "Áreas atendidas pelo Chaveiro Douglas",
    description:
      "Bairros de Osasco atendidos pelo Chaveiro Douglas.",
    inLanguage: "pt-BR",
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    about: {
      "@id": `${siteConfig.url}/#local-business`,
    },
  }

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          {
            name: "Início",
            url: siteConfig.url,
          },
          {
            name: "Áreas atendidas",
            url: pageUrl,
          },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionJsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Header />

      <main className="bg-[#080808] pb-[76px] lg:pb-0">
        <section className="relative isolate overflow-hidden border-b border-white/[0.07]">
          <div
            aria-hidden="true"
            className="absolute -top-72 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.07] blur-[160px]"
          />

          <div className="site-container relative flex min-h-[640px] flex-col items-center justify-center pt-32 pb-20 text-center md:min-h-[700px] md:pt-40">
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
                Áreas atendidas
              </span>
            </nav>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#f5b800]/20 bg-[#f5b800]/[0.07] px-4 py-2 text-xs font-extrabold tracking-[0.12em] text-[#f5b800] uppercase">
              <MapPinned className="size-4" />
              Atendimento local
            </span>

            <h1 className="text-balance mt-7 max-w-5xl text-4xl leading-[1.05] font-extrabold tracking-[-0.055em] text-white sm:text-5xl md:text-6xl lg:text-[4.5rem]">
              Chaveiro 24 horas em{" "}
              <span className="bg-gradient-to-r from-[#f5b800] via-[#ffd65c] to-[#e5a900] bg-clip-text text-transparent">
                Osasco e região.
              </span>
            </h1>

            <p className="text-balance mt-7 max-w-3xl text-base leading-8 text-neutral-400 md:text-xl md:leading-9">
              Atendimento residencial, comercial e automotivo em bairros de
              diferentes regiões de Osasco. Envie sua localização para
              consultar a disponibilidade.
            </p>

            <Button
              asChild
              size="lg"
              className="mt-9 h-14 w-full max-w-sm rounded-xl bg-[#f5b800] px-7 font-extrabold text-neutral-950 hover:bg-[#e2aa00] sm:w-auto sm:max-w-none"
            >
              <a
                href={getWhatsAppUrl(
                  "Olá, Douglas! Gostaria de confirmar o atendimento na minha localização."
                )}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="size-5" />
                Consultar minha localização
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-4xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Principais regiões
              </span>

              <h2 className="text-balance mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Atendimento em diferentes bairros de Osasco
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-neutral-400">
                Estes são alguns dos bairros com procura frequente por
                serviços residenciais, comerciais e automotivos.
              </p>
            </ScrollReveal>

            <ScrollStagger
              className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
              stagger={0.04}
            >
              {featuredAreas.map((area) => (
                <ScrollStaggerItem
                  key={area}
                  className="h-full"
                  distance={18}
                >
                  <article className="flex h-full min-h-[68px] items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.018] px-4 py-3">
                    <BadgeCheck className="size-4 shrink-0 text-emerald-400" />

                    <h3 className="text-sm font-bold text-neutral-300">
                      {area}
                    </h3>
                  </article>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#070707] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-4xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Lista completa
              </span>

              <h2 className="text-balance mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Bairros atendidos em Osasco
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-neutral-400">
                A disponibilidade pode variar conforme o horário, o serviço
                solicitado e a localização exata.
              </p>
            </ScrollReveal>

            <ScrollReveal className="mx-auto mt-12 max-w-6xl">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 md:p-8">
                <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {allServiceAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-3 text-sm text-neutral-400"
                    >
                      <MapPin className="size-4 shrink-0 text-[#f5b800]" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-24">
          <div className="site-container">
            <ScrollReveal className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-7 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 text-center md:flex-row md:p-9 md:text-left">
              <div>
                <h2 className="text-xl font-extrabold text-white">
                  Seu bairro não apareceu na lista?
                </h2>

                <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-500">
                  O atendimento também pode estar disponível para bairros
                  próximos e cidades da região. Envie sua localização para
                  consultar o deslocamento.
                </p>
              </div>

              <Button
                asChild
                className="h-12 w-full rounded-xl bg-[#f5b800] px-6 font-extrabold text-neutral-950 hover:bg-[#e2aa00] md:w-auto"
              >
                <a
                  href={getWhatsAppUrl(
                    "Olá, Douglas! Meu bairro não apareceu na lista e gostaria de confirmar o atendimento."
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  Consultar região
                  <ArrowRight className="size-4" />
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