import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import {
  conveniosEmpresariales,
  formasDePago,
  requisitosConvenio,
} from "@/data/pacientesData"
import { sedesConfig } from "@/data/siteConfig"
import { waLink } from "@/utils/contact"
import { cn } from "@/utils/cn"
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  CreditCard,
  FileCheck2,
  MessageSquare,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react"

const categorias = [
  { id: "todos", label: "Todos" },
  { id: "empresa", label: "Empresas" },
  { id: "cooperativa", label: "Cooperativas y Fondos" },
  { id: "educacion", label: "Educación" },
  { id: "salud", label: "Salud" },
] as const

const pagoIconMap = {
  Building2,
  Users,
  Calendar,
  CreditCard,
  ShieldCheck,
} as const

export function ConveniosPage() {
  const [busqueda, setBusqueda] = useState("")
  const [categoria, setCategoria] = useState<string>("todos")
  const sedePrincipal = sedesConfig[0]

  const conveniosFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    return conveniosEmpresariales.filter((c) => {
      const matchCat = categoria === "todos" || c.categoria === categoria
      const matchSearch = q === "" || c.nombre.toLowerCase().includes(q)
      return matchCat && matchSearch
    })
  }, [busqueda, categoria])

  return (
    <div className="min-h-screen">
      <SEO
        title="Convenios Empresariales y Formas de Pago"
        description="Consulta nuestra red de 41 convenios empresariales, cooperativas, fondos e instituciones educativas con descuento por libranza, además de nuestras formas de pago hasta 48 meses."
        canonicalUrl="/convenios"
      />

      {/* Hero */}
      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-20 lg:py-28">
        <div className="container-main text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Building2 className="w-4 h-4" aria-hidden="true" />
            <span>{conveniosEmpresariales.length} Convenios Activos</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold leading-tight text-balance mb-5">
            Convenios Empresariales y <span className="text-primary">Formas de Pago</span>
          </h1>
          <p className="text-lg text-text-muted leading-relaxed">
            Las empresas pueden beneficiar a sus colaboradores o asociados con acceso a todos nuestros servicios mediante descuento por libranza o crédito con fondos y cooperativas.
          </p>
        </div>
      </section>

      {/* Formas de pago */}
      <section id="formas-de-pago" className="section-padding bg-surface">
        <div className="container-main">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-3">Formas de Pago</h2>
            <p className="text-text-muted">Opciones flexibles pensadas para facilitar tu tratamiento odontológico.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {formasDePago.map((forma) => {
              const Icon = pagoIconMap[forma.icono as keyof typeof pagoIconMap] || CreditCard
              return (
                <article key={forma.id} className="bg-white rounded-2xl border border-border p-6 hover:shadow-md transition-shadow">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4" aria-hidden="true">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold mb-2">{forma.titulo}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{forma.descripcion}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Red de Convenios */}
      <section className="section-padding">
        <div className="container-main">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="font-heading text-3xl font-bold mb-2">Nuestra Red de Convenios</h2>
              <p className="text-text-muted">Verifica si tu empresa, fondo de empleados o institución educativa ya hace parte de nuestra red.</p>
            </div>
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-text-muted absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar entidad o empresa..."
                aria-label="Buscar convenio"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border bg-white text-sm focus:ring-2 focus:ring-primary outline-hidden"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filtrar convenios por categoría">
            {categorias.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoria(cat.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer",
                  categoria === cat.id
                    ? "bg-primary text-white"
                    : "bg-surface text-text-muted hover:bg-border"
                )}
                aria-pressed={categoria === cat.id}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {conveniosFiltrados.length === 0 ? (
            <div className="text-center py-12 bg-surface rounded-2xl border border-border">
              <p className="text-text-muted mb-3">No encontramos convenios con &quot;{busqueda}&quot;.</p>
              <Button variant="outline" size="sm" onClick={() => { setBusqueda(""); setCategoria("todos") }}>
                Mostrar todos
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {conveniosFiltrados.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-border hover:border-primary/40 hover:shadow-xs transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0" aria-hidden="true">
                    <Building2 className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-medium text-sm text-text">{c.nombre}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ¿Cómo hacer convenio? */}
      <section className="section-padding bg-surface">
        <div className="container-main max-w-4xl">
          <div className="bg-white rounded-3xl border border-border p-8 sm:p-10 shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0" aria-hidden="true">
                <FileCheck2 className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-bold">¿Cómo hacer convenio con OdontoCúcuta?</h2>
                <p className="text-sm text-text-muted">Requisitos para formalizar convenio empresarial o de fondo de empleados</p>
              </div>
            </div>

            <ul className="space-y-3 my-6">
              {requisitosConvenio.map((req, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-surface border border-border/60">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-text">{req}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <a
                  href={waLink(
                    sedePrincipal.celular,
                    "Hola! Represento a una empresa/entidad y quisiera información para formalizar un convenio con OdontoCúcuta S.A."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="w-5 h-5 mr-2" aria-hidden="true" />
                  Solicitar Convenio por WhatsApp
                </a>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/contacto">
                  Ir a Contacto <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
