import { formatFileSize } from './formatters'

export const MAX_FILES_PER_FIELD = 5
export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024

export const DEFAULT_ALLOWED_EXTS = [
  'jpg',
  'jpeg',
  'png',
  'webp',
  'gif',
  'heic',
  'avif',
  'pdf',
  'xlsx',
  'xls',
  'docx',
  'doc',
  'csv',
  'txt',
]

export interface EstadoBadgeMeta {
  label: string
  className: string
}

const SOLICITUD_ESTADOS: Record<string, EstadoBadgeMeta> = {
  abierta: {
    label: 'Abierta',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  en_proceso: {
    label: 'En Proceso',
    className: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  pendiente_solicitante: {
    label: 'Pendiente Solicitante',
    className: 'bg-slate-100 text-slate-700 border-slate-300',
  },
  resuelta: {
    label: 'Resuelta',
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  cerrada: {
    label: 'Cerrada',
    className: 'bg-slate-800 text-white border-slate-800',
  },
  anulada: {
    label: 'Anulada',
    className: 'bg-red-50 text-red-700 border-red-200',
  },
}

const PRIORIDADES: Record<string, EstadoBadgeMeta> = {
  baja: {
    label: 'Baja',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  media: {
    label: 'Media',
    className: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  alta: {
    label: 'Alta',
    className: 'bg-red-50 text-red-700 border-red-200',
  },
  urgente: {
    label: 'Urgente',
    className: 'bg-red-100 text-red-800 border-red-300',
  },
}

export function getSolicitudEstadoMeta(estado: string, customLabel?: string): EstadoBadgeMeta {
  const key = (estado || '').toLowerCase().trim()
  const found = SOLICITUD_ESTADOS[key]
  if (found) {
    return customLabel ? { ...found, label: customLabel } : found
  }
  const normalized = key.replace(/_/g, ' ')
  const fallbackLabel = customLabel || (normalized ? normalized.charAt(0).toUpperCase() + normalized.slice(1) : 'Desconocido')
  return {
    label: fallbackLabel,
    className: 'bg-slate-100 text-slate-700 border-slate-200',
  }
}

export function getPrioridadMeta(prioridad: string, customLabel?: string): EstadoBadgeMeta {
  const key = (prioridad || '').toLowerCase().trim()
  const found = PRIORIDADES[key]
  if (found) {
    return customLabel ? { ...found, label: customLabel } : found
  }
  return {
    label: customLabel || prioridad || 'Media',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
  }
}

/**
 * Formatea una cadena numérica cruda como miles COP para mostrar en input (ej. "320000" -> "320.000").
 */
export function formatMoneyDisplay(rawValue: unknown): string {
  if (rawValue === null || rawValue === undefined || rawValue === '') return ''
  const raw = String(rawValue).replace(/[^\d.]/g, '')
  if (!raw) return ''
  const [intPart, decPart] = raw.split('.')
  const formattedInt = intPart ? Number(intPart).toLocaleString('es-CO') : '0'
  return decPart !== undefined ? `${formattedInt},${decPart}` : formattedInt
}

/**
 * Convierte lo digitado en el campo money a una cadena numérica limpia (ej. "320.000,5" -> "320000.5").
 */
export function parseMoneyInput(displayValue: string): string {
  const cleaned = displayValue.replace(/[^\d,]/g, '')
  if (!cleaned) return ''
  const commaIdx = cleaned.indexOf(',')
  if (commaIdx === -1) {
    return cleaned.replace(/^0+(?=\d)/, '')
  }
  const intPart = cleaned.slice(0, commaIdx).replace(/^0+(?=\d)/, '') || '0'
  const decPart = cleaned.slice(commaIdx + 1).replace(/,/g, '').slice(0, 2)
  return `${intPart}.${decPart}`
}

export function validateAttachmentSelection(
  existing: File[],
  incoming: File[],
  allowedExts?: string[]
): { files: File[]; error: string | null } {
  const exts = (allowedExts && allowedExts.length > 0 ? allowedExts : DEFAULT_ALLOWED_EXTS).map((e) =>
    e.toLowerCase().replace(/^\./, '')
  )

  const combined = [...existing]
  for (const file of incoming) {
    if (combined.length >= MAX_FILES_PER_FIELD) {
      return {
        files: combined,
        error: `Máximo ${MAX_FILES_PER_FIELD} archivos permitidos por campo.`,
      }
    }
    const ext = file.name.split('.').pop()?.toLowerCase() || ''
    if (!exts.includes(ext)) {
      return {
        files: combined,
        error: `Formato no permitido (${file.name}). Permitidos: ${exts.join(', ')}.`,
      }
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      return {
        files: combined,
        error: `El archivo "${file.name}" (${formatFileSize(file.size)}) supera el límite de 10 MB.`,
      }
    }
    const duplicated = combined.some(
      (f) => f.name === file.name && f.size === file.size && f.lastModified === file.lastModified
    )
    if (!duplicated) {
      combined.push(file)
    }
  }

  return { files: combined, error: null }
}
