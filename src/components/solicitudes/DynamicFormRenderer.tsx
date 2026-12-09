import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertCircle,
  Check,
  ChevronDown,
  DollarSign,
  FileText,
  Loader2,
  Paperclip,
  Search,
  Send,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { formatFileSize } from '@/utils/formatters'
import {
  DEFAULT_ALLOWED_EXTS,
  MAX_FILES_PER_FIELD,
  formatMoneyDisplay,
  parseMoneyInput,
  validateAttachmentSelection,
} from '@/utils/solicitudes'
import type {
  CampoFormulario,
  EnviarSolicitudParams,
  FormularioSolicitudDetalle,
  SolicitantePrefill,
  SolicitudPrioridad,
  SucursalCatalogo,
} from '@/types/solicitudes'
import type { UsuarioDlOption } from '@/types/soporte'

interface DynamicFormRendererProps {
  formulario: FormularioSolicitudDetalle
  sucursales: SucursalCatalogo[]
  usuarios?: UsuarioDlOption[]
  mode: 'public' | 'doctor'
  solicitantePrefill?: SolicitantePrefill
  isSubmitting: boolean
  serverErrors?: Record<string, string>
  onSubmit: (payload: EnviarSolicitudParams) => Promise<void> | void
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toLowerCase()
}

function findMatchingSucursal(
  sucursales: SucursalCatalogo[],
  nombreSucursal?: string | null
): SucursalCatalogo | undefined {
  if (!nombreSucursal?.trim() || sucursales.length === 0) return undefined
  const target = normalizeText(nombreSucursal)
  if (!target) return undefined

  const exact = sucursales.find((s) => normalizeText(s.nombre) === target)
  if (exact) return exact

  return sucursales.find((s) => {
    const candidate = normalizeText(s.nombre)
    return candidate.includes(target) || target.includes(candidate)
  })
}

const PRIORIDAD_OPCIONES: {
  value: SolicitudPrioridad
  publicLabel: string
  internalLabel: string
  activeClass: string
}[] = [
  {
    value: 'media',
    publicLabel: 'Normal',
    internalLabel: 'Media',
    activeClass: 'border-blue-600 bg-blue-50 text-blue-700',
  },
  {
    value: 'alta',
    publicLabel: 'Alta',
    internalLabel: 'Alta',
    activeClass: 'border-red-600 bg-red-50 text-red-700',
  },
]

function buildInitialRespuestas(campos: CampoFormulario[]): Record<string, unknown> {
  const initial: Record<string, unknown> = {}
  for (const campo of campos) {
    if (campo.tipo === 'file') continue
    if (campo.tipo === 'multiselect') {
      initial[campo.campo_key] = []
    } else if (campo.tipo === 'checkbox') {
      initial[campo.campo_key] = false
    } else {
      initial[campo.campo_key] = ''
    }
  }
  return initial
}

