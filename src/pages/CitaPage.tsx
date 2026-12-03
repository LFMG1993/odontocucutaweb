import { useState } from "react"
import { Link } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import { ArrowRight, Calendar, Phone, Mail, AlertCircle, CheckCircle2, FileText, MessageSquare } from "lucide-react"
import { sedesConfig, siteConfig } from "@/data/siteConfig"
import { telLink, waLink } from "@/utils/contact"
import { cn } from "@/utils/cn"

const pasos = [
  { numero: 1, titulo: "Datos Personales", descripcion: "Información básica y sede" },
  { numero: 2, titulo: "Motivo de Consulta", descripcion: "Especialidad y horario" },
  { numero: 3, titulo: "Confirmación", descripcion: "Envío por WhatsApp" },
]

const motivosConsulta = [
  "Valoración / Cita por primera vez",
  "Odontología General / Limpieza",
  "Ortodoncia General",
  "Implantología",
  "Endodoncia (conductos)",
  "Cirugía Maxilofacial / Cordales",
  "Periodoncia (encías)",
  "Odontopediatría (niños 3 a 14 años)",
  "Rehabilitación Oral / Prótesis",
  "Estomatología",
  "Bichectomía",
  "Odontología Láser",
  "Urgencia dental no traumática",
  "Convenio E.P.S.",
  "Cambio de sede o especialista",
  "Otro motivo",
]

interface CitaFormState {
  nombre: string
  apellido: string
  telefono: string
  email: string
  documento: string
  fechaNacimiento: string
  sede: string
  motivo: string
  descripcion: string
  tieneRadiografia: boolean
  preferenciaHorario: string
  terminos: boolean
  tratamientoDatos: boolean
}

const initialFormState: CitaFormState = {
  nombre: "",
  apellido: "",
  telefono: "",
  email: "",
  documento: "",
  fechaNacimiento: "",
  sede: sedesConfig[0].id,
  motivo: "",
  descripcion: "",
  tieneRadiografia: false,
  preferenciaHorario: "mañana",
  terminos: false,
  tratamientoDatos: false,
}

