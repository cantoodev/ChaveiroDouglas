import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  Send,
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
  getPhoneUrl,
  getWhatsAppUrl,
  siteConfig,
} from "@/lib/site"

export const metadata: Metadata = {
  title: "Contato | Chaveiro 24 Horas em Osasco",
  description:
    "Entre em contato com o Chaveiro Douglas em Osasco. Atendimento residencial, comercial e automotivo 24 horas por WhatsApp ou telefone.",

  alternates: {
    canonical: "/contato",
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/contato",
    siteName: siteConfig.name,
    title: "Contato | Douglas Chaveiro em Osasco",
    description:
      "Solicite atendimento de chaveiro 24 horas em Osasco pelo WhatsApp ou telefone.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Contato | Douglas Chaveiro em Osasco",
    description:
      "Atendimento residencial, comercial e automotivo 24 horas em Osasco.",
  },
}

const steps = [
  {
    number: "01",
    title: "Explique o problema",
    description:
      "Informe se o atendimento é residencial, comercial ou automotivo.",
  },
  {
    number: "02",
    title: "Envie sua localização",
    description:
      "Compartilhe o bairro ou a localização para consultar o deslocamento.",
  },
  {
    number: "03",
    title: "Envie fotos",
    description:
      "Fotos da fechadura, porta, chave ou veículo podem ajudar na avaliação.",
  },
  {
    number: "04",
    title: "Confirme o atendimento",
    description:
      "Receba as orientações iniciais e confirme a disponibilidade do serviço.",
  },
]

