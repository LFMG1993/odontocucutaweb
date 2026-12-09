import type { CellObject, Row, Sheet, SheetData } from 'write-excel-file/universal'
import type { PeriodoLiquidacion, ProcedimientoLiquidado } from '@/types/profesionales'
import {
  formatCurrency,
  formatDateShort,
  formatDateTime,
  formatSede,
} from '@/utils/formatters'
import {
  esDeduccionLaboratorio,
  esYaLiquidadoAnteriormente,
  getCodigoCupsVisual,
} from '@/utils/groupLiquidaciones'

export interface LiquidacionExportParams {
  periodo: PeriodoLiquidacion
  procedimientos: ProcedimientoLiquidado[]
  profesional?: string | null
  sedeFiltro?: string | null
  busqueda?: string | null
}

interface ResumenExport {
  totalLiquidar: number
  totalBruto: number
  totalDeduccionesLab: number
  cantidadProcedimientos: number
  cantidadLaboratorios: number
  cantidadYaLiquidados: number
  pacientesUnicos: number
  desglosePorSede: Array<{ sede: string; total: number }>
}

const NAVY = '#1e3a8a'
const RED_TEXT = '#b02a37'
const RED_BG = '#fdf2f2'
const TRASLADO_TEXT = '#7a5600'
const TRASLADO_BG = '#fff9db'
const INFO_TEXT = '#475569'
const INFO_BG = '#f8fafc'
const SLATE_BORDER = '#cbd5e1'
const CURRENCY_FORMAT = '"$"#,##0;-"$"#,##0;"$"0'
const PERCENT_FORMAT = '0.#"%";-0.#"%";"0%"'

function toNumber(value: unknown): number {
  const numeric = Number(value)
  return Number.isFinite(numeric) ? numeric : 0
}

function buildEstadoPeriodoLabel(periodo: PeriodoLiquidacion): string | null {
  const tieneEstado =
    Boolean(periodo.estado) ||
    Boolean(periodo.etiqueta_estado) ||
    periodo.es_cierre_final !== undefined
  if (!tieneEstado) return null

  const esCierreFinal = Boolean(periodo.es_cierre_final) || periodo.estado === 'CERRADO'
  const base =
    periodo.etiqueta_estado ||
    (esCierreFinal ? 'Liquidación final cerrada' : 'Liquidación preliminar en curso')

  if (esCierreFinal && periodo.cerrado_en) {
    return `${base} (cerrado el ${formatDateTime(periodo.cerrado_en)})`
  }
  return base
}

function formatCurrencySigned(amount: number): string {
  const num = toNumber(amount)
  if (num < 0) return `-${formatCurrency(Math.abs(num))}`
  return formatCurrency(num)
}

function buildResumen(procedimientos: ProcedimientoLiquidado[]): ResumenExport {
  const pacientes = new Set<string>()
  const porSede = new Map<string, number>()

  let totalLiquidar = 0
  let totalBruto = 0
  let totalDeduccionesLab = 0
  let cantidadProcedimientos = 0
  let cantidadLaboratorios = 0
  let cantidadYaLiquidados = 0

  for (const procedimiento of procedimientos) {
    const pago = toNumber(procedimiento.pago_profesional)
    totalLiquidar += pago

    if (esYaLiquidadoAnteriormente(procedimiento)) {
      cantidadYaLiquidados += 1
      continue
    }

    if (esDeduccionLaboratorio(procedimiento)) {
      cantidadLaboratorios += 1
      totalDeduccionesLab += Math.abs(pago)
    } else {
      cantidadProcedimientos += 1
      totalBruto += pago
    }

    const documento = (procedimiento.paciente_documento || '').trim()
    if (documento) pacientes.add(documento)

    const sede = procedimiento.sede || 'Sin sede'
    porSede.set(sede, (porSede.get(sede) ?? 0) + pago)
  }

  return {
    totalLiquidar,
    totalBruto,
    totalDeduccionesLab,
    cantidadProcedimientos,
    cantidadLaboratorios,
    cantidadYaLiquidados,
    pacientesUnicos: pacientes.size,
    desglosePorSede: Array.from(porSede.entries())
      .map(([sede, total]) => ({ sede, total }))
      .sort((a, b) => b.total - a.total),
  }
}

