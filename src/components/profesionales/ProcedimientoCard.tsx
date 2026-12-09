import React, { useState } from 'react'
import {
  ChevronDown,
  User,
  Calendar,
  MapPin,
  ClipboardList,
  FlaskConical,
  Info,
  ArrowRightLeft,
} from 'lucide-react'
import type {
  ItemLaboratorioAsociado,
  ProcedimientoLiquidado,
  RolTrabajoLaboratorio,
} from '@/types/profesionales'
import { formatCurrency, formatDateShort, formatSede } from '@/utils/formatters'
import {
  esDeduccionLaboratorio,
  esYaLiquidadoAnteriormente,
  getCodigoCupsVisual,
} from '@/utils/groupLiquidaciones'

interface ProcedimientoCardProps {
  procedimiento: ProcedimientoLiquidado
  deducciones?: ProcedimientoLiquidado[]
}

interface LabDetalleNormalizado {
  key: string
  nombre: string
  codigo: string
  laboratorio: string
  rol: RolTrabajoLaboratorio | null
  costoLaboratorio: number
  porcentajeDescuento: number | null
  descuentoAplicado: number
  fechaFinalizacion: string | null
  mensajeProfesional: string | null
}

function getRolLabel(rol: RolTrabajoLaboratorio | string | null | undefined): string | null {
  if (!rol) return null
  if (rol === 'COMPONENTE' || rol === 'PRINCIPAL' || rol === 'OPCIONAL') return rol
  return String(rol)
}

function getCostoLab(proc: ProcedimientoLiquidado): number {
  return (
    Number(
      proc.costo_lab ?? proc.laboratorio_detalle?.costo_laboratorio ?? proc.base_calculo ?? 0
    ) || 0
  )
}

function getPorcentajeLab(
  proc: ProcedimientoLiquidado,
  costoCatalogo: number,
  descuentoAplicado: number
): number | null {
  const rawPct = proc.pct_lab ?? proc.laboratorio_detalle?.porcentaje_descuento
  if (rawPct !== undefined && rawPct !== null && Number.isFinite(Number(rawPct))) {
    return Number(rawPct)
  }
  if (costoCatalogo > 0) {
    return Math.round((descuentoAplicado / costoCatalogo) * 1000) / 10
  }
  return null
}

function buildLabDetalles(
  procedimiento: ProcedimientoLiquidado,
  deducciones: ProcedimientoLiquidado[]
): LabDetalleNormalizado[] {
  const itemsByDetalleId = new Map<number, ItemLaboratorioAsociado>()
  for (const item of procedimiento.laboratorios_asociados?.items ?? []) {
    itemsByDetalleId.set(item.id_detalle_lab_dl, item)
  }

  if (deducciones.length > 0) {
    return deducciones.map((ded, index) => {
      const matchedItem = itemsByDetalleId.get(ded.id_detalle_dl)
      const descuentoAplicado = Math.abs(Number(ded.deduccion_lab ?? ded.pago_profesional) || 0)
      const costoLaboratorio =
        getCostoLab(ded) || Number(matchedItem?.costo_laboratorio ?? 0) || 0
      const porcentajeDescuento =
        getPorcentajeLab(ded, costoLaboratorio, descuentoAplicado) ??
        matchedItem?.porcentaje_descuento ??
        null

      return {
        key: `ded-${ded.id_trabajo_lab ?? ded.id_detalle_dl}-${index}`,
        nombre: ded.nombre_prestacion || matchedItem?.nombre_lab || 'Descuento de laboratorio',
        codigo: getCodigoCupsVisual(ded) || matchedItem?.codigo_lab || '',
        laboratorio:
          ded.laboratorio_detalle?.laboratorio ||
          matchedItem?.laboratorio ||
          ded.nombre_tratamiento ||
          '',
        rol: ded.laboratorio_detalle?.rol ?? matchedItem?.rol ?? null,
        costoLaboratorio,
        porcentajeDescuento,
        descuentoAplicado,
        fechaFinalizacion: matchedItem?.fecha_finalizacion ?? ded.fecha_realizacion ?? null,
        mensajeProfesional: ded.estado_liquidacion?.mensaje_profesional ?? null,
      }
    })
  }

  const itemsAsociados = procedimiento.laboratorios_asociados?.items ?? []
  return itemsAsociados.map((item, index) => ({
    key: `item-${item.id_detalle_lab_dl}-${index}`,
    nombre: item.nombre_lab,
    codigo: item.codigo_lab,
    laboratorio: item.laboratorio,
    rol: item.rol,
    costoLaboratorio: Number(item.costo_laboratorio) || 0,
    porcentajeDescuento: Number.isFinite(Number(item.porcentaje_descuento))
      ? Number(item.porcentaje_descuento)
      : null,
    descuentoAplicado: Math.abs(Number(item.descuento_profesional) || 0),
    fechaFinalizacion: item.fecha_finalizacion || null,
    mensajeProfesional: null,
  }))
}

