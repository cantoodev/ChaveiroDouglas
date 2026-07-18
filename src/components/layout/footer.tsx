import { mainNavigation } from "@/lib/navigation"
import Image from "next/image"
import Link from "next/link"
import {
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react"

import { services } from "@/data/services"
import {
  getPhoneUrl,
  getWhatsAppUrl,
  siteConfig,
} from "@/lib/site"

const navigation = [
  {
    label: "Início",
    href: "/",
  },
  {
    label: "Serviços",
    href: "/servicos",
  },
  {
    label: "Sobre",
    href: "/#sobre",
  },
  {
    label: "Áreas atendidas",
    href: "/#areas-atendidas",
  },
  {
    label: "Avaliações",
    href: "/#avaliacoes",
  },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      id="contato"
      className="relative overflow-hidden border-t border-white/10 bg-[#060606] text-white"
    >
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#f5b800]/40 to-transparent"
      />

      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-[#f5b800]/5 blur-[130px]"
      />

      <div className="site-container relative">
        <div className="grid gap-12 py-16 sm:grid-cols-2 md:py-20 lg:grid-cols-[1.35fr_0.7fr_1fr_1.15fr] lg:gap-14">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="Ir para a página inicial"
              className="inline-block"
            >
              <Image
                src="/logo-douglas.svg"
                alt="Douglas Chaveiro"
                width={2000}
                height={486}
                className="h-auto w-[190px] brightness-0 invert"
              />
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-neutral-400">
              Serviços de chaveiro residencial, comercial e automotivo em
              Osasco e região, com atendimento rápido, seguro e direto.
            </p>

            <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/15 bg-emerald-400/[0.06] px-3.5 py-2">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-70" />

                <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
              </span>

              <span className="text-xs font-semibold text-neutral-300">
                Atendimento disponível 24 horas
              </span>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-extrabold tracking-[0.18em] text-neutral-500 uppercase">
              Navegação
            </h2>

            <nav
              aria-label="Navegação do rodapé"
              className="mt-6 flex flex-col items-start gap-4"
            >
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-neutral-300 transition-colors hover:text-[#f5b800]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-extrabold tracking-[0.18em] text-neutral-500 uppercase">
              Serviços
            </h2>

            <nav
              aria-label="Serviços de chaveiro"
              className="mt-6 flex flex-col items-start gap-4"
            >
              {services.map((service) => (
                <Link
                  key={service.slug}
                  href={`/servicos/${service.slug}`}
                  className="text-sm font-medium text-neutral-300 transition-colors hover:text-[#f5b800]"
                >
                  {service.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-extrabold tracking-[0.18em] text-neutral-500 uppercase">
              Contato
            </h2>

            <div className="mt-6 flex flex-col gap-5">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3"
              >
                <MessageCircle className="mt-0.5 size-4.5 shrink-0 text-[#f5b800]" />

                <div>
                  <p className="text-sm font-semibold text-neutral-200 transition-colors group-hover:text-[#f5b800]">
                    WhatsApp
                  </p>

                  <p className="mt-1 text-xs text-neutral-500">
                    Solicitar atendimento
                  </p>
                </div>
              </a>

              <a
                href={getPhoneUrl()}
                className="group flex items-start gap-3"
              >
                <Phone className="mt-0.5 size-4.5 shrink-0 text-[#f5b800]" />

                <div>
                  <p className="text-sm font-semibold text-neutral-200 transition-colors group-hover:text-[#f5b800]">
                    {siteConfig.phoneDisplay}
                  </p>

                  <p className="mt-1 text-xs text-neutral-500">
                    Ligue agora
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4.5 shrink-0 text-[#f5b800]" />

                <div>
                  <p className="text-sm font-semibold text-neutral-200">
                    {siteConfig.address.addressLocality},{" "}
                    {siteConfig.address.addressRegion}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-neutral-500">
                    {siteConfig.address.streetAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 size-4.5 shrink-0 text-[#f5b800]" />

                <div>
                  <p className="text-sm font-semibold text-neutral-200">
                    Atendimento 24 horas
                  </p>

                  <p className="mt-1 text-xs text-neutral-500">
                    Todos os dias da semana
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-xs text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} Douglas Chaveiro. Todos os direitos reservados.
          </p>

          <p className="max-w-md sm:text-right">
            Chaveiro 24 horas em Osasco e regiões próximas.
          </p>
        </div>
      </div>
    </footer>
  )
}