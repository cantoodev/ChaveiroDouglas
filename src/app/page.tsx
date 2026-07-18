import { Footer } from "@/components/layout/footer"
import { Header } from "@/components/layout/header"
import { LocalBusinessJsonLd } from "@/components/seo/local-business-json-ld"
import { AboutSection } from "@/components/sections/about-section"
import { FinalCtaSection } from "@/components/sections/final-cta-section"
import { HeroSection } from "@/components/sections/hero-section"
import { ServiceAreasSection } from "@/components/sections/service-areas-section"
import { ServicesSection } from "@/components/sections/services-section"
import { TestimonialsSection } from "@/components/sections/testimonials-section"
import { MobileContactBar } from "@/components/shared/mobile-contact-bar"
import { ScrollReveal } from "@/components/shared/scroll-reveal"

export default function Home() {
  return (
    <>
      <LocalBusinessJsonLd />

      <Header />

      <main className="bg-[#080808] pb-[76px] lg:pb-0">
        <HeroSection />

        <ScrollReveal
          direction="up"
          distance={36}
          amount={0.05}
        >
          <ServicesSection />
        </ScrollReveal>

        <AboutSection />
        <ServiceAreasSection />
        <TestimonialsSection />
        <FinalCtaSection />
      </main>

      <Footer />
      <MobileContactBar />
    </>
  )
}