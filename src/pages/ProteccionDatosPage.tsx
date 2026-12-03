import { Link } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import { proteccionDatosData } from "@/data/pacientesData"
import { sedes } from "@/data/siteData"
import { siteConfig } from "@/data/siteConfig"
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react"

export function ProteccionDatosPage() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Ley de Protección de Datos — Habeas Data"
        description="Aviso de Privacidad y política de tratamiento de datos personales de OdontoCúcuta S.A. (NIT 800165163-2) en cumplimiento de la Ley 1581 de 2012."
        canonicalUrl="/ley-proteccion-de-datos"
      />

      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-16 lg:py-24">
        <div className="container-main max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-5">
            <ShieldCheck className="w-4 h-4" aria-hidden="true" />
            <span>Ley 1581 de 2012 • NIT {siteConfig.nit}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            {proteccionDatosData.titulo}
          </h1>
          <p className="text-lg text-text-muted">{proteccionDatosData.subtitulo}</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main max-w-4xl space-y-8">
          <article className="bg-white rounded-2xl border border-border p-6 sm:p-8 shadow-xs space-y-5">
            {proteccionDatosData.parrafos.map((p, idx) => (
              <p key={idx} className="text-text-muted leading-relaxed">
                {p}
              </p>
            ))}
            <div className="p-4 rounded-xl bg-surface border border-border text-sm text-text">
              <strong>Declaración de autorización:</strong> {proteccionDatosData.autorizacionTexto}
            </div>
          </article>

          <article className="bg-surface rounded-2xl border border-border p-6 sm:p-8">
            <h2 className="font-heading text-2xl font-bold mb-4">Canales para ejercer tus derechos (Consultas y Reclamos)</h2>
            <p className="text-sm text-text-muted mb-6">
              Los titulares de datos personales pueden ejercer sus derechos de acceso, actualización, rectificación, cancelación u oposición a través de los siguientes canales vigentes:
            </p>
            <div className="mb-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-border text-sm font-medium text-primary hover:border-primary transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {siteConfig.email}
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sedes.map((sede) => (
                <div key={sede.id} className="bg-white rounded-xl border border-border p-4 text-sm space-y-1.5">
                  <p className="font-semibold text-text">{sede.nombre}</p>
                  <p className="text-xs text-text-muted flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{sede.direccion}</span>
                  </p>
                  <p className="text-xs text-text-muted flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                    <span>
                      {sede.telefono ? `Tel: ${sede.telefono} · ` : ""}Cel/WA: {sede.celular}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </article>

          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/contacto">
                Ir a Contacto y PQRS <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
