import { Fragment } from "react"
import { Link, useParams } from "react-router-dom"
import { Button, SEO } from "@/components/shared"
import { useToast } from "@/components/ui"
import { blogPosts } from "@/data/siteData"
import { ArrowLeft, ArrowRight, Calendar, ChevronLeft, ChevronRight, Clock, Copy, Share2, Tag } from "lucide-react"

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-text">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return <Fragment key={idx}>{part}</Fragment>
  })
}

function ArticleContent({ content }: { content: string }) {
  const blocks = content.split("\n\n")

  return (
    <div className="space-y-5 text-text-muted leading-relaxed">
      {blocks.map((block, index) => {
        const lines = block.split("\n").filter(Boolean)
        if (lines.every((l) => l.startsWith("- "))) {
          return (
            <ul key={index} className="list-disc pl-6 space-y-2">
              {lines.map((line, i) => (
                <li key={i}>{renderInlineBold(line.slice(2))}</li>
              ))}
            </ul>
          )
        }

        if (lines.length > 1 && lines[0].startsWith("**") && lines[0].endsWith("**")) {
          const heading = lines[0].slice(2, -2)
          const rest = lines.slice(1)
          const isList = rest.every((l) => l.startsWith("- "))
          return (
            <div key={index} className="space-y-3 pt-2">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-text">{heading}</h2>
              {isList ? (
                <ul className="list-disc pl-6 space-y-2">
                  {rest.map((line, i) => (
                    <li key={i}>{renderInlineBold(line.slice(2))}</li>
                  ))}
                </ul>
              ) : (
                rest.map((line, i) => <p key={i}>{renderInlineBold(line)}</p>)
              )}
            </div>
          )
        }

        return <p key={index}>{renderInlineBold(block)}</p>
      })}
    </div>
  )
}