function parseFecha(value: string | null | undefined): Date | null {
  if (!value) return null
  const clean = value.split(' ')[0].split('T')[0]
  const [year, month, day] = clean.split('-').map(Number)
  if (!year || !month || !day) return null
  const date = new Date(year, month - 1, day)
  return isNaN(date.getTime()) ? null : date
}

function buildFileName(params: LiquidacionExportParams, extension: 'xlsx' | 'pdf'): string {
  const desde = params.periodo.desde || 'inicio'
  const hasta = params.periodo.hasta || 'fin'
  return `liquidacion_${desde}_a_${hasta}.${extension}`
}

function buildPeriodoLabel(params: LiquidacionExportParams): string {
  return `${formatDateShort(params.periodo.desde)} — ${formatDateShort(params.periodo.hasta)}`
}

function buildSedeLabel(params: LiquidacionExportParams): string {
  if (!params.sedeFiltro || params.sedeFiltro === 'todas') return 'Todas las sedes'
  return formatSede(params.sedeFiltro)
}

function buildBusquedaLabel(params: LiquidacionExportParams): string {
  const busqueda = (params.busqueda || '').trim()
  if (!busqueda) return 'Sin filtro'
  return busqueda.length > 55 ? `${busqueda.slice(0, 55)}…` : busqueda
}

function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 2000)
}

/**
 * Muestra el PDF con el visor del navegador (o del teléfono) en una pestaña
 * nueva, para que el usuario decida si lo descarga. Si la pestaña fue bloqueada
 * por el navegador, cae al comportamiento anterior (descarga directa).
 */
function abrirPdfEnVisor(blob: Blob, fileName: string, visor: Window | null): void {
  if (!visor || visor.closed) {
    downloadBlob(blob, fileName)
    return
  }

  const url = URL.createObjectURL(blob)
  try {
    visor.location.href = url
    // El visor puede necesitar la URL un buen rato para permitir la descarga.
    window.setTimeout(() => URL.revokeObjectURL(url), 30 * 60 * 1000)
  } catch {
    URL.revokeObjectURL(url)
    visor.close()
    downloadBlob(blob, fileName)
  }
}

/**
 * Porcentaje realmente pagado al profesional sobre la base de cálculo,
 * o porcentaje de descuento aplicado si es una deducción de laboratorio.
 */
function calcularPorcentajePagado(procedimiento: ProcedimientoLiquidado): number | null {
  if (esYaLiquidadoAnteriormente(procedimiento)) return null

  if (esDeduccionLaboratorio(procedimiento)) {
    const rawPct = procedimiento.pct_lab ?? procedimiento.laboratorio_detalle?.porcentaje_descuento
    if (rawPct !== undefined && rawPct !== null && Number.isFinite(Number(rawPct))) {
      return -Math.abs(toNumber(rawPct))
    }
    const baseLab =
      toNumber(procedimiento.base_calculo) ||
      toNumber(procedimiento.costo_lab ?? procedimiento.laboratorio_detalle?.costo_laboratorio)
    if (baseLab <= 0) return null
    return -Math.abs((toNumber(procedimiento.pago_profesional) / baseLab) * 100)
  }

  const base = toNumber(procedimiento.base_calculo)
  if (base <= 0) return null
  return (toNumber(procedimiento.pago_profesional) / base) * 100
}

function formatPorcentajePagado(porcentaje: number | null): string {
  if (porcentaje === null) return '—'
  if (porcentaje < 0) {
    return `-${Math.abs(porcentaje).toLocaleString('es-CO', { maximumFractionDigits: 1 })}%`
  }
  return `${porcentaje.toLocaleString('es-CO', { maximumFractionDigits: 1 })}%`
}

