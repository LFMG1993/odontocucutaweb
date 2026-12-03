import React from 'react'
import { AlertCircle, Clock, Headset, Loader2 } from 'lucide-react'
import { Modal } from '@/components/ui'
import { formatDateTime } from '@/utils/formatters'
import type { DoctorSoporteTicketDetalleData, DoctorSoporteTicketItem } from '@/types/solicitudes'
import { SolicitudEstadoBadge, SolicitudPrioridadBadge } from './SolicitudStatusBadge'

interface SoporteTicketDetalleModalProps {
  open: boolean
  onClose: () => void
  detalle: DoctorSoporteTicketDetalleData | null
  fallbackTicket?: DoctorSoporteTicketItem | null
  loading: boolean
  error: string | null
  onRetry?: () => void
}

export const SoporteTicketDetalleModal: React.FC<SoporteTicketDetalleModalProps> = ({
  open,
  onClose,
  detalle,
  fallbackTicket = null,
  loading,
  error,
  onRetry,
}) => {
  const ticket = detalle?.ticket ?? fallbackTicket ?? null
  const historial = Array.isArray(detalle?.historial) ? detalle.historial : []

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={ticket ? ticket.motivo : 'Detalle del ticket TI'}
      description={ticket ? `Ticket ${ticket.codigo} · Solo lectura` : undefined}
      icon={<Headset className="w-5 h-5" aria-hidden="true" />}
    >
      {ticket && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
              {ticket.codigo}
            </span>
            <SolicitudEstadoBadge estado={ticket.estado} />
            <SolicitudPrioridadBadge prioridad={ticket.prioridad} />
          </div>

          <div className="grid grid-cols-2 gap-2.5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs">
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">Sede</p>
              <p className="font-semibold text-slate-800 mt-0.5">{ticket.sede || '—'}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">Creado</p>
              <p className="font-medium text-slate-700 mt-0.5">
                {formatDateTime(ticket.fecha_creacion)}
              </p>
            </div>
            {detalle?.ticket?.equipo_nombre && (
              <div className="col-span-2">
                <p className="text-[10px] font-bold uppercase text-slate-400">Equipo</p>
                <p className="font-medium text-slate-700 mt-0.5">{detalle.ticket.equipo_nombre}</p>
              </div>
            )}
            {ticket.fecha_resolucion && (
              <div className="col-span-2">
                <p className="text-[10px] font-bold uppercase text-slate-400">Fecha de resolución</p>
                <p className="font-medium text-slate-700 mt-0.5">
                  {formatDateTime(ticket.fecha_resolucion)}
                </p>
              </div>
            )}
          </div>

          {ticket.descripcion && (
            <div className="space-y-1.5">
              <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                Descripción
              </h3>
              <p className="text-xs text-slate-700 bg-white p-3.5 rounded-2xl border border-slate-200/80 whitespace-pre-wrap leading-relaxed">
                {ticket.descripcion}
              </p>
            </div>
          )}

          {loading && (
            <div className="py-8 flex flex-col items-center justify-center gap-3 text-slate-500">
              <Loader2 className="w-6 h-6 animate-spin text-blue-600" aria-hidden="true" />
              <p className="text-xs font-medium">Cargando historial del ticket...</p>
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
              {detalle.ticket.resolucion && (
                <div className="space-y-1.5">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                    Resolución
                  </h3>
                  <p className="text-xs text-emerald-900 bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-200 whitespace-pre-wrap leading-relaxed">
                    {detalle.ticket.resolucion}
                  </p>
                </div>
              )}

              <div className="space-y-2.5">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Historial ({historial.length})</span>
                </h3>

                {historial.length === 0 ? (
                  <p className="text-xs text-slate-500 bg-slate-50 rounded-xl p-3 border border-slate-200/70">
                    Sin movimientos registrados aún.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {historial.map((item, idx) => {
                      const text = item.comentario || item.mensaje || item.titulo || item.evento || 'Actualización'
                      const author = item.usuario || item.autor
                      const date = item.fecha || item.fecha_creacion || item.created_at
                      return (
                        <div
                          key={item.id ?? idx}
                          className="p-3 rounded-xl bg-white border border-slate-200/80 text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-slate-800">
                              {item.titulo || item.evento || 'Seguimiento'}
                            </span>
                            {date && <span className="text-[11px] text-slate-400">{formatDateTime(date)}</span>}
                          </div>
                          <p className="text-slate-600 whitespace-pre-wrap">{text}</p>
                          {author && <p className="text-[11px] text-slate-400">Por: {author}</p>}
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      {!ticket && loading && (
        <div className="py-10 flex flex-col items-center justify-center gap-3 text-slate-500">
          <Loader2 className="w-7 h-7 animate-spin text-blue-600" aria-hidden="true" />
          <p className="text-xs font-medium">Cargando ticket de soporte...</p>
        </div>
      )}

      {!ticket && !loading && error && (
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
