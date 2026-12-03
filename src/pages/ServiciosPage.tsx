import { Link } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import { ArrowRight, CheckCircle, Smile, MapPin } from "lucide-react"
import { iconMap, servicios } from "@/data/siteData"

export function ServiciosPage() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Especialidades Odontológicas"
        description="Conoce nuestras 11 especialidades en OdontoCúcuta S.A.: Odontología General, Cirugía Maxilofacial, Ortodoncia, Implantología, Endodoncia, Odontopediatría, Rehabilitación Oral, Periodoncia, Estomatología, Bichectomía y Odontología Láser."
        canonicalUrl="/servicios"
      />

      {/* Hero */}
      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-20 lg:py-32">
        <div className="container-main text-center">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance mb-6">
            Especialidades
            <span className="text-primary"> Odontológicas</span>
          </h1>
          <p className="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto">
            {servicios.length} especialidades integradas bajo un mismo techo en Cúcuta y Pamplona para cuidar tu salud oral en cada etapa de la vida.
          </p>
        </div>
      </section>

      {/* Grid de Servicios */}
      <section className="section-padding">
        <div className="container-main">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicios.map((servicio) => {
              const Icon = iconMap[servicio.icono as keyof typeof iconMap] || Smile
              return (
                <article
                  key={servicio.slug}
                  className="group relative bg-white rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col"
                >
                  <div className="relative h-52 bg-linear-to-br from-primary/10 to-secondary/10 overflow-hidden">
                    <img
                      src={servicio.imagen}
                      alt={servicio.titulo}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-white via-white/20 to-transparent" aria-hidden="true" />
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-xs flex items-center justify-center shadow-xs">
                      <Icon className="w-5 h-5 text-primary" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="font-heading text-xl font-semibold mb-2">{servicio.titulo}</h2>
                      <p className="text-text-muted text-sm mb-4 line-clamp-2">{servicio.descripcionCorta}</p>
                      <ul className="space-y-2 mb-5" role="list">
                        {servicio.caracteristicas.slice(0, 3).map((carac, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-text-muted">
                            <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{carac}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="text-xs font-medium text-text-muted flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                        4 sedes
                      </span>
                      <Link
                        to={`/servicios/${servicio.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover transition-colors"
                      >
                        Ver más <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Detalle de cada servicio */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          {servicios.map((servicio, index) => {
            const Icon = iconMap[servicio.icono as keyof typeof iconMap] || Smile
            return (
              <article key={servicio.slug} className="mb-20 last:mb-0" id={servicio.slug}>
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                  <div className={index % 2 === 0 ? "" : "lg:order-last"}>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span>Especialidad</span>
                    </div>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">{servicio.titulo}</h2>
                    <p className="text-text-muted text-lg mb-6 leading-relaxed whitespace-pre-line">{servicio.descripcionLarga}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      {servicio.caracteristicas.map((carac, i) => (
                        <div key={i} className="flex items-start gap-2 p-3 bg-white rounded-lg border border-border">
                          <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                          <span className="text-sm text-text">{carac}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      {servicio.modalidad && (
                        <span className="text-sm font-medium text-primary">{servicio.modalidad}</span>
                      )}
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/servicios/${servicio.slug}`}>
                          Ver detalle completo <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="aspect-4/3 rounded-2xl bg-linear-to-br from-primary/10 to-secondary/10 flex items-center justify-center overflow-hidden border border-border">
                      <img
                        src={servicio.imagen}
                        alt={servicio.titulo}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="absolute -bottom-4 -right-4 md:-bottom-6 md:-right-6 w-20 h-20 rounded-2xl bg-white border border-border shadow-md flex items-center justify-center" aria-hidden="true">
                      <Icon className="w-9 h-9 text-primary" />
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-white">
        <div className="container-main text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">¿Necesitas orientación para tu tratamiento?</h2>
          <p className="text-white/85 text-lg max-w-2xl mx-auto mb-8">
            Agenda tu cita de valoración y recibe un diagnóstico claro en la sede de tu preferencia.
          </p>
          <Button size="xl" variant="secondary" asChild>
            <Link to="/cita">Agendar Valoración <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
