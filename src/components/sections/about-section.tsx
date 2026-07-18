import {
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { ScrollReveal } from "@/components/shared/scroll-reveal"
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/shared/scroll-stagger"
import { getWhatsAppUrl } from "@/lib/site"

const benefits = [
  {
    icon: Clock3,
    title: "Atendimento 24 horas",
    description:
      "Disponibilidade todos os dias para atendimentos emergenciais.",
  },
  {
    icon: MapPin,
    title: "Chaveiro em Osasco",
    description:
      "Atendimento local em Osasco e regiões próximas.",
  },
  {
    icon: ShieldCheck,
    title: "Serviço transparente",
    description:
      "Orientação e informações sobre o serviço antes do atendimento.",
  },
]

export function AboutSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#070707]"
    >
      {/* Iluminação central discreta */}
      <div
        aria-hidden="true"
        className="absolute -top-72 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.04] blur-[160px]"
      />

      <div
        aria-hidden="true"
        className="absolute bottom-[-280px] left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.025] blur-[160px]"
      />

      <div className="site-container relative py-20 md:py-28 lg:py-32">
        {/* Conteúdo principal */}
        <ScrollReveal
          direction="up"
          distance={28}
          amount={0.15}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#f5b800]/20 bg-[#f5b800]/[0.07] px-4 py-2 text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
            <BadgeCheck className="size-4" />
            Sobre o Chaveiro Douglas
          </span>

          <h2
            id="about-heading"
            className="text-balance mt-6 max-w-4xl text-3xl leading-[1.08] font-extrabold tracking-[-0.05em] text-white sm:text-4xl md:text-5xl lg:text-[3.6rem]"
          >
            Atendimento local, direto e com o{" "}
            <span className="bg-gradient-to-r from-[#f5b800] via-[#ffd65c] to-[#e7aa00] bg-clip-text text-transparent">
              cuidado que a situação exige.
            </span>
          </h2>

          <div className="mt-7 max-w-3xl space-y-4 text-base leading-8 text-neutral-400 md:text-lg">
            <p>
              O Chaveiro Douglas realiza atendimento de chaveiro 24 horas em
              Osasco para residências, estabelecimentos comerciais e veículos.
            </p>

            <p>
              O contato é feito diretamente com o profissional responsável.
              Você explica o problema, informa sua localização e recebe as
              orientações iniciais antes do atendimento.
            </p>
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-7 text-neutral-500 md:text-base">
            Abertura de portas, abertura automotiva, troca de fechaduras, troca
            de segredo, cópia de chaves e codificação de chaves automotivas.
          </p>

          <Button
            asChild
            size="lg"
            className="mt-9 h-14 w-full rounded-xl bg-[#f5b800] px-7 font-extrabold text-neutral-950 shadow-[0_0_35px_rgba(245,184,0,0.12)] transition-all hover:bg-[#e2aa00] hover:shadow-[0_0_45px_rgba(245,184,0,0.2)] sm:w-auto"
          >
            <a
              href={getWhatsAppUrl(
                "Olá, Douglas! Gostaria de solicitar um atendimento de chaveiro."
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="size-5" />
              Falar diretamente com o Douglas
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </ScrollReveal>

        {/* Diferenciais */}
        <ScrollStagger
          className="mx-auto mt-14 grid max-w-5xl gap-3 md:grid-cols-3"
          delay={0.1}
          stagger={0.1}
          amount={0.15}
        >
          {benefits.map((benefit) => {
            const Icon = benefit.icon

            return (
              <ScrollStaggerItem
                key={benefit.title}
                className="h-full"
                distance={24}
              >
                <article className="group flex h-full flex-col items-center rounded-xl border border-white/[0.08] bg-white/[0.018] px-6 py-7 text-center transition-colors duration-300 hover:border-white/[0.14] hover:bg-white/[0.035]">
                  <div className="flex size-11 items-center justify-center rounded-xl border border-[#f5b800]/15 bg-[#f5b800]/[0.07] text-[#f5b800] transition-transform duration-300 group-hover:scale-105">
                    <Icon className="size-5" />
                  </div>

                  <h3 className="mt-5 text-sm font-extrabold text-white">
                    {benefit.title}
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-6 text-neutral-500">
                    {benefit.description}
                  </p>
                </article>
              </ScrollStaggerItem>
            )
          })}
        </ScrollStagger>

        {/* Indicador final */}
        <ScrollReveal
          direction="none"
          delay={0.2}
          className="mx-auto mt-8 flex max-w-5xl justify-center"
        >
          <div className="inline-flex items-center gap-2.5 text-center text-sm text-neutral-500">
            <BadgeCheck className="size-5 shrink-0 text-emerald-400" />

            <span>
              Atendimento direto, sem formulários ou etapas desnecessárias.
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}