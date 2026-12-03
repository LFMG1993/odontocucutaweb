import type { UsuarioDlOption } from '@/types/soporte'

export type SolicitudCampoTipo =
  | 'text'
  | 'textarea'
  | 'number'
  | 'money'
  | 'date'
  | 'email'
  | 'phone'
  | 'select'
  | 'multiselect'
  | 'checkbox'
  | 'sede'
  | 'file'

export type SolicitudPrioridad = 'baja' | 'media' | 'alta'

export type SolicitudEstado =
  | 'abierta'
  | 'en_proceso'
  | 'pendiente_solicitante'
  | 'resuelta'
  | 'cerrada'
  | 'anulada'

export interface CampoFormularioValidacion {
  min?: number
  max?: number
  max_length?: number
  allowed_exts?: string[]
}

export interface CampoFormulario {
  campo_key: string
  etiqueta: string
  tipo: SolicitudCampoTipo
  placeholder: string | null
  texto_ayuda: string | null
  opciones: string[] | null
  validacion: CampoFormularioValidacion | null
  requerido: boolean
  orden: number
}

export interface FormularioSolicitudResumen {
  id: number
  nombre: string
  slug: string
  area: string
  descripcion: string | null
  icono: string | null
  requiere_sede: boolean
  permite_adjuntos_generales: boolean
  version_schema?: number
  ruta_publica?: string
  url_publica?: string
}

export interface FormulariosPublicosData {
  areas: string[]
  formularios: FormularioSolicitudResumen[]
}

export interface FormularioSolicitudDetalle extends FormularioSolicitudResumen {
  campos: CampoFormulario[]
}

export interface SucursalCatalogo {
  id_sucursal: number
  nombre: string
}

export interface SolicitantePrefill {
  nombre: string
  email: string
  telefono?: string | null
}

export interface FormularioPublicoData {
  formulario: FormularioSolicitudDetalle
  catalogos: {
    sucursales: SucursalCatalogo[]
    usuarios?: UsuarioDlOption[]
  }
}

export interface FormularioDoctorData extends FormularioPublicoData {
  solicitante?: SolicitantePrefill
}

export interface EnviarSolicitudParams {
  slug: string
  solicitante_nombre: string
  solicitante_email: string
  solicitante_telefono?: string
  sede_id?: number | ''
  asunto?: string
  prioridad?: SolicitudPrioridad
  respuestas: Record<string, unknown>
  archivosPorCampo?: Record<string, File[]>
  adjuntosGenerales?: File[]
  website?: string
}

export interface RadicarSolicitudResponse {
  id?: number
  radicado: string
  fecha_creacion: string
  correo_confirmacion_enviado: boolean
}

export interface SolicitudAdjunto {
  id: number
  campo_key?: string | null
  nombre_original: string
  mime_type?: string | null
  tamano_bytes?: number | null
}

export interface SolicitudRespuestaCampo {
  key: string
  etiqueta: string
  tipo: string
  valor: unknown
  valor_legible?: string | null
}

export interface SolicitudHiloMensaje {
  id: number
  autor_nombre?: string | null
  autor_tipo?: string | null
  es_propio?: boolean
  mensaje: string
  fecha_creacion?: string
  created_at?: string
  adjuntos?: SolicitudAdjunto[]
}

export interface SolicitudItem {
  id: number
  radicado: string
  asunto: string
  estado: SolicitudEstado | string
  estado_label?: string
  prioridad: SolicitudPrioridad | string
  prioridad_label?: string
  formulario_id?: number
  formulario_nombre?: string
  formulario_slug?: string
  area?: string
  sede_id?: number | null
  sede_nombre?: string | null
  sede?: string | null
  fecha_creacion?: string
  created_at?: string
  fecha_actualizacion?: string | null
  updated_at?: string | null
  fecha_resolucion?: string | null
  total_respuestas?: number
}

export interface SolicitudDetalle extends SolicitudItem {
  solicitante_nombre?: string
  solicitante_email?: string
  solicitante_telefono?: string | null
  respuestas?: {
    campos?: SolicitudRespuestaCampo[]
  }
}

export interface SolicitudDetalleData {
  solicitud: SolicitudDetalle
  hilo: SolicitudHiloMensaje[]
  adjuntos_iniciales: SolicitudAdjunto[]
  puede_responder: boolean
}

export interface SolicitudesListData {
  items: SolicitudItem[]
  total: number
  page: number
  per_page: number
}

export interface SolicitudesFiltros {
  page?: number
  per_page?: number
  estado?: string
  formulario_id?: number | ''
  search?: string
}

export interface DoctorSoporteTicketItem {
  codigo: string
  uuid: string
  motivo: string
  descripcion?: string | null
  sede?: string | null
  prioridad: string
  estado: string
  fecha_creacion: string
  fecha_resolucion?: string | null
}

export interface DoctorSoporteTicketHistorialItem {
  id?: number
  evento?: string
  titulo?: string
  comentario?: string | null
  mensaje?: string | null
  usuario?: string | null
  autor?: string | null
  estado_anterior?: string | null
  estado_nuevo?: string | null
  fecha?: string
  fecha_creacion?: string
  created_at?: string
}

export interface DoctorSoporteTicketDetalle extends DoctorSoporteTicketItem {
  solicitante?: string | null
  telefono?: string | null
  equipo_nombre?: string | null
  resolucion?: string | null
}

export interface DoctorSoporteTicketDetalleData {
  ticket: DoctorSoporteTicketDetalle
  historial: DoctorSoporteTicketHistorialItem[]
}

export interface DoctorSoporteTicketsListData {
  items: DoctorSoporteTicketItem[]
  total: number
  page: number
  per_page: number
}

export interface DoctorSoporteTicketsFiltros {
  page?: number
  per_page?: number
  estado?: string
  search?: string
}
