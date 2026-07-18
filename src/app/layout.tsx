import type {
  Metadata,
  Viewport,
} from "next"
import { Manrope } from "next/font/google"

import { MotionProvider } from "@/components/providers/motion-provider"
import { siteConfig } from "@/lib/site"

import "./globals.css"

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  applicationName: siteConfig.name,

  title: {
    default: "Chaveiro 24 Horas em Osasco | Douglas Chaveiro",
    template: "%s | Douglas Chaveiro",
  },

  description: siteConfig.description,

  authors: [
    {
      name: siteConfig.name,
      url: siteConfig.url,
    },
  ],

  creator: siteConfig.name,
  publisher: siteConfig.name,

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: siteConfig.name,

    title: "Chaveiro 24 Horas em Osasco | Douglas Chaveiro",

    description:
      "Atendimento residencial, comercial e automotivo 24 horas em Osasco e região.",
  },

  twitter: {
    card: "summary_large_image",

    title: "Chaveiro 24 Horas em Osasco | Douglas Chaveiro",

    description:
      "Atendimento residencial, comercial e automotivo 24 horas em Osasco e região.",
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "Serviços locais",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080808",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={manrope.variable}
    >
      <body>
        <MotionProvider>
          {children}
        </MotionProvider>
      </body>
    </html>
  )
}