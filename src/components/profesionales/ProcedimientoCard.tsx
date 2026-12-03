import React, { useState } from 'react'
import {
  ChevronDown,
  User,
  Calendar,
  MapPin,
  ClipboardList,
  FlaskConical,
  Info,
} from 'lucide-react'
import type { ProcedimientoLiquidado } from '@/types/profesionales'
import { formatCurrency, formatDateShort, formatSede } from '@/utils/formatters'
import { esDeduccionLaboratorio, esYaLiquidadoAnteriormente } from '@/hooks/profesionales/useLiquidaciones'

interface ProcedimientoCardProps {
  procedimiento: ProcedimientoLiquidado
}

export const ProcedimientoCard: React.FC<ProcedimientoCardProps> = ({ procedimiento }) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const esYaLiquidado = esYaLiquidadoAnteriormente(procedimiento)
  const esLab = esDeduccionLaboratorio(procedimiento)

  const pagoAbsoluto = Math.abs(Number(procedimiento.pago_profesional) || 0)
  const costoCatalogo = Number(procedimiento.costo_lab ?? procedimiento.base_calculo) || 0
  const descuentoAplicado = Math.abs(
    Number(procedimiento.deduccion_lab ?? procedimiento.pago_profesional) || 0
  )

  const porcentajeDescuento =
    procedimiento.pct_lab !== undefined &&
    procedimiento.pct_lab !== null &&
    Number.isFinite(Number(procedimiento.pct_lab))
      ? Number(procedimiento.pct_lab)
      : costoCatalogo > 0
        ? Math.round((descuentoAplicado / costoCatalogo) * 1000) / 10
        : null

  const estadoInfo = procedimiento.estado_liquidacion
  const pagoPrevio = estadoInfo?.pago_previo ?? null

  return (
    <div
      className={`rounded-2xl border shadow-xs overflow-hidden transition-all duration-200 ${
        esYaLiquidado
          ? 'bg-slate-50/70 border-slate-200/90 hover:border-blue-300'
          : esLab
            ? 'bg-white border-red-200/80 hover:border-red-300'
            : 'bg-white border-slate-200/80 hover:border-blue-300'
      }`}
    >
      {/* Cabecera compacta móvil */}
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        className="w-full text-left p-3.5 cursor-pointer flex items-start justify-between gap-3 select-none focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap mb-1">
            {esYaLiquidado ? (
              <>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                  <Info className="w-3 h-3 shrink-0" aria-hidden="true" />
                  {estadoInfo?.etiqueta || 'Ya liquidado anteriormente'}
                </span>
                {procedimiento.codigo_cups && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                    CUPS {procedimiento.codigo_cups}
                  </span>
                )}
                {procedimiento.folio_boleta && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                    Boleta {procedimiento.folio_boleta}
                  </span>
                )}
              </>
            ) : esLab ? (
              <>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
                  <FlaskConical className="w-3 h-3" aria-hidden="true" />
                  Laboratorio
                </span>
                {procedimiento.folio_boleta && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                    {procedimiento.folio_boleta}
                  </span>
                )}
              </>
            ) : (
              procedimiento.codigo_cups && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  CUPS {procedimiento.codigo_cups}
                </span>
              )
            )}
          </div>

          <h4 className="text-xs sm:text-sm font-bold text-slate-900 leading-snug truncate">
            {procedimiento.nombre_prestacion}
          </h4>

          {procedimiento.paciente_nombre || procedimiento.paciente_documento ? (
            <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-500">
              <User className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              {procedimiento.paciente_nombre && (
                <span className="font-semibold text-slate-700 truncate">
                  {procedimiento.paciente_nombre}
                </span>
              )}
              {procedimiento.paciente_documento && (
                <>
                  {procedimiento.paciente_nombre && <span className="text-slate-400">•</span>}
                  <span className="text-slate-500 shrink-0">
                    Doc: {procedimiento.paciente_documento}
                  </span>
                </>
              )}
            </div>
          ) : esYaLiquidado && procedimiento.explicacion ? (
            <p className="text-[11px] text-slate-500 mt-1 truncate">
              {procedimiento.explicacion}
            </p>
          ) : null}
        </div>

        {/* Monto devengado, descontado o informativo */}
        <div className="text-right shrink-0">
          {esYaLiquidado ? (
            <p className="text-sm sm:text-base font-extrabold text-slate-500">
              {formatCurrency(procedimiento.pago_profesional)}
            </p>
          ) : esLab ? (
            <p className="text-sm sm:text-base font-extrabold text-red-600">
              -{formatCurrency(pagoAbsoluto)}
            </p>
          ) : (
            <p className="text-sm sm:text-base font-extrabold text-emerald-600">
              +{formatCurrency(procedimiento.pago_profesional)}
            </p>
          )}
          <div className="flex items-center justify-end gap-1 mt-0.5 text-slate-400">
            <span className="text-[10px] font-medium">Detalle</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                isExpanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </div>
        </div>
      </button>

      {/* Detalle expandible */}
      {isExpanded && (
        <div className="px-3.5 pb-3.5 pt-1 border-t border-slate-100 bg-slate-50/50 text-xs space-y-2 animate-fade-in-entry">
          <div className="grid grid-cols-2 gap-2 pt-2">
            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                <Calendar className="w-3 h-3" aria-hidden="true" />
                {esLab
                  ? 'Fecha Descuento'
                  : esYaLiquidado
                    ? 'Fecha en Dentalink'
                    : 'Fecha Realización'}
              </p>
              <p className="font-medium text-slate-700 mt-0.5">
                {formatDateShort(procedimiento.fecha_realizacion)}
              </p>
            </div>

            <div>
              <p className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                <MapPin className="w-3 h-3" aria-hidden="true" /> Sede
              </p>
              <p className="font-medium text-slate-700 mt-0.5 truncate">
                {formatSede(procedimiento.sede)}
              </p>
            </div>
          </div>

          {(!esYaLiquidado || procedimiento.nombre_tratamiento) && (
            <div className="pt-1 border-t border-slate-200/50">
              <p className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                {esLab ? (
                  <FlaskConical className="w-3 h-3 text-red-500" aria-hidden="true" />
                ) : (
                  <ClipboardList className="w-3 h-3" aria-hidden="true" />
                )}
                {esLab ? 'Laboratorio' : 'Tratamiento'}
              </p>
              <p className="font-semibold text-slate-700 mt-0.5 truncate">
                {procedimiento.nombre_tratamiento || 'No especificado'}
              </p>
            </div>
          )}

          {esYaLiquidado ? (
            <div className="space-y-2 mt-2">
              <div className="p-2.5 rounded-xl bg-blue-50/70 border border-blue-200/80 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  Registro informativo · Liquidación previa
                </p>
                <p className="text-[11px] leading-relaxed text-slate-700">
                  {estadoInfo?.mensaje_profesional ||
                    procedimiento.explicacion ||
                    'Este procedimiento ya fue liquidado en un periodo anterior, por lo que su valor en este periodo es $ 0.'}
                </p>

                {pagoPrevio && (
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-blue-200/60 text-[11px]">
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-500">
                        Periodo liquidado
                      </p>
                      <p className="font-semibold text-slate-800">
                        {pagoPrevio.periodo_label || pagoPrevio.periodo}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-500">
                        Fecha original
                      </p>
                      <p className="font-semibold text-slate-800">
                        {formatDateShort(pagoPrevio.fecha_realizacion_original)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-500">Boleta</p>
                      <p className="font-semibold text-slate-800">
                        {pagoPrevio.folio_boleta || '—'}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-slate-500">
                        Valor pagado antes
                      </p>
                      <p className="font-bold text-blue-700">
                        {formatCurrency(pagoPrevio.valor_pagado)}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 flex justify-between items-center text-slate-900 font-bold">
                <span>Valor en este periodo:</span>
                <span className="text-slate-600 font-extrabold">
                  {formatCurrency(procedimiento.pago_profesional)}
                </span>
              </div>
            </div>
          ) : esLab ? (
            <div className="p-2.5 rounded-xl bg-white border border-red-200/70 mt-2 space-y-1">
              <div className="flex justify-between gap-2 text-slate-600">
                <span>Porcentaje descuento:</span>
                <span className="font-medium">
                  {porcentajeDescuento !== null ? `${porcentajeDescuento}%` : '—'}
                </span>
              </div>
              <div className="flex justify-between gap-2 text-slate-900 font-bold pt-1 border-t border-slate-100">
                <span>Descuento aplicado:</span>
                <span className="text-red-600 font-extrabold">
                  -{formatCurrency(descuentoAplicado)}
                </span>
              </div>
            </div>
          ) : (
            <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 mt-2 space-y-1">
              <div className="flex justify-between text-slate-600">
                <span>Base liquidación:</span>
                <span className="font-medium">{formatCurrency(procedimiento.base_calculo)}</span>
              </div>
              <div className="flex justify-between text-slate-900 font-bold pt-1 border-t border-slate-100">
                <span>Estimado a pagar:</span>
                <span className="text-emerald-600 font-extrabold">
                  {formatCurrency(procedimiento.pago_profesional)}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
