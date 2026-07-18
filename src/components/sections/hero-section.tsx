import {
  ArrowRight,
  BadgeCheck,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { getPhoneUrl, getWhatsAppUrl } from "@/lib/site"

const highlights = [
  {
    value: "24h",
    label: "atendimento todos os dias",
  },
  {
    value: "Osasco",
    label: "e regiões próximas",
  },
  {
    value: "Direto",
    label: "com o chaveiro",
  },
]

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative isolate flex min-h-svh overflow-hidden bg-[#080808]"
    >
      {/* Grade de fundo quase imperceptível */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.005]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Iluminação superior */}
      <div
        aria-hidden="true"
        className="absolute -top-72 left-1/2 h-[620px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/10 blur-[150px]"
      />

      {/* Iluminação lateral */}
      <div
        aria-hidden="true"
        className="absolute top-1/3 -left-72 size-[520px] rounded-full bg-[#f5b800]/[0.035] blur-[140px]"
      />

      <div className="site-container relative flex min-h-svh flex-1 flex-col items-center justify-center pt-28 pb-20 text-center sm:pt-32 sm:pb-24 md:pt-36">
        {/* Selo superior */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 backdrop-blur-md sm:gap-3 sm:px-4 sm:py-2.5">
          <div className="flex items-center gap-0.5 text-[#f5b800] sm:gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className="size-3 fill-current sm:size-3.5"
                strokeWidth={1.5}
              />
            ))}
          </div>

          <span className="h-4 w-px bg-white/15" />

          <span className="flex items-center gap-2 text-[11px] font-semibold text-neutral-300 sm:text-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />

              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>

            Chaveiro disponível 24 horas
          </span>
        </div>

        {/* Título */}
        <h1 className="text-balance mt-7 max-w-5xl text-[2.5rem] leading-[1.04] font-extrabold tracking-[-0.055em] text-white sm:mt-8 sm:text-5xl md:text-6xl lg:text-[4.75rem]">
          Precisou de um chaveiro?

          <span className="mt-1 block bg-gradient-to-r from-[#f5b800] via-[#ffd34d] to-[#e5a900] bg-clip-text text-transparent">
            O Douglas resolve rápido.
          </span>
        </h1>

        {/* Descrição */}
        <p className="text-balance mt-5 max-w-3xl text-sm leading-7 text-neutral-400 sm:mt-7 sm:text-lg sm:leading-8 md:text-xl md:leading-9">
          Atendimento residencial, comercial e automotivo em Osasco e região,
          com agilidade, segurança e contato direto pelo WhatsApp.
        </p>

        {/* Botões */}
        <div className="mt-7 flex w-full max-w-md flex-col gap-3 sm:mt-9 sm:max-w-xl sm:flex-row sm:justify-center">
          <Button
            asChild
            size="lg"
            className="
              h-[52px] w-full rounded-xl bg-[#f5b800] px-6
              text-sm font-extrabold text-neutral-950
              shadow-[0_0_35px_rgba(245,184,0,0.16)]
              transition-all
              hover:bg-[#e3aa00]
              hover:shadow-[0_0_45px_rgba(245,184,0,0.24)]
              sm:h-14 sm:flex-1 sm:px-7 sm:text-base
              [&_svg]:shrink-0
            "
          >
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              aria-label="Solicitar atendimento pelo WhatsApp"
              className="inline-flex w-full items-center justify-center gap-2"
            >
              <MessageCircle className="size-5" />

              <span>Preciso de atendimento</span>

              <ArrowRight className="size-4" />
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="
              h-[52px] w-full rounded-xl border border-white/15
              bg-white/[0.025] px-6
              text-sm font-bold text-white
              backdrop-blur-sm
              transition-all
              hover:border-white/25
              hover:bg-white/[0.07]
              hover:text-white
              sm:h-14 sm:flex-1 sm:px-7 sm:text-base
              [&_svg]:shrink-0
            "
          >
            <a
              href={getPhoneUrl()}
              aria-label="Ligar para Douglas Chaveiro"
              className="inline-flex w-full items-center justify-center gap-2"
            >
              <Phone className="size-5" />

              <span>Ligar agora</span>
            </a>
          </Button>
        </div>

        {/* Indicadores minimalistas */}
        <div className="mt-8 grid w-full max-w-4xl gap-2.5 sm:mt-11 sm:grid-cols-3 sm:gap-3">
          {highlights.map((item) => (
            <div
              key={item.value}
              className="
                relative flex min-h-[58px] items-center justify-center
                rounded-lg border border-white/[0.09]
                bg-white/[0.018] px-12 py-3
                backdrop-blur-sm
                transition-colors
                hover:border-white/[0.15]
                hover:bg-white/[0.035]
              "
            >
              <BadgeCheck
                aria-hidden="true"
                className="absolute left-4 size-5 text-emerald-400"
                strokeWidth={2}
              />

              <p className="text-center text-sm text-neutral-500">
                <span className="font-extrabold text-white">
                  {item.value}
                </span>{" "}
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Linha inferior */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
    </section>
  )
}