export function BlogDetallePage() {
  const { slug } = useParams<{ slug: string }>()
  const toast = useToast()
  const post = blogPosts.find((p) => p.slug === slug)
  const currentIndex = blogPosts.findIndex((p) => p.slug === slug)
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null
  const nextPost = currentIndex >= 0 && currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background via-surface to-primary/5 px-4">
        <div className="text-center">
          <h1 className="font-heading text-3xl font-bold mb-4">Artículo no encontrado</h1>
          <Button asChild>
            <Link to="/blog">Volver al Blog</Link>
          </Button>
        </div>
      </div>
    )
  }

  const formatDate = (dateStr: string) =>
    new Date(`${dateStr}T12:00:00`).toLocaleDateString("es-CO", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })

  const currentUrl = typeof window !== "undefined" ? window.location.href : `https://odontocucuta.com/blog/${post.slug}`

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl)
      toast.success("Enlace copiado al portapapeles.")
    } catch {
      toast.error("No se pudo copiar el enlace.")
    }
  }

  return (
    <article className="min-h-screen">
      <SEO title={post.titulo} description={post.extracto} canonicalUrl={`/blog/${post.slug}`} />

      {/* Hero del Artículo */}
      <header className="relative bg-linear-to-br from-background via-surface to-primary/5 py-16 lg:py-24">
        <div className="container-main">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-primary transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Volver al Blog
          </Link>
          <div className="max-w-4xl">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              {post.categoria}
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-balance mb-6">
              {post.titulo}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-text-muted">
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4" aria-hidden="true" />
                <span>{post.autor}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <time dateTime={post.fecha}>{formatDate(post.fecha)}</time>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>Lectura: {post.tiempoLectura}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Imagen destacada */}
      <div className="container-main -mt-8 mb-8">
        <div className="relative aspect-16/9 max-h-[420px] max-w-4xl mx-auto rounded-2xl overflow-hidden bg-surface border border-border shadow-md">
          <img src={post.imagen} alt={post.titulo} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Contenido */}
      <section className="section-padding pt-8">
        <div className="container-main">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Artículo principal */}
            <div className="lg:col-span-3 space-y-8">
              <ArticleContent content={post.contenido} />

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-3 pt-8 border-t border-border">
                <span className="text-sm font-medium text-text-muted">Etiquetas:</span>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/blog?search=${encodeURIComponent(tag)}`}
                      className="px-3 py-1 rounded-full bg-surface text-sm text-text-muted hover:bg-border hover:text-primary transition-colors"
                    >
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Compartir */}
              <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-border">
                <span className="text-sm font-medium text-text-muted inline-flex items-center gap-1.5">
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                  Compartir:
                </span>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${post.titulo} - ${currentUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-surface hover:bg-border text-xs font-medium text-text transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-surface hover:bg-border text-xs font-medium text-text transition-colors"
                >
                  Facebook
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface hover:bg-border text-xs font-medium text-text transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  Copiar enlace
                </button>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-24 space-y-6">
                <div className="bg-white rounded-2xl border border-border p-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <Tag className="w-6 h-6 text-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-text">{post.autor}</p>
                      <p className="text-xs text-text-muted">Educación y Prevención Oral</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-border p-6">
                  <h3 className="font-heading text-lg font-semibold mb-4">Más artículos</h3>
                  <div className="space-y-3">
                    {blogPosts
                      .filter((p) => p.slug !== slug)
                      .slice(0, 4)
                      .map((related) => (
                        <Link
                          key={related.slug}
                          to={`/blog/${related.slug}`}
                          className="block p-3 rounded-xl hover:bg-surface transition-colors group"
                        >
                          <p className="font-medium text-sm text-text group-hover:text-primary transition-colors line-clamp-2 mb-1">
                            {related.titulo}
                          </p>
                          <p className="text-xs text-text-muted">
                            {formatDate(related.fecha)} · {related.tiempoLectura}
                          </p>
                        </Link>
                      ))}
                  </div>
                </div>

                <div className="bg-primary text-white rounded-2xl p-6">
                  <h3 className="font-heading text-lg font-semibold mb-2">Agenda tu cita</h3>
                  <p className="text-white/85 text-sm mb-4">
                    ¿Necesitas valoración profesional? Contamos con 4 sedes en Cúcuta y Pamplona.
                  </p>
                  <Button variant="secondary" size="sm" className="w-full" asChild>
                    <Link to="/cita">Solicitar Cita</Link>
                  </Button>
                </div>
              </div>
            </aside>
          </div>

          {/* Navegación entre artículos */}
          <nav className="mt-12 pt-8 border-t border-border" aria-label="Navegación entre artículos">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {prevPost ? (
                <Link
                  to={`/blog/${prevPost.slug}`}
                  className="flex items-center gap-3 p-4 bg-white rounded-xl border border-border hover:shadow-md transition-shadow group"
                >
                  <ChevronLeft className="w-6 h-6 text-primary shrink-0 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs text-text-muted">Artículo anterior</p>
                    <p className="font-medium text-text line-clamp-1">{prevPost.titulo}</p>
                  </div>
                </Link>
              ) : (
                <div className="hidden md:block" />
              )}
              {nextPost && (
                <Link
                  to={`/blog/${nextPost.slug}`}
                  className="flex items-center justify-end gap-3 p-4 bg-white rounded-xl border border-border hover:shadow-md transition-shadow group"
                >
                  <div className="text-right min-w-0">
                    <p className="text-xs text-text-muted">Artículo siguiente</p>
                    <p className="font-medium text-text line-clamp-1">{nextPost.titulo}</p>
                  </div>
                  <ChevronRight className="w-6 h-6 text-primary shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
              )}
            </div>
          </nav>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-white">
        <div className="container-main text-center">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">¿Te fue útil este artículo?</h2>
          <p className="text-white/85 mb-6 max-w-xl mx-auto">
            Explora nuestras guías para pacientes o agenda una valoración odontológica en tu sede más cercana.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/blog">
                Ver Todo el Blog <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10" asChild>
              <Link to="/cita">Agendar Cita</Link>
            </Button>
          </div>
        </div>
      </section>
    </article>
  )
}
