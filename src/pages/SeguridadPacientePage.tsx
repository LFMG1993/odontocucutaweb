import { Link } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import { seguridadPacienteData } from "@/data/pacientesData"
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react"

export function SeguridadPacientePage() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Seguridad del Paciente"
        description="Política de Seguridad del Paciente, comité institucional, protocolos de bioseguridad y protección radiológica en OdontoCúcuta S.A."
        canonicalUrl="/seguridad-del-paciente"
      />

      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-16 lg:py-24">
        <div className="container-main max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Calidad y Bioseguridad</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Seguridad del Paciente
          </h1>
          <p className="text-lg text-text-muted leading-relaxed">
            La seguridad del paciente busca minimizar los riesgos durante tu atención odontológica mediante protocolos verificables y mejora continua.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main max-w-4xl space-y-8">
          <article className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-xs">
            <h2 className="font-heading text-2xl font-bold mb-4">Nuestra Política Institucional</h2>
            <p className="text-text-muted leading-relaxed">{seguridadPacienteData.politicaGeneral}</p>
          </article>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="bg-surface rounded-2xl border border-border p-6">
              <h2 className="font-heading text-xl font-bold mb-4">Durante tu atención clínica</h2>
              <ul className="space-y-3">
                {seguridadPacienteData.verificacionAtencion.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-text">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bg-surface rounded-2xl border border-border p-6">
              <h2 className="font-heading text-xl font-bold mb-4">Toma de Radiografía Periapical</h2>
              <p className="text-sm text-text-muted mb-4">Cuando te tomen una radiografía periapical debes fijarte en:</p>
              <ul className="space-y-3">
                {seguridadPacienteData.radiografiaPeriapical.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-text">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-xs">
            <h2 className="font-heading text-2xl font-bold mb-4">¿Sabías que en OdontoCúcuta…?</h2>
            <ul className="space-y-3">
              {seguridadPacienteData.protocolosClinicos.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-text">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bg-surface rounded-2xl border border-border p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold mb-4">Recomendaciones para una buena atención</h2>
            <ul className="space-y-3">
              {seguridadPacienteData.recomendacionesAtencion.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-text-muted">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Button size="lg" asChild>
              <Link to="/derechos-y-deberes">
                Ver Derechos y Deberes <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contacto#sugerencias">Enviar Sugerencia o Reporte</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
