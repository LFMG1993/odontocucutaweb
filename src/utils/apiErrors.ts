import { ApiError } from '@/services/apiClient'

/**
 * Traduce los errores del cliente HTTP en mensajes accionables para el usuario.
 */
export function getApiErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof ApiError) {
    if (err.status === 429) {
      return 'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.'
    }
    if (err.status === 0) {
      return 'No se pudo conectar con el servidor. Verifica tu conexión e inténtalo de nuevo.'
    }
    if (err.message) return err.message
  }
  if (err instanceof Error && err.message) return err.message
  return fallback
}

export function getApiErrorStatus(err: unknown): number {
  return err instanceof ApiError ? err.status : 0
}

/**
 * Extrae el mapa de errores de validación por campo cuando el backend responde 422.
 */
export function getApiValidationErrors(err: unknown): Record<string, string> {
  if (!(err instanceof ApiError) || !err.data || typeof err.data !== 'object') {
    return {}
  }
  const payload = err.data as { errors?: unknown }
  if (!payload.errors || typeof payload.errors !== 'object' || Array.isArray(payload.errors)) {
    return {}
  }
  const result: Record<string, string> = {}
  for (const [key, val] of Object.entries(payload.errors as Record<string, unknown>)) {
    if (typeof val === 'string' && val.trim()) {
      result[key] = val
    } else if (Array.isArray(val) && typeof val[0] === 'string') {
      result[key] = val[0]
    }
  }
  return result
}
