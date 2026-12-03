import { apiClient } from '../apiClient'
import type { ApiResponse } from '@/types/profesionales'
import type {
  DoctorSoporteTicketDetalleData,
  DoctorSoporteTicketsFiltros,
  DoctorSoporteTicketsListData,
  EnviarSolicitudParams,
  FormularioDoctorData,
  FormularioPublicoData,
  FormularioSolicitudResumen,
  FormulariosPublicosData,
  RadicarSolicitudResponse,
  SolicitudAdjunto,
  SolicitudDetalle,
  SolicitudDetalleData,
  SolicitudesFiltros,
  SolicitudesListData,
  SolicitudHiloMensaje,
  SolicitudRespuestaCampo,
} from '@/types/solicitudes'
import type {
  DoctorSoporteTicketDetalle,
  DoctorSoporteTicketHistorialItem,
} from '@/types/solicitudes'

function buildSolicitudFormData(
  params: EnviarSolicitudParams,
  options: { includeHoneypot: boolean }
): FormData {
  const fd = new FormData()
  if (params.solicitante_nombre.trim()) {
    fd.append('solicitante_nombre', params.solicitante_nombre.trim())
  }
  if (params.solicitante_email.trim()) {
    fd.append('solicitante_email', params.solicitante_email.trim())
  }
  if (params.solicitante_telefono?.trim()) {
    fd.append('solicitante_telefono', params.solicitante_telefono.trim())
  }
  if (params.sede_id) {
    fd.append('sede_id', String(params.sede_id))
  }
  if (params.asunto?.trim()) {
    fd.append('asunto', params.asunto.trim())
  }
  fd.append('prioridad', params.prioridad ?? 'media')

  if (options.includeHoneypot) {
    fd.append('website', params.website ?? '')
  }

  fd.append('respuestas', JSON.stringify(params.respuestas))

  if (params.archivosPorCampo) {
    for (const [campoKey, files] of Object.entries(params.archivosPorCampo)) {
      files.forEach((file) => {
        fd.append(`campo_file_${campoKey}[]`, file)
      })
    }
  }

  if (params.adjuntosGenerales?.length) {
    params.adjuntosGenerales.forEach((file) => {
      fd.append('adjuntos[]', file)
    })
  }

  return fd
}

function normalizeRespuestasCampos(rawRespuestas: unknown): SolicitudRespuestaCampo[] {
  let parsed: unknown = rawRespuestas
  if (typeof rawRespuestas === 'string') {
    try {
      parsed = JSON.parse(rawRespuestas)
    } catch {
      return []
    }
  }
  if (Array.isArray(parsed)) {
    return parsed.filter((c): c is SolicitudRespuestaCampo => Boolean(c && typeof c === 'object'))
  }
  if (parsed && typeof parsed === 'object') {
    const obj = parsed as Record<string, unknown>
    if (Array.isArray(obj.campos)) {
      return obj.campos.filter(
        (c): c is SolicitudRespuestaCampo => Boolean(c && typeof c === 'object')
      )
    }
    return Object.entries(obj).map(([key, val]) => ({
      key,
      etiqueta: key.replace(/_/g, ' ').replace(/^\w/, (ch) => ch.toUpperCase()),
      tipo: 'text',
      valor: val,
    }))
  }
  return []
}