function formatFechaTabla(value: string | null | undefined): string {
  const fecha = parseFecha(value)
  if (!fecha) return '-'
  const day = String(fecha.getDate()).padStart(2, '0')
  const month = String(fecha.getMonth() + 1).padStart(2, '0')
  return `${day}/${month}/${fecha.getFullYear()}`
}

type RowStyleTone = 'normal' | 'lab' | 'traslado' | 'info'

function getRowTone(procedimiento: ProcedimientoLiquidado): RowStyleTone {
  if (esYaLiquidadoAnteriormente(procedimiento)) return 'info'
  if (esDeduccionLaboratorio(procedimiento)) return 'lab'
  if (procedimiento.es_traslado_sede) return 'traslado'
  return 'normal'
}

function getToneStyles(tone: RowStyleTone): { backgroundColor?: string; textColor?: string } {
  if (tone === 'lab') return { backgroundColor: RED_BG, textColor: RED_TEXT }
  if (tone === 'traslado') return { backgroundColor: TRASLADO_BG, textColor: TRASLADO_TEXT }
  if (tone === 'info') return { backgroundColor: INFO_BG, textColor: INFO_TEXT }
  return {}
}

function buildAsociadoLabel(procedimiento: ProcedimientoLiquidado): string {
  if (procedimiento.procedimiento_asociado_texto) {
    return `Asociado a: ${procedimiento.procedimiento_asociado_texto}`
  }
  if (procedimiento.procedimiento_asociado) {
    const asoc = procedimiento.procedimiento_asociado
    const base = `Asociado a: ${asoc.codigo_prestacion} · ${asoc.nombre_prestacion}`
    if (asoc.en_este_periodo === false && asoc.fecha_realizacion) {
      return `${base} (${formatDateShort(asoc.fecha_realizacion)})`
    }
    return base
  }
  return procedimiento.nombre_tratamiento || ''
}

/* ------------------------------------------------------------------ */
/* Excel                                                               */
/* ------------------------------------------------------------------ */

const headerCell = (value: string): CellObject => ({
  value,
  type: String,
  fontWeight: 'bold',
  textColor: '#ffffff',
  backgroundColor: NAVY,
  align: 'center',
  alignVertical: 'center',
  wrap: true,
  borderColor: SLATE_BORDER,
  borderStyle: 'thin',
})

const labelCell = (value: string): CellObject => ({
  value,
  type: String,
  fontWeight: 'bold',
  textColor: '#334155',
})

const valueCell = (value: string): CellObject => ({
  value,
  type: String,
  wrap: true,
})

const currencyCell = (value: number, bold = false, textColor?: string): CellObject => ({
  value,
  type: Number,
  format: CURRENCY_FORMAT,
  align: 'right',
  fontWeight: bold ? 'bold' : undefined,
  textColor,
})

const numberCell = (value: number, bold = false): CellObject => ({
  value,
  type: Number,
  format: '0',
  align: 'right',
  fontWeight: bold ? 'bold' : undefined,
})

const textCell = (
  value: string,
  align: 'left' | 'center' | 'right' = 'left',
  tone: RowStyleTone = 'normal'
): CellObject => {
  const { backgroundColor, textColor } = getToneStyles(tone)
  return {
    value,
    type: String,
    align,
    alignVertical: 'center',
    wrap: true,
    backgroundColor,
    textColor: tone === 'info' ? textColor : undefined,
    borderColor: SLATE_BORDER,
    borderStyle: 'thin',
  }
}

const moneyTextCell = (
  value: number,
  tone: RowStyleTone = 'normal',
  bold = false
): CellObject => {
  const { backgroundColor, textColor } = getToneStyles(tone)
  return {
    value,
    type: Number,
    format: CURRENCY_FORMAT,
    align: 'right',
    alignVertical: 'center',
    fontWeight: bold ? 'bold' : undefined,
    textColor: value < 0 ? RED_TEXT : tone === 'info' ? textColor : undefined,
    backgroundColor,
    borderColor: SLATE_BORDER,
    borderStyle: 'thin',
  }
}

