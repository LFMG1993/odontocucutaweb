import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Copy,
  MailCheck,
  PlusCircle,
  RotateCcw,
} from 'lucide-react'
import { Button, SEO } from '@/components/shared'
import { DynamicFormRenderer, SolicitudIcon } from '@/components/solicitudes'
import { useToast } from '@/components/ui'
import { solicitudesService } from '@/services/solicitudes'
import { soporteService } from '@/services/soporte'
import { getApiErrorMessage, getApiErrorStatus, getApiValidationErrors } from '@/utils/apiErrors'
import { formatDateTime } from '@/utils/formatters'
import type {
  EnviarSolicitudParams,
  FormularioPublicoData,
  RadicarSolicitudResponse,
} from '@/types/solicitudes'
import type { UsuarioDlOption } from '@/types/soporte'

interface SolicitudPublicaContentProps {
  slug: string
}

const SolicitudPublicaContent: React.FC<SolicitudPublicaContentProps> = ({ slug }) => {
  const toast = useToast()
  const [data, setData] = useState<FormularioPublicoData | null>(null)
  const [usuarios, setUsuarios] = useState<UsuarioDlOption[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [errorStatus, setErrorStatus] = useState<number>(0)
  const [recarga, setRecarga] = useState(0)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({})
  const [radicadoInfo, setRadicadoInfo] = useState<RadicarSolicitudResponse | null>(null)
  const [formResetKey, setFormResetKey] = useState(0)

  const peticionRef = useRef(0)

  useEffect(() => {
    if (!slug) return
    const peticion = ++peticionRef.current

    const cargar = async () => {
      try {
        const [formResult, soporteResult] = await Promise.allSettled([
          solicitudesService.getFormularioPublico(slug),
          soporteService.getCatalogos(),
        ])

        if (peticion !== peticionRef.current) return

        if (formResult.status === 'rejected') {
          throw formResult.reason
        }

        const res = formResult.value
        const usuariosDl =
          res.catalogos.usuarios && res.catalogos.usuarios.length > 0
            ? res.catalogos.usuarios
            : soporteResult.status === 'fulfilled'
              ? soporteResult.value.data?.usuarios || []
              : []

        setData(res)
        setUsuarios(usuariosDl)
        setLoadError(null)
        setErrorStatus(0)
      } catch (err: unknown) {
        if (peticion === peticionRef.current) {
          const status = getApiErrorStatus(err)
          setErrorStatus(status)
          if (status === 404) {
            setLoadError(
              'Este formulario no existe, no se encuentra activo o no está habilitado para enlace público.'
            )
          } else if (status === 403) {
            setLoadError('Este dominio no tiene autorización para consultar el formulario.')
          } else {
            setLoadError(getApiErrorMessage(err, 'No fue posible cargar el formulario solicitado.'))
          }
        }
      } finally {
        if (peticion === peticionRef.current) {
          setLoading(false)
        }
      }
    }

    void cargar()
  }, [slug, recarga])

  const handleRetry = useCallback(() => {
    setLoading(true)
    setLoadError(null)
    setRecarga((v) => v + 1)
  }, [])

  const handleSubmit = async (payload: EnviarSolicitudParams) => {
    setIsSubmitting(true)
    setServerErrors({})
    try {
      const res = await solicitudesService.enviarSolicitudPublica(payload)
      setRadicadoInfo(res)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err: unknown) {
      const status = getApiErrorStatus(err)
      if (status === 422) {
        const fieldErrors = getApiValidationErrors(err)
        setServerErrors(fieldErrors)
        const firstKey = Object.keys(fieldErrors)[0]
        if (firstKey) {
          const el = document.getElementById(`campo-${firstKey}`)
          el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
          el?.focus()
        }
        toast.error(getApiErrorMessage(err, 'Revisa los campos obligatorios o inválidos.'))
      } else {
        toast.error(getApiErrorMessage(err, 'No fue posible radicar tu solicitud.'))
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCopiarRadicado = async () => {
    if (!radicadoInfo?.radicado) return
    try {
      await navigator.clipboard.writeText(radicadoInfo.radicado)
      toast.success('Número de radicado copiado.')
    } catch {
      toast.error('No se pudo copiar el radicado.')
    }
  }

  const handleNuevaSolicitud = () => {
    setRadicadoInfo(null)
    setServerErrors({})
    setFormResetKey((k) => k + 1)
  }

  const formulario = data?.formulario

  return (
    <div className="min-h-screen bg-slate-50/60 py-10 lg:py-16">
      <SEO
        title={formulario ? `${formulario.nombre} — Solicitudes` : 'Centro de Solicitudes'}
        description={
          formulario?.descripcion ||
          'Radica tu solicitud en línea ante OdontoCúcuta S.A. de forma rápida y segura.'
        }
        canonicalUrl={`/solicitudes/${slug}`}
      />

      <div className="container-main">
        <div className="max-w-3xl mx-auto space-y-6 py-4">
          <div>
            <Link
              to="/solicitudes"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Ver todos los formularios</span>
            </Link>
          </div>

          {loading && (
            <div className="bg-white rounded-3xl p-12 border border-slate-200/80 shadow-xs text-center">
              <div className="w-11 h-11 border-4 border-blue-700 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-sm font-bold text-slate-800">Cargando formulario...</p>
              <p className="text-xs text-slate-500 mt-1">
                Obteniendo campos y sedes disponibles
              </p>
            </div>
          )}

          {!loading && loadError && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
                <AlertCircle className="w-7 h-7" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 max-w-md mx-auto">
                <h1 className="font-heading text-xl font-bold text-slate-900">
                  {errorStatus === 404 ? 'Formulario no disponible' : 'Error al cargar el formulario'}
                </h1>
                <p className="text-sm text-slate-600">{loadError}</p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                {errorStatus !== 404 && (
                  <Button type="button" onClick={handleRetry}>
                    <RotateCcw className="w-4 h-4 mr-2" aria-hidden="true" />
                    Reintentar
                  </Button>
                )}
                <Button variant="outline" asChild>
                  <Link to="/solicitudes">
                    <ArrowLeft className="w-4 h-4 mr-2" aria-hidden="true" />
                    Ver formularios disponibles
                  </Link>
                </Button>
              </div>
            </div>
          )}

          {!loading && !loadError && radicadoInfo && formulario && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-10 text-center space-y-6 animate-fade-in-entry">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  Solicitud radicada con éxito
                </span>
                <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
                  ¡Recibimos tu solicitud!
                </h1>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Tu requerimiento en <strong>{formulario.nombre}</strong> quedó registrado en el
                  sistema.
                </p>
              </div>

              <div className="max-w-sm mx-auto rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-3">
                <p className="text-[11px] font-black uppercase tracking-wider text-slate-500">
                  Número de radicado
                </p>
                <div className="flex items-center justify-center gap-2">
                  <span className="font-mono text-2xl font-black text-blue-700 tracking-tight">
                    {radicadoInfo.radicado}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopiarRadicado}
                    title="Copiar número de radicado"
                    aria-label="Copiar número de radicado"
                    className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-blue-700 hover:border-blue-300 transition-colors cursor-pointer"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="text-xs text-slate-500">
                  Fecha de registro: {formatDateTime(radicadoInfo.fecha_creacion)}
                </p>
              </div>

              <div className="max-w-md mx-auto rounded-2xl bg-blue-50/70 border border-blue-200/80 p-4 flex items-start gap-3 text-left text-xs text-blue-900">
                <MailCheck className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-bold">Confirmación por correo electrónico</p>
                  <p className="text-blue-800/90 leading-relaxed">
                    {radicadoInfo.correo_confirmacion_enviado
                      ? 'Te enviamos un correo con la confirmación y tu número de radicado. Las respuestas o novedades de tu solicitud llegarán directamente a ese correo.'
                      : 'Guarda este número de radicado para cualquier comunicación con nuestro equipo de atención.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Button type="button" onClick={handleNuevaSolicitud}>
                  <PlusCircle className="w-4 h-4 mr-2" aria-hidden="true" />
                  Enviar otra solicitud
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/solicitudes">Ver otros formularios</Link>
                </Button>
              </div>
            </div>
          )}

          {!loading && !loadError && !radicadoInfo && formulario && data && (
            <>
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 sm:p-8 space-y-3">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center shrink-0">
                    <SolicitudIcon icono={formulario.icono} className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-bold">
                        {formulario.area}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">
                        Canal público web
                      </span>
                    </div>
                    <h1 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
                      {formulario.nombre}
                    </h1>
                    {formulario.descripcion && (
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {formulario.descripcion}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <DynamicFormRenderer
                key={`${formulario.slug}-${formResetKey}`}
                formulario={formulario}
                sucursales={data.catalogos.sucursales || []}
                usuarios={usuarios}
                mode="public"
                isSubmitting={isSubmitting}
                serverErrors={serverErrors}
                onSubmit={handleSubmit}
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export const SolicitudPublicaPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>()
  return <SolicitudPublicaContent key={slug} slug={slug} />
}
