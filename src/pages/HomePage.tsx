import {
  HeroSection,
  StatsSection,
  ServiciosDestacados,
  PorQueElegirnos,
  AfiliateYConveniosSection,
  FAQSection,
} from "@/components/landing/sections/homepage"
import { SEO } from "@/components/shared"

export function HomePage() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Clínica Odontológica en Cúcuta"
        description="OdontoCúcuta S.A.: asistencia odontológica completa desde 1992. Ortodoncia, implantología, endodoncia, cirugía maxilofacial, odontología láser y más en 4 sedes de Norte de Santander."
        canonicalUrl="/"
      />
      <HeroSection />
      <StatsSection />
      <ServiciosDestacados />
      <PorQueElegirnos />
      <AfiliateYConveniosSection />
      <FAQSection />
    </div>
  )
}
