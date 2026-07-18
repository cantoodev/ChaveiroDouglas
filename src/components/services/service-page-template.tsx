import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronRight,
  Clock3,
  MessageCircle,
  Phone,
} from "lucide-react"

import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { ServiceJsonLd } from "@/components/seo/service-json-ld"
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
  getServiceBySlug,
  type ServicePageData,
} from "@/data/services"
import { getPhoneUrl, getWhatsAppUrl } from "@/lib/site"

type ServicePageTemplateProps = {
  service: ServicePageData
}

const steps = [
  {
    number: "01",
    title: "Entre em contato",
    description:
      "Explique brevemente o problema pelo WhatsApp ou telefone.",
  },
  {
    number: "02",
    title: "Envie as informações",
    description:
      "Informe sua localização e envie fotos quando elas ajudarem na avaliação.",
  },
  {
    number: "03",
    title: "Receba a orientação",
    description:
      "A disponibilidade e as condições iniciais do atendimento são informadas.",
  },
  {
    number: "04",
    title: "Realização do serviço",
    description:
      "O problema é avaliado presencialmente antes da execução definitiva.",
  },
]

export function ServicePageTemplate({
  service,
}: ServicePageTemplateProps) {
  const relatedServices = service.relatedSlugs
    .map((slug) => getServiceBySlug(slug))
    .filter(
      (relatedService): relatedService is ServicePageData =>
        Boolean(relatedService)
    )

  return (
    <>
      <ServiceJsonLd service={service} />

      <Header />

      <main className="bg-[#080808] pb-[76px] lg:pb-0">
        {/* Hero */}
        <section className="relative isolate flex min-h-svh overflow-hidden border-b border-white/[0.07] bg-[#080808]">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.01]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "72px 72px",
            }}
          />

          <div
            aria-hidden="true"
            className="absolute -top-72 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.08] blur-[160px]"
          />

          <div
            aria-hidden="true"
            className="absolute top-1/2 -left-72 size-[520px] -translate-y-1/2 rounded-full bg-[#f5b800]/[0.025] blur-[150px]"
          />

          <div className="site-container relative flex min-h-svh flex-1 flex-col items-center justify-center pt-28 pb-20 text-center sm:pt-32 md:pt-36">
            {/* Breadcrumb */}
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
                href="/servicos"
                className="transition-colors hover:text-white"
              >
                Serviços
              </Link>

              <ChevronRight className="size-3.5" />

              <span className="text-neutral-300">
                {service.name}
              </span>
            </nav>

            {/* Ícone */}
            <div className="flex size-14 items-center justify-center rounded-2xl border border-[#f5b800]/20 bg-[#f5b800]/[0.08] text-[#f5b800]">
              <ServiceIcon
                name={service.icon}
                className="size-6"
              />
            </div>

            {/* Selo */}
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-white/[0.025] px-4 py-2 text-xs font-bold text-neutral-300">
              <Clock3 className="size-4 text-[#f5b800]" />
              Atendimento 24 horas em Osasco
            </span>

            {/* Título */}
            <h1 className="text-balance mt-7 max-w-5xl text-4xl leading-[1.05] font-extrabold tracking-[-0.055em] text-white sm:text-5xl md:text-6xl lg:text-[4.5rem]">
              {service.heading}
            </h1>

            {/* Descrição */}
            <p className="text-balance mt-7 max-w-3xl text-base leading-8 text-neutral-400 md:text-xl md:leading-9">
              {service.introduction}
            </p>

            {/* Botões corrigidos */}
            <div className="mt-9 grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
              <Button
                asChild
                size="lg"
                className="h-14 w-full rounded-xl bg-[#f5b800] px-6 text-sm font-extrabold text-neutral-950 shadow-[0_0_35px_rgba(245,184,0,0.14)] transition-all hover:bg-[#e2aa00] hover:shadow-[0_0_45px_rgba(245,184,0,0.22)] sm:text-base"
              >
                <a
                  href={getWhatsAppUrl(
                    `Olá, Douglas! Preciso de informações sobre ${service.name}.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Solicitar atendimento de ${service.name} pelo WhatsApp`}
                >
                  <MessageCircle className="size-5 shrink-0" />

                  <span>Solicitar atendimento</span>

                  <ArrowRight className="size-4 shrink-0" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 w-full rounded-xl border-white/[0.12] bg-white/[0.025] px-6 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.06] hover:text-white sm:text-base"
              >
                <a
                  href={getPhoneUrl()}
                  aria-label="Ligar para Douglas Chaveiro"
                >
                  <Phone className="size-5 shrink-0" />
                  <span>Ligar agora</span>
                </a>
              </Button>
            </div>

            {/* Diferenciais */}
            <div className="mt-11 grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3">
              {service.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex min-h-14 items-center justify-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.018] px-4 py-3 text-center text-sm font-semibold text-neutral-300"
                >
                  <BadgeCheck className="size-4 shrink-0 text-emerald-400" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Situações atendidas */}
        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Quando solicitar
              </span>

              <h2 className="text-balance mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Situações em que esse serviço pode ajudar
              </h2>
            </ScrollReveal>

            <ScrollStagger
              className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-3"
              stagger={0.1}
            >
              {service.situations.map((item) => (
                <ScrollStaggerItem
                  key={item.title}
                  className="h-full"
                >
                  <article className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7">
                    <Check className="size-5 text-[#f5b800]" />

                    <h3 className="mt-6 text-lg font-extrabold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-neutral-500">
                      {item.description}
                    </p>
                  </article>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          </div>
        </section>

        {/* Benefícios */}
        <section className="relative border-b border-white/[0.07] bg-[#070707] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Atendimento profissional
              </span>

              <h2 className="text-balance mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Informação clara antes da execução
              </h2>
            </ScrollReveal>

            <ScrollStagger
              className="mx-auto mt-12 grid max-w-6xl gap-4 md:grid-cols-3"
              stagger={0.1}
            >
              {service.benefits.map((item, index) => (
                <ScrollStaggerItem
                  key={item.title}
                  className="h-full"
                >
                  <article className="h-full rounded-2xl border border-white/[0.08] bg-white/[0.018] p-7 text-center">
                    <span className="text-xs font-extrabold text-[#f5b800]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="mt-5 text-lg font-extrabold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-neutral-500">
                      {item.description}
                    </p>
                  </article>
                </ScrollStaggerItem>
              ))}
            </ScrollStagger>
          </div>
        </section>

        {/* Como funciona */}
        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Como funciona
              </span>

              <h2 className="text-balance mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Atendimento simples e direto
              </h2>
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

        {/* FAQ */}
        <section className="relative border-b border-white/[0.07] bg-[#070707] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Dúvidas frequentes
              </span>

              <h2 className="text-balance mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Informações sobre {service.name.toLowerCase()}
              </h2>
            </ScrollReveal>

            <ScrollReveal className="mx-auto mt-12 max-w-4xl">
              <Accordion
                type="single"
                collapsible
                className="space-y-3"
              >
                {service.faq.map((item, index) => (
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

        {/* Serviços relacionados */}
        <section className="relative border-b border-white/[0.07] bg-[#090909] py-20 md:py-28">
          <div className="site-container">
            <ScrollReveal className="mx-auto max-w-3xl text-center">
              <span className="text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
                Outros serviços
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.045em] text-white md:text-5xl">
                Encontre a solução que precisa
              </h2>
            </ScrollReveal>

            <ScrollStagger
              className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-3"
              stagger={0.1}
            >
              {relatedServices.map((relatedService) => (
                <ScrollStaggerItem
                  key={relatedService.slug}
                  className="h-full"
                >
                  <Link
                    href={`/servicos/${relatedService.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-white/[0.08] bg-white/[0.018] p-6 transition hover:border-[#f5b800]/25 hover:bg-white/[0.035]"
                  >
                    <ServiceIcon
                      name={relatedService.icon}
                      className="text-[#f5b800]"
                    />

                    <h3 className="mt-6 font-extrabold text-white">
                      {relatedService.name}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-neutral-500">
                      {relatedService.shortDescription}
                    </p>

                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-extrabold text-[#f5b800]">
                      Ver serviço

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
                  <ArrowLeft className="size-4" />
                  Ver todos os serviços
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