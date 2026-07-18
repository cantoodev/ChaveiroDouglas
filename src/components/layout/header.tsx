"use client"

import { mainNavigation } from "@/lib/navigation"
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, MessageCircle, Phone } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { getPhoneUrl, getWhatsAppUrl, siteConfig } from "@/lib/site"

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

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24)
    }

    handleScroll()

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <header
      className={[
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        isScrolled
          ? "border-b border-white/[0.08] bg-black/60 shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-2xl"
          : "border-b border-transparent bg-transparent",
      ].join(" ")}
    >
      <div
        className={[
          "site-container flex items-center justify-between gap-8 transition-all duration-500",
          isScrolled ? "h-16 md:h-[72px]" : "h-20 md:h-24",
        ].join(" ")}
      >
        <Link
          href="/"
          aria-label="Ir para a página inicial"
          className="relative block w-[168px] shrink-0 sm:w-[185px]"
        >
          <Image
            src="/logo-douglas.svg"
            alt="Douglas Chaveiro"
            width={2000}
            height={486}
            priority
            className="h-auto w-full brightness-0 invert"
          />
        </Link>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-7 lg:flex"
        >
          {mainNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="relative text-sm font-semibold text-neutral-300 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            variant="ghost"
            asChild
            className="text-neutral-300 hover:bg-white/[0.06] hover:text-white"
          >
            <a
              href={getPhoneUrl()}
              aria-label={`Ligar para ${siteConfig.name}`}
            >
              <Phone className="size-4" />
              {siteConfig.phoneDisplay}
            </a>
          </Button>

          <Button
            asChild
            className="h-11 rounded-xl bg-[#f5b800] px-5 font-extrabold text-neutral-950 shadow-none hover:bg-[#e2aa00]"
          >
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noreferrer"
              aria-label="Chamar Douglas Chaveiro no WhatsApp"
            >
              <MessageCircle className="size-4" />
              Falar no WhatsApp
            </a>
          </Button>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="rounded-xl border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08] hover:text-white lg:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="size-5" />
            </Button>
          </SheetTrigger>

          <SheetContent className="w-[88%] max-w-sm border-l-white/10 bg-[#090909] px-0 text-white">
            <SheetHeader className="border-b border-white/10 px-6 pb-5">
              <SheetTitle className="sr-only">
                Menu de navegação
              </SheetTitle>

              <SheetClose asChild>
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
                    className="h-auto w-[180px] brightness-0 invert"
                  />
                </Link>
              </SheetClose>
            </SheetHeader>

            <div className="flex h-full flex-col px-6 py-7">
              <nav
                aria-label="Navegação mobile"
                className="flex flex-col"
              >
                {mainNavigation.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="border-b border-white/[0.08] py-5 text-lg font-bold text-neutral-200 transition-colors hover:text-[#f5b800]"
                    >
                      {item.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-auto space-y-3 pb-8">
                <Button
                  asChild
                  variant="outline"
                  className="h-12 w-full rounded-xl border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.07] hover:text-white"
                >
                  <a href={getPhoneUrl()}>
                    <Phone className="size-4" />
                    Ligar agora
                  </a>
                </Button>

                <Button
                  asChild
                  className="h-12 w-full rounded-xl bg-[#f5b800] font-extrabold text-neutral-950 hover:bg-[#e2aa00]"
                >
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle className="size-4" />
                    Chamar no WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}