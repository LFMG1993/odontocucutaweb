import { Link } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import { derechosDeberesData } from "@/data/pacientesData"
import { ArrowRight, CheckCircle2, FileText, ShieldCheck } from "lucide-react"

export function DerechosDeberesPage() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Derechos y Deberes del Paciente"
        description="Acta de Derechos y Deberes de los pacientes de OdontoCúcuta S.A. en Cúcuta y Pamplona."
        canonicalUrl="/derechos-y-deberes"
      />

      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-16 lg:py-24">
        <div className="container-main max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5">
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Carta de Atención al Usuario</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Derechos y Deberes del Paciente
          </h1>
          <p className="text-lg text-text-muted leading-relaxed">
            {derechosDeberesData.actaSaludo}
          </p>
          <p className="text-sm font-semibold text-primary mt-4">
            {derechosDeberesData.firmante} — {derechosDeberesData.cargo}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main max-w-5xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <article className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-2.5 mb-6">
                <ShieldCheck className="w-6 h-6 text-primary" aria-hidden="true" />
                <h2 className="font-heading text-2xl font-bold">Derechos del Paciente</h2>
              </div>
              <ol className="space-y-4">
                {derechosDeberesData.derechos.map((derecho, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-sm sm:text-base text-text leading-relaxed">{derecho}</span>
                  </li>
                ))}
              </ol>
            </article>

            <article className="bg-surface rounded-2xl border border-border p-6 sm:p-8">
              <div className="flex items-center gap-2.5 mb-6">
                <CheckCircle2 className="w-6 h-6 text-primary" aria-hidden="true" />
                <h2 className="font-heading text-2xl font-bold">Deberes del Paciente</h2>
              </div>
              <ol className="space-y-4">
                {derechosDeberesData.deberes.map((deber, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-white border border-border text-text text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-sm sm:text-base text-text leading-relaxed">{deber}</span>
                  </li>
                ))}
              </ol>
            </article>
          </div>

          <div className="mt-10 text-center">
            <Button size="lg" variant="outline" asChild>
              <Link to="/contacto#sugerencias">
                Canales de Atención y Sugerencias <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
