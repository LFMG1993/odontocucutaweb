import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  ArrowRight,
  ClipboardList,
  RotateCcw,
  Search,
  X,
} from 'lucide-react'
import { Button, SEO } from '@/components/shared'
import { SolicitudIcon } from '@/components/solicitudes'
import { solicitudesService } from '@/services/solicitudes'
import { getApiErrorMessage, getApiErrorStatus } from '@/utils/apiErrors'
import type { FormularioSolicitudResumen } from '@/types/solicitudes'

const SOPORTE_TI_PUBLICO: FormularioSolicitudResumen = {
  id: -1,
  nombre: 'Mesa de Ayuda TI',
  slug: 'soporte',
  area: 'Soporte TI',
  descripcion: null,
  icono: 'bi-headset',
  requiere_sede: true,
  permite_adjuntos_generales: false,
  ruta_publica: '/soporte',
}

function esFormularioSoporte(form: FormularioSolicitudResumen): boolean {
  const slug = form.slug.toLowerCase().trim()
  return slug === 'soporte-ti' || slug === 'soporte'
}

function resolveRutaPublica(form: FormularioSolicitudResumen): string {
  if (form.ruta_publica && form.ruta_publica.startsWith('/')) {
    return form.ruta_publica
  }
  return `/solicitudes/${encodeURIComponent(form.slug)}`
}

export const SolicitudesPublicasPage: React.FC = () => {
  const [formularios, setFormularios] = useState<FormularioSolicitudResumen[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [recarga, setRecarga] = useState(0)
  const [busqueda, setBusqueda] = useState('')

  const reqRef = useRef(0)

  useEffect(() => {
    const reqId = ++reqRef.current

    const cargar = async () => {
      try {
        const res = await solicitudesService.getFormulariosPublicos()
        if (reqId !== reqRef.current) return
        setFormularios(res.formularios)
        setError(null)
      } catch (err: unknown) {
        if (reqId !== reqRef.current) return
        const status = getApiErrorStatus(err)
        if (status === 403) {
          setError('Este dominio no tiene autorización para consultar los formularios públicos.')
        } else {
          setError(
            getApiErrorMessage(err, 'No fue posible cargar el directorio de solicitudes públicas.')
          )
        }
      } finally {
        if (reqId === reqRef.current) {
          setLoading(false)
        }
      }
    }

    void cargar()
  }, [recarga])

  const handleRetry = useCallback(() => {
    setLoading(true)
    setError(null)
    setRecarga((v) => v + 1)
  }, [])

  const formulariosConSoporte = useMemo(() => {
    if (formularios.some(esFormularioSoporte)) return formularios
    return [...formularios, SOPORTE_TI_PUBLICO]
  }, [formularios])

  const formulariosVisibles = useMemo(() => {
    const q = busqueda.trim().toLowerCase()
    if (!q) return formulariosConSoporte
    return formulariosConSoporte.filter((item) => {
      const texto = `${item.nombre} ${item.area} ${item.descripcion ?? ''}`.toLowerCase()
      return texto.includes(q)
    })
  }, [formulariosConSoporte, busqueda])

  return (
    <div className="min-h-screen bg-slate-50/60 py-10 lg:py-16">
      <SEO
        title="Centro de Solicitudes — OdontoCúcuta"
        description="Consulta y diligencia en línea los formularios públicos y reportes de Soporte TI de OdontoCúcuta sin necesidad de iniciar sesión."
        canonicalUrl="/solicitudes"
      />

      <div className="container-main">
        <div className="max-w-4xl mx-auto space-y-6 py-4">
          {/* Encabezado */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center shrink-0">
                <ClipboardList className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Centro de Solicitudes
                </h1>
              </div>
            </div>
          </div>

          {/* Buscador cuando hay más de 3 formularios */}
          {(formulariosConSoporte.length > 3 || busqueda) && (
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Buscar formulario..."
                  aria-label="Buscar formulario público"
                  className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/70 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-hidden"
                />
                {busqueda && (
                  <button
                    type="button"
                    onClick={() => setBusqueda('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Carga */}
          {loading && (
            <div className="bg-white rounded-3xl p-12 border border-slate-200/80 shadow-xs text-center">
              <div className="w-10 h-10 border-4 border-blue-700 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm font-bold text-slate-800">Cargando formularios disponibles...</p>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="bg-white rounded-3xl border border-red-200 shadow-xs p-8 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
                <AlertCircle className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  No fue posible cargar los formularios
                </h2>
                <p className="text-sm text-slate-600">{error}</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button type="button" onClick={handleRetry}>
                  <RotateCcw className="w-4 h-4 mr-2" aria-hidden="true" />
                  Reintentar
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/soporte">Ir a Mesa de Ayuda TI</Link>
                </Button>
              </div>
            </div>
          )}

          {/* Listado vacío */}
          {!loading && !error && formulariosVisibles.length === 0 && (
            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-10 text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <ClipboardList className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1 max-w-md mx-auto">
                <h2 className="text-base font-bold text-slate-900">
                  No hay formularios públicos disponibles
                </h2>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {busqueda
                    ? 'No encontramos formularios que coincidan con tu búsqueda.'
                    : 'Por el momento no hay formularios habilitados para acceso público web.'}
                </p>
              </div>
              {busqueda && (
                <button
                  type="button"
                  onClick={() => setBusqueda('')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Ver todos los formularios
                </button>
              )}
            </div>
          )}

          {/* Tarjetas de formularios */}
          {!loading && !error && formulariosVisibles.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fade-in-entry">
              {formulariosVisibles.map((form) => (
                <Link
                  key={form.id}
                  to={resolveRutaPublica(form)}
                  className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 hover:border-blue-300 hover:shadow-sm transition-all flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center shrink-0 group-hover:bg-blue-700 group-hover:text-white transition-colors">
                    <SolicitudIcon icono={form.icono} className="w-6 h-6" />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-bold">
                      {form.area}
                    </span>

                    <h2 className="text-base font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                      {form.nombre}
                    </h2>

                    {form.descripcion && (
                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {form.descripcion}
                      </p>
                    )}

                    <div className="pt-1 inline-flex items-center gap-1 text-xs font-bold text-blue-700">
                      <span>Diligenciar solicitud</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
