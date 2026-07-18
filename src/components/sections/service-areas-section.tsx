import {
  ArrowUpRight,
  BadgeCheck,
  ChevronDown,
  MapPin,
  MapPinned,
  MessageCircle,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { ScrollReveal } from "@/components/shared/scroll-reveal"
import {
  ScrollStagger,
  ScrollStaggerItem,
} from "@/components/shared/scroll-stagger"
import { getWhatsAppUrl } from "@/lib/site"

const featuredAreas = [
  "Centro",
  "Bela Vista",
  "Jaguaribe",
  "Quitaúna",
  "Presidente Altino",
  "Vila Yara",
  "Pestana",
  "Km 18",
  "Rochdale",
  "Bussocaba",
  "Bonfim",
  "Novo Osasco",
]

const allAreas = [
  "Adalgisa",
  "Aliança",
  "Ayrosa",
  "Bandeiras",
  "Baronesa",
  "Bela Vista",
  "Bonança",
  "Bonfim",
  "Bussocaba",
  "Castelo Branco",
  "Centro",
  "Cidade das Flores",
  "Cidade de Deus",
  "Cipava",
  "City Bussocaba",
  "Conceição",
  "Conjunto Metalúrgicos",
  "Continental",
  "Helena Maria",
  "IAPI",
  "Industrial Altino",
  "Industrial Anhanguera",
  "Industrial Autonomistas",
  "Industrial Centro",
  "Industrial Mazzei",
  "Industrial Remédios",
  "Jaguaribe",
  "Jardim D'Abril",
  "Jardim das Flores",
  "Jardim Elvira",
  "Jardim Roberto",
  "Km 18",
  "Munhoz Júnior",
  "Mutinga",
  "Novo Osasco",
  "Padroeira",
  "Paiva Ramos",
  "Pestana",
  "Piratininga",
  "Platina",
  "Portal D'Oeste",
  "Presidente Altino",
  "Quitaúna",
  "Raposo Tavares",
  "Remédios",
  "Rochdale",
  "Santa Fé",
  "Santa Maria",
  "Santo Antônio",
  "São Pedro",
  "Setor Militar",
  "Três Montanhas",
  "Umuarama",
  "Veloso",
  "Vila Campesina",
  "Vila Menck",
  "Vila Militar",
  "Vila Osasco",
  "Vila Yara",
  "Vila Yolanda",
]

export function ServiceAreasSection() {
  return (
    <section
      id="areas-atendidas"
      aria-labelledby="service-areas-heading"
      className="relative overflow-hidden border-t border-white/[0.07] bg-[#090909]"
    >
      {/* Iluminação decorativa */}
      <div
        aria-hidden="true"
        className="absolute -top-72 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[#f5b800]/[0.04] blur-[160px]"
      />

      <div
        aria-hidden="true"
        className="absolute top-1/2 -right-72 size-[520px] -translate-y-1/2 rounded-full bg-[#f5b800]/[0.025] blur-[160px]"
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
            <MapPinned className="size-4" />
            Áreas atendidas
          </span>

          <h2
            id="service-areas-heading"
            className="text-balance mt-6 max-w-4xl text-3xl leading-[1.08] font-extrabold tracking-[-0.05em] text-white sm:text-4xl md:text-5xl lg:text-[3.6rem]"
          >
            Chaveiro em Osasco,{" "}
            <span className="bg-gradient-to-r from-[#f5b800] via-[#ffd65c] to-[#e7aa00] bg-clip-text text-transparent">
              perto de você.
            </span>
          </h2>

          <p className="text-balance mt-6 max-w-3xl text-base leading-8 text-neutral-400 md:text-lg">
            Atendimento residencial, comercial e automotivo em bairros de
            todas as regiões de Osasco, com contato direto para consultar a
            disponibilidade e o deslocamento.
          </p>
        </ScrollReveal>

        {/* Indicador principal */}
        <ScrollReveal
          direction="none"
          delay={0.1}
          className="mx-auto mt-10 max-w-5xl"
        >
          <div className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] px-6 py-6 text-center sm:flex-row sm:text-left">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[0.07] text-emerald-400">
                <BadgeCheck className="size-6" />
              </div>

              <div>
                <h3 className="font-extrabold text-white">
                  Atendimento em Osasco e regiões próximas
                </h3>

                <p className="mt-1 text-sm leading-6 text-neutral-500">
                  Envie sua localização para confirmar a estimativa de
                  deslocamento.
                </p>
              </div>
            </div>

            <a
              href={getWhatsAppUrl(
                "Olá, Douglas! Estou em Osasco e gostaria de confirmar se você atende minha localização."
              )}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-extrabold text-[#f5b800] transition-colors hover:text-[#ffd65c]"
            >
              Consultar localização
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </ScrollReveal>

        {/* Bairros em destaque */}
        <ScrollStagger
          className="mx-auto mt-5 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4"
          delay={0.1}
          stagger={0.04}
          amount={0.1}
        >
          {featuredAreas.map((area) => (
            <ScrollStaggerItem
              key={area}
              className="h-full"
              distance={18}
            >
              <article className="group flex h-full min-h-[68px] items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.018] px-4 py-3 transition-colors duration-300 hover:border-[#f5b800]/20 hover:bg-white/[0.035]">
                <MapPin className="size-4 shrink-0 text-[#f5b800]" />

                <h3 className="text-sm font-bold text-neutral-300 transition-colors group-hover:text-white">
                  {area}
                </h3>
              </article>
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>

        {/* Lista completa */}
        <ScrollReveal
          direction="up"
          distance={22}
          className="mx-auto mt-5 max-w-5xl"
        >
          <details className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.018]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-5 py-5 text-left sm:px-6">
              <div>
                <h3 className="text-sm font-extrabold text-white">
                  Ver todos os bairros atendidos
                </h3>

                <p className="mt-1 text-xs leading-5 text-neutral-500">
                  Consulte a relação completa das áreas de atendimento em
                  Osasco.
                </p>
              </div>

              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.025] text-neutral-400">
                <ChevronDown className="size-4 transition-transform duration-300 group-open:rotate-180" />
              </span>
            </summary>

            <div className="border-t border-white/[0.07] px-5 py-6 sm:px-6">
              <ul className="columns-2 gap-x-8 md:columns-3 lg:columns-4">
                {allAreas.map((area) => (
                  <li
                    key={area}
                    className="mb-3 flex break-inside-avoid items-center gap-2 text-sm leading-6 text-neutral-500"
                  >
                    <span className="size-1.5 shrink-0 rounded-full bg-[#f5b800]/70" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </details>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal
          direction="up"
          distance={22}
          delay={0.1}
          className="mx-auto mt-10 flex max-w-3xl flex-col items-center text-center"
        >
          <p className="text-sm leading-7 text-neutral-500">
            Não encontrou seu bairro ou está em uma cidade próxima?
          </p>

          <Button
            asChild
            size="lg"
            className="mt-5 h-14 w-full rounded-xl bg-[#f5b800] px-7 font-extrabold text-neutral-950 shadow-[0_0_35px_rgba(245,184,0,0.12)] transition-all hover:bg-[#e2aa00] hover:shadow-[0_0_45px_rgba(245,184,0,0.2)] sm:w-auto"
          >
            <a
              href={getWhatsAppUrl(
                "Olá, Douglas! Gostaria de confirmar se você atende minha região."
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="size-5" />
              Confirmar atendimento na minha região
            </a>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}