export const ProcedimientoCard: React.FC<ProcedimientoCardProps> = ({
  procedimiento,
  deducciones = [],
}) => {
  const [isExpanded, setIsExpanded] = useState(false)

  const esYaLiquidado = esYaLiquidadoAnteriormente(procedimiento)
  const esLab = esDeduccionLaboratorio(procedimiento)
  const esTraslado = !esYaLiquidado && !esLab && Boolean(procedimiento.es_traslado_sede)

  const cupsVisual = getCodigoCupsVisual(procedimiento)
  const pagoAbsoluto = Math.abs(Number(procedimiento.pago_profesional) || 0)
  const costoCatalogo = getCostoLab(procedimiento)
  const descuentoAplicado = Math.abs(
    Number(procedimiento.deduccion_lab ?? procedimiento.pago_profesional) || 0
  )
  const porcentajeDescuento = getPorcentajeLab(procedimiento, costoCatalogo, descuentoAplicado)

  const estadoInfo = procedimiento.estado_liquidacion
  const pagoPrevio = estadoInfo?.pago_previo ?? null

  const labDetalles = !esYaLiquidado && !esLab ? buildLabDetalles(procedimiento, deducciones) : []
  const labsAsoc = procedimiento.laboratorios_asociados ?? null
  const tieneLabsAgrupados = !esYaLiquidado && !esLab && (labsAsoc !== null || labDetalles.length > 0)

  const cantidadTrabajosLab = labsAsoc?.cantidad_trabajos ?? labDetalles.length
  const totalDescuentoLab =
    labsAsoc?.total_descuento_laboratorio ??
    labDetalles.reduce((acc, item) => acc + item.descuentoAplicado, 0)
  const pagoNetoProcedimiento =
    labsAsoc?.pago_neto_procedimiento ??
    (Number(procedimiento.pago_profesional) || 0) - totalDescuentoLab

  const esLabPeriodoAnterior =
    esLab && procedimiento.procedimiento_asociado?.en_este_periodo === false

  const rolStandalone = esLab ? getRolLabel(procedimiento.laboratorio_detalle?.rol) : null

  const textoAsociadoLab =
    procedimiento.procedimiento_asociado_texto ||
    (procedimiento.procedimiento_asociado
      ? `${procedimiento.procedimiento_asociado.codigo_prestacion} · ${procedimiento.procedimiento_asociado.nombre_prestacion}`
      : '')

  // Precedencia estricta de colores:
  // 1. Ya liquidado previamente (#F8FAFC)
  // 2. Deducción de laboratorio (#FDF2F2)
  // 3. Traslado de sede (#FFF9DB / borde #FFE69C)
  // 4. Estándar (#FFFFFF)
  const cardSurfaceClass = esYaLiquidado
    ? 'bg-[#F8FAFC] border-slate-200/90 hover:border-blue-300'
    : esLab
      ? 'bg-[#FDF2F2] border-red-200/90 hover:border-red-300'
      : esTraslado
        ? 'bg-[#FFF9DB] border-[#FFE69C] hover:border-amber-300'
        : 'bg-white border-slate-200/80 hover:border-blue-300'

  const sedeOrigenLabel =
    procedimiento.sede_origen || procedimiento.nombre_sucursal_origen_dl || null

  return (
    <div
      className={`rounded-2xl border shadow-xs overflow-hidden transition-all duration-200 ${cardSurfaceClass}`}
    >
      {/* Cabecera compacta móvil / listado general */}
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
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
                {cupsVisual && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                    CUPS {cupsVisual}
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
                <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100/80 text-[#B02A37] border border-red-200">
                  <FlaskConical className="w-3 h-3 shrink-0" aria-hidden="true" />
                  Laboratorio
                </span>
                {rolStandalone && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/80 text-slate-600 border border-slate-200">
                    {rolStandalone}
                  </span>
                )}
                {cupsVisual && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/80 text-slate-600 border border-slate-200">
                    Ref. {cupsVisual}
                  </span>
                )}
                {esLabPeriodoAnterior && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                    Periodo anterior
                  </span>
                )}
                {procedimiento.folio_boleta && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/80 text-slate-600 border border-slate-200">
                    {procedimiento.folio_boleta}
                  </span>
                )}
              </>
            ) : (
              <>
                {cupsVisual && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                    CUPS {cupsVisual}
                  </span>
                )}
                {esTraslado && procedimiento.sede && (
                  <span
                    title={
                      sedeOrigenLabel
                        ? `Presupuesto origen: ${formatSede(sedeOrigenLabel)}`
                        : undefined
                    }
                    className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100/90 text-[#7A5600] border border-[#FFE69C]"
                  >
                    <ArrowRightLeft className="w-3 h-3 shrink-0" aria-hidden="true" />
                    Atendido en {formatSede(procedimiento.sede)}
                  </span>
                )}
                {tieneLabsAgrupados && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-50 text-[#B02A37] border border-red-200">
                    <FlaskConical className="w-3 h-3 shrink-0" aria-hidden="true" />
                    {cantidadTrabajosLab} lab.
                  </span>
                )}
              </>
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

          {esTraslado && sedeOrigenLabel && (
            <p className="text-[11px] font-medium text-[#7A5600] mt-1 truncate">
              Presupuesto origen: {formatSede(sedeOrigenLabel)}
            </p>
          )}

          {esLab && textoAsociadoLab && (
            <p className="text-[11px] text-[#B02A37] mt-1 leading-snug">
              <span className="font-semibold">↳ Asociado a:</span> {textoAsociadoLab}
              {esLabPeriodoAnterior && procedimiento.procedimiento_asociado?.fecha_realizacion && (
                <span className="font-semibold text-slate-700">
                  {' '}
                  (realizado el{' '}
                  {formatDateShort(procedimiento.procedimiento_asociado.fecha_realizacion)})
                </span>
              )}
            </p>
          )}

          {tieneLabsAgrupados && (
            <p className="text-[11px] text-slate-600 mt-1 leading-snug">
              Lab asociado: {cantidadTrabajosLab} trab. (-{formatCurrency(totalDescuentoLab)}) ·{' '}
              <span className="font-bold text-slate-900">
                Neto: {formatCurrency(pagoNetoProcedimiento)}
              </span>
            </p>
          )}
        </div>

        {/* Monto devengado, descontado o informativo */}
        <div className="text-right shrink-0">
          {esYaLiquidado ? (
            <p className="text-sm sm:text-base font-extrabold text-slate-500">
              {formatCurrency(procedimiento.pago_profesional)}
            </p>
          ) : esLab ? (
            <p className="text-sm sm:text-base font-extrabold text-[#B02A37]">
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

      {/* Deducciones de laboratorio agrupadas al tratamiento (sin mostrar base en listado general) */}
      {tieneLabsAgrupados && labDetalles.length > 0 && (
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="w-full text-left border-t border-red-200/70 bg-[#FDF2F2] divide-y divide-red-200/50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-inset focus:ring-red-400"
        >
          {labDetalles.map((item) => {
            const rolLabel = getRolLabel(item.rol)
            return (
              <div
                key={item.key}
                className="px-3.5 py-2 flex items-start justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-[11px] font-bold text-[#B02A37] shrink-0" aria-hidden="true">
                      ↳
                    </span>
                    <span className="text-[11px] font-semibold text-slate-800 truncate">
                      {item.nombre}
                    </span>
                  </div>
                  {(rolLabel || item.laboratorio) && (
                    <div className="flex items-center gap-1.5 pl-3.5 mt-0.5 flex-wrap">
                      {rolLabel && (
                        <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-white/90 text-slate-600 border border-slate-200 shrink-0">
                          {rolLabel}
                        </span>
                      )}
                      {item.laboratorio && (
                        <p className="text-[10px] text-slate-500 truncate">
                          {item.laboratorio}
                          {item.codigo ? ` · Ref. ${item.codigo}` : ''}
                        </p>
                      )}
                    </div>
                  )}
                </div>
                <span className="text-xs font-bold text-[#B02A37] shrink-0">
                  -{formatCurrency(item.descuentoAplicado)}
                </span>
              </div>
            )
          })}
        </button>
      )}

      {/* Detalle expandible */}
      {isExpanded && (
        <div className="px-3.5 pb-3.5 pt-1 border-t border-slate-200/70 bg-slate-50/70 text-xs space-y-2.5 animate-fade-in-entry">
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
              {esTraslado && sedeOrigenLabel && (
                <p className="text-[10px] font-semibold text-[#7A5600] mt-0.5 truncate">
                  Origen: {formatSede(sedeOrigenLabel)}
                </p>
              )}
            </div>
          </div>

          {(!esYaLiquidado || procedimiento.nombre_tratamiento) && (
            <div className="pt-1.5 border-t border-slate-200/60">
              <p className="text-[10px] text-slate-400 uppercase font-bold flex items-center gap-1">
                {esLab ? (
                  <FlaskConical className="w-3 h-3 text-[#B02A37]" aria-hidden="true" />
                ) : (
                  <ClipboardList className="w-3 h-3" aria-hidden="true" />
                )}
                {esLab ? 'Laboratorio' : 'Tratamiento'}
              </p>
              <p className="font-semibold text-slate-700 mt-0.5 truncate">
                {esLab
                  ? procedimiento.laboratorio_detalle?.laboratorio ||
                    procedimiento.nombre_tratamiento ||
                    'No especificado'
                  : procedimiento.nombre_tratamiento || 'No especificado'}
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
            <div className="space-y-2 mt-2">
              {estadoInfo?.mensaje_profesional && (
                <div className="p-2.5 rounded-xl bg-white border border-red-200/70 text-[11px] text-slate-700 leading-relaxed">
                  {estadoInfo.mensaje_profesional}
                </div>
              )}

              <div className="p-2.5 rounded-xl bg-white border border-red-200/70 space-y-1">
                <div className="flex justify-between gap-2 text-slate-600">
                  <span>Base laboratorio:</span>
                  <span className="font-medium text-slate-800">
                    {costoCatalogo > 0 ? formatCurrency(costoCatalogo) : '—'}
                  </span>
                </div>
                <div className="flex justify-between gap-2 text-slate-600">
                  <span>Porcentaje descuento:</span>
                  <span className="font-medium">
                    {porcentajeDescuento !== null ? `${porcentajeDescuento}%` : '—'}
                  </span>
                </div>
                <div className="flex justify-between gap-2 text-slate-900 font-bold pt-1 border-t border-slate-100">
                  <span>Descuento aplicado:</span>
                  <span className="text-[#B02A37] font-extrabold">
                    -{formatCurrency(descuentoAplicado)}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5 mt-2">
              <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 space-y-1">
                <div className="flex justify-between text-slate-600">
                  <span>Base liquidación:</span>
                  <span className="font-medium">{formatCurrency(procedimiento.base_calculo)}</span>
                </div>
                <div className="flex justify-between text-slate-900 font-bold pt-1 border-t border-slate-100">
                  <span>{tieneLabsAgrupados ? 'Estimado bruto:' : 'Estimado a pagar:'}</span>
                  <span className="text-emerald-600 font-extrabold">
                    {formatCurrency(procedimiento.pago_profesional)}
                  </span>
                </div>
                {tieneLabsAgrupados && (
                  <>
                    <div className="flex justify-between text-[#B02A37]">
                      <span>Descuentos laboratorio ({cantidadTrabajosLab}):</span>
                      <span className="font-semibold">-{formatCurrency(totalDescuentoLab)}</span>
                    </div>
                    <div className="flex justify-between text-slate-900 font-bold pt-1 border-t border-slate-100">
                      <span>Neto procedimiento:</span>
                      <span className="text-slate-900 font-extrabold">
                        {formatCurrency(pagoNetoProcedimiento)}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {tieneLabsAgrupados && labDetalles.length > 0 && (
                <div className="p-2.5 rounded-xl bg-[#FDF2F2]/70 border border-red-200/70 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#B02A37] flex items-center gap-1">
                    <FlaskConical className="w-3 h-3 shrink-0" aria-hidden="true" />
                    Detalle de laboratorios asociados
                  </p>
                  <div className="space-y-2">
                    {labDetalles.map((item) => {
                      const rolLabel = getRolLabel(item.rol)
                      return (
                        <div
                          key={`det-${item.key}`}
                          className="p-2 rounded-lg bg-white border border-red-100 space-y-1 text-[11px]"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-bold text-slate-800 leading-snug">
                                {item.nombre}
                              </p>
                              <p className="text-[10px] text-slate-500 truncate">
                                {item.laboratorio || 'Laboratorio'}
                                {item.fechaFinalizacion
                                  ? ` · Fin: ${formatDateShort(item.fechaFinalizacion)}`
                                  : ''}
                              </p>
                            </div>
                            {rolLabel && (
                              <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 shrink-0">
                                {rolLabel}
                              </span>
                            )}
                          </div>
                          <div className="pt-1 border-t border-slate-100 space-y-0.5">
                            <div className="flex justify-between text-slate-600">
                              <span>Base laboratorio:</span>
                              <span className="font-medium text-slate-800">
                                {item.costoLaboratorio > 0
                                  ? formatCurrency(item.costoLaboratorio)
                                  : '—'}
                              </span>
                            </div>
                            <div className="flex justify-between text-slate-600">
                              <span>Porcentaje descuento:</span>
                              <span className="font-medium">
                                {item.porcentajeDescuento !== null
                                  ? `${item.porcentajeDescuento}%`
                                  : '—'}
                              </span>
                            </div>
                            <div className="flex justify-between font-bold text-slate-900">
                              <span>Descuento aplicado:</span>
                              <span className="text-[#B02A37]">
                                -{formatCurrency(item.descuentoAplicado)}
                              </span>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
