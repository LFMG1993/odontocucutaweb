import { Link } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import { cuidadosPostoperatoriosData } from "@/data/pacientesData"
import { sedesConfig } from "@/data/siteConfig"
import { telLink, waLink } from "@/utils/contact"
import { AlertCircle, CheckCircle2, HeartPulse, MessageSquare, Phone } from "lucide-react"

export function CuidadosPostoperatoriosPage() {
  const sedePrincipal = sedesConfig[0]

  return (
    <div className="min-h-screen">
      <SEO
        title="Cuidados Postoperatorios"
        description="Instrucciones y síntomas normales después de una intervención quirúrgica, extracción dental o implantes dentales en OdontoCúcuta S.A."
        canonicalUrl="/cuidados-postoperatorios"
      />

      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-16 lg:py-24">
        <div className="container-main max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5">
            <HeartPulse className="w-4 h-4" aria-hidden="true" />
            <span>Guía para Pacientes</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Cuidados Postoperatorios
          </h1>
          <p className="text-lg text-text-muted leading-relaxed">
            {cuidadosPostoperatoriosData.intro}
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main max-w-4xl space-y-10">
          <article className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-xs">
            <h2 className="font-heading text-2xl font-bold mb-6">Instrucciones después de la intervención quirúrgica</h2>
            <ul className="space-y-4">
              {cuidadosPostoperatoriosData.instrucciones.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-text leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="bg-surface rounded-2xl border border-border p-6 sm:p-8">
            <div className="flex items-center gap-2.5 mb-5">
              <AlertCircle className="w-5 h-5 text-primary" aria-hidden="true" />
              <h2 className="font-heading text-2xl font-bold">Síntomas postoperatorios normales</h2>
            </div>
            <ul className="space-y-4">
              {cuidadosPostoperatoriosData.sintomasNormales.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-text-muted leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <div className="bg-primary text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-xl font-bold mb-2">¿Tienes dudas durante tu recuperación?</h3>
              <p className="text-white/85 text-sm">
                Comunícate con nuestra línea principal (PBX 607 595 5068 / WhatsApp 318 144 1442) o con la sede donde fuiste atendido.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button variant="secondary" asChild>
                <a
                  href={waLink(sedePrincipal.celular, "Hola! Tengo una consulta sobre mis cuidados postoperatorios.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="w-4 h-4 mr-2" aria-hidden="true" />
                  WhatsApp
                </a>
              </Button>
              <Button variant="outline" className="border-white/40 text-white hover:bg-white/10" asChild>
                <a href={telLink(sedePrincipal.telefono)}>
                  <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
                  Llamar PBX
                </a>
              </Button>
              <Button variant="outline" className="border-white/40 text-white hover:bg-white/10" asChild>
                <Link to="/contacto">Ver Sedes</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
