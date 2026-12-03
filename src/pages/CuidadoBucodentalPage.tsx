import { Link } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import { cuidadoBucodentalData } from "@/data/pacientesData"
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react"

export function CuidadoBucodentalPage() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Cuidado Bucodental"
        description="Guía práctica de higiene oral diaria, técnica correcta de cepillado dental y uso de seda dental en OdontoCúcuta S.A."
        canonicalUrl="/cuidado-bucodental"
      />

      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-16 lg:py-24">
        <div className="container-main max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5">
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Prevención e Higiene Oral</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Cuidado Bucodental
          </h1>
          <p className="text-lg text-text-muted leading-relaxed">
            {cuidadoBucodentalData.intro}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main max-w-4xl space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-white rounded-2xl border border-border p-6 shadow-xs">
              <h2 className="font-heading text-xl font-bold mb-4">Señales de una boca saludable</h2>
              <ul className="space-y-3">
                {cuidadoBucodentalData.senalesSalud.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-text">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-text-muted mt-4">
                Si tus encías duelen o sangran al cepillarte o sufres de mal aliento persistente, programa una valoración clínica.
              </p>
            </article>

            <article className="bg-white rounded-2xl border border-border p-6 shadow-xs">
              <h2 className="font-heading text-xl font-bold mb-4">¿Cómo practicar buena higiene bucal?</h2>
              <ul className="space-y-3">
                {cuidadoBucodentalData.habitosDiarios.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-text">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="bg-surface rounded-2xl border border-border p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold mb-6">Técnica para un cepillado correcto</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {cuidadoBucodentalData.tecnicaCepillado.map((step) => (
                <div key={step.paso} className="bg-white rounded-xl border border-border p-5">
                  <h3 className="font-heading font-semibold text-primary mb-2">{step.paso}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{step.detalle}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="bg-surface rounded-2xl border border-border p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold mb-6">Uso correcto de la seda o hilo dental</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {cuidadoBucodentalData.tecnicaSedaDental.map((step) => (
                <div key={step.paso} className="bg-white rounded-xl border border-border p-5">
                  <h3 className="font-heading font-semibold text-primary mb-2">{step.paso}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{step.detalle}</p>
                </div>
              ))}
            </div>
          </article>

          <div className="text-center pt-4">
            <Button size="lg" asChild>
              <Link to="/cita">
                Agendar Control o Limpieza <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
