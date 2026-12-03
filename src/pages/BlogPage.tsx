import { Link, useSearchParams } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import { ArrowRight, Calendar, Clock, Tag, Search, ChevronLeft, ChevronRight } from "lucide-react"
import { blogPosts } from "@/data/siteData"
import { cn } from "@/utils/cn"
import { useState, useMemo } from "react"

const categorias = ["Todas", ...Array.from(new Set(blogPosts.map((p) => p.categoria)))]

export function BlogPage() {
  const [searchParams] = useSearchParams()
  const [categoriaActiva, setCategoriaActiva] = useState("Todas")
  const [paginaActual, setPaginaActual] = useState(1)
  const [busqueda, setBusqueda] = useState(searchParams.get("search") ?? "")
  const postsPorPagina = 6

  const postsFiltrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    return blogPosts.filter((post) => {
      const coincideCategoria = categoriaActiva === "Todas" || post.categoria === categoriaActiva
      const coincideBusqueda =
        q === "" ||
        post.titulo.toLowerCase().includes(q) ||
        post.extracto.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      return coincideCategoria && coincideBusqueda
    })
  }, [categoriaActiva, busqueda])

  const totalPaginas = Math.ceil(postsFiltrados.length / postsPorPagina)
  const postsPagina = postsFiltrados.slice((paginaActual - 1) * postsPorPagina, paginaActual * postsPorPagina)

  return (
    <div className="min-h-screen">
      <SEO
        title="Blog y Recomendaciones de Salud Oral"
        description="Mantente informado sobre salud bucodental, prevención en niños, cuidado de cordales, barniz de flúor y control de infecciones con OdontoCúcuta S.A."
        canonicalUrl="/blog"
      />

      {/* Hero */}
      <section className="relative bg-linear-to-br from-background via-surface to-primary/5 py-16 lg:py-24">
        <div className="container-main text-center">
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Blog Odontológico
          </h1>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Mantente informado sobre el cuidado bucodental y lee las recomendaciones de OdontoCúcuta S.A. para toda tu familia.
          </p>
        </div>
      </section>

      {/* Filtros y Búsqueda */}
      <section className="py-5 bg-white border-b border-border sticky top-16 z-30">
        <div className="container-main">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" aria-hidden="true" />
              <input
                type="search"
                placeholder="Buscar artículos..."
                value={busqueda}
                onChange={(e) => {
                  setBusqueda(e.target.value)
                  setPaginaActual(1)
                }}
                className="w-full px-4 py-2.5 pl-10 rounded-lg border border-border focus:ring-2 focus:ring-primary focus:border-primary outline-hidden transition-colors"
                aria-label="Buscar en el blog"
              />
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoría">
              {categorias.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategoriaActiva(cat)
                    setPaginaActual(1)
                  }}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap cursor-pointer",
                    categoriaActiva === cat
                      ? "bg-primary text-white shadow-xs"
                      : "bg-surface text-text-muted hover:bg-border"
                  )}
                  aria-pressed={categoriaActiva === cat}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid de Artículos */}
      <section className="section-padding">
        <div className="container-main">
          <div className="mb-8 flex items-center justify-between">
            <p className="text-text-muted">
              {postsFiltrados.length} {postsFiltrados.length === 1 ? "artículo" : "artículos"}
              {categoriaActiva !== "Todas" && <span className="text-primary"> en &quot;{categoriaActiva}&quot;</span>}
              {busqueda && <span className="text-primary"> para &quot;{busqueda}&quot;</span>}
            </p>
          </div>

          {postsPagina.length === 0 ? (
            <div className="text-center py-16">
              <Search className="w-16 h-16 mx-auto text-border mb-4" aria-hidden="true" />
              <h2 className="font-heading text-xl font-semibold mb-2">No se encontraron artículos</h2>
              <p className="text-text-muted">Intenta con otros términos o elimina los filtros.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setBusqueda("")
                  setCategoriaActiva("Todas")
                }}
                className="mt-4"
              >
                Limpiar filtros
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {postsPagina.map((post) => (
                  <article
                    key={post.slug}
                    className="bg-white rounded-2xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col"
                  >
                    <Link to={`/blog/${post.slug}`} className="flex-1 flex flex-col">
                      <div className="relative h-48 bg-surface overflow-hidden">
                        <img
                          src={post.imagen}
                          alt={post.titulo}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" aria-hidden="true" />
                        <div className="absolute top-4 left-4">
                          <span className="inline-block px-3 py-1 rounded-full bg-white/95 text-primary text-xs font-semibold shadow-xs">
                            {post.categoria}
                          </span>
                        </div>
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center gap-4 text-xs text-text-muted mb-3">
                            <time dateTime={post.fecha} className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                              {new Date(`${post.fecha}T12:00:00`).toLocaleDateString("es-CO", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}
                            </time>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                              {post.tiempoLectura}
                            </span>
                          </div>
                          <h2 className="font-heading text-xl font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                            {post.titulo}
                          </h2>
                          <p className="text-text-muted text-sm mb-4 line-clamp-3">{post.extracto}</p>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
                              <Tag className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                            </div>
                            <span className="text-xs font-medium text-text">{post.autor}</span>
                          </div>
                          <span className="inline-flex items-center gap-1 text-sm font-medium text-primary group-hover:gap-2 transition-all">
                            Leer más <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>

              {/* Paginación */}
              {totalPaginas > 1 && (
                <nav className="mt-12 flex items-center justify-center gap-2" aria-label="Paginación del blog">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPaginaActual((p) => Math.max(1, p - 1))}
                    disabled={paginaActual === 1}
                    aria-label="Página anterior"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </Button>
                  {Array.from({ length: totalPaginas }, (_, i) => i + 1).map((pageNum) => (
                    <Button
                      key={pageNum}
                      variant={paginaActual === pageNum ? "primary" : "ghost"}
                      size="sm"
                      onClick={() => setPaginaActual(pageNum)}
                      aria-label={`Página ${pageNum}`}
                      aria-current={paginaActual === pageNum ? "page" : undefined}
                    >
                      {pageNum}
                    </Button>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPaginaActual((p) => Math.min(totalPaginas, p + 1))}
                    disabled={paginaActual === totalPaginas}
                    aria-label="Página siguiente"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </nav>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-white">
        <div className="container-main text-center max-w-2xl mx-auto">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">¿Tienes dudas sobre tu salud bucal?</h2>
          <p className="text-white/85 mb-6">
            Nuestro equipo está listo para orientarte. Programa tu consulta de valoración en cualquiera de nuestras 4 sedes.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/cita">
                Agendar Mi Cita <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10" asChild>
              <Link to="/cuidado-bucodental">Guía de Cuidado Bucodental</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
