// Tipos e Interfaces para el Portal de Profesionales OdontoSync

export interface DoctorUser {
  id: number
  username: string
  first_name: string
  id_profesional_dl: number
  nombre_profesional: string
  must_change_password: boolean
}

export interface DoctorProfile {
  id_profesional_dl: number
  nombre: string
  apellidos: string
  celular: string
  telefono: string
  email: string
  ciudad: string
  comuna: string
  direccion: string
  rut: string
  especialidad: string
  estado: 'activo' | 'inactivo'
  username: string
  user_email: string
  must_change_password: number | boolean
}

export type RolTrabajoLaboratorio = 'PRINCIPAL' | 'COMPONENTE' | 'OPCIONAL'

export type CodigoEstadoLiquidacion =
  | 'LIQUIDADO'
  | 'DEDUCCION_LABORATORIO'
  | 'YA_LIQUIDADO_ANTERIORMENTE'

export interface ItemLaboratorioAsociado {
  id_detalle_lab_dl: number
  codigo_lab: string
  nombre_lab: string
  laboratorio: string
  rol: RolTrabajoLaboratorio
  pieza: string | null
  costo_laboratorio: number
  porcentaje_descuento: number
  descuento_profesional: number
  fecha_finalizacion: string
  aplicado_en_este_periodo: boolean
}

export interface LaboratoriosAsociados {
  paquete_id: string
  cantidad_trabajos: number
  total_costo_laboratorio: number
  total_descuento_laboratorio: number
  pago_neto_procedimiento: number
  items: ItemLaboratorioAsociado[]
}

export interface ProcedimientoAsociadoLab {
  paquete_id: string | null
  id_detalle_clinico_dl: number
  id_tratamiento_dl: number
  codigo_prestacion: string
  nombre_prestacion: string
  pieza: string | null
  fecha_realizacion: string | null
  en_este_periodo: boolean
}

export interface DetalleLaboratorioItem {
  rol: RolTrabajoLaboratorio
  laboratorio: string
  costo_laboratorio: number
  porcentaje_descuento: number
  metodo_emparejamiento: string
  estado_paquete: string
}

export interface PagoPrevioLiquidacion {
  periodo: string
  periodo_label: string
  fecha_realizacion_original: string
  folio_boleta: string
  valor_pagado: number
}

export interface EstadoLiquidacionItem {
  codigo: CodigoEstadoLiquidacion | (string & {})
  etiqueta: string
  es_informativo: boolean
  mensaje_profesional: string | null
  pago_previo: PagoPrevioLiquidacion | null
}

export interface ProcedimientoLiquidado {
  id_detalle_dl: number
  id_tratamiento_dl?: number | null
  fecha_realizacion: string
  id_prestacion?: number | null
  id_prestacion_dl?: number
  nombre_prestacion: string
  procedimiento?: string
  codigo_cups?: string
  codigo_cups_raw?: string
  codigo_cups_visual?: string
  sede?: string
  id_sucursal_dl?: number | null
  es_traslado_sede?: boolean
  sede_origen?: string | null
  nombre_sucursal_origen_dl?: string | null
  sede_fuente_resolucion?:
    | 'DENTALINK'
    | 'CITA_ATENDIDO'
    | 'PAGO_BOLETA'
    | 'SUCURSAL_ORIGINAL'
    | (string & {})
  id_cita_atencion_dl?: number | null
  convenio_tratamiento?: string
  paciente_nombre?: string
  paciente_documento?: string
  paciente_convenio?: string
  nombre_tratamiento?: string
  pieza_tratada?: string | null
  numero_pieza?: string | null
  monto_pagado_procedimiento?: number
  valor_procedimiento?: number
  tarifa_base_clinica?: number
  tarifa_base_aplicada?: number
  pago_profesional: number
  explicacion?: string
  porcentaje_pagado_paciente?: number
  base_calculo?: number
  folio_boleta?: string
  boletas_asociadas?: string | null
  fecha_boleta?: string
  clasificacion_factura?: string
  garantia?: number
  es_deduccion_laboratorio?: boolean
  id_trabajo_lab?: number
  paquete_id?: string | null
  costo_lab?: number
  pct_lab?: number
  deduccion_lab?: number
  laboratorios_asociados?: LaboratoriosAsociados | null
  procedimiento_asociado?: ProcedimientoAsociadoLab | null
  procedimiento_asociado_texto?: string
  laboratorio_detalle?: DetalleLaboratorioItem | null
  ya_liquidado_anteriormente?: boolean
  estado_liquidacion?: EstadoLiquidacionItem | null
}

