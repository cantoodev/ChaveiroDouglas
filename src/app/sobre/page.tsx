import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Clock3,
  MapPin,
  MessageCircle,
  ShieldCheck,
  UserRound,
} from "lucide-react"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { BreadcrumbJsonLd } from "@/components/seo/breadcrumb-json-ld"
import { FinalCtaSection } from "@/components/sections/final-cta-section"
import { ServiceIcon } from "@/components/services/service-icon"
import { MobileContactBar } from "@/components/shared/mobile-contact-bar"
import { ScrollReveal } from "@/components/shared/scroll-reveal"
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/shared/scroll-stagger"
import { Button } from "@/components/ui/button"
import { services } from "@/data/services"
import { getWhatsAppUrl, siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Sobre o Chaveiro Douglas em Osasco",
  description:
    "Conheça o Chaveiro Douglas, profissional com atendimento residencial, comercial e automotivo 24 horas em Osasco e regiões próximas.",

  alternates: {
    canonical: "/sobre",
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/sobre",
    siteName: siteConfig.name,
    title: "Sobre o Chaveiro Douglas em Osasco",
    description:
      "Atendimento direto, profissional e disponível 24 horas em Osasco.",
  },
}

const principles = [
  {
    icon: UserRound,
    title: "Atendimento direto",
    description:
      "O contato é realizado diretamente com o profissional responsável pelo serviço.",
  },
  {
    icon: Clock3,
    title: "Disponível 24 horas",
    description:
      "Atendimento para situações emergenciais todos os dias da semana.",
  },
  {
    icon: ShieldCheck,
    title: "Informações transparentes",
    description:
      "O problema e as possibilidades do serviço são avaliados antes da execução.",
  },
]

export default function AboutPage() {
  const pageUrl = `${siteConfig.url}/sobre`

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${pageUrl}/#webpage`,
    url: pageUrl,
    name: "Sobre o Chaveiro Douglas",
    description:
      "Informações sobre o Chaveiro Douglas e seus serviços em Osasco.",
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
            name: "Sobre",
            url: pageUrl,
          },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutJsonLd).replace(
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
                Sobre
              </span>
            </nav>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#f5b800]/20 bg-[#f5b800]/[0.07] px-4 py-2 text-xs font-extrabold tracking-[0.12em] text-[#f5b800] uppercase">
              <BadgeCheck className="size-4" />
              Chaveiro em Osasco
            </span>

            <h1 className="text-balance mt-7 max-w-5xl text-4xl leading-[1.05] font-extrabold tracking-[-0.055em] text-white sm:text-5xl md:text-6xl lg:text-[4.5rem]">
              Atendimento direto e com o{" "}
              <span className="bg-gradient-to-r from-[#f5b800] via-[#ffd65c] to-[#e5a900] bg-clip-text text-transparent">
                cuidado que você precisa.
              </span>
            </h1>

            <p className="text-balance mt-7 max-w-3xl text-base leading-8 text-neutral-400 md:text-xl md:leading-9">
              O Chaveiro Douglas atende residências, estabelecimentos
              comerciais e veículos em Osasco, com comunicação clara,
              disponibilidade e contato direto pelo WhatsApp.
            </p>

            <Button
              asChild
              size="lg"
              className="mt-9 h-14 w-full max-w-sm rounded-xl bg-[#f5b800] px-7 font-extrabold text-neutral-950 hover:bg-[#e2aa00] sm:w-auto sm:max-w-none"
            >
              <a
                href={getWhatsAppUrl(
                  "Olá, Douglas! Gostaria de solicitar um atendimento de chaveiro."
                )}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="size-5" />
                Falar com o Douglas
                <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-4xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Atendimento local
              </span>

              <h2 className="text-balance mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Um profissional próximo quando surge um imprevisto
              </h2>

              <div className="mx-auto mt-7 max-w-3xl space-y-5 text-base leading-8 text-neutral-400 md:text-lg">
                <p>
                  Problemas com chaves, portas, fechaduras ou veículos
                  normalmente exigem uma solução rápida. Por isso, o
                  atendimento começa com uma conversa direta para entender a
                  situação e verificar as possibilidades do serviço.
                </p>

                <p>
                  O cliente pode informar sua localização, explicar o
                  problema e enviar fotografias pelo WhatsApp. Essas
                  informações ajudam na orientação inicial antes do
                  deslocamento.
                </p>
              </div>
            </ScrollReveal>

            <ScrollStagger
              className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-3"
              stagger={0.1}
            >
              {principles.map((item) => {
                const Icon = item.icon

                return (
                  <ScrollStaggerItem
                    key={item.title}
                    className="h-full"
                  >
                    <article className="flex h-full flex-col items-center rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 text-center">
                      <div className="flex size-12 items-center justify-center rounded-xl border border-[#f5b800]/15 bg-[#f5b800]/[0.07] text-[#f5b800]">
                        <Icon className="size-5" />
                      </div>

                      <h3 className="mt-6 text-lg font-extrabold text-white">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-neutral-500">
                        {item.description}
                      </p>
                    </article>
                  </ScrollStaggerItem>
                )
              })}
            </ScrollStagger>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#070707] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-4xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Serviços realizados
              </span>

              <h2 className="text-balance mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Soluções residenciais, comerciais e automotivas
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-neutral-400">
                Consulte as informações de cada serviço e verifique a
                disponibilidade para sua situação.
              </p>
            </ScrollReveal>

            <ScrollStagger
              className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3"
              stagger={0.08}
            >
              {services.map((service) => (
                <ScrollStaggerItem
                  key={service.slug}
                  className="h-full"
                >
                  <Link
                    href={`/servicos/${service.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#f5b800]/25 hover:bg-white/[0.035]"
                  >
                    <div className="flex size-11 items-center justify-center rounded-xl border border-[#f5b800]/15 bg-[#f5b800]/[0.07] text-[#f5b800]">
                      <ServiceIcon name={service.icon} />
                    </div>

                    <h3 className="mt-6 font-extrabold text-white">
                      {service.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-neutral-500">
                      {service.shortDescription}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-extrabold text-[#f5b800]">
                      Ver detalhes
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
                <Link href="/servicos">
                  Ver todos os serviços
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-24">
          <div className="site-container">
            <ScrollReveal className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-7 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 text-center md:flex-row md:p-9 md:text-left">
              <div className="flex flex-col items-center gap-4 md:flex-row">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.07] text-emerald-400">
                  <MapPin className="size-5" />
                </div>

                <div>
                  <h2 className="font-extrabold text-white">
                    Atendimento em Osasco e regiões próximas
                  </h2>

                  <p className="mt-2 text-sm leading-7 text-neutral-500">
                    Consulte os bairros atendidos e confirme o deslocamento
                    para sua localização.
                  </p>
                </div>
              </div>

              <Button
                asChild
                variant="outline"
                className="h-12 w-full rounded-xl border-white/[0.1] bg-white/[0.02] px-6 text-white hover:bg-white/[0.06] hover:text-white md:w-auto"
              >
                <Link href="/areas-atendidas">
                  Ver áreas atendidas
                  <ArrowRight className="size-4" />
                </Link>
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