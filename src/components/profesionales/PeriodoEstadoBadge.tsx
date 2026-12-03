import React from 'react'
import { CheckCircle2, Clock } from 'lucide-react'
import type { PeriodoLiquidacion } from '@/types/profesionales'
import { formatDateTime } from '@/utils/formatters'

interface PeriodoEstadoBadgeProps {
  periodo?: PeriodoLiquidacion | null
}

function resolverEstadoPeriodo(periodo?: PeriodoLiquidacion | null): {
  tieneEstado: boolean
  esCierreFinal: boolean
  etiqueta: string
  cerradoEn: string | null
} {
  if (!periodo) {
    return {
      tieneEstado: false,
      esCierreFinal: false,
      etiqueta: '',
      cerradoEn: null,
    }
  }

  const tieneEstado =
    Boolean(periodo.estado) ||
    Boolean(periodo.etiqueta_estado) ||
    periodo.es_cierre_final !== undefined

  const esCierreFinal = Boolean(periodo.es_cierre_final) || periodo.estado === 'CERRADO'
  const etiqueta =
    periodo.etiqueta_estado ||
    (esCierreFinal ? 'Liquidación final cerrada' : 'Liquidación preliminar en curso')

  return {
    tieneEstado,
    esCierreFinal,
    etiqueta,
    cerradoEn: periodo.cerrado_en ?? null,
  }
}

export const PeriodoEstadoBadge: React.FC<PeriodoEstadoBadgeProps> = ({ periodo }) => {
  const { tieneEstado, esCierreFinal, etiqueta, cerradoEn } = resolverEstadoPeriodo(periodo)

  if (!tieneEstado) return null

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
          esCierreFinal
            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
            : 'bg-slate-100 text-slate-700 border-slate-200'
        }`}
      >
        {esCierreFinal ? (
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
        ) : (
          <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
        )}
        <span>{etiqueta}</span>
      </span>

      {esCierreFinal && cerradoEn && (
        <span className="text-[11px] text-slate-500 font-medium">
          Cerrado el {formatDateTime(cerradoEn)}
        </span>
      )}
    </div>
  )
}
