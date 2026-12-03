import { useState } from "react"
import { AnimatedSection } from "@/components/shared"
import { cn } from "@/utils/cn"

const faqs = [
  {
    pregunta: "¿Cuáles son las formas de pago y opciones de financiación?",
    respuesta:
      "En OdontoCúcuta S.A. ofrecemos crédito directo, descuento por nómina (libranza) a través de nuestra red de convenios empresariales, financiación hasta 48 meses, Sistecrédito y recibimos todas las tarjetas de crédito.",
  },
  {
    pregunta: "¿Cómo agendo una cita por convenio con mi E.P.S.?",
    respuesta:
      "Puedes programar citas de convenios con Entidades Promotoras de Salud (E.P.S.) enviando escaneados por WhatsApp a tu sede más cercana: 1) Historia clínica completa con el odontograma y 2) Autorización vigente.",
  },
  {
    pregunta: "¿Qué beneficios incluye el programa Afíliate a OdontoCúcuta?",
    respuesta:
      "Con vigencia de un año incluye exámenes de diagnóstico y plan de tratamiento, consultas gratis con especialistas, radiografías periapicales requeridas, 30% de descuento en tratamientos (excepto implantología), 15% en ortodoncia (con financiación hasta 24 meses), 50% en limpieza completa, 8 sellantes para niños, urgencias no traumáticas y acceso a odontología láser y descuento en bichectomía.",
  },
  {
    pregunta: "¿Atienden urgencias odontológicas y cambios de sede?",
    respuesta:
      "Sí. Atendemos urgencias odontológicas no traumáticas y también puedes gestionar cambio de sede de tratamiento entre Los Caobos, Atalaya, La Libertad y Pamplona, cambio de especialista y recordatorios de cita.",
  },
  {
    pregunta: "¿Qué cuidados debo tener después de una cirugía o extracción?",
    respuesta:
      "Debes morder una gasa estéril durante 1 hora, evitar escupir en las primeras 24 horas, consumir alimentos blandos a temperatura ambiente, no fumar y seguir únicamente la medicación formulada. Puedes consultar nuestra guía completa en la sección Pacientes > Cuidados Postoperatorios.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  return (
    <AnimatedSection id="faq" className="section-padding bg-surface">
      <div className="container-main max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Preguntas Frecuentes</h2>
          <p className="text-text-muted text-lg">Resolvemos las dudas más comunes sobre citas, convenios, afiliación y cuidados.</p>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={index} className="bg-white rounded-2xl border border-border overflow-hidden transition-all duration-300 hover:shadow-md">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 text-left font-semibold text-lg flex items-center justify-between gap-4 hover:text-primary transition-colors focus:outline-hidden cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading text-base sm:text-lg text-text">{faq.pregunta}</span>
                  <span className={cn("text-primary text-2xl font-light transition-transform duration-300 leading-none shrink-0", isOpen && "rotate-45")}>+</span>
                </button>
                <div className={cn("px-6 transition-all duration-300 ease-in-out overflow-hidden", isOpen ? "max-h-72 pb-5 opacity-100" : "max-h-0 opacity-0")}>
                  <p className="text-text-muted text-sm sm:text-base leading-relaxed">{faq.respuesta}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}
