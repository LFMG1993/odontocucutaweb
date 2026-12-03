import { AnimatedSection } from "@/components/shared"
import { CheckCircle, ShieldCheck, Zap, Stethoscope, Building2 } from "lucide-react"

const caracteristicasClinica = [
  {
    icon: ShieldCheck,
    titulo: "Seguridad y Bioseguridad",
    descripcion: "Esterilización en autoclave, barreras de protección personal, chequeo quirúrgico y comité de seguridad del paciente.",
  },
  {
    icon: Stethoscope,
    titulo: "11 Especialidades",
    descripcion: "Odontología general, cirugía maxilofacial, ortodoncia, implantología, endodoncia, odontopediatría y más.",
  },
  {
    icon: Zap,
    titulo: "Odontología Láser y Estética",
    descripcion: "Aclaramiento en una cita, tratamientos periodontales, diseño de sonrisa y cirugía estética facial (bichectomía).",
  },
  {
    icon: Building2,
    titulo: "Afiliación y Convenios",
    descripcion: "Programa anual Afíliate, más de 40 convenios empresariales por libranza, Sistecrédito y financiación hasta 48 meses.",
  },
]

const razonesElegir = [
  "Trayectoria desde 1992 sirviendo a Cúcuta y Norte de Santander",
  "Infraestructura habilitada por el Ministerio de Salud y Protección Social",
  "Cuatro sedes estratégicas: Los Caobos, Atalaya, La Libertad y Pamplona",
  "Crédito directo, descuento por nómina (libranza), tarjetas y Sistecrédito",
  "Gestión de citas para convenios E.P.S., cambios de sede y recordatorios",
  "Atención humana, transparente y enfocada en el bienestar de toda la familia",
]

export function PorQueElegirnos() {
  return (
    <AnimatedSection className="section-padding bg-surface">
      <div className="container-main">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-6">¿Por qué elegir OdontoCúcuta?</h2>
            <p className="text-text-muted text-lg mb-8">
              Más que una clínica dental, somos tu aliado en salud bucal integral. Cada paciente recibe diagnóstico claro, atención humanizada y respaldo institucional.
            </p>
            <ul className="space-y-4" role="list">
              {razonesElegir.map((razon, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <span className="text-text mt-1">{razon}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {caracteristicasClinica.map((item, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-border hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4" aria-hidden="true">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{item.titulo}</h3>
                <p className="text-text-muted text-sm">{item.descripcion}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}
