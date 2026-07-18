import {
  ArrowUpRight,
  BadgeCheck,
  MessageCircle,
  Quote,
  Star,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { ScrollReveal } from "@/components/shared/scroll-reveal"
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/shared/scroll-stagger"
import { getWhatsAppUrl } from "@/lib/site"

const googleReviewsUrl =
  "https://share.google/LFol4zM5GAF4XnDPr"

const reviews = [
  {
    author: "Patricia Silva",
    initials: "PS",
    source: "Avaliação de cliente",
    rating: 5,
    quote:
      "O senhor Douglas é super respeitoso, eficiente, preço justo e me ajudou demais.",
    context:
      "A cliente relatou atendimento no fim de semana, solução sem danos à porta e troca cuidadosa da fechadura.",
  },

  /*
   * Adicione as próximas avaliações reais seguindo este modelo:
   *
   * {
   *   author: "Nome do cliente",
   *   initials: "NC",
   *   source: "Avaliação no Google",
   *   rating: 5,
   *   quote: "Trecho real da avaliação.",
   *   context: "Resumo opcional do atendimento.",
   * },
   */
]

function getReviewsGridClass() {
  if (reviews.length === 1) {
    return "mx-auto max-w-xl grid-cols-1"
  }

  if (reviews.length === 2) {
    return "mx-auto max-w-4xl md:grid-cols-2"
  }

  return "mx-auto max-w-6xl md:grid-cols-2 lg:grid-cols-3"
}

export function TestimonialsSection() {
  return (
    <section
      id="avaliacoes"
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#070707]"
    >
      {/* Iluminação superior */}
      <div
        aria-hidden="true"
        className="absolute -top-72 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.035] blur-[160px]"
      />

      {/* Iluminação lateral */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 -left-72 size-[500px] -translate-y-1/2 rounded-full bg-[#f5b800]/[0.02] blur-[160px]"
      />

      <div className="site-container relative py-20 md:py-28 lg:py-32">
        {/* Cabeçalho */}
        <ScrollReveal
          direction="up"
          distance={28}
          amount={0.15}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f5b800]/20 bg-[#f5b800]/[0.07] px-4 py-2 text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
            <BadgeCheck className="size-4" />
            Avaliações de clientes
          </span>

          <h2
            id="testimonials-heading"
            className="text-balance mt-6 text-3xl leading-[1.08] font-extrabold tracking-[-0.05em] text-white sm:text-4xl md:text-5xl lg:text-[3.6rem]"
          >
            O que nossos clientes{" "}
            <span className="bg-gradient-to-r from-[#f5b800] via-[#ffd65c] to-[#e7aa00] bg-clip-text text-transparent">
              dizem
            </span>
          </h2>

          <p className="text-balance mt-5 max-w-2xl text-base leading-8 text-neutral-400 md:text-lg">
            Experiências de clientes que precisaram de atendimento residencial,
            comercial ou automotivo em Osasco.
          </p>
        </ScrollReveal>

        {/* Indicador do Google */}
        <ScrollReveal
          direction="none"
          delay={0.1}
          className="mx-auto mt-8 flex justify-center"
        >
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-white/[0.09] bg-white/[0.025] px-4 py-2.5 transition-colors hover:border-white/[0.16] hover:bg-white/[0.045]"
          >
            <div className="flex items-center gap-0.5 text-[#f5b800]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  className="size-3.5 fill-current"
                  strokeWidth={1.5}
                />
              ))}
            </div>

            <span className="h-4 w-px bg-white/10" />

            <span className="text-xs text-neutral-400 sm:text-sm">
              <strong className="font-extrabold text-white">
                67+
              </strong>{" "}
              avaliações associadas ao Google
            </span>
          </a>
        </ScrollReveal>

        {/* Depoimentos */}
        <ScrollStagger
          className={`mt-12 grid gap-4 ${getReviewsGridClass()}`}
          delay={0.1}
          stagger={0.1}
          amount={0.1}
        >
          {reviews.map((review, index) => (
            <ScrollStaggerItem
              key={`${review.author}-${index}`}
              className="h-full"
              distance={24}
            >
              <article className="group relative flex h-full min-h-[360px] flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#f5b800]/25 hover:bg-white/[0.04] sm:p-8">
                {/* Linha superior */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f5b800]/30 to-transparent"
                />

                {/* Brilho no hover */}
                <div
                  aria-hidden="true"
                  className="absolute -top-28 -right-28 size-56 rounded-full bg-[#f5b800]/0 blur-3xl transition-colors duration-500 group-hover:bg-[#f5b800]/[0.045]"
                />

                <div className="relative">
                  <Quote
                    className="size-8 text-[#f5b800]/55"
                    strokeWidth={1.8}
                  />

                  <div
                    className="mt-5 flex items-center gap-1 text-[#f5b800]"
                    aria-label={`${review.rating} estrelas`}
                  >
                    {Array.from({
                      length: review.rating,
                    }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="size-4 fill-current"
                        strokeWidth={1.5}
                      />
                    ))}
                  </div>

                  <blockquote className="mt-5 text-base leading-8 text-neutral-300">
                    “{review.quote}”
                  </blockquote>

                  <p className="mt-4 text-sm leading-7 text-neutral-500">
                    {review.context}
                  </p>
                </div>

                <footer className="relative mt-auto flex items-center gap-3 border-t border-white/[0.08] pt-6">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full border border-[#f5b800]/15 bg-[#f5b800]/[0.08] text-xs font-extrabold text-[#f5b800]">
                    {review.initials}
                  </div>

                  <div>
                    <p className="text-sm font-extrabold text-white">
                      {review.author}
                    </p>

                    <p className="mt-1 text-xs text-neutral-500">
                      {review.source}
                    </p>
                  </div>
                </footer>
              </article>
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>

        {/* Ações */}
        <ScrollReveal
          direction="up"
          distance={22}
          delay={0.1}
          className="mx-auto mt-10 flex max-w-3xl flex-col items-center gap-3 text-center sm:flex-row sm:justify-center"
        >
          <Button
            asChild
            variant="outline"
            className="h-13 w-full rounded-xl border-white/10 bg-white/[0.025] px-6 font-bold text-white hover:border-white/20 hover:bg-white/[0.06] hover:text-white sm:w-auto"
          >
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
            >
              Ver avaliações no Google
              <ArrowUpRight className="size-4" />
            </a>
          </Button>

          <Button
            asChild
            className="h-13 w-full rounded-xl bg-[#f5b800] px-6 font-extrabold text-neutral-950 shadow-[0_0_30px_rgba(245,184,0,0.1)] hover:bg-[#e2aa00] sm:w-auto"
          >
            <a
              href={getWhatsAppUrl(
                "Olá, Douglas! Vi as avaliações no site e gostaria de solicitar atendimento."
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="size-4.5" />
              Solicitar atendimento
            </a>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}