const totalLabelCell = (value: string): CellObject => ({
  value,
  type: String,
  fontWeight: 'bold',
  textColor: '#0f172a',
  backgroundColor: '#e2e8f0',
  align: 'center',
  alignVertical: 'center',
  borderColor: SLATE_BORDER,
  borderStyle: 'thin',
})

const totalMoneyCell = (value: number): CellObject => ({
  value,
  type: Number,
  format: CURRENCY_FORMAT,
  align: 'right',
  alignVertical: 'center',
  fontWeight: 'bold',
  textColor: value < 0 ? RED_TEXT : '#0f172a',
  backgroundColor: '#e2e8f0',
  borderColor: SLATE_BORDER,
  borderStyle: 'thin',
})

const percentCell = (porcentaje: number | null, tone: RowStyleTone = 'normal'): CellObject => {
  if (porcentaje === null) {
    return textCell('—', 'center', tone)
  }
  const { backgroundColor, textColor } = getToneStyles(tone)
  return {
    value: Math.round(porcentaje * 10) / 10,
    type: Number,
    format: PERCENT_FORMAT,
    align: 'center',
    alignVertical: 'center',
    fontWeight: tone === 'lab' || porcentaje < 0 ? 'bold' : undefined,
    textColor: porcentaje < 0 ? RED_TEXT : tone === 'info' ? textColor : undefined,
    backgroundColor,
    borderColor: SLATE_BORDER,
    borderStyle: 'thin',
  }
}

/**
 * Expande una fila con celdas combinadas: write-excel-file exige que las celdas
 * "tapadas" por un `columnSpan` se declaren explícitamente como `null`.
 */
function filaConSpans(...cells: CellObject[]): Row {
  const fila: Row = []
  for (const cell of cells) {
    fila.push(cell)
    for (let i = 1; i < (cell.columnSpan ?? 1); i += 1) fila.push(null)
  }
  return fila
}

