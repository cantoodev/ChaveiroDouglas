import { MessageCircle, Phone } from "lucide-react"

import { getPhoneUrl, getWhatsAppUrl } from "@/lib/site"

export function MobileContactBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-white/95 p-3 backdrop-blur-xl lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-2">
        <a
          href={getPhoneUrl()}
          className="flex h-12 items-center justify-center gap-2 rounded-full border border-neutral-200 bg-white text-sm font-extrabold text-neutral-950"
        >
          <Phone className="size-4" />
          Ligar agora
        </a>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#f5b800] text-sm font-extrabold text-neutral-950"
        >
          <MessageCircle className="size-4" />
          WhatsApp
        </a>
      </div>
    </div>
  )
}