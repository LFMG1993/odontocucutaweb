import React, { useState } from 'react'
import {
  AlertCircle,
  Download,
  FileText,
  Loader2,
  MessageSquare,
  Paperclip,
  Send,
  Trash2,
} from 'lucide-react'
import { Modal, useToast } from '@/components/ui'
import { formatDateTime, formatFileSize } from '@/utils/formatters'
import { getApiErrorMessage } from '@/utils/apiErrors'
import {
  DEFAULT_ALLOWED_EXTS,
  MAX_FILES_PER_FIELD,
  validateAttachmentSelection,
} from '@/utils/solicitudes'
import { solicitudesService } from '@/services/solicitudes'
import type { SolicitudAdjunto, SolicitudDetalleData, SolicitudItem } from '@/types/solicitudes'
import { SolicitudEstadoBadge, SolicitudPrioridadBadge } from './SolicitudStatusBadge'

interface SolicitudDetalleModalProps {
  open: boolean
  onClose: () => void
  detalle: SolicitudDetalleData | null
  fallbackItem?: SolicitudItem | null
  loading: boolean
  error: string | null
  onRetry?: () => void
  onReplySuccess?: () => void
}

function formatCampoValor(valor: unknown, valorLegible?: string | null): string {
  if (valorLegible !== undefined && valorLegible !== null && valorLegible !== '') {
    return String(valorLegible)
  }
  if (typeof valor === 'boolean') return valor ? 'Sí' : 'No'
  if (Array.isArray(valor)) {
    return valor.length > 0 ? valor.map((v) => String(v)).join(', ') : '—'
  }
  if (valor === null || valor === undefined || valor === '') return '—'
  if (typeof valor === 'object') {
    try {
      return JSON.stringify(valor)
    } catch {
      return '—'
    }
  }
  return String(valor)
}