function buildLiquidacionSheet(
  params: LiquidacionExportParams,
  resumen: ResumenExport
): Sheet<Blob> {
  const COLUMNAS = 12
  const rows: SheetData = []

  // Encabezado
  rows.push(
    filaConSpans({
      value: 'Liquidación de procedimientos',
      type: String,
      fontWeight: 'bold',
      fontSize: 16,
      textColor: NAVY,
      columnSpan: COLUMNAS,
    })
  )
  rows.push([])

  const metaFila = (label: string, value: CellObject) => {
    rows.push(
      filaConSpans({ ...labelCell(label), columnSpan: 3 }, { ...value, columnSpan: 2 })
    )
  }

  metaFila('Profesional', valueCell(params.profesional || '—'))
  metaFila('Periodo', valueCell(buildPeriodoLabel(params)))
  const estadoLabel = buildEstadoPeriodoLabel(params.periodo)
  if (estadoLabel) {
    metaFila('Estado del periodo', valueCell(estadoLabel))
  }
  metaFila('Sede', valueCell(buildSedeLabel(params)))
  metaFila('Búsqueda', valueCell(params.busqueda || 'Sin filtro'))
  metaFila('Generado', { value: new Date(), type: Date, format: 'dd/mm/yyyy hh:mm' })

  // Resumen
  rows.push([])
  rows.push(
    filaConSpans({
      value: 'Resumen',
      type: String,
      fontWeight: 'bold',
      fontSize: 12,
      textColor: NAVY,
      columnSpan: COLUMNAS,
    })
  )

  const resumenFila = (label: string, value: CellObject) => {
    rows.push(
      filaConSpans({ ...labelCell(label), columnSpan: 3 }, { ...value, columnSpan: 2 })
    )
  }

  resumenFila('Bruto procedimientos', currencyCell(resumen.totalBruto))
  resumenFila(
    'Deducciones de laboratorio',
    currencyCell(
      resumen.totalDeduccionesLab > 0 ? -resumen.totalDeduccionesLab : 0,
      false,
      resumen.totalDeduccionesLab > 0 ? RED_TEXT : undefined
    )
  )
  resumenFila(
    'Total a liquidar (Neto)',
    currencyCell(resumen.totalLiquidar, true, resumen.totalLiquidar < 0 ? RED_TEXT : undefined)
  )
  resumenFila('Procedimientos', numberCell(resumen.cantidadProcedimientos))
  if (resumen.cantidadLaboratorios > 0) {
    resumenFila('Descuentos de laboratorio', numberCell(resumen.cantidadLaboratorios))
  }
  if (resumen.cantidadYaLiquidados > 0) {
    resumenFila('Ya liquidados antes (informativos)', numberCell(resumen.cantidadYaLiquidados))
  }
  resumenFila('Pacientes únicos', numberCell(resumen.pacientesUnicos))

  if (resumen.desglosePorSede.length > 0) {
    rows.push([])
    rows.push(
      filaConSpans(
        { ...headerCell('Sede'), columnSpan: 3 },
        { ...headerCell('Total a liquidar (Neto)'), columnSpan: 2 }
      )
    )
    for (const item of resumen.desglosePorSede) {
      rows.push(
        filaConSpans(
          { ...textCell(formatSede(item.sede)), columnSpan: 3 },
          { ...moneyTextCell(item.total), columnSpan: 2 }
        )
      )
    }
  }

  // Listado de procedimientos y deducciones, en la misma hoja debajo del resumen
  rows.push([])
  rows.push([])

  const headers = [
    'Fecha',
    'Paciente',
    'Documento',
    'Prestación',
    'CUPS / Ref.',
    'Sede',
    'Convenio',
    'Tratamiento / Ref.',
    'Monto pagado',
    'Base cálculo',
    '% pagado',
    'Pago profesional',
  ]

  rows.push(headers.map(headerCell))

  for (const procedimiento of params.procedimientos) {
    const esYaLiquidado = esYaLiquidadoAnteriormente(procedimiento)
    const esLab = esDeduccionLaboratorio(procedimiento)
    const tone = getRowTone(procedimiento)
    const fecha = parseFecha(procedimiento.fecha_realizacion)
    const cupsORef =
      getCodigoCupsVisual(procedimiento) ||
      (esLab ? procedimiento.folio_boleta || 'LAB' : procedimiento.folio_boleta || '')

    const sedeOrigen = procedimiento.sede_origen || procedimiento.nombre_sucursal_origen_dl
    const sedeTexto = procedimiento.sede
      ? tone === 'traslado' && sedeOrigen
        ? `${formatSede(procedimiento.sede)} (origen: ${formatSede(sedeOrigen)})`
        : formatSede(procedimiento.sede)
      : '—'

    const prestacionTexto = esLab
      ? `↳ ${procedimiento.nombre_prestacion || ''}`
      : procedimiento.nombre_prestacion || ''

    const detalleRef = esYaLiquidado
      ? procedimiento.estado_liquidacion?.etiqueta ||
        procedimiento.explicacion ||
        'Ya liquidado anteriormente'
      : esLab
        ? buildAsociadoLabel(procedimiento)
        : procedimiento.nombre_tratamiento || ''

    rows.push([
      fecha
        ? {
            value: fecha,
            type: Date,
            format: 'dd/mm/yyyy',
            align: 'center',
            backgroundColor: getToneStyles(tone).backgroundColor,
            textColor: tone === 'info' ? INFO_TEXT : undefined,
            borderColor: SLATE_BORDER,
            borderStyle: 'thin',
          }
        : textCell(formatDateShort(procedimiento.fecha_realizacion), 'center', tone),
      textCell(procedimiento.paciente_nombre || (esYaLiquidado ? '—' : ''), 'left', tone),
      textCell(procedimiento.paciente_documento || '', 'center', tone),
      textCell(prestacionTexto, 'left', tone),
      textCell(cupsORef, 'center', tone),
      textCell(sedeTexto, 'left', tone),
      textCell(
        procedimiento.convenio_tratamiento || procedimiento.paciente_convenio || '',
        'left',
        tone
      ),
      textCell(detalleRef, 'left', tone),
      esLab || esYaLiquidado
        ? textCell('—', 'center', tone)
        : moneyTextCell(toNumber(procedimiento.monto_pagado_procedimiento), tone),
      esLab || esYaLiquidado
        ? textCell('—', 'center', tone)
        : moneyTextCell(toNumber(procedimiento.base_calculo), tone),
      percentCell(calcularPorcentajePagado(procedimiento), tone),
      moneyTextCell(toNumber(procedimiento.pago_profesional), tone, esLab),
    ])
  }

  rows.push([
    totalLabelCell('TOTAL'),
    totalLabelCell(''),
    totalLabelCell(''),
    totalLabelCell(''),
    totalLabelCell(''),
    totalLabelCell(''),
    totalLabelCell(''),
    totalLabelCell(''),
    totalLabelCell(''),
    totalLabelCell(''),
    totalLabelCell(''),
    totalMoneyCell(resumen.totalLiquidar),
  ])

  return {
    sheet: 'Liquidación',
    data: rows,
    showGridLines: false,
    columns: [
      { width: 12 },
      { width: 30 },
      { width: 15 },
      { width: 38 },
      { width: 13 },
      { width: 20 },
      { width: 22 },
      { width: 32 },
      { width: 15 },
      { width: 15 },
      { width: 13 },
      { width: 17 },
    ],
  }
}

