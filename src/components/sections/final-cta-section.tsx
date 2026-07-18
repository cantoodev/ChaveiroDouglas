import {
  ArrowRight,
  BadgeCheck,
  Clock3,
  MessageCircle,
  Phone,
} from "lucide-react"

import { ScrollReveal } from "@/components/shared/scroll-reveal"
import { Button } from "@/components/ui/button"
import { getPhoneUrl, getWhatsAppUrl } from "@/lib/site"

const assurances = [
  "Atendimento 24 horas",
  "Contato direto com o chaveiro",
  "Osasco e regiões próximas",
]

export function FinalCtaSection() {
  return (
    <section
      id="contato-final"
      aria-labelledby="final-cta-heading"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#080808]"
    >
      <div className="site-container relative py-16 md:py-24 lg:py-28">
        <ScrollReveal
          direction="up"
          distance={28}
          amount={0.15}
          className="relative overflow-hidden rounded-[1.75rem] border border-white/[0.09] bg-[#0c0c0c] px-5 py-16 text-center sm:px-10 md:py-20 lg:px-16 lg:py-24"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.012]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />

          <div
            aria-hidden="true"
            className="absolute -top-64 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.065] blur-[150px]"
          />

          <div
            aria-hidden="true"
            className="absolute -right-40 -bottom-64 size-[520px] rounded-full bg-[#f5b800]/[0.035] blur-[150px]"
          />

          <div
            aria-hidden="true"
            className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#f5b800]/35 to-transparent"
          />

          <div className="relative mx-auto flex max-w-4xl flex-col items-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#f5b800]/20 bg-[#f5b800]/[0.07] px-4 py-2 text-xs font-extrabold tracking-[0.12em] text-[#f5b800] uppercase">
              <Clock3 className="size-4" />
              Atendimento disponível 24 horas
            </span>

            <h2
              id="final-cta-heading"
              className="text-balance mt-6 max-w-4xl text-3xl leading-[1.08] font-extrabold tracking-[-0.05em] text-white sm:text-4xl md:text-5xl lg:text-[3.75rem]"
            >
              Precisa de um chaveiro agora?{" "}
              <span className="bg-gradient-to-r from-[#f5b800] via-[#ffd65c] to-[#e7aa00] bg-clip-text text-transparent">
                Fale com o Douglas.
              </span>
            </h2>

            <p className="text-balance mt-6 max-w-2xl text-base leading-8 text-neutral-400 md:text-lg">
              Explique o problema, envie sua localização e consulte a
              disponibilidade para atendimento residencial, comercial ou
              automotivo em Osasco.
            </p>

            <div className="mt-9 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:justify-center">
              <Button
                asChild
                size="lg"
                className="h-14 w-full rounded-xl bg-[#f5b800] px-7 text-sm font-extrabold text-neutral-950 shadow-[0_0_40px_rgba(245,184,0,0.14)] transition-all hover:bg-[#e2aa00] hover:shadow-[0_0_50px_rgba(245,184,0,0.22)] sm:flex-1 sm:text-base"
              >
                <a
                  href={getWhatsAppUrl(
                    "Olá, Douglas! Estou no seu site e preciso de atendimento de chaveiro."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Solicitar atendimento pelo WhatsApp"
                >
                  <MessageCircle className="size-5" />
                  Solicitar atendimento
                  <ArrowRight className="size-4" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 w-full rounded-xl border-white/[0.12] bg-white/[0.025] px-7 text-sm font-bold text-white backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/[0.06] hover:text-white sm:flex-1 sm:text-base"
              >
                <a
                  href={getPhoneUrl()}
                  aria-label="Ligar para Douglas Chaveiro"
                >
                  <Phone className="size-5" />
                  Ligar agora
                </a>
              </Button>
            </div>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
              {assurances.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-neutral-500 sm:text-sm"
                >
                  <BadgeCheck className="size-4 shrink-0 text-emerald-400" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}