export default function ContactPage() {
  const pageUrl = `${siteConfig.url}/contato`

  const fullAddress = [
    siteConfig.address.streetAddress,
    siteConfig.address.addressLocality,
    siteConfig.address.addressRegion,
    siteConfig.address.postalCode,
  ].join(", ")

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    fullAddress
  )}`

  const contactPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${pageUrl}/#webpage`,
    url: pageUrl,
    name: "Contato do Chaveiro Douglas",
    description:
      "Página de contato do Chaveiro Douglas em Osasco.",
    inLanguage: "pt-BR",
    isPartOf: {
      "@id": `${siteConfig.url}/#website`,
    },
    about: {
      "@id": `${siteConfig.url}/#local-business`,
    },
    mainEntity: {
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
            name: "Contato",
            url: pageUrl,
          },
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactPageJsonLd).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Header />

      <main className="bg-[#080808] pb-[76px] lg:pb-0">
        {/* Hero */}
        <section className="relative isolate overflow-hidden border-b border-white/[0.07]">
          <div
            aria-hidden="true"
            className="absolute -top-72 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.075] blur-[160px]"
          />

          <div
            aria-hidden="true"
            className="absolute top-1/2 -right-72 size-[520px] -translate-y-1/2 rounded-full bg-[#f5b800]/[0.02] blur-[150px]"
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
                Contato
              </span>
            </nav>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#f5b800]/20 bg-[#f5b800]/[0.07] px-4 py-2 text-xs font-extrabold tracking-[0.12em] text-[#f5b800] uppercase">
              <BadgeCheck className="size-4" />
              Atendimento 24 horas
            </span>

            <h1 className="text-balance mt-7 max-w-5xl text-4xl leading-[1.05] font-extrabold tracking-[-0.055em] text-white sm:text-5xl md:text-6xl lg:text-[4.5rem]">
              Precisa de um chaveiro em Osasco?{" "}
              <span className="bg-gradient-to-r from-[#f5b800] via-[#ffd65c] to-[#e5a900] bg-clip-text text-transparent">
                Fale com o Douglas.
              </span>
            </h1>

            <p className="text-balance mt-7 max-w-3xl text-base leading-8 text-neutral-400 md:text-xl md:leading-9">
              Explique o problema, informe sua localização e consulte a
              disponibilidade para atendimento residencial, comercial ou
              automotivo.
            </p>

            <div className="mt-9 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              <Button
                asChild
                size="lg"
                className="h-14 w-full rounded-xl bg-[#f5b800] px-6 font-extrabold text-neutral-950 shadow-[0_0_35px_rgba(245,184,0,0.14)] transition-all hover:bg-[#e2aa00] hover:shadow-[0_0_45px_rgba(245,184,0,0.22)]"
              >
                <a
                  href={getWhatsAppUrl(
                    "Olá, Douglas! Estou no seu site e preciso de atendimento de chaveiro."
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="size-5" />
                  Chamar no WhatsApp
                  <ArrowRight className="size-4" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 w-full rounded-xl border-white/[0.12] bg-white/[0.025] px-6 font-bold text-white hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
              >
                <a href={getPhoneUrl()}>
                  <Phone className="size-5" />
                  Ligar agora
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Opções de contato */}
        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-4xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Canais de atendimento
              </span>

              <h2 className="text-balance mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Escolha a forma mais rápida de entrar em contato
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-neutral-400">
                Para situações emergenciais, o WhatsApp e a ligação direta são
                as opções mais rápidas.
              </p>
            </ScrollReveal>

            <ScrollStagger
              className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-2"
              stagger={0.1}
            >
              <ScrollStaggerItem className="h-full">
                <a
                  href={getWhatsAppUrl(
                    "Olá, Douglas! Preciso de atendimento de chaveiro."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full min-h-[230px] flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition duration-300 hover:-translate-y-1 hover:border-emerald-400/25 hover:bg-white/[0.04]"
                >
                  <div className="flex size-12 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.07] text-emerald-400">
                    <MessageCircle className="size-5" />
                  </div>

                  <h3 className="mt-7 text-xl font-extrabold text-white">
                    Atendimento pelo WhatsApp
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-7 text-neutral-500">
                    Envie uma mensagem, explique o problema, compartilhe sua
                    localização e anexe fotos quando necessário.
                  </p>

                  <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-extrabold text-emerald-400">
                    Iniciar conversa
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </ScrollStaggerItem>

              <ScrollStaggerItem className="h-full">
                <a
                  href={getPhoneUrl()}
                  className="group flex h-full min-h-[230px] flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#f5b800]/25 hover:bg-white/[0.04]"
                >
                  <div className="flex size-12 items-center justify-center rounded-xl border border-[#f5b800]/15 bg-[#f5b800]/[0.07] text-[#f5b800]">
                    <Phone className="size-5" />
                  </div>

                  <h3 className="mt-7 text-xl font-extrabold text-white">
                    Ligação direta
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-7 text-neutral-500">
                    Ligue diretamente para consultar a disponibilidade e
                    explicar a situação.
                  </p>

                  <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-extrabold text-[#f5b800]">
                    {siteConfig.phoneDisplay}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              </ScrollStaggerItem>
            </ScrollStagger>

            <ScrollReveal className="mx-auto mt-4 max-w-6xl">
              <div className="grid gap-4 md:grid-cols-2">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 transition-colors hover:border-white/[0.14] hover:bg-white/[0.035]"
                >
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#f5b800]/15 bg-[#f5b800]/[0.07] text-[#f5b800]">
                    <MapPin className="size-5" />
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-white">
                      Endereço
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-neutral-500">
                      {siteConfig.address.streetAddress},{" "}
                      {siteConfig.address.addressLocality} —{" "}
                      {siteConfig.address.addressRegion}
                    </p>
                  </div>

                  <ArrowRight className="ml-auto size-4 shrink-0 text-neutral-600 transition group-hover:translate-x-1 group-hover:text-[#f5b800]" />
                </a>

                <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.07] text-emerald-400">
                    <Clock3 className="size-5" />
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-white">
                      Horário de atendimento
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-neutral-500">
                      Atendimento 24 horas, todos os dias da semana.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Como agilizar */}
        <section className="relative border-b border-white/[0.07] bg-[#070707] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-4xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Atendimento mais ágil
              </span>

              <h2 className="text-balance mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Informações que ajudam na avaliação inicial
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-neutral-400">
                Quanto mais informações forem enviadas, mais objetiva poderá
                ser a orientação antes do deslocamento.
              </p>
            </ScrollReveal>

            <ScrollStagger
              className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-4"
              stagger={0.08}
            >
              {steps.map((step) => (
                <ScrollStaggerItem
                  key={step.number}
                  className="h-full"
                >
                  <article className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6">
                    <span className="text-sm font-extrabold text-[#f5b800]">
                      {step.number}
                    </span>

                    <h3 className="mt-5 font-extrabold text-white">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-neutral-500">
                      {step.description}
                    </p>
                  </article>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          </div>
        </section>

        {/* Links internos */}
        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-24">
          <div className="site-container">
            <ScrollReveal className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
              <Link
                href="/servicos"
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-[#f5b800]/25 hover:bg-white/[0.04]"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#f5b800]/15 bg-[#f5b800]/[0.07] text-[#f5b800]">
                  <Send className="size-5" />
                </div>

                <div>
                  <h2 className="font-extrabold text-white">
                    Conheça os serviços
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-neutral-500">
                    Veja informações detalhadas sobre cada atendimento.
                  </p>
                </div>

                <ArrowRight className="ml-auto size-4 text-neutral-600 transition group-hover:translate-x-1 group-hover:text-[#f5b800]" />
              </Link>

              <Link
                href="/areas-atendidas"
                className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-[#f5b800]/25 hover:bg-white/[0.04]"
              >
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#f5b800]/15 bg-[#f5b800]/[0.07] text-[#f5b800]">
                  <MapPin className="size-5" />
                </div>

                <div>
                  <h2 className="font-extrabold text-white">
                    Consulte as áreas atendidas
                  </h2>

                  <p className="mt-1 text-sm leading-6 text-neutral-500">
                    Confira os bairros atendidos em Osasco.
                  </p>
                </div>

                <ArrowRight className="ml-auto size-4 text-neutral-600 transition group-hover:translate-x-1 group-hover:text-[#f5b800]" />
              </Link>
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