export const SolicitudDetalleModal: React.FC<SolicitudDetalleModalProps> = ({
  open,
  onClose,
  detalle,
  fallbackItem = null,
  loading,
  error,
  onRetry,
  onReplySuccess,
}) => {
  const toast = useToast()
  const [mensaje, setMensaje] = useState('')
  const [adjuntos, setAdjuntos] = useState<File[]>([])
  const [adjuntoError, setAdjuntoError] = useState<string | null>(null)
  const [mensajeError, setMensajeError] = useState<string | null>(null)
  const [sendingReply, setSendingReply] = useState(false)
  const [downloadingId, setDownloadingId] = useState<number | null>(null)

  const handleDownload = async (adj: SolicitudAdjunto) => {
    setDownloadingId(adj.id)
    try {
      await solicitudesService.descargarAdjuntoDoctor(adj.id, adj.nombre_original)
    } catch (err: unknown) {
      toast.error(getApiErrorMessage(err, 'No fue posible descargar el archivo.'))
    } finally {
      setDownloadingId(null)
    }
  }

  const handleFilesChange = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return
    const { files, error: errMsg } = validateAttachmentSelection(adjuntos, Array.from(fileList))
    setAdjuntos(files)
    setAdjuntoError(errMsg)
  }

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!detalle) return
    if (!mensaje.trim()) {
      setMensajeError('Escribe un mensaje antes de enviar.')
      return
    }
    setMensajeError(null)
    setSendingReply(true)
    try {
      await solicitudesService.responderDoctorSolicitud(detalle.solicitud.id, mensaje, adjuntos)
      setMensaje('')
      setAdjuntos([])
      setAdjuntoError(null)
      toast.success('Respuesta enviada correctamente.')
      onReplySuccess?.()
    } catch (err: unknown) {
      toast.error(getApiErrorMessage(err, 'No se pudo enviar la respuesta.'))
    } finally {
      setSendingReply(false)
    }
  }

  const solicitud = detalle?.solicitud ?? fallbackItem ?? null
  const campos = Array.isArray(detalle?.solicitud?.respuestas?.campos)
    ? detalle.solicitud.respuestas.campos
    : []
  const adjuntosIniciales = Array.isArray(detalle?.adjuntos_iniciales)
    ? detalle.adjuntos_iniciales
    : []
  const hilo = Array.isArray(detalle?.hilo) ? detalle.hilo : []

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={solicitud ? solicitud.asunto : 'Detalle de solicitud'}
      description={
        solicitud
          ? `${solicitud.radicado}${solicitud.formulario_nombre ? ` · ${solicitud.formulario_nombre}` : ''}`
          : undefined
      }
      icon={<FileText className="w-5 h-5" aria-hidden="true" />}
    >
      {solicitud && (
        <div className="space-y-4">
          {/* Badges y metadatos */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              {solicitud.radicado}
            </span>
            <SolicitudEstadoBadge estado={solicitud.estado} label={solicitud.estado_label} />
            <SolicitudPrioridadBadge
              prioridad={solicitud.prioridad}
              label={solicitud.prioridad_label}
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs">
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">Área / Formulario</p>
              <p className="font-semibold text-slate-800 mt-0.5">
                {solicitud.area || solicitud.formulario_nombre || '—'}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">Sede</p>
              <p className="font-semibold text-slate-800 mt-0.5">
                {solicitud.sede_nombre || solicitud.sede || 'General'}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">Fecha de radicación</p>
              <p className="font-medium text-slate-700 mt-0.5">
                {formatDateTime(solicitud.fecha_creacion || solicitud.created_at)}
              </p>
            </div>
            {solicitud.fecha_resolucion && (
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-400">Fecha de resolución</p>
                <p className="font-medium text-slate-700 mt-0.5">
                  {formatDateTime(solicitud.fecha_resolucion)}
                </p>
              </div>
            )}
          </div>

          {loading && (
            <div className="py-8 flex flex-col items-center justify-center gap-3 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-blue-600" aria-hidden="true" />
              <p className="text-xs font-medium">Cargando detalle completo...</p>
            </div>
          )}

          {!loading && error && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start justify-between gap-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                <span>{error}</span>
              </div>
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="px-2.5 py-1 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 shrink-0 cursor-pointer"
                >
                  Reintentar
                </button>
              )}
            </div>
          )}

          {!loading && !error && detalle && (
            <>
              {/* Respuestas del formulario */}
              {campos.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                    Datos diligenciados
                  </h3>
                  <dl className="divide-y divide-slate-100 rounded-2xl border border-slate-200/80 bg-white overflow-hidden">
                    {campos.map((campo, idx) => (
                      <div key={campo.key || idx} className="px-3.5 py-2.5 text-xs">
                        <dt className="font-semibold text-slate-500">
                          {campo.etiqueta || campo.key || `Campo ${idx + 1}`}
                        </dt>
                        <dd className="text-slate-900 font-medium mt-0.5 whitespace-pre-wrap break-words">
                          {formatCampoValor(campo.valor, campo.valor_legible)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Adjuntos iniciales */}
              {adjuntosIniciales.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                    Adjuntos iniciales ({adjuntosIniciales.length})
                  </h3>
                  <div className="space-y-1.5">
                    {adjuntosIniciales.map((adj, idx) => (
                      <div
                        key={adj.id ?? idx}
                        className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 text-xs"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <Paperclip className="w-3.5 h-3.5 text-blue-600 shrink-0" aria-hidden="true" />
                          <span className="font-medium text-slate-800 truncate">
                            {adj.nombre_original}
                          </span>
                          {adj.tamano_bytes != null && (
                            <span className="text-[11px] text-slate-400 shrink-0">
                              {formatFileSize(adj.tamano_bytes)}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDownload(adj)}
                          disabled={downloadingId === adj.id}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:text-blue-700 hover:border-blue-300 font-semibold text-[11px] shrink-0 transition-colors disabled:opacity-50 cursor-pointer"
                        >
                          {downloadingId === adj.id ? (
                            <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                          ) : (
                            <Download className="w-3 h-3" aria-hidden="true" />
                          )}
                          <span>Descargar</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Hilo de mensajes */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Seguimiento y respuestas ({hilo.length})</span>
                </h3>

                {hilo.length === 0 ? (
                  <p className="text-xs text-slate-500 bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                    Aún no hay mensajes registrados en el seguimiento.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {hilo.map((msg, idx) => {
                      const isOwn =
                        Boolean(msg.es_propio) || msg.autor_tipo === 'solicitante'
                      const msgAdjuntos = Array.isArray(msg.adjuntos) ? msg.adjuntos : []
                      return (
                        <div
                          key={msg.id ?? idx}
                          className={`p-3.5 rounded-2xl border text-xs space-y-2 ${
                            isOwn
                              ? 'bg-blue-50/70 border-blue-200/80'
                              : 'bg-white border-slate-200/80'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-900">
                              {msg.autor_nombre || (isOwn ? 'Tú' : 'Equipo OdontoCúcuta')}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {formatDateTime(msg.fecha_creacion || msg.created_at)}
                            </span>
                          </div>
                          <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">
                            {msg.mensaje}
                          </p>
                          {msgAdjuntos.length > 0 && (
                            <div className="pt-1.5 flex flex-wrap gap-1.5">
                              {msgAdjuntos.map((adj, aIdx) => (
                                <button
                                  key={adj.id ?? aIdx}
                                  type="button"
                                  onClick={() => handleDownload(adj)}
                                  disabled={downloadingId === adj.id}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:border-blue-300 hover:text-blue-700 text-[11px] font-medium cursor-pointer disabled:opacity-50"
                                >
                                  {downloadingId === adj.id ? (
                                    <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                                  ) : (
                                    <Download className="w-3 h-3" aria-hidden="true" />
                                  )}
                                  <span className="truncate max-w-[160px]">{adj.nombre_original}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Formulario de respuesta */}
              {detalle.puede_responder ? (
                <form
                  onSubmit={handleReplySubmit}
                  className="pt-3 border-t border-slate-200 space-y-3"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="solicitud-reply-mensaje"
                      className="block text-xs font-bold text-slate-700 mb-1.5"
                    >
                      Enviar respuesta o comentario
                    </label>
                    <textarea
                      id="solicitud-reply-mensaje"
                      rows={3}
                      value={mensaje}
                      onChange={(e) => {
                        setMensaje(e.target.value)
                        if (mensajeError) setMensajeError(null)
                      }}
                      placeholder="Escribe información adicional o responde al encargado..."
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-xs bg-white outline-hidden focus:ring-2 ${
                        mensajeError
                          ? 'border-red-400 focus:ring-red-500/20'
                          : 'border-slate-200 focus:border-blue-600 focus:ring-blue-600/20'
                      }`}
                    />
                    {mensajeError && (
                      <p className="mt-1 text-xs font-medium text-red-600" role="alert">
                        {mensajeError}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer transition-colors">
                      <Paperclip className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
                      <span>Adjuntar ({adjuntos.length}/{MAX_FILES_PER_FIELD})</span>
                      <input
                        type="file"
                        multiple
                        accept={DEFAULT_ALLOWED_EXTS.map((ext) => `.${ext}`).join(',')}
                        onChange={(e) => {
                          handleFilesChange(e.target.files)
                          e.target.value = ''
                        }}
                        className="sr-only"
                      />
                    </label>

                    <button
                      type="submit"
                      disabled={sendingReply}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      {sendingReply ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{sendingReply ? 'Enviando...' : 'Enviar respuesta'}</span>
                    </button>
                  </div>

                  {adjuntoError && (
                    <p className="text-xs font-medium text-red-600" role="alert">
                      {adjuntoError}
                    </p>
                  )}

                  {adjuntos.length > 0 && (
                    <ul className="space-y-1">
                      {adjuntos.map((file, idx) => (
                        <li
                          key={`${file.name}-${idx}`}
                          className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px]"
                        >
                          <span className="truncate font-medium text-slate-700">
                            {file.name} ({formatFileSize(file.size)})
                          </span>
                          <button
                            type="button"
                            onClick={() => setAdjuntos((prev) => prev.filter((_, i) => i !== idx))}
                            aria-label={`Quitar ${file.name}`}
                            className="text-slate-400 hover:text-red-600 shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </form>
              ) : (
                <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-600 text-center">
                  Esta solicitud se encuentra en estado final y no admite nuevas respuestas.
                </div>
              )}
            </>
          )}
        </div>
      )}

      {!solicitud && loading && (
        <div className="py-10 flex flex-col items-center justify-center gap-3 text-slate-500">
          <Loader2 className="w-7 h-7 animate-spin text-blue-600" aria-hidden="true" />
          <p className="text-xs font-medium">Cargando detalle de la solicitud...</p>
        </div>
      )}

      {!solicitud && !loading && error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start justify-between gap-3">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
            <span>{error}</span>
          </div>
          {onRetry && (
            <button
              type="button"
              onClick={onRetry}
              className="px-2.5 py-1 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 shrink-0 cursor-pointer"
            >
              Reintentar
            </button>
          )}
        </div>
      )}
    </Modal>
  )
}
