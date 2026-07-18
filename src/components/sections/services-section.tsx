import {
  ArrowUpRight,
  Building2,
  CarFront,
  DoorOpen,
  Fingerprint,
  KeyRound,
  LockKeyhole,
  MessageCircle,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { getWhatsAppUrl } from "@/lib/site"

const services = [
  {
    icon: DoorOpen,
    title: "Abertura de portas",
    description:
      "Abertura residencial com cuidado para reduzir o risco de danos à porta e à fechadura.",
  },
  {
    icon: CarFront,
    title: "Chaveiro automotivo",
    description:
      "Abertura de veículos e soluções para chaves automotivas em situações emergenciais.",
  },
  {
    icon: Fingerprint,
    title: "Chaves codificadas",
    description:
      "Serviços especializados para chaves automotivas codificadas e sistemas eletrônicos.",
  },
  {
    icon: LockKeyhole,
    title: "Troca de fechaduras",
    description:
      "Troca, manutenção e instalação de fechaduras residenciais e comerciais.",
  },
  {
    icon: KeyRound,
    title: "Cópia de chaves",
    description:
      "Produção de cópias para diferentes modelos de chaves com precisão e agilidade.",
  },
  {
    icon: Building2,
    title: "Atendimento comercial",
    description:
      "Soluções para lojas, escritórios, condomínios e outros estabelecimentos.",
  },
]

export function ServicesSection() {
  return (
    <section
      id="servicos"
      className="section-spacing relative overflow-hidden bg-[#090909]"
    >
      {/* Linha superior */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      {/* Iluminação superior central */}
      <div
        aria-hidden="true"
        className="absolute -top-72 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.045] blur-[150px]"
      />

      {/* Iluminação lateral */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 -right-64 size-[500px] -translate-y-1/2 rounded-full bg-[#f5b800]/[0.025] blur-[150px]"
      />

      <div className="site-container relative">
        {/* Cabeçalho centralizado */}
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="inline-flex items-center rounded-full border border-[#f5b800]/20 bg-[#f5b800]/[0.07] px-4 py-2 text-xs font-extrabold tracking-[0.14em] text-[#f5b800] uppercase">
            Nossos serviços
          </span>

          <h2 className="text-balance mt-6 text-3xl leading-tight font-extrabold tracking-[-0.045em] text-white sm:text-4xl md:text-5xl lg:text-[3.5rem]">
            Soluções rápidas para{" "}
            <span className="bg-gradient-to-r from-[#f5b800] via-[#ffd34d] to-[#f0ad00] bg-clip-text text-transparent">
              cada situação.
            </span>
          </h2>

          <p className="text-balance mt-6 max-w-2xl text-base leading-8 text-neutral-400 md:text-lg">
            Atendimento residencial, comercial e automotivo realizado com{" "}
            <span className="font-semibold text-neutral-200">
              agilidade, segurança
            </span>{" "}
            e comunicação direta.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <article
                key={service.title}
                className="group relative min-h-[290px] overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#f5b800]/25 hover:bg-white/[0.045]"
              >
                {/* Brilho superior do card */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
                />

                {/* Brilho no hover */}
                <div
                  aria-hidden="true"
                  className="absolute -top-24 -right-24 size-48 rounded-full bg-[#f5b800]/0 blur-3xl transition-colors duration-500 group-hover:bg-[#f5b800]/[0.06]"
                />

                <div className="relative flex items-start justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl border border-[#f5b800]/15 bg-[#f5b800]/[0.07] text-[#f5b800] transition duration-300 group-hover:scale-105 group-hover:border-[#f5b800]/30 group-hover:bg-[#f5b800]/[0.11]">
                    <Icon className="size-5" />
                  </div>

                  <span className="bg-gradient-to-b from-neutral-600 to-neutral-800 bg-clip-text text-sm font-extrabold text-transparent">
                    0{index + 1}
                  </span>
                </div>

                <div className="relative">
                  <h3 className="mt-8 text-xl font-extrabold tracking-[-0.025em] text-white transition-colors group-hover:text-[#ffd34d]">
                    {service.title}
                  </h3>

                  <p className="mt-3 leading-7 text-neutral-400">
                    {service.description}
                  </p>

                  <a
                    href={getWhatsAppUrl(
                      `Olá, Douglas! Preciso de informações sobre o serviço de ${service.title}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-[#f5b800]"
                  >
                    Solicitar atendimento

                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            )
          })}
        </div>

        {/* CTA inferior */}
        <div className="mt-12 flex flex-col items-center text-center">
          <p className="mb-5 text-sm text-neutral-500">
            Não encontrou o serviço que precisa?
          </p>

          <Button
            asChild
            size="lg"
            className="h-14 rounded-xl bg-[#f5b800] px-7 font-extrabold text-neutral-950 shadow-[0_0_35px_rgba(245,184,0,0.12)] transition-all hover:bg-[#e2aa00] hover:shadow-[0_0_45px_rgba(245,184,0,0.2)]"
          >
            <a
              href={getWhatsAppUrl(
                "Olá, Douglas! Gostaria de saber se você realiza o serviço que preciso."
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="size-5" />
              Consultar outro serviço
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}