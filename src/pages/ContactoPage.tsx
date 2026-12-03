import { useState } from "react"
import { Link } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageSquare,
  Send,
  CheckCircle2,
  Building2,
  Calendar,
  ArrowRight,
} from "lucide-react"
import { sedes } from "@/data/siteData"
import { sedesConfig, siteConfig } from "@/data/siteConfig"
import { conveniosEmpresariales } from "@/data/pacientesData"
import { telLink, waLink } from "@/utils/contact"
import { cn } from "@/utils/cn"

export function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    sede: sedesConfig[0].id,
    asunto: "",
    mensaje: "",
    terminos: false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [whatsappUrl, setWhatsappUrl] = useState("")
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.nombre.trim()) newErrors.nombre = "El nombre es requerido"
    if (!formData.email.trim()) newErrors.email = "El correo es requerido"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Correo inválido"
    if (!formData.telefono.trim()) newErrors.telefono = "El teléfono es requerido"
    if (!formData.asunto.trim()) newErrors.asunto = "Selecciona un asunto"
    if (!formData.mensaje.trim()) newErrors.mensaje = "El mensaje es requerido"
    if (!formData.terminos) newErrors.terminos = "Debes autorizar el tratamiento de datos"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const sedeObj = sedesConfig.find((s) => s.id === formData.sede) ?? sedesConfig[0]
    const texto = [
      `Hola! Me comunico desde el formulario de Contacto / Sugerencias (${formData.asunto}).`,
      `Nombre: ${formData.nombre}`,
      `Tel: ${formData.telefono} | Email: ${formData.email}`,
      `Sede: ${sedeObj.nombre}`,
      `Mensaje: ${formData.mensaje}`,
    ].join("\n")

    const url = waLink(sedeObj.celular, texto)
    setWhatsappUrl(url)
    window.open(url, "_blank", "noopener,noreferrer")
    setSubmitSuccess(true)
  }

  const resetForm = () => {
    setSubmitSuccess(false)
    setFormData({
      nombre: "",
      email: "",
      telefono: "",
      sede: sedesConfig[0].id,
      asunto: "",
      mensaje: "",
      terminos: false,
    })
  }

  if (submitSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center py-20 px-4">
        <SEO title="Contacto y Sedes" description="Contáctanos en OdontoCúcuta S.A." canonicalUrl="/contacto" />
        <div className="text-center max-w-md bg-white rounded-2xl border border-border p-8 shadow-sm">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-green-600" aria-hidden="true" />
          </div>
          <h1 className="font-heading text-2xl font-bold mb-2">¡Solicitud Lista para Enviar!</h1>
          <p className="text-text-muted mb-6">
            Se abrió WhatsApp con tu mensaje dirigido a la sede seleccionada. También puedes escribirnos a {siteConfig.email}.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {whatsappUrl && (
              <Button asChild>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  Abrir WhatsApp
                </a>
              </Button>
            )}
            <Button variant="outline" onClick={resetForm}>
              Enviar otro mensaje
            </Button>
          </div>
        </div>
      </div>
    )
  }

  const sedePrincipal = sedesConfig[0]

  return (
    <div className="min-h-screen">
      <SEO
        title="Contacto, Sedes y Sugerencias"
        description="Direcciones, teléfonos, WhatsApp y horarios vigentes de las 4 sedes de OdontoCúcuta S.A. en Los Caobos, Atalaya, La Libertad y Pamplona."
        canonicalUrl="/contacto"
      />

      {/* Hero */}
      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-16 lg:py-24">
        <div className="container-main text-center">
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Sedes, Contacto y Sugerencias
          </h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Estamos aquí para ayudarte. Escríbenos, envíanos tus sugerencias o visítanos en nuestras cuatro sedes de Cúcuta y Pamplona.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Info de Contacto */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-2xl border border-border p-6">
                <h2 className="font-heading text-lg font-semibold mb-6">Canales Directos</h2>
                <div className="space-y-4">
                  <a
                    href={telLink(sedePrincipal.telefono)}
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface hover:bg-border/60 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      <Phone className="w-5 h-5 text-primary group-hover:text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">PBX Sede Principal</p>
                      <p className="font-medium text-text">607 595 5068</p>
                    </div>
                  </a>
                  <a
                    href={waLink(sedePrincipal.celular, "Hola! Deseo comunicarme con OdontoCúcuta S.A.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface hover:bg-border/60 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-colors">
                      <MessageSquare className="w-5 h-5 text-green-600 group-hover:text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">WhatsApp Principal</p>
                      <p className="font-medium text-text">318 144 1442</p>
                    </div>
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface hover:bg-border/60 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      <Mail className="w-5 h-5 text-primary group-hover:text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">Correo Institucional</p>
                      <p className="font-medium text-text">{siteConfig.email}</p>
                    </div>
                  </a>
                  <a
                    href={`mailto:${siteConfig.emailCitas}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface hover:bg-border/60 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      <Calendar className="w-5 h-5 text-primary group-hover:text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm text-text-muted">Correo Citas</p>
                      <p className="font-medium text-text">{siteConfig.emailCitas}</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-border p-6">
                <h2 className="font-heading text-lg font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" aria-hidden="true" />
                  Horarios de Atención
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="py-2 border-b border-border/50">
                    <p className="font-medium text-text mb-1">Sede Principal Los Caobos</p>
                    <p className="text-text-muted text-xs">Lun a Vie: 7:30 AM - 12:00 PM y 2:00 PM - 6:30 PM</p>
                    <p className="text-text-muted text-xs">Sábados: 8:00 AM - 12:00 PM y 2:00 PM - 6:00 PM</p>
                  </div>
                  <div className="py-2 border-b border-border/50">
                    <p className="font-medium text-text mb-1">Atalaya, La Libertad y Pamplona</p>
                    <p className="text-text-muted text-xs">Lun a Vie: 8:00 AM - 12:00 PM y 2:00 PM - 6:00 PM</p>
                    <p className="text-text-muted text-xs">Sábados: 8:30 AM - 12:00 PM</p>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-text-muted">Domingos y Festivos</span>
                    <span className="font-medium text-text">Cerrado</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Formulario */}
            <div id="sugerencias" className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-border p-6 md:p-8">
                <h2 className="font-heading text-2xl font-bold mb-2">Contáctenos / Sugerencias (PQRS)</h2>
                <p className="text-text-muted mb-6">
                  Completa el formulario para consultas, sugerencias, cambios de sede o solicitudes de convenio.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="nombre" className="block text-sm font-medium text-text mb-1">Nombre completo *</label>
                      <input
                        type="text"
                        id="nombre"
                        value={formData.nombre}
                        onChange={(e) => handleChange("nombre", e.target.value)}
                        className={cn(
                          "w-full px-4 py-3 rounded-lg border transition-colors",
                          errors.nombre ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                        )}
                        aria-invalid={!!errors.nombre}
                      />
                      {errors.nombre && <p className="mt-1 text-sm text-red-500" role="alert">{errors.nombre}</p>}
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-text mb-1">Correo electrónico *</label>
                      <input
                        type="email"
                        id="email"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className={cn(
                          "w-full px-4 py-3 rounded-lg border transition-colors",
                          errors.email ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                        )}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && <p className="mt-1 text-sm text-red-500" role="alert">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="telefono" className="block text-sm font-medium text-text mb-1">Teléfono / WhatsApp *</label>
                      <input
                        type="tel"
                        id="telefono"
                        value={formData.telefono}
                        onChange={(e) => handleChange("telefono", e.target.value)}
                        placeholder="3XX XXX XXXX"
                        className={cn(
                          "w-full px-4 py-3 rounded-lg border transition-colors",
                          errors.telefono ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                        )}
                        aria-invalid={!!errors.telefono}
                      />
                      {errors.telefono && <p className="mt-1 text-sm text-red-500" role="alert">{errors.telefono}</p>}
                    </div>
                    <div>
                      <label htmlFor="sede" className="block text-sm font-medium text-text mb-1">Sede de interés</label>
                      <select
                        id="sede"
                        value={formData.sede}
                        onChange={(e) => handleChange("sede", e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:ring-primary focus:border-primary transition-colors"
                      >
                        {sedes.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.nombre}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="asunto" className="block text-sm font-medium text-text mb-1">Asunto *</label>
                    <select
                      id="asunto"
                      value={formData.asunto}
                      onChange={(e) => handleChange("asunto", e.target.value)}
                      className={cn(
                        "w-full px-4 py-3 rounded-lg border bg-white transition-colors",
                        errors.asunto ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                      )}
                      aria-invalid={!!errors.asunto}
                    >
                      <option value="">Selecciona un tema</option>
                      <option value="Solicitar cita">Solicitar o reprogramar cita</option>
                      <option value="Información de tratamientos">Información de tratamientos</option>
                      <option value="Programa Afíliate">Información programa Afíliate</option>
                      <option value="Convenios empresariales">Convenios empresariales y formas de pago</option>
                      <option value="Sugerencia o felicitación">Sugerencia o felicitación</option>
                      <option value="Reclamo / PQR">Reclamo / PQRS</option>
                      <option value="Otro">Otro</option>
                    </select>
                    {errors.asunto && <p className="mt-1 text-sm text-red-500" role="alert">{errors.asunto}</p>}
                  </div>

                  <div>
                    <label htmlFor="mensaje" className="block text-sm font-medium text-text mb-1">Mensaje *</label>
                    <textarea
                      id="mensaje"
                      value={formData.mensaje}
                      onChange={(e) => handleChange("mensaje", e.target.value)}
                      rows={5}
                      placeholder="Cuéntanos tu solicitud, sugerencia o inquietud..."
                      className={cn(
                        "w-full px-4 py-3 rounded-lg border transition-colors resize-none",
                        errors.mensaje ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                      )}
                      aria-invalid={!!errors.mensaje}
                    />
                    {errors.mensaje && <p className="mt-1 text-sm text-red-500" role="alert">{errors.mensaje}</p>}
                  </div>

                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="terminos"
                      checked={formData.terminos}
                      onChange={(e) => handleChange("terminos", e.target.checked)}
                      className="w-4 h-4 mt-0.5 text-primary border-border rounded focus:ring-primary"
                      required
                    />
                    <label htmlFor="terminos" className="text-sm text-text">
                      Acepto la{" "}
                      <Link to="/ley-proteccion-de-datos" className="text-primary hover:underline">
                        Ley de Protección de Datos (Ley 1581 de 2012)
                      </Link>{" "}
                      y autorizo ser contactado por OdontoCúcuta S.A. *
                    </label>
                  </div>
                  {errors.terminos && <p className="text-sm text-red-500" role="alert">{errors.terminos}</p>}

                  <Button type="submit" className="w-full md:w-auto" size="lg">
                    <Send className="w-5 h-5 mr-2" aria-hidden="true" />
                    Enviar por WhatsApp
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* Sedes */}
          <div id="sedes" className="mt-16">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-8 text-center">Nuestras Sedes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sedes.map((sede) => (
                <article key={sede.id} className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-shadow flex flex-col justify-between p-5">
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4" aria-hidden="true">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-heading text-lg font-semibold mb-3">{sede.nombre}</h3>
                    <div className="space-y-2 text-sm text-text-muted mb-5">
                      <p className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{sede.direccion}</span>
                      </p>
                      {sede.telefono && (
                        <p className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                          <span>PBX/Tel: {sede.telefono}</span>
                        </p>
                      )}
                      <p className="flex items-center gap-2">
                        <MessageSquare className="w-4 h-4 text-green-600 shrink-0" aria-hidden="true" />
                        <span>Cel/WA: {sede.celular}</span>
                      </p>
                      <p className="flex items-start gap-2 text-xs">
                        <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{sede.horario}</span>
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-3 border-t border-border">
                    <Button variant="outline" size="sm" asChild>
                      <a href={sede.mapaUrl} target="_blank" rel="noopener noreferrer">
                        Mapa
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
        </div>
      </section>

      {/* Convenios Empresariales */}
      <section id="convenios" className="section-padding bg-surface">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">Red de Convenios Empresariales</h2>
            <p className="text-text-muted">
              Contamos con {conveniosEmpresariales.length} convenios activos con empresas, fondos de empleados, cooperativas e instituciones educativas para descuento por libranza o crédito.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto mb-8">
            {conveniosEmpresariales.slice(0, 18).map((convenio) => (
              <div
                key={convenio.id}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-border text-sm font-medium text-text shadow-2xs"
              >
                <Building2 className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>{convenio.nombre}</span>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/convenios">
                Ver los {conveniosEmpresariales.length} convenios y requisitos <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