const FieldError: React.FC<{ message?: string }> = ({ message }) => {
  if (!message) return null
  return (
    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600" role="alert">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  )
}

export const DynamicFormRenderer: React.FC<DynamicFormRendererProps> = ({
  formulario,
  sucursales,
  usuarios,
  mode,
  solicitantePrefill,
  isSubmitting,
  serverErrors = {},
  onSubmit,
}) => {
  const camposOrdenados = useMemo(
    () => [...(formulario.campos || [])].sort((a, b) => a.orden - b.orden),
    [formulario.campos]
  )

  const [selectedUsuarioId, setSelectedUsuarioId] = useState<string>('')
  const [userSearchQuery, setUserSearchQuery] = useState<string>('')
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState<boolean>(false)
  const userDropdownRef = useRef<HTMLDivElement>(null)

  const [solicitanteNombre, setSolicitanteNombre] = useState(solicitantePrefill?.nombre ?? '')
  const [solicitanteEmail, setSolicitanteEmail] = useState(solicitantePrefill?.email ?? '')
  const [solicitanteTelefono, setSolicitanteTelefono] = useState(
    solicitantePrefill?.telefono ?? ''
  )
  const [sedeId, setSedeId] = useState<number | ''>('')
  const [prioridad, setPrioridad] = useState<SolicitudPrioridad>('media')
  const [websiteHoneypot, setWebsiteHoneypot] = useState('')

  const [respuestas, setRespuestas] = useState<Record<string, unknown>>(() =>
    buildInitialRespuestas(camposOrdenados)
  )
  const [archivosPorCampo, setArchivosPorCampo] = useState<Record<string, File[]>>({})
  const [adjuntosGenerales, setAdjuntosGenerales] = useState<File[]>([])
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({})
  const [clearedServerKeys, setClearedServerKeys] = useState<Record<string, boolean>>({})

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filteredUsuarios = useMemo(() => {
    if (!usuarios || usuarios.length === 0) return []
    const q = normalizeText(userSearchQuery)
    if (!q) return usuarios.slice(0, 8)
    return usuarios
      .filter((u) => {
        const matchName = normalizeText(u.nombre).includes(q)
        const matchSucursal = u.nombre_sucursal_dl
          ? normalizeText(u.nombre_sucursal_dl).includes(q)
          : false
        const matchEmail = u.email ? normalizeText(u.email).includes(q) : false
        return matchName || matchSucursal || matchEmail
      })
      .slice(0, 10)
  }, [usuarios, userSearchQuery])

  const mergedErrors = useMemo(() => {
    const out: Record<string, string> = {}
    for (const [key, msg] of Object.entries(serverErrors)) {
      if (!clearedServerKeys[key] && msg) {
        out[key] = msg
      }
    }
    for (const [key, msg] of Object.entries(localErrors)) {
      if (msg) out[key] = msg
    }
    return out
  }, [serverErrors, clearedServerKeys, localErrors])

  const clearError = (key: string) => {
    setLocalErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
    setClearedServerKeys((prev) => (prev[key] ? prev : { ...prev, [key]: true }))
  }

  const handleSelectUsuario = (user: UsuarioDlOption) => {
    setSelectedUsuarioId(String(user.id_usuario_dl))
    setUserSearchQuery(user.nombre)
    setIsUserDropdownOpen(false)

    setSolicitanteNombre(user.nombre)
    clearError('solicitante_nombre')

    if (user.email?.trim()) {
      setSolicitanteEmail(user.email.trim())
      clearError('solicitante_email')
    }

    const phone = (user.celular || user.telefono || '').trim()
    if (phone) {
      setSolicitanteTelefono(phone)
      clearError('solicitante_telefono')
    }

    const matchedSede = findMatchingSucursal(sucursales, user.nombre_sucursal_dl)
    if (matchedSede) {
      if (formulario.requiere_sede) {
        setSedeId(matchedSede.id_sucursal)
        clearError('sede_id')
      }
      const sedeFields = camposOrdenados.filter((c) => c.tipo === 'sede')
      if (sedeFields.length > 0) {
        setRespuestas((prev) => {
          const next = { ...prev }
          let changed = false
          for (const campo of sedeFields) {
            if (!next[campo.campo_key]) {
              next[campo.campo_key] = matchedSede.id_sucursal
              changed = true
            }
          }
          return changed ? next : prev
        })
        sedeFields.forEach((campo) => clearError(campo.campo_key))
      }
    }
  }

  const handleLimpiarUsuario = () => {
    setSelectedUsuarioId('')
    setUserSearchQuery('')
  }

  const updateRespuesta = (key: string, value: unknown) => {
    setRespuestas((prev) => ({ ...prev, [key]: value }))
    clearError(key)
  }

  const toggleMultiselect = (campoKey: string, option: string) => {
    const current = Array.isArray(respuestas[campoKey]) ? (respuestas[campoKey] as string[]) : []
    const exists = current.includes(option)
    const next = exists ? current.filter((item) => item !== option) : [...current, option]
    updateRespuesta(campoKey, next)
  }

  const handleCampoFilesChange = (campo: CampoFormulario, fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return
    const existing = archivosPorCampo[campo.campo_key] ?? []
    const { files, error } = validateAttachmentSelection(
      existing,
      Array.from(fileList),
      campo.validacion?.allowed_exts
    )
    setArchivosPorCampo((prev) => ({ ...prev, [campo.campo_key]: files }))
    if (error) {
      setLocalErrors((prev) => ({ ...prev, [campo.campo_key]: error }))
    } else {
      clearError(campo.campo_key)
    }
  }

  const removeCampoFile = (campoKey: string, idx: number) => {
    setArchivosPorCampo((prev) => {
      const next = [...(prev[campoKey] ?? [])]
      next.splice(idx, 1)
      return { ...prev, [campoKey]: next }
    })
    clearError(campoKey)
  }

  const handleAdjuntosGeneralesChange = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return
    const { files, error } = validateAttachmentSelection(adjuntosGenerales, Array.from(fileList))
    setAdjuntosGenerales(files)
    if (error) {
      setLocalErrors((prev) => ({ ...prev, adjuntos_generales: error }))
    } else {
      clearError('adjuntos_generales')
    }
  }

  const removeAdjuntoGeneral = (idx: number) => {
    setAdjuntosGenerales((prev) => prev.filter((_, i) => i !== idx))
    clearError('adjuntos_generales')
  }

  const validateAll = (): boolean => {
    const errors: Record<string, string> = {}

    if (mode === 'public' || solicitanteNombre.trim().length > 0) {
      if (!solicitanteNombre.trim()) {
        errors.solicitante_nombre = 'Ingresa tu nombre completo.'
      } else if (solicitanteNombre.trim().length > 150) {
        errors.solicitante_nombre = 'Máximo 150 caracteres.'
      }
    }

    if (mode === 'public') {
      if (!solicitanteEmail.trim()) {
        errors.solicitante_email = 'Ingresa tu correo electrónico.'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(solicitanteEmail.trim())) {
        errors.solicitante_email = 'Ingresa un correo electrónico válido.'
      }
    } else if (
      solicitanteEmail.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(solicitanteEmail.trim())
    ) {
      errors.solicitante_email = 'Ingresa un correo electrónico válido.'
    }

    if (formulario.requiere_sede && !sedeId) {
      errors.sede_id = 'Selecciona una sede.'
    }

    for (const campo of camposOrdenados) {
      const key = campo.campo_key
      const val = respuestas[key]
      const valRule = campo.validacion

      if (campo.tipo === 'file') {
        const files = archivosPorCampo[key] ?? []
        if (campo.requerido && files.length === 0) {
          errors[key] = `Adjunta al menos un archivo en '${campo.etiqueta}'.`
        }
        continue
      }

      if (campo.tipo === 'checkbox') {
        if (campo.requerido && val !== true) {
          errors[key] = `Debes marcar '${campo.etiqueta}'.`
        }
        continue
      }

      if (campo.tipo === 'multiselect') {
        const list = Array.isArray(val) ? val : []
        if (campo.requerido && list.length === 0) {
          errors[key] = `Selecciona al menos una opción en '${campo.etiqueta}'.`
        }
        continue
      }

      const strVal = val === null || val === undefined ? '' : String(val).trim()

      if (campo.requerido && !strVal) {
        errors[key] = `El campo '${campo.etiqueta}' es obligatorio.`
        continue
      }

      if (!strVal) continue

      if (campo.tipo === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(strVal)) {
        errors[key] = 'Ingresa un correo electrónico válido.'
      } else if (campo.tipo === 'phone' && (strVal.length < 7 || strVal.length > 20)) {
        errors[key] = 'El teléfono debe tener entre 7 y 20 caracteres.'
      } else if (campo.tipo === 'number' || campo.tipo === 'money') {
        const num = Number(strVal)
        if (Number.isNaN(num)) {
          errors[key] = 'Ingresa un valor numérico válido.'
        } else {
          if (campo.tipo === 'money' && num < 0) {
            errors[key] = 'El valor no puede ser negativo.'
          }
          if (valRule?.min !== undefined && num < valRule.min) {
            errors[key] = `El valor mínimo permitido es ${valRule.min}.`
          }
          if (valRule?.max !== undefined && num > valRule.max) {
            errors[key] = `El valor máximo permitido es ${valRule.max}.`
          }
        }
      } else if ((campo.tipo === 'text' || campo.tipo === 'textarea') && valRule?.max_length) {
        if (strVal.length > valRule.max_length) {
          errors[key] = `Máximo ${valRule.max_length} caracteres.`
        }
      }
    }

    setLocalErrors(errors)
    if (Object.keys(errors).length > 0) {
      const firstKey = Object.keys(errors)[0]
      const target = document.getElementById(`campo-${firstKey}`)
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      target?.focus()
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setClearedServerKeys({})
    if (!validateAll()) return

    const respuestasLimpias: Record<string, unknown> = {}
    for (const campo of camposOrdenados) {
      if (campo.tipo === 'file') continue
      const raw = respuestas[campo.campo_key]
      if (campo.tipo === 'sede') {
        respuestasLimpias[campo.campo_key] = raw ? Number(raw) : ''
      } else if (campo.tipo === 'number') {
        respuestasLimpias[campo.campo_key] = raw === '' ? '' : Number(raw)
      } else {
        respuestasLimpias[campo.campo_key] = raw
      }
    }

    await onSubmit({
      slug: formulario.slug,
      solicitante_nombre: solicitanteNombre,
      solicitante_email: solicitanteEmail,
      solicitante_telefono: solicitanteTelefono,
      sede_id: sedeId,
      prioridad,
      respuestas: respuestasLimpias,
      archivosPorCampo,
      adjuntosGenerales,
      website: mode === 'public' ? websiteHoneypot : undefined,
    })
  }

  const inputBaseClass = (hasError: boolean) =>
    `w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white transition-colors outline-hidden focus:ring-2 ${
      hasError
        ? 'border-red-400 focus:border-red-500 focus:ring-red-500/20'
        : 'border-slate-200 focus:border-blue-600 focus:ring-blue-600/20'
    }`

  const renderDynamicField = (campo: CampoFormulario) => {
    const key = campo.campo_key
    const id = `campo-${key}`
    const error = mergedErrors[key]
    const val = respuestas[key]

    switch (campo.tipo) {
      case 'textarea':
        return (
          <textarea
            id={id}
            rows={4}
            value={String(val ?? '')}
            maxLength={campo.validacion?.max_length ?? 4000}
            placeholder={campo.placeholder ?? ''}
            onChange={(e) => updateRespuesta(key, e.target.value)}
            aria-invalid={Boolean(error)}
            className={`${inputBaseClass(Boolean(error))} resize-y`}
          />
        )

      case 'number':
        return (
          <input
            id={id}
            type="number"
            step="any"
            min={campo.validacion?.min}
            max={campo.validacion?.max}
            value={val === undefined || val === null ? '' : String(val)}
            placeholder={campo.placeholder ?? ''}
            onChange={(e) => updateRespuesta(key, e.target.value)}
            aria-invalid={Boolean(error)}
            className={inputBaseClass(Boolean(error))}
          />
        )

      case 'money':
        return (
          <div className="relative">
            <DollarSign
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={id}
              type="text"
              inputMode="decimal"
              value={formatMoneyDisplay(val)}
              placeholder={campo.placeholder ?? 'Ej. 320.000'}
              onChange={(e) => updateRespuesta(key, parseMoneyInput(e.target.value))}
              aria-invalid={Boolean(error)}
              className={`${inputBaseClass(Boolean(error))} pl-9 font-medium`}
            />
          </div>
        )

      case 'date':
        return (
          <input
            id={id}
            type="date"
            value={String(val ?? '')}
            onChange={(e) => updateRespuesta(key, e.target.value)}
            aria-invalid={Boolean(error)}
            className={inputBaseClass(Boolean(error))}
          />
        )

      case 'email':
        return (
          <input
            id={id}
            type="email"
            value={String(val ?? '')}
            placeholder={campo.placeholder ?? 'correo@ejemplo.com'}
            onChange={(e) => updateRespuesta(key, e.target.value)}
            aria-invalid={Boolean(error)}
            className={inputBaseClass(Boolean(error))}
          />
        )

      case 'phone':
        return (
          <input
            id={id}
            type="tel"
            value={String(val ?? '')}
            placeholder={campo.placeholder ?? 'Ej. 318 144 1442'}
            onChange={(e) => updateRespuesta(key, e.target.value)}
            aria-invalid={Boolean(error)}
            className={inputBaseClass(Boolean(error))}
          />
        )

      case 'select':
        return (
          <select
            id={id}
            value={String(val ?? '')}
            onChange={(e) => updateRespuesta(key, e.target.value)}
            aria-invalid={Boolean(error)}
            className={inputBaseClass(Boolean(error))}
          >
            <option value="">Selecciona una opción...</option>
            {(campo.opciones ?? []).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        )

      case 'sede':
        return (
          <select
            id={id}
            value={val === undefined || val === null ? '' : String(val)}
            onChange={(e) => updateRespuesta(key, e.target.value ? Number(e.target.value) : '')}
            aria-invalid={Boolean(error)}
            className={inputBaseClass(Boolean(error))}
          >
            <option value="">Selecciona una sede...</option>
            {sucursales.map((suc) => (
              <option key={suc.id_sucursal} value={suc.id_sucursal}>
                {suc.nombre}
              </option>
            ))}
          </select>
        )

      case 'multiselect': {
        const selected = Array.isArray(val) ? (val as string[]) : []
        return (
          <div id={id} tabIndex={-1} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {(campo.opciones ?? []).map((opt) => {
              const checked = selected.includes(opt)
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleMultiselect(key, opt)}
                  aria-pressed={checked}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl border text-left text-sm transition-colors cursor-pointer ${
                    checked
                      ? 'border-blue-600 bg-blue-50 text-blue-800 font-medium'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded flex items-center justify-center border shrink-0 ${
                      checked
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3" aria-hidden="true" />}
                  </span>
                  <span className="truncate">{opt}</span>
                </button>
              )
            })}
          </div>
        )
      }

      case 'checkbox': {
        const checked = Boolean(val)
        return (
          <label
            htmlFor={id}
            className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
              checked ? 'border-blue-600 bg-blue-50/70' : 'border-slate-200 bg-white hover:bg-slate-50'
            }`}
          >
            <input
              id={id}
              type="checkbox"
              checked={checked}
              onChange={(e) => updateRespuesta(key, e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600"
            />
            <span className="text-sm font-medium text-slate-800">
              {campo.placeholder || 'Sí, confirmo / aplica'}
            </span>
          </label>
        )
      }

      case 'file': {
        const files = archivosPorCampo[key] ?? []
        const allowedExts =
          campo.validacion?.allowed_exts && campo.validacion.allowed_exts.length > 0
            ? campo.validacion.allowed_exts
            : DEFAULT_ALLOWED_EXTS
        return (
          <div className="space-y-2.5">
            <label
              htmlFor={id}
              className={`flex flex-col items-center justify-center gap-1.5 p-4 rounded-xl border-2 border-dashed cursor-pointer transition-colors ${
                error
                  ? 'border-red-300 bg-red-50/40'
                  : 'border-slate-200 bg-slate-50/60 hover:border-blue-400 hover:bg-blue-50/30'
              }`}
            >
              <Upload className="w-5 h-5 text-blue-600" aria-hidden="true" />
              <span className="text-xs font-semibold text-slate-700 text-center">
                Seleccionar archivos ({files.length}/{MAX_FILES_PER_FIELD})
              </span>
              <span className="text-[11px] text-slate-500 text-center">
                Máx. {MAX_FILES_PER_FIELD} archivos, 10 MB c/u · {allowedExts.slice(0, 6).join(', ')}
                {allowedExts.length > 6 ? '…' : ''}
              </span>
              <input
                id={id}
                type="file"
                multiple
                accept={allowedExts.map((ext) => `.${ext.replace(/^\./, '')}`).join(',')}
                onChange={(e) => {
                  handleCampoFilesChange(campo, e.target.files)
                  e.target.value = ''
                }}
                className="sr-only"
              />
            </label>

            {files.length > 0 && (
              <ul className="space-y-1.5">
                {files.map((file, idx) => (
                  <li
                    key={`${file.name}-${file.size}-${idx}`}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                      <span className="font-medium text-slate-800 truncate">{file.name}</span>
                      <span className="text-slate-400 shrink-0">{formatFileSize(file.size)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeCampoFile(key, idx)}
                      aria-label={`Quitar ${file.name}`}
                      className="p-1 text-slate-400 hover:text-red-600 transition-colors shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      }

      case 'text':
      default:
        return (
          <input
            id={id}
            type="text"
            value={String(val ?? '')}
            maxLength={campo.validacion?.max_length ?? 255}
            placeholder={campo.placeholder ?? ''}
            onChange={(e) => updateRespuesta(key, e.target.value)}
            aria-invalid={Boolean(error)}
            className={inputBaseClass(Boolean(error))}
          />
        )
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {mode === 'public' && (
        <div className="hidden" aria-hidden="true">
          <label htmlFor="campo-website">Sitio web</label>
          <input
            id="campo-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={websiteHoneypot}
            onChange={(e) => setWebsiteHoneypot(e.target.value)}
          />
        </div>
      )}

      {/* Datos del solicitante */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
        <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
          Datos del solicitante
        </h2>

        {usuarios && usuarios.length > 0 && (
          <div className="relative" ref={userDropdownRef}>
            <label
              htmlFor="campo-buscar-usuario"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" aria-hidden="true" />
              </div>
              <input
                id="campo-buscar-usuario"
                type="text"
                value={userSearchQuery}
                onFocus={() => setIsUserDropdownOpen(true)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setIsUserDropdownOpen(false)
                  }
                }}
                onChange={(e) => {
                  setUserSearchQuery(e.target.value)
                  setIsUserDropdownOpen(true)
                  if (selectedUsuarioId && e.target.value !== solicitanteNombre) {
                    setSelectedUsuarioId('')
                  }
                }}
                placeholder="Escribe el nombre del colaborador o doctor..."
                aria-expanded={isUserDropdownOpen}
                aria-autocomplete="list"
                className="w-full pl-10 pr-16 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/70 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-hidden transition-colors"
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-2 gap-1">
                {userSearchQuery && (
                  <button
                    type="button"
                    onClick={handleLimpiarUsuario}
                    aria-label="Limpiar búsqueda de usuario"
                    className="p-1 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-200/50 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsUserDropdownOpen((prev) => !prev)}
                  aria-label="Mostrar lista de usuarios"
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-md cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {isUserDropdownOpen && (
              <div
                role="listbox"
                aria-label="Usuarios de Dentalink"
                className="absolute z-30 mt-1.5 w-full bg-white rounded-2xl shadow-xl border border-slate-200 py-1.5 max-h-60 overflow-y-auto"
              >
                {filteredUsuarios.length > 0 ? (
                  filteredUsuarios.map((u) => {
                    const isSelected = String(u.id_usuario_dl) === selectedUsuarioId
                    const subtitleParts = [
                      u.nombre_sucursal_dl ? `Sede: ${u.nombre_sucursal_dl}` : null,
                      u.email || null,
                    ].filter(Boolean)

                    return (
                      <button
                        key={u.id_usuario_dl}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelectUsuario(u)}
                        className={`w-full text-left px-3.5 py-2 text-xs flex items-center justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-blue-50 text-blue-700 font-bold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="min-w-0 pr-2">
                          <p className="truncate font-medium">{u.nombre}</p>
                          {subtitleParts.length > 0 && (
                            <p className="text-[11px] text-slate-400 truncate">
                              {subtitleParts.join(' · ')}
                            </p>
                          )}
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />}
                      </button>
                    )
                  })
                ) : (
                  <div className="px-4 py-3 text-center text-xs text-slate-500">
                    No se encontró ningún colaborador con ese nombre.
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label
              htmlFor="campo-solicitante_nombre"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              Nombre completo {mode === 'public' && <span className="text-red-600">*</span>}
            </label>
            <input
              id="campo-solicitante_nombre"
              type="text"
              maxLength={150}
              value={solicitanteNombre}
              onChange={(e) => {
                setSolicitanteNombre(e.target.value)
                clearError('solicitante_nombre')
              }}
              placeholder="Ej. Dra. Laura Martínez"
              aria-invalid={Boolean(mergedErrors.solicitante_nombre)}
              className={inputBaseClass(Boolean(mergedErrors.solicitante_nombre))}
            />
            <FieldError message={mergedErrors.solicitante_nombre} />
          </div>

          <div>
            <label
              htmlFor="campo-solicitante_email"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              Correo electrónico {mode === 'public' && <span className="text-red-600">*</span>}
            </label>
            <input
              id="campo-solicitante_email"
              type="email"
              value={solicitanteEmail}
              onChange={(e) => {
                setSolicitanteEmail(e.target.value)
                clearError('solicitante_email')
              }}
              placeholder="correo@ejemplo.com"
              aria-invalid={Boolean(mergedErrors.solicitante_email)}
              className={inputBaseClass(Boolean(mergedErrors.solicitante_email))}
            />
            <FieldError message={mergedErrors.solicitante_email} />
          </div>

          <div>
            <label
              htmlFor="campo-solicitante_telefono"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              Teléfono / WhatsApp <span className="text-slate-400 font-normal">(opcional)</span>
            </label>
            <input
              id="campo-solicitante_telefono"
              type="tel"
              value={solicitanteTelefono}
              onChange={(e) => {
                setSolicitanteTelefono(e.target.value)
                clearError('solicitante_telefono')
              }}
              placeholder="Ej. 318 144 1442"
              aria-invalid={Boolean(mergedErrors.solicitante_telefono)}
              className={inputBaseClass(Boolean(mergedErrors.solicitante_telefono))}
            />
            <FieldError message={mergedErrors.solicitante_telefono} />
          </div>
        </div>
      </div>

      {/* Información general de la solicitud */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-4">
        <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
          Información de la solicitud
        </h2>

        <div className="space-y-4">
          {formulario.requiere_sede && (
            <div>
              <label htmlFor="campo-sede_id" className="block text-xs font-bold text-slate-700 mb-1.5">
                Sede <span className="text-red-600">*</span>
              </label>
              <select
                id="campo-sede_id"
                value={sedeId === '' ? '' : String(sedeId)}
                onChange={(e) => {
                  setSedeId(e.target.value ? Number(e.target.value) : '')
                  clearError('sede_id')
                }}
                aria-invalid={Boolean(mergedErrors.sede_id)}
                className={inputBaseClass(Boolean(mergedErrors.sede_id))}
              >
                <option value="">Selecciona una sede...</option>
                {sucursales.map((suc) => (
                  <option key={suc.id_sucursal} value={suc.id_sucursal}>
                    {suc.nombre}
                  </option>
                ))}
              </select>
              <FieldError message={mergedErrors.sede_id} />
            </div>
          )}

          <div>
            <span className="block text-xs font-bold text-slate-700 mb-1.5">Prioridad</span>
            <div className="grid grid-cols-2 gap-2">
              {PRIORIDAD_OPCIONES.map((opt) => {
                const selected = prioridad === opt.value
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setPrioridad(opt.value)}
                    aria-pressed={selected}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                      selected
                        ? opt.activeClass
                        : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {mode === 'public' ? opt.publicLabel : opt.internalLabel}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Campos dinámicos del formulario */}
      {camposOrdenados.length > 0 && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-5">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
            Detalle del formulario
          </h2>

          <div className="space-y-5">
            {camposOrdenados.map((campo) => (
              <div key={campo.campo_key}>
                <label
                  htmlFor={`campo-${campo.campo_key}`}
                  className="block text-xs font-bold text-slate-700 mb-1.5"
                >
                  {campo.etiqueta}
                  {campo.requerido && <span className="text-red-600 ml-1">*</span>}
                </label>

                {renderDynamicField(campo)}

                {campo.texto_ayuda && (
                  <p className="mt-1.5 text-[11px] text-slate-500">{campo.texto_ayuda}</p>
                )}

                <FieldError message={mergedErrors[campo.campo_key]} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Adjuntos generales */}
      {formulario.permite_adjuntos_generales && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5 space-y-3">
          <div>
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-500">
              Archivos adjuntos adicionales{' '}
              <span className="font-normal text-slate-400 normal-case">(opcional)</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Puedes adjuntar hasta {MAX_FILES_PER_FIELD} documentos o imágenes de soporte (máx. 10 MB c/u).
            </p>
          </div>

          <label
            htmlFor="campo-adjuntos_generales"
            className="flex items-center justify-center gap-2 p-3.5 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/70 hover:border-blue-400 hover:bg-blue-50/40 cursor-pointer transition-colors text-xs font-semibold text-slate-700"
          >
            <Paperclip className="w-4 h-4 text-blue-600" aria-hidden="true" />
            <span>Adjuntar archivos ({adjuntosGenerales.length}/{MAX_FILES_PER_FIELD})</span>
            <input
              id="campo-adjuntos_generales"
              type="file"
              multiple
              accept={DEFAULT_ALLOWED_EXTS.map((ext) => `.${ext.replace(/^\./, '')}`).join(',')}
              onChange={(e) => {
                handleAdjuntosGeneralesChange(e.target.files)
                e.target.value = ''
              }}
              className="sr-only"
            />
          </label>

          <FieldError message={mergedErrors.adjuntos_generales} />

          {adjuntosGenerales.length > 0 && (
            <ul className="space-y-1.5">
              {adjuntosGenerales.map((file, idx) => (
                <li
                  key={`${file.name}-${file.size}-${idx}`}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-blue-600 shrink-0" aria-hidden="true" />
                    <span className="font-medium text-slate-800 truncate">{file.name}</span>
                    <span className="text-slate-400 shrink-0">{formatFileSize(file.size)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeAdjuntoGeneral(idx)}
                    aria-label={`Quitar ${file.name}`}
                    className="p-1 text-slate-400 hover:text-red-600 transition-colors shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {/* Botón enviar */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 px-5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-sm font-bold shadow-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Enviando solicitud...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Radicar solicitud</span>
          </>
        )}
      </button>
    </form>
  )
}
