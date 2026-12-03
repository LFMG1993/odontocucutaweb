import { Link, useParams } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import { iconMap, servicios } from "@/data/siteData"
import { sedesConfig, siteConfig } from "@/data/siteConfig"
import { waLink } from "@/utils/contact"
import { ArrowLeft, ArrowRight, CheckCircle, Clock, CreditCard, MapPin, ShieldCheck, Smile, Star } from "lucide-react"

export function ServicioDetallePage() {
  const { slug } = useParams<{ slug: string }>()
  const servicio = servicios.find((s) => s.slug === slug)

  if (!servicio) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background via-surface to-primary/5 px-4">
        <div className="text-center">
          <h1 className="font-heading text-3xl font-bold mb-4">Servicio no encontrado</h1>
          <Button asChild>
            <Link to="/servicios">Ver todos los servicios</Link>
          </Button>
        </div>
      </div>
    )
  }

  const ServiceIcon = iconMap[servicio.icono as keyof typeof iconMap] || Smile
  const sedePrincipal = sedesConfig[0]
  const otrosServicios = servicios.filter((s) => s.slug !== servicio.slug).slice(0, 4)

  return (
    <div className="min-h-screen">
      <SEO
        title={servicio.titulo}
        description={servicio.descripcionCorta}
        canonicalUrl={`/servicios/${servicio.slug}`}
      />

      {/* Hero del Servicio */}
      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-16 lg:py-24">
        <div className="container-main">
          <div className="max-w-4xl">
            <Link to="/servicios" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-primary transition-colors mb-6">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Volver a Especialidades
            </Link>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              <ServiceIcon className="w-4 h-4" aria-hidden="true" />
              <span>Especialidad Odontológica</span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance mb-6">
              {servicio.titulo}
            </h1>
            <p className="text-lg sm:text-xl text-text-muted max-w-2xl leading-relaxed">
              {servicio.descripcionCorta}
            </p>
          </div>
        </div>
      </section>

      {/* Info Rápida */}
      <section className="py-5 bg-white border-b border-border sticky top-16 z-30">
        <div className="container-main">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            {servicio.modalidad && (
              <div className="flex items-center gap-2 text-primary font-medium">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>{servicio.modalidad}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-text-muted">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>4 sedes en Cúcuta y Pamplona</span>
            </div>
            <div className="flex items-center gap-2 text-text-muted">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>Lun–Vie desde 7:30 AM · Sábados</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contenido Principal */}
      <section className="section-padding">
        <div className="container-main">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contenido principal */}
            <div className="lg:col-span-2 space-y-12">
              <div className="rounded-2xl overflow-hidden border border-border aspect-16/9 max-h-96 bg-surface">
                <img
                  src={servicio.imagen}
                  alt={servicio.titulo}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Descripción completa */}
              <article>
                <h2 className="font-heading text-2xl font-bold mb-4">¿En qué consiste?</h2>
                <div className="text-text-muted leading-relaxed whitespace-pre-line">{servicio.descripcionLarga}</div>
              </article>

              {/* Características */}
              <article>
                <h2 className="font-heading text-2xl font-bold mb-6">¿Qué atendemos?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {servicio.caracteristicas.map((carac, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 bg-white rounded-xl border border-border hover:shadow-md transition-shadow">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-text text-sm sm:text-base">{carac}</span>
                    </div>
                  ))}
                </div>
              </article>

              {/* Beneficios */}
              <article>
                <h2 className="font-heading text-2xl font-bold mb-6">Beneficios para ti</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {servicio.beneficios.map((beneficio, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 bg-surface rounded-xl border border-border">
                      <Star className="w-5 h-5 text-accent shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="text-text text-sm sm:text-base">{beneficio}</span>
                    </div>
                  ))}
                </div>
              </article>

              {/* Otras especialidades */}
              <article>
                <h2 className="font-heading text-2xl font-bold mb-6">Otras especialidades</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {otrosServicios.map((otro) => {
                    const OtroIcon = iconMap[otro.icono as keyof typeof iconMap] || Smile
                    return (
                      <Link
                        key={otro.slug}
                        to={`/servicios/${otro.slug}`}
                        className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border hover:shadow-md transition-shadow group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <OtroIcon className="w-5 h-5 text-primary" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-medium text-text group-hover:text-primary transition-colors">{otro.titulo}</p>
                          <p className="text-xs text-text-muted line-clamp-1">{otro.descripcionCorta}</p>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </article>
            </div>

            {/* Sidebar - CTA y Facilidades */}
            <div className="space-y-6">
              <div className="bg-primary text-white rounded-2xl p-6 lg:p-8">
                <h3 className="font-heading text-xl sm:text-2xl font-bold mb-3">¿Listo para empezar?</h3>
                <p className="text-white/85 mb-6 text-sm sm:text-base">
                  Agenda tu consulta de valoración en cualquiera de nuestras 4 sedes. Te orientamos y formulamos tu plan personalizado.
                </p>
                <div className="flex flex-col gap-3">
                  <Button size="lg" variant="secondary" className="w-full" asChild>
                    <Link to="/cita">
                      Agendar Mi Cita <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="w-full border-white/40 text-white hover:bg-white/10" asChild>
                    <a
                      href={waLink(
                        sedePrincipal.celular,
                        `Hola! Quisiera información y disponibilidad de cita para ${servicio.titulo}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      WhatsApp: 318 144 1442
                    </a>
                  </Button>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-border p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <CreditCard className="w-5 h-5 text-primary" aria-hidden="true" />
                  <h3 className="font-heading text-lg font-semibold">Beneficios y Financiación</h3>
                </div>
                <p className="text-sm text-text-muted leading-relaxed">
                  Contamos con el programa anual <strong>Afíliate</strong> (con descuentos de hasta 30% según tratamiento), convenios empresariales por libranza, crédito hasta 48 meses, Sistecrédito y todas las tarjetas.
                </p>
                <div className="flex flex-col gap-2 pt-2">
                  <Link to="/afiliate" className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1">
                    Ver programa Afíliate <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link to="/formas-de-pago" className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1">
                    Ver formas de pago <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link to="/convenios" className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1">
                    Ver convenios empresariales <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="bg-surface rounded-2xl border border-border p-6">
                <h3 className="font-heading text-base font-semibold mb-3">Nuestras Sedes</h3>
                <ul className="space-y-2 text-xs text-text-muted">
                  {sedesConfig.map((s) => (
                    <li key={s.id}>
                      <strong className="text-text">{s.nombreCorto}:</strong> {s.direccion}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-text-muted mt-3">Atención desde {siteConfig.anioInicio}.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="section-padding bg-primary text-white">
        <div className="container-main text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Tu salud oral en manos confiables</h2>
          <p className="text-white/85 text-lg max-w-2xl mx-auto mb-8">
            Más de tres décadas brindando asistencia odontológica completa en Cúcuta y Pamplona.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="xl" variant="secondary" asChild>
              <Link to="/cita">
                Agendar Valoración <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" className="border-white/40 text-white hover:bg-white/10" asChild>
              <Link to="/contacto">Ver Sedes y Teléfonos</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