export function CitaPage() {
  const [pasoActual, setPasoActual] = useState(1)
  const [formData, setFormData] = useState<CitaFormState>(initialFormState)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [whatsappUrl, setWhatsappUrl] = useState("")
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const sedeSeleccionada = sedesConfig.find((s) => s.id === formData.sede) ?? sedesConfig[0]

  const validatePaso1 = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.nombre.trim()) newErrors.nombre = "Nombre es requerido"
    if (!formData.apellido.trim()) newErrors.apellido = "Apellido es requerido"
    if (!formData.telefono.trim()) newErrors.telefono = "Teléfono es requerido"
    else if (!/^[\d\s+-]{7,}$/.test(formData.telefono)) newErrors.telefono = "Teléfono inválido"
    if (!formData.email.trim()) newErrors.email = "Correo es requerido"
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Correo inválido"
    if (!formData.documento.trim()) newErrors.documento = "Documento es requerido"
    if (!formData.fechaNacimiento) newErrors.fechaNacimiento = "Fecha de nacimiento es requerida"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePaso2 = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.motivo) newErrors.motivo = "Selecciona un motivo de consulta"
    if (!formData.descripcion.trim()) newErrors.descripcion = "Cuéntanos brevemente tu caso"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validatePaso3 = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.terminos) newErrors.terminos = "Debes aceptar la confirmación de contacto"
    if (!formData.tratamientoDatos) newErrors.tratamientoDatos = "Debes autorizar el tratamiento de datos"
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    let isValid = false
    if (pasoActual === 1) isValid = validatePaso1()
    else if (pasoActual === 2) isValid = validatePaso2()
    else if (pasoActual === 3) isValid = validatePaso3()

    if (isValid) {
      if (pasoActual < 3) setPasoActual(pasoActual + 1)
      else handleSubmit()
    }
  }

  const handleBack = () => {
    if (pasoActual > 1) setPasoActual(pasoActual - 1)
  }

  const handleChange = <K extends keyof CitaFormState>(field: K, value: CitaFormState[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }))
  }

  const handleSubmit = () => {
    const horarioLabel =
      formData.preferenciaHorario === "mañana"
        ? "Mañana"
        : formData.preferenciaHorario === "tarde"
          ? "Tarde"
          : "Indiferente"

    const mensaje = [
      `Hola! Solicito agendar una cita en ${sedeSeleccionada.nombre}.`,
      `Paciente: ${formData.nombre} ${formData.apellido} (Doc: ${formData.documento}).`,
      `Teléfono: ${formData.telefono} | Email: ${formData.email}.`,
      `Motivo: ${formData.motivo}.`,
      `Detalle: ${formData.descripcion}.`,
      `Estudios previos: ${formData.tieneRadiografia ? "Sí" : "No"} | Jornada preferida: ${horarioLabel}.`,
    ].join("\n")

    const url = waLink(sedeSeleccionada.celular, mensaje)
    setWhatsappUrl(url)
    window.open(url, "_blank", "noopener,noreferrer")
    setSubmitSuccess(true)
  }

  const handleReset = () => {
    setSubmitSuccess(false)
    setPasoActual(1)
    setFormData(initialFormState)
    setErrors({})
  }

  if (submitSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background via-surface to-primary/5 px-4 py-20">
        <SEO
          title="Solicitud de Cita Enviada"
          description="Tu solicitud de cita en OdontoCúcuta S.A. está lista para confirmar por WhatsApp."
          canonicalUrl="/cita"
        />
        <div className="container-main text-center max-w-lg bg-white rounded-2xl border border-border p-8 shadow-sm">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6" aria-hidden="true">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="font-heading text-3xl font-bold mb-3">¡Solicitud Lista!</h1>
          <p className="text-text-muted mb-6">
            Se abrió WhatsApp hacia <strong>{sedeSeleccionada.nombre}</strong> ({sedeSeleccionada.celular}) con los datos de tu solicitud para confirmar disponibilidad.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {whatsappUrl && (
              <Button size="lg" asChild>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageSquare className="w-4 h-4 mr-2" aria-hidden="true" />
                  Abrir WhatsApp de nuevo
                </a>
              </Button>
            )}
            <Button size="lg" variant="outline" onClick={handleReset}>
              Nueva solicitud
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <SEO
        title="Pide tu Cita Odontológica"
        description="Programa tu cita desde casa en nuestras sedes de Los Caobos, Atalaya, La Libertad o Pamplona. Consulta también el proceso para convenios E.P.S."
        canonicalUrl="/cita"
      />

      {/* Hero */}
      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-16 lg:py-24">
        <div className="container-main">
          <div className="max-w-3xl">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
              Pide tu
              <span className="text-primary"> Cita Odontológica</span>
            </h1>
            <p className="text-text-muted text-lg">
              Programa tu cita sin salir de casa en 3 pasos y confirma directamente por WhatsApp con la sede de tu preferencia.
            </p>
          </div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-5 bg-white border-b border-border sticky top-16 z-30" aria-label="Pasos del formulario">
        <div className="container-main">
          <div className="flex items-center justify-between">
            {pasos.map((paso, index) => (
              <div key={paso.numero} className="flex items-center">
                <div className="flex items-center gap-2">
                  <div
                    className={cn(
                      "w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm transition-all shrink-0",
                      index < pasoActual - 1
                        ? "bg-green-500 text-white"
                        : index === pasoActual - 1
                          ? "bg-primary text-white"
                          : "bg-border text-text-muted"
                    )}
                  >
                    {index < pasoActual - 1 ? <CheckCircle2 className="w-5 h-5" /> : paso.numero}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className={cn("font-medium text-sm", index === pasoActual - 1 ? "text-text" : "text-text-muted")}>
                      {paso.titulo}
                    </p>
                    <p className="text-xs text-text-muted">{paso.descripcion}</p>
                  </div>
                </div>
                {index < pasos.length - 1 && (
                  <div
                    className={cn("w-8 sm:w-20 h-1 mx-2 sm:mx-4", index < pasoActual - 1 ? "bg-green-500" : "bg-border")}
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulario */}
      <section className="section-padding">
        <div className="container-main">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Formulario principal */}
            <div className="lg:col-span-2 space-y-6">
              <form className="bg-white rounded-2xl border border-border p-6 sm:p-8" onSubmit={(e) => e.preventDefault()} noValidate>
                {/* Paso 1: Datos Personales */}
                {pasoActual === 1 && (
                  <fieldset>
                    <legend className="sr-only">Datos Personales</legend>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="nombre" className="block text-sm font-medium text-text mb-1">Nombres *</label>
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
                        <label htmlFor="apellido" className="block text-sm font-medium text-text mb-1">Apellidos *</label>
                        <input
                          type="text"
                          id="apellido"
                          value={formData.apellido}
                          onChange={(e) => handleChange("apellido", e.target.value)}
                          className={cn(
                            "w-full px-4 py-3 rounded-lg border transition-colors",
                            errors.apellido ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                          )}
                          aria-invalid={!!errors.apellido}
                        />
                        {errors.apellido && <p className="mt-1 text-sm text-red-500" role="alert">{errors.apellido}</p>}
                      </div>
                      <div>
                        <label htmlFor="telefono" className="block text-sm font-medium text-text mb-1">Teléfono / WhatsApp *</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" aria-hidden="true" />
                          <input
                            type="tel"
                            id="telefono"
                            value={formData.telefono}
                            onChange={(e) => handleChange("telefono", e.target.value)}
                            placeholder="3XX XXX XXXX"
                            className={cn(
                              "w-full px-4 py-3 rounded-lg border transition-colors pl-10",
                              errors.telefono ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                            )}
                            aria-invalid={!!errors.telefono}
                          />
                        </div>
                        {errors.telefono && <p className="mt-1 text-sm text-red-500" role="alert">{errors.telefono}</p>}
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-text mb-1">Correo Electrónico *</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" aria-hidden="true" />
                          <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={(e) => handleChange("email", e.target.value)}
                            placeholder="tucorreo@ejemplo.com"
                            className={cn(
                              "w-full px-4 py-3 rounded-lg border transition-colors pl-10",
                              errors.email ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                            )}
                            aria-invalid={!!errors.email}
                          />
                        </div>
                        {errors.email && <p className="mt-1 text-sm text-red-500" role="alert">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="documento" className="block text-sm font-medium text-text mb-1">Documento de Identidad *</label>
                        <input
                          type="text"
                          id="documento"
                          value={formData.documento}
                          onChange={(e) => handleChange("documento", e.target.value)}
                          placeholder="CC / TI / CE / Pasaporte"
                          className={cn(
                            "w-full px-4 py-3 rounded-lg border transition-colors",
                            errors.documento ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                          )}
                          aria-invalid={!!errors.documento}
                        />
                        {errors.documento && <p className="mt-1 text-sm text-red-500" role="alert">{errors.documento}</p>}
                      </div>
                      <div>
                        <label htmlFor="fechaNacimiento" className="block text-sm font-medium text-text mb-1">Fecha de Nacimiento *</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" aria-hidden="true" />
                          <input
                            type="date"
                            id="fechaNacimiento"
                            value={formData.fechaNacimiento}
                            onChange={(e) => handleChange("fechaNacimiento", e.target.value)}
                            max={new Date().toISOString().split("T")[0]}
                            className={cn(
                              "w-full px-4 py-3 rounded-lg border transition-colors pl-10",
                              errors.fechaNacimiento ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                            )}
                            aria-invalid={!!errors.fechaNacimiento}
                          />
                        </div>
                        {errors.fechaNacimiento && <p className="mt-1 text-sm text-red-500" role="alert">{errors.fechaNacimiento}</p>}
                      </div>
                      <div className="md:col-span-2">
                        <label htmlFor="sede" className="block text-sm font-medium text-text mb-1">Sede Preferida *</label>
                        <select
                          id="sede"
                          value={formData.sede}
                          onChange={(e) => handleChange("sede", e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:ring-primary focus:border-primary transition-colors"
                        >
                          {sedesConfig.map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.nombre} — {s.direccion}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </fieldset>
                )}

                {/* Paso 2: Motivo de Consulta */}
                {pasoActual === 2 && (
                  <fieldset>
                    <legend className="sr-only">Motivo de Consulta</legend>
                    <div className="space-y-6">
                      <div>
                        <label htmlFor="motivo" className="block text-sm font-medium text-text mb-2">
                          Motivo Principal de la Consulta *
                        </label>
                        <div className="relative">
                          <select
                            id="motivo"
                            value={formData.motivo}
                            onChange={(e) => handleChange("motivo", e.target.value)}
                            className={cn(
                              "w-full px-4 py-3 rounded-lg border bg-white transition-colors appearance-none pr-10",
                              errors.motivo ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                            )}
                            aria-invalid={!!errors.motivo}
                          >
                            <option value="">Selecciona un motivo...</option>
                            {motivosConsulta.map((m) => (
                              <option key={m} value={m}>
                                {m}
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <AlertCircle className="w-5 h-5 text-text-muted" aria-hidden="true" />
                          </div>
                        </div>
                        {errors.motivo && <p className="mt-1 text-sm text-red-500" role="alert">{errors.motivo}</p>}
                      </div>

                      <div>
                        <label htmlFor="descripcion" className="block text-sm font-medium text-text mb-1">
                          Describe brevemente tu caso o solicitud *
                        </label>
                        <textarea
                          id="descripcion"
                          value={formData.descripcion}
                          onChange={(e) => handleChange("descripcion", e.target.value)}
                          rows={4}
                          placeholder="Ej: Valoración por primera vez, dolor dental, ortodoncia, cambio de sede..."
                          className={cn(
                            "w-full px-4 py-3 rounded-lg border transition-colors resize-none",
                            errors.descripcion ? "border-red-500 focus:ring-red-500" : "border-border focus:ring-primary"
                          )}
                          aria-invalid={!!errors.descripcion}
                        />
                        {errors.descripcion && <p className="mt-1 text-sm text-red-500" role="alert">{errors.descripcion}</p>}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <span className="block text-sm font-medium text-text mb-2">¿Tienes radiografías o estudios previos?</span>
                          <div className="flex flex-col gap-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                name="radiografia"
                                value="true"
                                checked={formData.tieneRadiografia}
                                onChange={() => handleChange("tieneRadiografia", true)}
                                className="w-4 h-4 text-primary border-border focus:ring-primary"
                              />
                              <span className="text-sm">Sí, los traeré o los enviaré por WhatsApp</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                name="radiografia"
                                value="false"
                                checked={!formData.tieneRadiografia}
                                onChange={() => handleChange("tieneRadiografia", false)}
                                className="w-4 h-4 text-primary border-border focus:ring-primary"
                              />
                              <span className="text-sm">No, necesito valoración clínica</span>
                            </label>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="preferenciaHorario" className="block text-sm font-medium text-text mb-2">
                            Preferencia Horaria
                          </label>
                          <select
                            id="preferenciaHorario"
                            value={formData.preferenciaHorario}
                            onChange={(e) => handleChange("preferenciaHorario", e.target.value)}
                            className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:ring-primary focus:border-primary transition-colors"
                          >
                            <option value="mañana">Mañana (desde 7:30 / 8:00 AM)</option>
                            <option value="tarde">Tarde (2:00 PM - 6:00 / 6:30 PM)</option>
                            <option value="indiferente">Indiferente / Cualquier jornada</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </fieldset>
                )}

                {/* Paso 3: Confirmación */}
                {pasoActual === 3 && (
                  <fieldset>
                    <legend className="sr-only">Confirmación y Términos</legend>
                    <div className="bg-surface rounded-xl p-6 mb-6">
                      <h2 className="font-heading text-lg font-semibold mb-4 flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5 text-primary" aria-hidden="true" />
                        Resumen de tu Solicitud
                      </h2>
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                        <div>
                          <dt className="text-text-muted">Paciente:</dt>
                          <dd className="font-medium">
                            {formData.nombre} {formData.apellido}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-text-muted">Teléfono:</dt>
                          <dd className="font-medium">{formData.telefono}</dd>
                        </div>
                        <div>
                          <dt className="text-text-muted">Correo:</dt>
                          <dd className="font-medium">{formData.email}</dd>
                        </div>
                        <div>
                          <dt className="text-text-muted">Sede:</dt>
                          <dd className="font-medium">{sedeSeleccionada.nombre}</dd>
                        </div>
                        <div>
                          <dt className="text-text-muted">Motivo:</dt>
                          <dd className="font-medium">{formData.motivo}</dd>
                        </div>
                        <div>
                          <dt className="text-text-muted">Jornada:</dt>
                          <dd className="font-medium capitalize">{formData.preferenciaHorario}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="space-y-4 mb-6">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.tratamientoDatos}
                          onChange={(e) => handleChange("tratamientoDatos", e.target.checked)}
                          className="w-4 h-4 mt-0.5 text-primary border-border rounded focus:ring-primary"
                          required
                        />
                        <span className="text-sm text-text">
                          Autorizo el tratamiento de mis datos personales según la{" "}
                          <Link to="/ley-proteccion-de-datos" className="text-primary hover:underline">
                            Ley de Protección de Datos (Ley 1581 de 2012)
                          </Link>
                          . *
                        </span>
                      </label>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.terminos}
                          onChange={(e) => handleChange("terminos", e.target.checked)}
                          className="w-4 h-4 mt-0.5 text-primary border-border rounded focus:ring-primary"
                          required
                        />
                        <span className="text-sm text-text">
                          Conozco los{" "}
                          <Link to="/derechos-y-deberes" className="text-primary hover:underline">
                            Derechos y Deberes del Paciente
                          </Link>{" "}
                          y autorizo ser contactado por WhatsApp, llamada o correo para confirmar mi cita. *
                        </span>
                      </label>
                    </div>

                    {errors.tratamientoDatos && (
                      <p className="text-sm text-red-500 mb-2" role="alert">
                        {errors.tratamientoDatos}
                      </p>
                    )}
                    {errors.terminos && (
                      <p className="text-sm text-red-500" role="alert">
                        {errors.terminos}
                      </p>
                    )}
                  </fieldset>
                )}

                {/* Botones de navegación */}
                <div className="flex items-center justify-between pt-6 border-t border-border mt-8">
                  <Button type="button" variant="ghost" onClick={handleBack} disabled={pasoActual === 1}>
                    ← Anterior
                  </Button>
                  <Button type="button" onClick={handleNext}>
                    {pasoActual === 3 ? "Enviar por WhatsApp" : "Siguiente →"}
                  </Button>
                </div>
              </form>

              {/* Información de Citas Convenios E.P.S. */}
              <div className="bg-surface rounded-2xl border border-border p-6 sm:p-8">
                <div className="flex items-center gap-2.5 mb-3">
                  <FileText className="w-5 h-5 text-primary" aria-hidden="true" />
                  <h2 className="font-heading text-xl font-bold">Citas de Convenios con E.P.S.</h2>
                </div>
                <p className="text-sm text-text-muted mb-4">
                  Para agendar citas de convenios con Entidades Promotoras de Salud (E.P.S.), envía escaneados los siguientes documentos por WhatsApp a la sede más cercana:
                </p>
                <ol className="list-decimal pl-5 space-y-1.5 text-sm font-medium text-text mb-5">
                  <li>Historia clínica completa con el odontograma.</li>
                  <li>Autorización vigente.</li>
                </ol>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sedesConfig.map((s) => (
                    <a
                      key={s.id}
                      href={waLink(
                        s.celular,
                        `Hola! Quisiera agendar una cita por convenio E.P.S. en la sede ${s.nombreCorto}. Adjunto mi historia clínica con odontograma y autorización.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl bg-white border border-border hover:border-primary text-sm transition-colors"
                    >
                      <span className="font-medium text-text">{s.nombreCorto}</span>
                      <span className="text-primary font-semibold">{s.celular}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Informativo */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-border p-6">
                <h3 className="font-heading text-lg font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" aria-hidden="true" />
                  Horarios — {sedeSeleccionada.nombreCorto}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed mb-3">{sedeSeleccionada.horarioTexto}</p>
                <p className="text-xs text-text-muted">Domingos y festivos: Cerrado.</p>
              </div>

              <div className="bg-white rounded-2xl border border-border p-6">
                <h3 className="font-heading text-lg font-semibold mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-primary" aria-hidden="true" />
                  Contacto Directo
                </h3>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2 text-text-muted">
                    <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <a href={telLink(sedeSeleccionada.telefono || siteConfig.pbx)} className="hover:text-primary transition-colors">
                      Fijo: {sedeSeleccionada.telefono || siteConfig.pbx}
                    </a>
                  </li>
                  <li className="flex items-center gap-2 text-text-muted">
                    <MessageSquare className="w-4 h-4 text-green-600 shrink-0" aria-hidden="true" />
                    <a
                      href={waLink(sedeSeleccionada.celular, `Hola! Necesito información de citas en ${sedeSeleccionada.nombre}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      WhatsApp: {sedeSeleccionada.celular}
                    </a>
                  </li>
                  <li className="flex items-center gap-2 text-text-muted">
                    <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <a href={`mailto:${siteConfig.emailCitas}`} className="hover:text-primary transition-colors">
                      {siteConfig.emailCitas}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="bg-primary text-white rounded-2xl p-6">
                <h3 className="font-heading text-lg font-semibold mb-3">Ahora puedes gestionar</h3>
                <ul className="space-y-2.5 text-sm text-white/90">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Programar citas en cualquiera de las 4 sedes
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Cambiar de sede de tratamiento
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Solicitar cambio de especialista
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Activar recordatorio de citas
                  </li>
                </ul>
                <div className="mt-5 pt-4 border-t border-white/20">
                  <Link to="/afiliate" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:underline">
                    Conoce el programa Afíliate <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