export interface ResumenLiquidacion {
  total_a_liquidar: number
  total_bruto_procedimientos?: number
  total_deducciones_laboratorio?: number
  total_procedimientos: number
  total_ya_liquidados_periodo_anterior?: number
  total_paquetes_laboratorio?: number
  total_pacientes_unicos: number
  total_facturado_clinica: number
  desglose_por_sede: Record<string, number>
}

export interface PeriodoLiquidacion {
  desde: string
  hasta: string
  estado?: 'CERRADO' | 'EN_CURSO' | string
  etiqueta_estado?: string
  es_cierre_final?: boolean
  cerrado_en?: string | null
}

export interface LiquidacionResponse {
  periodo: PeriodoLiquidacion
  resumen: ResumenLiquidacion
  procedimientos: ProcedimientoLiquidado[]
}

export interface HistorialPago {
  id: number
  id_profesional_dl: number
  fecha_inicio: string
  fecha_fin: string
  monto_pagado: string
  autorizado_por: string | null
  comprobante_path: string | null
  creado_en: string
  tiene_comprobante: boolean
  comprobante_url: string | null
}

export interface PagosData {
  total_pagos: number
  pagos: HistorialPago[]
}

export interface AcuerdoTarifario {
  id: number
  id_profesional_dl: number | null
  codigo_cups: string | null
  nombre_prestacion: string | null
  id_convenio_dl: number | null
  nombre_convenio: string | null
  id_sucursal_dl: number | null
  nombre_sucursal: string | null
  aplica_sobre: 'REALIZADO' | 'ABONADO' | 'BASE_LIQUIDACION'
  tipo_calculo: 'PORCENTAJE' | 'FIJO'
  valor: string
  fecha_inicio: string
  fecha_fin: string | null
}

export interface ConvenioAcuerdo {
  id_convenio: number
  nombre: string
  total_reglas: number
  total_sin_valor: number
  tiene_reglas_especiales: boolean
}

export interface AcuerdosResponse {
  total_acuerdos: number
  acuerdos_personales: AcuerdoTarifario[]
  acuerdos_clinica: AcuerdoTarifario[]
  convenios: ConvenioAcuerdo[]
  convenio_seleccionado: { id_convenio: number; nombre: string } | null
  sede_seleccionada: number | null
  incluir_sin_valor: boolean
  tiene_reglas_especiales: boolean
  modo: 'general' | 'especial'
  total_sin_valor: number
}

export interface AcuerdosFiltros {
  convenio?: number
  sede?: number
  incluir_sin_valor?: boolean
}

export interface LoginCredentials {
  username: string
  password: string
}

export interface ChangePasswordPayload {
  current_password: string
  new_password: string
  confirm_password: string
}

export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data?: T
  error?: string
}

export interface LiquidacionFiltros {
  desde?: string
  hasta?: string
}

// --- Autenticación con doble factor (2FA) ---

export type TwoFactorStep = 'verify' | 'setup_required'

export interface TwoFactorChallenge {
  step: TwoFactorStep
  challenge_token: string
  message?: string
}

export type DoctorLoginResult =
  | { requires2FA: false; user: DoctorUser }
  | { requires2FA: true; challenge: TwoFactorChallenge }

export interface TwoFactorSetupData {
  secret: string
  account: string
  qr_data_uri: string
  setup_token: string
  expires_in: number
}

export interface TwoFactorVerifyData {
  user: DoctorUser
  used_recovery: boolean
  message?: string
}

export interface TwoFactorConfirmData {
  user: DoctorUser
  recovery_codes: string[]
  used_recovery?: boolean
}

export type TwoFactorPolicy = 'optional' | 'forced_admins' | 'forced_all' | 'disabled'

export interface TwoFactorStatus {
  enabled: boolean
  confirmed_at: string | null
  policy: TwoFactorPolicy
  policy_label: string
  trusted_devices_enabled: boolean
  trusted_devices_expire_days: number
}

export interface TrustedDevice {
  id: number
  device_name: string | null
  ip: string | null
  created_at: string
  last_used_at: string | null
  expires_at: string
}

export interface TrustedDevicesData {
  devices: TrustedDevice[]
  enabled: boolean
  expire_days: number
}

// --- Recuperación de contraseña ---

export interface PasswordResetVerifyResponse {
  reset_token: string
  expires_in: number
}

// --- Archivos de Google Drive ---

export interface DriveFolder {
  clave: string
  nombre: string
}

export interface DriveFoldersData {
  configurado: boolean
  carpetas: DriveFolder[]
}

export interface DriveItem {
  id: string
  name: string
  mimeType: string
  size: number | null
  modifiedTime: string | null
  isFolder: boolean
  extension: string
}

export interface DriveListResponse {
  carpeta: string
  nextPageToken: string | null
  items: DriveItem[]
}

export interface DriveSheetPreview {
  modo: 'html'
  rows: unknown[][]
  truncated: boolean
  item: DriveItem
}