export async function exportLiquidacionesExcel(params: LiquidacionExportParams): Promise<void> {
  const resumen = buildResumen(params.procedimientos)
  const { default: writeXlsxFile } = await import('write-excel-file/universal')

  const blob = await writeXlsxFile([buildLiquidacionSheet(params, resumen)]).toBlob()

  downloadBlob(blob, buildFileName(params, 'xlsx'))
}

/* ------------------------------------------------------------------ */
/* PDF                                                                 */
/* ------------------------------------------------------------------ */

async function generarPdfBlob(params: LiquidacionExportParams): Promise<Blob> {
  const resumen = buildResumen(params.procedimientos)
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import('jspdf'),
    import('jspdf-autotable'),
  ])

  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 10

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(15)
  doc.setTextColor(30, 58, 138)
  doc.text('Liquidación de procedimientos', margin, 15)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(71, 85, 105)
  if (params.profesional) {
    doc.text(params.profesional, margin, 21)
  }

  doc.setFontSize(8)
  doc.text(`Periodo: ${buildPeriodoLabel(params)}`, margin, 27)
  doc.text(`Sede: ${buildSedeLabel(params)}`, margin + 70, 27)
  doc.text(`Búsqueda: ${buildBusquedaLabel(params)}`, margin + 125, 27)

  const estadoLabel = buildEstadoPeriodoLabel(params.periodo)
  let summaryStartY = 31
  if (estadoLabel) {
    doc.text(`Estado: ${estadoLabel}`, margin, 32)
    summaryStartY = 36
  }

  doc.setTextColor(148, 163, 184)
  doc.text(
    `Generado el ${new Date().toLocaleDateString('es-CO', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })}`,
    pageWidth - margin,
    15,
    { align: 'right' }
  )

  const summaryHead = [
    'Bruto procedimientos',
    'Deducciones de laboratorio',
    'Total a liquidar (Neto)',
    'Procedimientos',
    ...(resumen.cantidadLaboratorios > 0 ? ['Desc. lab.'] : []),
    ...(resumen.cantidadYaLiquidados > 0 ? ['Ya liquidados'] : []),
    'Pacientes únicos',
  ]

  const summaryBody = [
    formatCurrency(resumen.totalBruto),
    resumen.totalDeduccionesLab > 0
      ? `-${formatCurrency(resumen.totalDeduccionesLab)}`
      : formatCurrency(0),
    formatCurrencySigned(resumen.totalLiquidar),
    String(resumen.cantidadProcedimientos),
    ...(resumen.cantidadLaboratorios > 0 ? [String(resumen.cantidadLaboratorios)] : []),
    ...(resumen.cantidadYaLiquidados > 0 ? [String(resumen.cantidadYaLiquidados)] : []),
    String(resumen.pacientesUnicos),
  ]

  autoTable(doc, {
    startY: summaryStartY,
    head: [summaryHead],
    body: [summaryBody],
    theme: 'grid',
    margin: { left: margin, right: margin },
    styles: { fontSize: 8.5, halign: 'center', cellPadding: 2.2 },
    headStyles: { fillColor: [30, 58, 138], textColor: 255, fontStyle: 'bold', fontSize: 7.5 },
    bodyStyles: { fontStyle: 'bold', textColor: [15, 23, 42] },
    didParseCell(hookData) {
      if (hookData.section !== 'body') return
      if (hookData.column.index === 1 && resumen.totalDeduccionesLab > 0) {
        hookData.cell.styles.textColor = [176, 42, 55]
      }
      if (hookData.column.index === 2 && resumen.totalLiquidar < 0) {
        hookData.cell.styles.textColor = [176, 42, 55]
      }
    },
  })

  const afterSummary = (doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable
    ?.finalY
  let cursorY = (afterSummary ?? summaryStartY) + 6

  if (resumen.desglosePorSede.length > 0) {
    doc.setFontSize(7.5)
    doc.setTextColor(71, 85, 105)
    const desglose = resumen.desglosePorSede
      .map((item) => `${formatSede(item.sede)}: ${formatCurrencySigned(item.total)}`)
      .join('   ·   ')
    const lineas = doc.splitTextToSize(
      `Desglose por sede — ${desglose}`,
      pageWidth - margin * 2
    ) as string[]
    doc.text(lineas, margin, cursorY)
    cursorY += lineas.length * 3.2 + 2
  }

  const head = [
    [
      'Fecha',
      'Paciente',
      'Documento',
      'Prestación',
      'CUPS / Ref.',
      'Sede',
      'Convenio / Ref.',
      'Monto pagado',
      'Base cálculo',
      '% pag.',
      'Pago profesional',
    ],
  ]

  const body = params.procedimientos.map((procedimiento) => {
    const esYaLiquidado = esYaLiquidadoAnteriormente(procedimiento)
    const esLab = esDeduccionLaboratorio(procedimiento)
    const isTraslado = !esYaLiquidado && !esLab && Boolean(procedimiento.es_traslado_sede)
    const cupsORef =
      getCodigoCupsVisual(procedimiento) ||
      (esLab ? procedimiento.folio_boleta || 'LAB' : procedimiento.folio_boleta || '')

    const sedeOrigen = procedimiento.sede_origen || procedimiento.nombre_sucursal_origen_dl
    const sedeTexto = procedimiento.sede
      ? isTraslado && sedeOrigen
        ? `${formatSede(procedimiento.sede)} (orig: ${formatSede(sedeOrigen)})`
        : formatSede(procedimiento.sede)
      : '—'

    const prestacionTexto = esLab
      ? `↳ ${procedimiento.nombre_prestacion || ''}`
      : procedimiento.nombre_prestacion || ''

    const convenioOEstado = esYaLiquidado
      ? procedimiento.estado_liquidacion?.etiqueta || 'Ya liquidado antes'
      : esLab
        ? buildAsociadoLabel(procedimiento)
        : procedimiento.convenio_tratamiento || procedimiento.paciente_convenio || ''

    return [
      formatFechaTabla(procedimiento.fecha_realizacion),
      procedimiento.paciente_nombre || (esYaLiquidado ? '—' : ''),
      procedimiento.paciente_documento || '',
      prestacionTexto,
      cupsORef,
      sedeTexto,
      convenioOEstado,
      esLab || esYaLiquidado ? '—' : formatCurrency(procedimiento.monto_pagado_procedimiento),
      esLab || esYaLiquidado ? '—' : formatCurrency(procedimiento.base_calculo),
      formatPorcentajePagado(calcularPorcentajePagado(procedimiento)),
      formatCurrencySigned(procedimiento.pago_profesional),
    ]
  })

  autoTable(doc, {
    startY: cursorY,
    head,
    body,
    theme: 'striped',
    margin: { left: margin, right: margin, bottom: 14 },
    styles: { fontSize: 6.8, cellPadding: 1.5, overflow: 'linebreak', valign: 'middle' },
    headStyles: {
      fillColor: [30, 58, 138],
      textColor: 255,
      fontSize: 7,
      halign: 'center',
      valign: 'middle',
    },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { cellWidth: 16, halign: 'center' },
      1: { cellWidth: 36 },
      2: { cellWidth: 21, halign: 'center' },
      // La prestación absorbe el ancho restante de la página
      4: { cellWidth: 17, halign: 'center' },
      5: { cellWidth: 22 },
      6: { cellWidth: 28 },
      7: { cellWidth: 20, halign: 'right' },
      8: { cellWidth: 20, halign: 'right' },
      9: { cellWidth: 14, halign: 'center' },
      10: { cellWidth: 22, halign: 'right' },
    },
    didParseCell(hookData) {
      if (hookData.section !== 'body') return
      const proc = params.procedimientos[hookData.row.index]
      if (!proc) return

      const tone = getRowTone(proc)
      if (tone === 'info') {
        hookData.cell.styles.fillColor = [248, 250, 252]
        hookData.cell.styles.textColor = [71, 85, 105]
        if (hookData.column.index === 7 || hookData.column.index === 8) {
          hookData.cell.styles.halign = 'center'
        }
        return
      }

      if (tone === 'traslado') {
        hookData.cell.styles.fillColor = [255, 249, 219]
        if (hookData.column.index === 5) {
          hookData.cell.styles.textColor = [122, 86, 0]
          hookData.cell.styles.fontStyle = 'bold'
        }
        return
      }

      if (tone !== 'lab') return

      hookData.cell.styles.fillColor = [253, 242, 242]
      if (hookData.column.index === 7 || hookData.column.index === 8) {
        hookData.cell.styles.halign = 'center'
      }
      if (hookData.column.index === 9 || hookData.column.index === 10) {
        hookData.cell.styles.textColor = [176, 42, 55]
        hookData.cell.styles.fontStyle = 'bold'
      }
    },
    foot: [
      [
        'TOTAL',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        '',
        formatCurrencySigned(resumen.totalLiquidar),
      ],
    ],
    footStyles: {
      fillColor: [226, 232, 240],
      textColor: resumen.totalLiquidar < 0 ? [176, 42, 55] : [15, 23, 42],
      fontStyle: 'bold',
      fontSize: 7,
      halign: 'right',
    },
  })

  const totalPaginas = doc.getNumberOfPages()
  for (let pagina = 1; pagina <= totalPaginas; pagina += 1) {
    doc.setPage(pagina)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7)
    doc.setTextColor(148, 163, 184)
    doc.text(`Página ${pagina} de ${totalPaginas}`, pageWidth - margin, pageHeight - 6, {
      align: 'right',
    })
    doc.text('OdontoSync — Portal de Profesionales', margin, pageHeight - 6)
  }

  return doc.output('blob')
}

/**
 * Genera el PDF y lo abre en el visor del navegador/teléfono para que el
 * usuario decida si lo descarga. La pestaña se abre al inicio, dentro del gesto
 * del usuario, porque los bloqueadores de popups no permiten abrirla después de
 * esperar a que se genere el archivo.
 */
export async function exportLiquidacionesPdf(params: LiquidacionExportParams): Promise<void> {
  const fileName = buildFileName(params, 'pdf')
  const visor =
    typeof window !== 'undefined' && typeof window.open === 'function'
      ? window.open('', '_blank')
      : null

  if (visor) {
    try {
      visor.document.title = 'Generando PDF…'
    } catch {
      // Algunos navegadores no exponen el documento de la pestaña recién abierta
    }
  }

  try {
    const blob = await generarPdfBlob(params)
    abrirPdfEnVisor(blob, fileName, visor)
  } catch (error) {
    visor?.close()
    throw error
  }
}
