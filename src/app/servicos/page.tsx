import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  MessageCircle,
} from "lucide-react"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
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
  title: "Serviços de Chaveiro em Osasco",
  description:
    "Conheça os serviços do Douglas Chaveiro em Osasco: abertura de portas e veículos, chaves codificadas, fechaduras, cópias e troca de segredo.",

  alternates: {
    canonical: "/servicos",
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/servicos",
    siteName: siteConfig.name,
    title: "Serviços de Chaveiro em Osasco",
    description:
      "Atendimento residencial, comercial e automotivo em Osasco e regiões próximas.",
  },
}

export default function ServicesPage() {
  return (
    <>
      <Header />

      <main className="bg-[#080808] pb-[76px] lg:pb-0">
        <section className="relative overflow-hidden border-b border-white/[0.07]">
          <div
            aria-hidden="true"
            className="absolute -top-72 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.07] blur-[160px]"
          />

          <div className="site-container relative flex min-h-[580px] flex-col items-center justify-center pt-32 pb-20 text-center md:min-h-[650px] md:pt-40">
            <nav
              aria-label="Navegação estrutural"
              className="mb-7 flex items-center gap-2 text-xs text-neutral-500"
            >
              <Link
                href="/"
                className="hover:text-white"
              >
                Início
              </Link>

              <ChevronRight className="size-3.5" />
              <span className="text-neutral-300">Serviços</span>
            </nav>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#f5b800]/20 bg-[#f5b800]/[0.07] px-4 py-2 text-xs font-extrabold tracking-[0.12em] text-[#f5b800] uppercase">
              <BadgeCheck className="size-4" />
              Serviços de chaveiro
            </span>

            <h1 className="text-balance mt-6 max-w-5xl text-4xl leading-[1.05] font-extrabold tracking-[-0.055em] text-white sm:text-5xl md:text-6xl lg:text-[4.5rem]">
              Soluções residenciais, comerciais e automotivas em Osasco
            </h1>

            <p className="text-balance mt-7 max-w-3xl text-base leading-8 text-neutral-400 md:text-xl">
              Escolha o serviço para consultar informações, situações
              atendidas e dúvidas frequentes.
            </p>
          </div>
        </section>

        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-28">
          <div className="site-container">
            <ScrollStagger
              className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
              stagger={0.08}
            >
              {services.map((service, index) => (
                <ScrollStaggerItem
                  key={service.slug}
                  className="h-full"
                >
                  <article className="group flex h-full min-h-[310px] flex-col rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#f5b800]/25 hover:bg-white/[0.04]">
                    <div className="flex items-start justify-between">
                      <div className="flex size-12 items-center justify-center rounded-xl border border-[#f5b800]/15 bg-[#f5b800]/[0.07] text-[#f5b800]">
                        <ServiceIcon name={service.icon} />
                      </div>

                      <span className="text-sm font-extrabold text-neutral-700">
                        0{index + 1}
                      </span>
                    </div>

                    <h2 className="mt-8 text-xl font-extrabold text-white">
                      {service.name}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-neutral-500">
                      {service.shortDescription}
                    </p>

                    <div className="mt-auto flex items-center gap-5 pt-7">
                      <Link
                        href={`/servicos/${service.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-extrabold text-[#f5b800]"
                      >
                        Ver detalhes
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>

            <ScrollReveal className="mx-auto mt-12 flex max-w-3xl flex-col items-center text-center">
              <p className="text-sm leading-7 text-neutral-500">
                Não encontrou exatamente o serviço que precisa?
              </p>

              <Button
                asChild
                size="lg"
                className="mt-5 h-14 w-full rounded-xl bg-[#f5b800] px-7 font-extrabold text-neutral-950 hover:bg-[#e2aa00] sm:w-auto"
              >
                <a
                  href={getWhatsAppUrl(
                    "Olá, Douglas! Gostaria de consultar um serviço de chaveiro."
                  )}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle className="size-5" />
                  Consultar pelo WhatsApp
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