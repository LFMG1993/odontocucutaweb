import { Link } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import { afiliateData } from "@/data/pacientesData"
import { sedesConfig } from "@/data/siteConfig"
import { waLink } from "@/utils/contact"
import { ArrowRight, Award, CheckCircle2, MessageSquare, ShieldCheck } from "lucide-react"

export function AfiliatePage() {
  const sedePrincipal = sedesConfig[0]

  return (
    <div className="min-h-screen">
      <SEO
        title="Afíliate a OdontoCúcuta"
        description="Conoce los beneficios del programa anual Afíliate a OdontoCúcuta S.A.: consultas con especialistas, radiografías periapicales, descuentos del 30% en tratamientos, 50% en limpieza y más."
        canonicalUrl="/afiliate"
      />

      {/* Hero */}
      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-20 lg:py-28">
        <div className="container-main text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Award className="w-4 h-4" aria-hidden="true" />
            <span>{afiliateData.vigencia}</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold leading-tight text-balance mb-5">
            {afiliateData.titulo}
          </h1>
          <p className="text-lg text-text-muted leading-relaxed">
            {afiliateData.subtitulo}
          </p>
        </div>
      </section>

      {/* Beneficios */}
      <section className="section-padding">
        <div className="container-main max-w-5xl">
          <div className="bg-white rounded-3xl border border-border p-6 sm:p-10 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-border">
              <div>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold">Beneficios de tu Afiliación</h2>
                <p className="text-text-muted text-sm mt-1">Válido durante un año en nuestras 4 sedes de Cúcuta y Pamplona.</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold self-start sm:self-center">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                {afiliateData.vigencia}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {afiliateData.beneficios.map((beneficio, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-border/70">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-text">{beneficio}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-text-muted italic mb-8">
              * {afiliateData.nota} Para conocer tarifas vigentes y activar tu afiliación, comunícate con nuestras sedes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <a
                  href={waLink(
                    sedePrincipal.celular,
                    "Hola! Quisiera información y tarifa vigente para afiliarme al programa Afíliate a OdontoCúcuta."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="w-5 h-5 mr-2" aria-hidden="true" />
                  Afiliarme por WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/cita">
                  Agendar Cita <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
