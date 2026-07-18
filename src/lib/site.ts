export const siteConfig = {
  name: "Douglas Chaveiro",
  shortName: "Chaveiro Douglas",

  url: "https://www.chaveirodouglas.com.br",

  description:
    "Chaveiro 24 horas em Osasco para serviços residenciais, comerciais e automotivos. Abertura de portas e veículos, troca de fechaduras, cópia de chaves e chaves codificadas.",

  phoneDisplay: "(11) 99008-1756",
  phoneNumber: "5511990081756",
  phoneInternational: "+5511990081756",

  whatsappMessage:
    "Olá, Douglas! Encontrei seu site e preciso de atendimento de chaveiro.",

  address: {
    streetAddress: "Av. Lucianinho Meli, 506 - Vila Osasco",
    addressLocality: "Osasco",
    addressRegion: "SP",
    postalCode: "06080-015",
    addressCountry: "BR",
  },

  serviceArea: "Osasco e região",

  serviceAreas: [
    "Osasco",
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
  ],

  services: [
    {
      name: "Abertura de portas",
      description:
        "Abertura de portas residenciais e comerciais em Osasco.",
    },
    {
      name: "Chaveiro automotivo",
      description:
        "Abertura de veículos e atendimento para chaves automotivas.",
    },
    {
      name: "Chaves codificadas",
      description:
        "Codificação de chaves automotivas e telecomandos.",
    },
    {
      name: "Troca de fechaduras",
      description:
        "Troca e instalação de fechaduras residenciais e comerciais.",
    },
    {
      name: "Cópia de chaves",
      description:
        "Cópia de chaves residenciais, comerciais e automotivas.",
    },
    {
      name: "Troca de segredo",
      description:
        "Alteração do segredo da fechadura sem substituição completa.",
    },
  ],

  links: {
    google: "https://share.google/LFol4zM5GAF4XnDPr",
    instagram: "",
  },

  lastUpdated: "2026-07-17",
} as const

export function getWhatsAppUrl(
  message: string = siteConfig.whatsappMessage
) {
  return `https://wa.me/${siteConfig.phoneNumber}?text=${encodeURIComponent(
    message
  )}`
}

export function getPhoneUrl() {
  return `tel:${siteConfig.phoneInternational}`
}