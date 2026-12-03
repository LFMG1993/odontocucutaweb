import { Link } from "react-router-dom"
import { AnimatedSection, Button } from "@/components/shared"
import { afiliateData, conveniosEmpresariales, formasDePago } from "@/data/pacientesData"
import { ArrowRight, Award, Building2, CheckCircle2, CreditCard } from "lucide-react"

export function AfiliateYConveniosSection() {
  return (
    <AnimatedSection className="section-padding bg-background">
      <div className="container-main">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
            Afiliación, Convenios y Formas de Pago
          </h2>
          <p className="text-text-muted text-lg">
            Accede a beneficios exclusivos durante todo el año, convenios empresariales por libranza y múltiples alternativas de financiación.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Tarjeta 1: Afíliate */}
          <article className="bg-white rounded-2xl border border-border p-7 flex flex-col justify-between hover:shadow-lg transition-shadow">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>{afiliateData.vigencia}</span>
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3">{afiliateData.titulo}</h3>
              <p className="text-text-muted text-sm mb-5">{afiliateData.subtitulo}</p>
              <ul className="space-y-2.5 text-sm text-text mb-6">
                {afiliateData.beneficios.slice(0, 5).map((beneficio, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{beneficio}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-4 border-t border-border">
              <Button variant="outline" className="w-full" asChild>
                <Link to="/afiliate">
                  Ver los 11 beneficios <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </article>

          {/* Tarjeta 2: Convenios Empresariales */}
          <article className="bg-white rounded-2xl border border-border p-7 flex flex-col justify-between hover:shadow-lg transition-shadow">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                <Building2 className="w-4 h-4" aria-hidden="true" />
                <span>{conveniosEmpresariales.length} entidades aliadas</span>
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3">Convenios Empresariales</h3>
              <p className="text-text-muted text-sm mb-5">
                Las empresas, fondos de empleados, cooperativas e instituciones educativas pueden beneficiar a sus colaboradores con descuento por libranza o crédito.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {conveniosEmpresariales.slice(0, 10).map((c) => (
                  <span
                    key={c.id}
                    className="px-2.5 py-1 rounded-lg bg-surface border border-border text-xs font-medium text-text"
                  >
                    {c.nombre}
                  </span>
                ))}
                <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-xs font-semibold text-primary">
                  +{conveniosEmpresariales.length - 10} más
                </span>
              </div>
            </div>
            <div className="pt-4 border-t border-border">
              <Button variant="outline" className="w-full" asChild>
                <Link to="/convenios">
                  Explorar convenios y requisitos <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </article>

          {/* Tarjeta 3: Formas de Pago */}
          <article className="bg-white rounded-2xl border border-border p-7 flex flex-col justify-between hover:shadow-lg transition-shadow">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>Facilidades de financiación</span>
              </div>
              <h3 className="font-heading text-2xl font-bold mb-3">Formas de Pago</h3>
              <p className="text-text-muted text-sm mb-5">
                Opciones flexibles diseñadas para que puedas iniciar y completar tu tratamiento odontológico sin contratiempos.
              </p>
              <ul className="space-y-3 text-sm text-text mb-6">
                {formasDePago.map((forma) => (
                  <li key={forma.id} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="font-medium">{forma.titulo}:</strong>{" "}
                      <span className="text-text-muted">{forma.descripcion}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-4 border-t border-border">
              <Button className="w-full" asChild>
                <Link to="/cita">
                  Solicitar valoración <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </article>
        </div>
      </div>
    </AnimatedSection>
  )
}