export const solicitudesService = {
  // --- Canal Público (sin autenticación) ---

  getFormulariosPublicos: async (area?: string): Promise<FormulariosPublicosData> => {
    const res = await apiClient.get<ApiResponse<FormulariosPublicosData>>(
      '/api/v1/solicitudes/publico',
      {
        params: area?.trim() ? { area: area.trim() } : undefined,
        skipAuthRedirect: true,
      }
    )
    const data = res.data?.data
    if (!data) {
      throw new Error(
        res.data?.error || res.data?.message || 'No se pudieron cargar los formularios públicos'
      )
    }
    return {
      areas: Array.isArray(data.areas) ? data.areas : [],
      formularios: Array.isArray(data.formularios) ? data.formularios : [],
    }
  },

  getFormularioPublico: async (slug: string): Promise<FormularioPublicoData> => {
    const res = await apiClient.get<ApiResponse<FormularioPublicoData>>(
      `/api/v1/solicitudes/publico/${encodeURIComponent(slug)}`,
      { skipAuthRedirect: true }
    )
    if (!res.data.data?.formulario) {
      throw new Error(res.data.error || res.data.message || 'Formulario no disponible')
    }
    return res.data.data
  },

  enviarSolicitudPublica: async (
    params: EnviarSolicitudParams
  ): Promise<RadicarSolicitudResponse> => {
    const fd = buildSolicitudFormData(params, { includeHoneypot: true })
    const res = await apiClient.post<ApiResponse<RadicarSolicitudResponse>>(
      `/api/v1/solicitudes/publico/${encodeURIComponent(params.slug)}`,
      fd,
      { skipAuthRedirect: true }
    )
    if (!res.data.data) {
      throw new Error(res.data.error || res.data.message || 'Error al radicar la solicitud')
    }
    return res.data.data
  },

  // --- Canal Portal de Profesionales (cookie HttpOnly) ---

  getDoctorFormularios: async (): Promise<FormularioSolicitudResumen[]> => {
    const res = await apiClient.get<ApiResponse<{ formularios: FormularioSolicitudResumen[] }>>(
      '/api/v1/doctor/solicitudes/formularios'
    )
    if (!res.data.data) {
      throw new Error(res.data.error || res.data.message || 'No se pudieron cargar los formularios')
    }
    return res.data.data.formularios || []
  },

  getDoctorFormulario: async (slug: string): Promise<FormularioDoctorData> => {
    const res = await apiClient.get<ApiResponse<FormularioDoctorData>>(
      `/api/v1/doctor/solicitudes/formularios/${encodeURIComponent(slug)}`
    )
    if (!res.data.data?.formulario) {
      throw new Error(res.data.error || res.data.message || 'Formulario no disponible')
    }
    return res.data.data
  },

  enviarDoctorSolicitud: async (
    params: EnviarSolicitudParams
  ): Promise<RadicarSolicitudResponse> => {
    const fd = buildSolicitudFormData(params, { includeHoneypot: false })
    const res = await apiClient.post<ApiResponse<RadicarSolicitudResponse>>(
      `/api/v1/doctor/solicitudes/${encodeURIComponent(params.slug)}`,
      fd
    )
    if (!res.data.data) {
      throw new Error(res.data.error || res.data.message || 'Error al radicar la solicitud')
    }
    return res.data.data
  },

  getDoctorSolicitudes: async (filtros?: SolicitudesFiltros): Promise<SolicitudesListData> => {
    const res = await apiClient.get<ApiResponse<SolicitudesListData>>(
      '/api/v1/doctor/solicitudes',
      {
        params: {
          page: filtros?.page,
          per_page: filtros?.per_page,
          estado: filtros?.estado,
          formulario_id: filtros?.formulario_id,
          search: filtros?.search,
        },
      }
    )
    if (!res.data.data) {
      throw new Error(res.data.error || res.data.message || 'No se pudieron cargar las solicitudes')
    }
    return res.data.data
  },

  getDoctorSolicitudDetalle: async (id: number): Promise<SolicitudDetalleData> => {
    const res = await apiClient.get<ApiResponse<SolicitudDetalleData>>(
      `/api/v1/doctor/solicitudes/${id}`,
      { skipAuthRedirect: true }
    )
    const raw = res.data?.data as unknown
    if (!raw || typeof raw !== 'object') {
      throw new Error(res.data?.error || res.data?.message || 'No se pudo cargar el detalle')
    }
    const rawObj = raw as Record<string, unknown>
    const rawSolicitud = (rawObj.solicitud ??
      (rawObj.radicado || rawObj.id ? rawObj : null)) as SolicitudDetalle | null
    if (!rawSolicitud) {
      throw new Error(res.data?.error || res.data?.message || 'No se pudo cargar el detalle')
    }
    const campos = normalizeRespuestasCampos(rawSolicitud.respuestas)
    return {
      solicitud: {
        ...rawSolicitud,
        respuestas: { campos },
      },
      hilo: Array.isArray(rawObj.hilo) ? (rawObj.hilo as SolicitudHiloMensaje[]) : [],
      adjuntos_iniciales: Array.isArray(rawObj.adjuntos_iniciales)
        ? (rawObj.adjuntos_iniciales as SolicitudAdjunto[])
        : [],
      puede_responder: Boolean(rawObj.puede_responder),
    }
  },

  responderDoctorSolicitud: async (
    id: number,
    mensaje: string,
    adjuntos?: File[]
  ): Promise<void> => {
    const fd = new FormData()
    fd.append('mensaje', mensaje.trim())
    if (adjuntos?.length) {
      adjuntos.forEach((file) => fd.append('adjuntos[]', file))
    }
    await apiClient.post(`/api/v1/doctor/solicitudes/${id}/responder`, fd, {
      skipAuthRedirect: true,
    })
  },

  descargarAdjuntoDoctor: async (adjuntoId: number, nombreOriginal: string): Promise<void> => {
    const blob = await apiClient.downloadFile(
      `/api/v1/doctor/solicitudes/adjunto/${adjuntoId}`,
      undefined,
      { skipAuthRedirect: true }
    )
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = nombreOriginal || `adjunto_${adjuntoId}`
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  },

  // --- Tickets Soporte TI (solo lectura) ---

  getDoctorSoporteTickets: async (
    filtros?: DoctorSoporteTicketsFiltros
  ): Promise<DoctorSoporteTicketsListData> => {
    const res = await apiClient.get<ApiResponse<DoctorSoporteTicketsListData>>(
      '/api/v1/doctor/soporte-tickets',
      {
        params: {
          page: filtros?.page,
          per_page: filtros?.per_page,
          estado: filtros?.estado,
          search: filtros?.search,
        },
      }
    )
    if (!res.data.data) {
      throw new Error(res.data.error || res.data.message || 'No se pudieron cargar los tickets TI')
    }
    return res.data.data
  },

  getDoctorSoporteTicketDetalle: async (
    uuid: string
  ): Promise<DoctorSoporteTicketDetalleData> => {
    const res = await apiClient.get<ApiResponse<DoctorSoporteTicketDetalleData>>(
      `/api/v1/doctor/soporte-tickets/${encodeURIComponent(uuid)}`,
      { skipAuthRedirect: true }
    )
    const raw = res.data?.data as unknown
    if (!raw || typeof raw !== 'object') {
      throw new Error(res.data?.error || res.data?.message || 'No se pudo cargar el ticket')
    }
    const rawObj = raw as Record<string, unknown>
    const rawTicket = (rawObj.ticket ??
      (rawObj.codigo || rawObj.uuid ? rawObj : null)) as DoctorSoporteTicketDetalle | null
    if (!rawTicket) {
      throw new Error(res.data?.error || res.data?.message || 'No se pudo cargar el ticket')
    }
    return {
      ticket: rawTicket,
      historial: Array.isArray(rawObj.historial)
        ? (rawObj.historial as DoctorSoporteTicketHistorialItem[])
        : [],
    }
  },
}
