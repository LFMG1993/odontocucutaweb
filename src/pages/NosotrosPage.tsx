import { Link } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  FileText,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
  Eye,
  Award,
} from "lucide-react"
import { sedes } from "@/data/siteData"
import { siteConfig } from "@/data/siteConfig"
import { estadosFinancieros, infoInstitucional } from "@/data/pacientesData"
import { telLink } from "@/utils/contact"
import { cn } from "@/utils/cn"

const aniosTrayectoria = Math.max(30, new Date().getFullYear() - siteConfig.anioInicio)

export function NosotrosPage() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Nosotros — Trayectoria, Misión y Visión"
        description="Conoce la historia de OdontoCúcuta S.A. desde 1992, nuestra misión, visión, objetivos de calidad, estados financieros y cuatro sedes en Cúcuta y Pamplona."
        canonicalUrl="/nosotros"
      />

      {/* Hero */}
      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-20 lg:py-32">
        <div className="container-main">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Building2 className="w-4 h-4" aria-hidden="true" />
              <span>OdontoCúcuta S.A. • Desde {siteConfig.anioInicio}</span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance mb-6">
              {aniosTrayectoria}+ Años Cuidando
              <span className="text-primary"> Sonrisas</span>
            </h1>
            <p className="text-lg sm:text-xl text-text-muted max-w-3xl mx-auto leading-relaxed mb-6">
              {infoInstitucional.quienesSomos}
            </p>
            <p className="text-base text-text-muted max-w-2xl mx-auto leading-relaxed">
              {infoInstitucional.trayectoriaResumen}
            </p>
          </div>
        </div>
      </section>

      {/* Misión, Visión y Objetivos de Calidad */}
      <section id="mision-vision" className="section-padding bg-surface">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <article className="bg-white p-8 rounded-2xl border border-border shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5" aria-hidden="true">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-heading text-2xl font-bold mb-3">Misión</h2>
              <p className="text-text-muted leading-relaxed">{infoInstitucional.mision}</p>
            </article>

            <article className="bg-white p-8 rounded-2xl border border-border shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5" aria-hidden="true">
                <Eye className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-heading text-2xl font-bold mb-3">Visión</h2>
              <p className="text-text-muted leading-relaxed">{infoInstitucional.vision}</p>
            </article>
          </div>

          <div id="calidad" className="bg-white p-8 rounded-2xl border border-border shadow-xs">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0" aria-hidden="true">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-bold">Objetivos de Calidad</h2>
                <p className="text-sm text-text-muted">Compromiso permanente con la bioseguridad, oportunidad y satisfacción del paciente.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {infoInstitucional.objetivosCalidad.map((objetivo, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 rounded-xl bg-surface border border-border/70">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm text-text leading-relaxed">{objetivo}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Nuestra Trayectoria / Timeline */}
      <section id="historia" className="section-padding">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Nuestra Trayectoria</h2>
            <p className="text-text-muted text-lg">
              Más de tres décadas de historia institucional en Norte de Santander.
            </p>
          </div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 lg:-translate-x-1/2" aria-hidden="true" />
            <div className="space-y-10 relative">
              {infoInstitucional.historia.map((item, i) => (
                <div
                  key={item.anio}
                  className={cn(
                    "relative flex items-start pl-12 lg:pl-0",
                    i % 2 === 0 ? "lg:pr-[calc(50%+2rem)]" : "lg:pl-[calc(50%+2rem)]"
                  )}
                >
                  <div
                    className="absolute left-4 lg:left-1/2 top-6 w-5 h-5 rounded-full bg-primary border-4 border-white -translate-x-1/2 z-10 shadow-xs"
                    aria-hidden="true"
                  />
                  <div className={cn("flex-1 bg-white p-6 rounded-xl border border-border shadow-xs", i % 2 === 0 ? "lg:text-right" : "")}>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{item.anio}</span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold mb-2">{item.titulo}</h3>
                    <p className="text-text-muted text-sm sm:text-base leading-relaxed">{item.descripcion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transparencia y Estados Financieros */}
      <section id="estados-financieros" className="section-padding bg-surface">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Transparencia Institucional</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Estados Financieros</h2>
            <p className="text-text-muted text-base sm:text-lg">
              La salud en Colombia goza de amparo constitucional y legal; por ello ponemos a disposición pública nuestros estados financieros y dictámenes de revisor fiscal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {estadosFinancieros.map((doc) => (
              <article key={doc.periodo} className="bg-white rounded-2xl border border-border p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0" aria-hidden="true">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wider font-semibold">Vigencia</p>
                    <h3 className="font-heading text-lg font-bold text-text">{doc.periodo}</h3>
                  </div>
                </div>
                <div className="flex flex-col gap-2 text-sm">
                  {doc.estadosUrl && (
                    <a
                      href={doc.estadosUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3 py-2 rounded-lg bg-surface hover:bg-primary/5 text-text hover:text-primary transition-colors"
                    >
                      <span>Estados Financieros</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {doc.dictamenUrl && (
                    <a
                      href={doc.dictamenUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3 py-2 rounded-lg bg-surface hover:bg-primary/5 text-text hover:text-primary transition-colors"
                    >
                      <span>Dictamen Revisor Fiscal</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {doc.notasUrl && (
                    <a
                      href={doc.notasUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3 py-2 rounded-lg bg-surface hover:bg-primary/5 text-text hover:text-primary transition-colors"
                    >
                      <span>Notas a los Estados</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                  {doc.revelacionesUrl && (
                    <a
                      href={doc.revelacionesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3 py-2 rounded-lg bg-surface hover:bg-primary/5 text-text hover:text-primary transition-colors"
                    >
                      <span>Revelaciones</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sedes */}
      <section id="sedes" className="section-padding">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Nuestras Sedes</h2>
            <p className="text-text-muted text-lg">4 ubicaciones en Cúcuta y Pamplona para estar siempre cerca de ti.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sedes.map((sede) => (
              <article key={sede.id} className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-shadow p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0" aria-hidden="true">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold">{sede.nombre}</h3>
                  </div>
                </div>
                <div className="space-y-2.5 text-sm text-text-muted mb-6">
                  <p className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{sede.direccion}</span>
                  </p>
                  {sede.telefono && (
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                      <span>Teléfono / PBX: {sede.telefono}</span>
                    </p>
                  )}
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span>Celular / WhatsApp: {sede.celular}</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{sede.horario}</span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <a href={sede.mapaUrl} target="_blank" rel="noopener noreferrer">
                      Ver en Mapa
                    </a>
                  </Button>
                  <Button size="sm" asChild>
                    <a href={telLink(sede.celular)}>Llamar</a>
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-white">
        <div className="container-main text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Confía tu sonrisa a profesionales</h2>
          <p className="text-white/85 text-lg max-w-2xl mx-auto mb-8">
            Agenda tu valoración diagnóstica en cualquiera de nuestras cuatro sedes. Conoce también los beneficios de nuestro programa Afíliate.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="xl" variant="secondary" asChild>
              <Link to="/cita">
                Agendar Mi Cita <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" className="border-white/40 text-white hover:bg-white/10" asChild>
              <Link to="/afiliate">Conocer Afíliate</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
