import React, { useCallback, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  Headset,
  Loader2,
  MessageCircle,
  MessageSquare,
  Plus,
  RotateCcw,
  Search,
  X,
} from 'lucide-react'
import { PaginationBar } from '@/components/profesionales'
import { SEO } from '@/components/shared'
import {
  DynamicFormRenderer,
  SolicitudDetalleModal,
  SolicitudEstadoBadge,
  SolicitudIcon,
  SolicitudPrioridadBadge,
  SoporteTicketDetalleModal,
} from '@/components/solicitudes'
import { SoporteForm } from '@/components/soporte'
import { useToast } from '@/components/ui'
import {
  useDoctorFormulariosCatalog,
  useDoctorSolicitudesList,
  useDoctorSoporteTickets,
} from '@/hooks/profesionales/useDoctorSolicitudes'
import { useSoporte } from '@/hooks/soporte'
import { doctorService } from '@/services/profesionales'
import { solicitudesService } from '@/services/solicitudes'
import { useDoctorAuthStore } from '@/store/profesionales'
import { getApiErrorMessage, getApiErrorStatus, getApiValidationErrors } from '@/utils/apiErrors'
import { formatDateTime } from '@/utils/formatters'
import { OPCIONES_POR_PAGINA, TAMANO_PAGINA_INICIAL } from '@/utils/tablaPaginada'
import type {
  DoctorSoporteTicketDetalleData,
  DoctorSoporteTicketItem,
  EnviarSolicitudParams,
  FormularioDoctorData,
  FormularioSolicitudResumen,
  RadicarSolicitudResponse,
  SolicitudDetalleData,
  SolicitudItem,
} from '@/types/solicitudes'
import type { CrearTicketPayload, CrearTicketResponse } from '@/types/soporte'

type TabActiva = 'mis-solicitudes' | 'nueva'

const SOPORTE_TI_TIPO = 'soporte-ti'

const ESTADOS_SOLICITUD = [
  { value: '', label: 'Todos los estados' },
  { value: 'abierta', label: 'Abierta' },
  { value: 'en_proceso', label: 'En Proceso' },
  { value: 'pendiente_solicitante', label: 'Pendiente Solicitante' },
  { value: 'resuelta', label: 'Resuelta' },
  { value: 'cerrada', label: 'Cerrada' },
  { value: 'anulada', label: 'Anulada' },
]

const ESTADOS_SOPORTE = [
  { value: '', label: 'Todos los estados' },
  { value: 'abierta', label: 'Abierta' },
  { value: 'en_proceso', label: 'En Proceso' },
  { value: 'resuelta', label: 'Resuelta' },
  { value: 'cerrada', label: 'Cerrada' },
]

type UnifiedItem =
  | { kind: 'solicitud'; sortDate: number; item: SolicitudItem }
  | { kind: 'soporte'; sortDate: number; item: DoctorSoporteTicketItem }

type CrearTicketResponseExt = CrearTicketResponse & {
  ticket_id?: number | string
  codigo?: string
  data?: {
    ticket_uuid?: string
    ticket_id?: number | string
    codigo?: string
  }
}

function toTimestamp(value?: string | null): number {
  if (!value) return 0
  const parsed = Date.parse(value)
  return Number.isNaN(parsed) ? 0 : parsed
}

interface DoctorSoporteCreatorProps {
  prefill: {
    solicitante?: string
    telefono?: string
    email?: string
  }
  onVolverCatalogo: () => void
  onIrMisSolicitudes: () => void
  onTicketCreated: () => void
}

const DoctorSoporteCreator: React.FC<DoctorSoporteCreatorProps> = ({
  prefill,
  onVolverCatalogo,
  onIrMisSolicitudes,
  onTicketCreated,
}) => {
  const {
    catalogos,
    loadingCatalogos,
    catalogosError,
    reloadCatalogos,
    isSubmitting,
    submitError,
    validationErrors,
    ticketCreado,
    submitTicket,
  } = useSoporte()

  const [lastSubmitted, setLastSubmitted] = useState<{
    solicitante: string
    sede: string
    motivo: string
  } | null>(null)

  const handleSubmit = async (payload: CrearTicketPayload) => {
    setLastSubmitted({
      solicitante: payload.solicitante,
      sede: payload.sede,
      motivo: payload.motivo,
    })
    const res = await submitTicket(payload)
    if (res?.success) {
      onTicketCreated()
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  if (loadingCatalogos) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-10 flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" aria-hidden="true" />
        <p className="text-xs font-medium text-slate-500">Cargando formulario de Soporte TI...</p>
      </div>
    )
  }

  if (catalogosError) {
    return (
      <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
          <span>{catalogosError}</span>
        </div>
        <button
          type="button"
          onClick={reloadCatalogos}
          className="px-2.5 py-1 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 shrink-0 cursor-pointer"
        >
          Reintentar
        </button>
      </div>
    )
  }

  if (ticketCreado && lastSubmitted) {
    const ext = ticketCreado as CrearTicketResponseExt
    const ticketId = ext.ticket_id ?? ext.data?.ticket_id
    const ticketCodigo = ext.codigo ?? ext.data?.codigo
    const shortCode = ticketCodigo
      ? String(ticketCodigo)
      : ticketId != null
        ? `#${ticketId}`
        : `#${ticketCreado.ticket_uuid.slice(0, 8).toUpperCase()}`

    const whatsappText = encodeURIComponent(
      `Hola equipo de Soporte TI OdontoCúcuta. He reportado una incidencia técnica:\n\n` +
        `*Radicado:* ${shortCode}\n` +
        `*Sede:* ${lastSubmitted.sede}\n` +
        `*Solicitante:* ${lastSubmitted.solicitante}\n` +
        `*Motivo:* ${lastSubmitted.motivo}`
    )

    return (
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 text-center space-y-4 animate-fade-in-entry">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
          <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-black text-slate-900">
            Ticket de Soporte TI registrado: {shortCode}
          </h2>
          <p className="text-xs text-slate-600">
            Motivo: <strong>{lastSubmitted.motivo}</strong> · Sede:{' '}
            <strong>{lastSubmitted.sede}</strong>.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          <button
            type="button"
            onClick={onIrMisSolicitudes}
            className="px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold hover:bg-blue-800 cursor-pointer"
          >
            Ir a Mis solicitudes
          </button>
          <a
            href={`https://wa.me/573155756600?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Avisar por WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={onVolverCatalogo}
            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 cursor-pointer"
          >
            Radicar otra
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
        <h2 className="text-base font-black text-slate-900">Soporte TI — Mesa de Ayuda</h2>
      </div>

      {submitError && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2.5 animate-fade-in-entry">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
          <div>
            <p className="font-bold">No fue posible crear el ticket de Soporte TI</p>
            <p className="mt-0.5">{submitError}</p>
          </div>
        </div>
      )}

      {catalogos && (
        <SoporteForm
          catalogos={catalogos}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          validationErrors={validationErrors}
          prefill={prefill}
          embedded
        />
      )}
    </>
  )
}

export const DoctorSolicitudesPage: React.FC = () => {
  const toast = useToast()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialTabParam = searchParams.get('tab')
  const initialFormSlug = searchParams.get('form')
  const initialIsSoporteForm = initialFormSlug === SOPORTE_TI_TIPO

  const user = useDoctorAuthStore((state) => state.user)
  const profile = useDoctorAuthStore((state) => state.profile)

  const soportePrefill = useMemo(
    () => ({
      solicitante: profile
        ? `${profile.nombre} ${profile.apellidos}`.trim()
        : user?.nombre_profesional?.trim() || user?.first_name?.trim() || '',
      telefono: profile?.celular || profile?.telefono || '',
      email: profile?.email || profile?.user_email || '',
    }),
    [profile, user]
  )

  const [tab, setTab] = useState<TabActiva>(() => {
    if (initialFormSlug || initialTabParam === 'nueva') return 'nueva'
    return 'mis-solicitudes'
  })

  const [tipoFiltro, setTipoFiltro] = useState<string>(() =>
    initialTabParam === 'soporte' ? SOPORTE_TI_TIPO : ''
  )
  const [unifiedSearch, setUnifiedSearch] = useState<string>('')
  const [unifiedEstado, setUnifiedEstado] = useState<string>('')
  const [unifiedPage, setUnifiedPage] = useState<number>(1)
  const [unifiedPerPage, setUnifiedPerPage] = useState<number>(TAMANO_PAGINA_INICIAL)

  const formulariosCatalog = useDoctorFormulariosCatalog()
  const solicitudesList = useDoctorSolicitudesList(50)
  const soporteList = useDoctorSoporteTickets(50)

  const [creatingSoporteTi, setCreatingSoporteTi] = useState<boolean>(initialIsSoporteForm)
  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    initialFormSlug && !initialIsSoporteForm ? initialFormSlug : null
  )
  const [formDetail, setFormDetail] = useState<FormularioDoctorData | null>(null)
  const [loadingForm, setLoadingForm] = useState<boolean>(
    Boolean(initialFormSlug && !initialIsSoporteForm)
  )
  const [formError, setFormError] = useState<string | null>(null)
  const [formRecarga, setFormRecarga] = useState<number>(0)
  const [submittingForm, setSubmittingForm] = useState<boolean>(false)
  const [serverErrors, setServerErrors] = useState<Record<string, string>>({})
  const [radicadoExito, setRadicadoExito] = useState<RadicarSolicitudResponse | null>(null)
  const formLoadRef = useRef(0)

  const [detalleModalOpen, setDetalleModalOpen] = useState(false)
  const [detalleSolicitudId, setDetalleSolicitudId] = useState<number | null>(null)
  const [selectedSolicitudItem, setSelectedSolicitudItem] = useState<SolicitudItem | null>(null)
  const [detalleData, setDetalleData] = useState<SolicitudDetalleData | null>(null)
  const [loadingDetalle, setLoadingDetalle] = useState(false)
  const [detalleError, setDetalleError] = useState<string | null>(null)
  const detalleReqRef = useRef(0)

  const [ticketModalOpen, setTicketModalOpen] = useState(false)
  const [ticketUuid, setTicketUuid] = useState<string | null>(null)
  const [selectedTicketItem, setSelectedTicketItem] = useState<DoctorSoporteTicketItem | null>(null)
  const [ticketDetalle, setTicketDetalle] = useState<DoctorSoporteTicketDetalleData | null>(null)
  const [loadingTicket, setLoadingTicket] = useState(false)
  const [ticketError, setTicketError] = useState<string | null>(null)
  const ticketReqRef = useRef(0)

  const hasSoporteDynamicForm = useMemo(
    () =>
      formulariosCatalog.formularios.some(
        (f) => f.slug === 'soporte-ti' || f.slug === 'soporte'
      ),
    [formulariosCatalog.formularios]
  )

  React.useEffect(() => {
    if (!selectedSlug) return
    const reqId = ++formLoadRef.current
    const cargar = async () => {
      try {
        const data = await solicitudesService.getDoctorFormulario(selectedSlug)
        if (reqId === formLoadRef.current) {
          setFormDetail(data)
          setFormError(null)
        }
      } catch (err: unknown) {
        if (reqId === formLoadRef.current) {
          setFormError(getApiErrorMessage(err, 'No se pudo cargar el formulario seleccionado.'))
        }
      } finally {
        if (reqId === formLoadRef.current) {
          setLoadingForm(false)
        }
      }
    }
    void cargar()
  }, [selectedSlug, formRecarga])

  const iniciarCargaFormulario = useCallback((slug: string) => {
    setCreatingSoporteTi(false)
    setSelectedSlug(slug)
    setFormDetail(null)
    setLoadingForm(true)
    setFormError(null)
    setServerErrors({})
    setRadicadoExito(null)
    setFormRecarga((v) => v + 1)
  }, [])

  const seleccionarTab = (nextTab: TabActiva) => {
    setTab(nextTab)
    const nextParams = new URLSearchParams(searchParams)
    if (nextTab === 'mis-solicitudes') {
      nextParams.delete('tab')
      nextParams.delete('form')
    } else {
      nextParams.set('tab', nextTab)
    }
    setSearchParams(nextParams, { replace: true })
  }

  const abrirFormulario = (form: FormularioSolicitudResumen) => {
    setTab('nueva')
    iniciarCargaFormulario(form.slug)
  }

  const abrirSoporteTi = () => {
    setTab('nueva')
    setCreatingSoporteTi(true)
    setSelectedSlug(null)
    setFormDetail(null)
    setLoadingForm(false)
    setFormError(null)
    setServerErrors({})
    setRadicadoExito(null)
  }

  const volverACatalogo = () => {
    setCreatingSoporteTi(false)
    setSelectedSlug(null)
    setFormDetail(null)
    setLoadingForm(false)
    setFormError(null)
    setServerErrors({})
    setRadicadoExito(null)
    const nextParams = new URLSearchParams(searchParams)
    nextParams.delete('form')
    setSearchParams(nextParams, { replace: true })
  }

  const handleSubmitNueva = async (payload: EnviarSolicitudParams) => {
    setSubmittingForm(true)
    setServerErrors({})
    try {
      const res = await solicitudesService.enviarDoctorSolicitud(payload)
      setRadicadoExito(res)
      solicitudesList.refetch()
      toast.success(`Solicitud ${res.radicado} radicada correctamente.`)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err: unknown) {
      const status = getApiErrorStatus(err)
      if (status === 422) {
        const fieldErrors = getApiValidationErrors(err)
        setServerErrors(fieldErrors)
        const firstKey = Object.keys(fieldErrors)[0]
        if (firstKey) {
          const el = document.getElementById(`campo-${firstKey}`)
          el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
          el?.focus()
        }
        toast.error(getApiErrorMessage(err, 'Revisa los campos obligatorios o inválidos.'))
      } else {
        toast.error(getApiErrorMessage(err, 'No fue posible radicar la solicitud.'))
      }
    } finally {
      setSubmittingForm(false)
    }
  }

  const cargarDetalleSolicitud = useCallback(
    async (id: number | null | undefined, fallbackItem?: SolicitudItem | null) => {
      const reqId = ++detalleReqRef.current
      if (fallbackItem !== undefined) {
        setSelectedSolicitudItem(fallbackItem)
      }
      setDetalleSolicitudId(id ?? null)
      setDetalleData(null)
      setDetalleModalOpen(true)
      setDetalleError(null)

      if (!id || Number.isNaN(Number(id))) {
        setLoadingDetalle(false)
        setDetalleError('Esta solicitud no cuenta con un identificador válido para ver el detalle.')
        return
      }

      setLoadingDetalle(true)
      try {
        const data = await solicitudesService.getDoctorSolicitudDetalle(id)
        if (reqId === detalleReqRef.current) {
          setDetalleData(data)
        }
      } catch (err: unknown) {
        if (reqId === detalleReqRef.current) {
          if (getApiErrorStatus(err) === 401) {
            try {
              await doctorService.getProfile()
              if (reqId === detalleReqRef.current) {
                setDetalleError(
                  getApiErrorMessage(
                    err,
                    'No fue posible cargar el detalle completo de esta solicitud.'
                  )
                )
              }
            } catch {
              // Si /api/v1/doctor/me confirma 401, apiClient redirige al login.
            }
          } else {
            setDetalleError(getApiErrorMessage(err, 'No se pudo cargar el detalle de la solicitud.'))
          }
        }
      } finally {
        if (reqId === detalleReqRef.current) {
          setLoadingDetalle(false)
        }
      }
    },
    []
  )

  const cargarDetalleTicket = useCallback(
    async (uuid: string | null | undefined, fallbackTicket?: DoctorSoporteTicketItem | null) => {
      const reqId = ++ticketReqRef.current
      if (fallbackTicket !== undefined) {
        setSelectedTicketItem(fallbackTicket)
      }
      setTicketUuid(uuid ?? null)
      setTicketDetalle(null)
      setTicketModalOpen(true)
      setTicketError(null)

      if (!uuid) {
        setLoadingTicket(false)
        setTicketError('Este ticket no cuenta con un identificador válido para ver el historial.')
        return
      }

      setLoadingTicket(true)
      try {
        const data = await solicitudesService.getDoctorSoporteTicketDetalle(uuid)
        if (reqId === ticketReqRef.current) {
          setTicketDetalle(data)
        }
      } catch (err: unknown) {
        if (reqId === ticketReqRef.current) {
          if (getApiErrorStatus(err) === 401) {
            try {
              await doctorService.getProfile()
              if (reqId === ticketReqRef.current) {
                setTicketError(
                  getApiErrorMessage(
                    err,
                    'No fue posible cargar el detalle completo del ticket TI.'
                  )
                )
              }
            } catch {
              // Si /api/v1/doctor/me confirma 401, apiClient redirige al login.
            }
          } else {
            setTicketError(getApiErrorMessage(err, 'No se pudo cargar el detalle del ticket TI.'))
          }
        }
      } finally {
        if (reqId === ticketReqRef.current) {
          setLoadingTicket(false)
        }
      }
    },
    []
  )

  const handleUnifiedSearchChange = (value: string) => {
    setUnifiedSearch(value)
    setUnifiedPage(1)
    solicitudesList.setSearch(value)
    soporteList.setSearch(value)
  }

  const handleUnifiedEstadoChange = (value: string) => {
    setUnifiedEstado(value)
    setUnifiedPage(1)
    solicitudesList.setEstado(value)
    soporteList.setEstado(value)
  }

  const handleTipoFiltroChange = (nextTipo: string) => {
    setTipoFiltro(nextTipo)
    setUnifiedPage(1)

    if (
      nextTipo === SOPORTE_TI_TIPO &&
      (unifiedEstado === 'pendiente_solicitante' || unifiedEstado === 'anulada')
    ) {
      setUnifiedEstado('')
      solicitudesList.setEstado('')
      soporteList.setEstado('')
    }

    if (nextTipo.startsWith('form:')) {
      const nextFormId = Number(nextTipo.slice(5))
      if (solicitudesList.formularioId !== nextFormId) {
        solicitudesList.setFormularioId(nextFormId)
      }
    } else if (solicitudesList.formularioId !== '') {
      solicitudesList.setFormularioId('')
    }
  }

  const isOnlySoporte = tipoFiltro === SOPORTE_TI_TIPO
  const isOnlyDynamicForm = tipoFiltro.startsWith('form:')
  const isUnifiedAll = !isOnlySoporte && !isOnlyDynamicForm

  const unifiedAllItems = useMemo<UnifiedItem[]>(() => {
    if (!isUnifiedAll) return []
    const merged: UnifiedItem[] = []
    for (const item of solicitudesList.items) {
      merged.push({
        kind: 'solicitud',
        sortDate: toTimestamp(item.fecha_creacion || item.created_at),
        item,
      })
    }
    const excludeSoportePorEstado =
      unifiedEstado === 'pendiente_solicitante' || unifiedEstado === 'anulada'
    if (!excludeSoportePorEstado) {
      for (const ticket of soporteList.items) {
        merged.push({
          kind: 'soporte',
          sortDate: toTimestamp(ticket.fecha_creacion),
          item: ticket,
        })
      }
    }
    merged.sort((a, b) => b.sortDate - a.sortDate)
    return merged
  }, [isUnifiedAll, solicitudesList.items, soporteList.items, unifiedEstado])

  const currentPage = isOnlySoporte
    ? soporteList.page
    : isOnlyDynamicForm
      ? solicitudesList.page
      : Math.min(unifiedPage, Math.max(1, Math.ceil(unifiedAllItems.length / unifiedPerPage)))

  const currentPerPage = isOnlySoporte
    ? soporteList.perPage
    : isOnlyDynamicForm
      ? solicitudesList.perPage
      : unifiedPerPage

  const totalItems = isOnlySoporte
    ? soporteList.total
    : isOnlyDynamicForm
      ? solicitudesList.total
      : unifiedAllItems.length

  const totalPages = Math.max(1, Math.ceil(totalItems / currentPerPage))

  const pagedUnifiedItems = useMemo(() => {
    if (!isUnifiedAll) return []
    const start = (currentPage - 1) * currentPerPage
    return unifiedAllItems.slice(start, start + currentPerPage)
  }, [isUnifiedAll, unifiedAllItems, currentPage, currentPerPage])

  const visibleItems: UnifiedItem[] = useMemo(() => {
    if (isOnlySoporte) {
      return soporteList.items.map((ticket) => ({
        kind: 'soporte',
        sortDate: toTimestamp(ticket.fecha_creacion),
        item: ticket,
      }))
    }
    if (isOnlyDynamicForm) {
      return solicitudesList.items.map((item) => ({
        kind: 'solicitud',
        sortDate: toTimestamp(item.fecha_creacion || item.created_at),
        item,
      }))
    }
    return pagedUnifiedItems
  }, [isOnlySoporte, isOnlyDynamicForm, soporteList.items, solicitudesList.items, pagedUnifiedItems])

  const inicioListado = visibleItems.length === 0 ? 0 : (currentPage - 1) * currentPerPage + 1
  const finListado = (currentPage - 1) * currentPerPage + visibleItems.length

  const activeLoading = isOnlySoporte
    ? soporteList.loading
    : isOnlyDynamicForm
      ? solicitudesList.loading
      : solicitudesList.loading || soporteList.loading

  const handleRefreshList = () => {
    if (isOnlySoporte) {
      soporteList.refetch()
    } else if (isOnlyDynamicForm) {
      solicitudesList.refetch()
    } else {
      solicitudesList.refetch()
      soporteList.refetch()
    }
  }

  const handlePageChange = (nextPage: number) => {
    if (isOnlySoporte) {
      soporteList.setPage(nextPage)
    } else if (isOnlyDynamicForm) {
      solicitudesList.setPage(nextPage)
    } else {
      setUnifiedPage(Math.max(1, nextPage))
    }
  }

  const handlePerPageChange = (nextPerPage: number) => {
    if (isOnlySoporte) {
      soporteList.setPerPage(nextPerPage)
    } else if (isOnlyDynamicForm) {
      solicitudesList.setPerPage(nextPerPage)
    } else {
      setUnifiedPerPage(nextPerPage)
      setUnifiedPage(1)
    }
  }

  const showSolicitudesError = !isOnlySoporte && Boolean(solicitudesList.error)
  const showSoporteError = !isOnlyDynamicForm && Boolean(soporteList.error)
  const allSourcesErrored = isOnlySoporte
    ? Boolean(soporteList.error)
    : isOnlyDynamicForm
      ? Boolean(solicitudesList.error)
      : Boolean(solicitudesList.error && soporteList.error)

  const estadoOptions = isOnlySoporte ? ESTADOS_SOPORTE : ESTADOS_SOLICITUD

  return (
    <div className="space-y-4">
      <SEO
        title="Centro de Solicitudes — Portal Profesionales"
        description="Radica requerimientos internos o tickets de Soporte TI y haz seguimiento en un solo lugar."
      />

      {/* Cabecera */}
      <div>
        <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
          Centro de Solicitudes
        </h1>
      </div>

      {/* Pestañas (2 tabs unificadas) */}
      <div
        className="grid grid-cols-2 gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200/80 shadow-xs"
        role="tablist"
        aria-label="Secciones del Centro de Solicitudes"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'mis-solicitudes'}
          onClick={() => seleccionarTab('mis-solicitudes')}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            tab === 'mis-solicitudes'
              ? 'bg-blue-700 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <ClipboardList className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Mis solicitudes</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={tab === 'nueva'}
          onClick={() => seleccionarTab('nueva')}
          className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
            tab === 'nueva'
              ? 'bg-blue-700 text-white shadow-xs'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Nueva solicitud</span>
        </button>
      </div>

      {/* TAB 1: MIS SOLICITUDES (UNIFICADAS + SOPORTE TI) */}
      {tab === 'mis-solicitudes' && (
        <div className="space-y-3 animate-fade-in-entry">
          {/* Filtros */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-3.5 space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={unifiedSearch}
                  onChange={(e) => handleUnifiedSearchChange(e.target.value)}
                  placeholder="Buscar por radicado, asunto o motivo..."
                  aria-label="Buscar solicitudes y tickets TI"
                  className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50/70 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 outline-hidden"
                />
                {unifiedSearch && (
                  <button
                    type="button"
                    onClick={() => handleUnifiedSearchChange('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleRefreshList}
                disabled={activeLoading}
                title="Actualizar solicitudes"
                aria-label="Actualizar solicitudes"
                className="w-9 h-9 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:text-blue-700 hover:border-blue-300 transition-colors disabled:opacity-50 shrink-0 cursor-pointer"
              >
                <RotateCcw
                  className={`w-4 h-4 ${activeLoading ? 'animate-spin text-blue-600' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <select
                value={unifiedEstado}
                onChange={(e) => handleUnifiedEstadoChange(e.target.value)}
                aria-label="Filtrar por estado"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 focus:border-blue-600 outline-hidden"
              >
                {estadoOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <select
                value={tipoFiltro}
                onChange={(e) => handleTipoFiltroChange(e.target.value)}
                aria-label="Filtrar por tipo de solicitud"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs font-medium text-slate-700 focus:border-blue-600 outline-hidden"
              >
                <option value="">Todos los tipos de solicitud</option>
                {!hasSoporteDynamicForm && (
                  <option value={SOPORTE_TI_TIPO}>Soporte TI (Mesa de Ayuda)</option>
                )}
                {formulariosCatalog.formularios.map((f) => (
                  <option key={f.id} value={`form:${f.id}`}>
                    {f.nombre}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {showSolicitudesError && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start justify-between gap-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                <span>{solicitudesList.error}</span>
              </div>
              <button
                type="button"
                onClick={solicitudesList.refetch}
                className="px-2.5 py-1 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 shrink-0 cursor-pointer"
              >
                Reintentar
              </button>
            </div>
          )}

          {showSoporteError && (
            <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start justify-between gap-3">
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                <span>{soporteList.error}</span>
              </div>
              <button
                type="button"
                onClick={soporteList.refetch}
                className="px-2.5 py-1 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 shrink-0 cursor-pointer"
              >
                Reintentar
              </button>
            </div>
          )}

          {activeLoading && visibleItems.length === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-500">
              <div className="w-9 h-9 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
              <p className="text-xs font-medium">Cargando tus solicitudes...</p>
            </div>
          ) : visibleItems.length === 0 && !allSourcesErrored ? (
            <div className="text-center py-12 px-4 bg-white rounded-3xl border border-dashed border-slate-200 space-y-3">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <ClipboardList className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800">Sin solicitudes para mostrar</h2>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                  {unifiedEstado || unifiedSearch || tipoFiltro
                    ? 'No hay solicitudes que coincidan con los filtros seleccionados.'
                    : 'Aún no has radicado solicitudes ni tickets de Soporte TI desde el portal.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => seleccionarTab('nueva')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold hover:bg-blue-800 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Crear nueva solicitud</span>
              </button>
            </div>
          ) : visibleItems.length > 0 ? (
            <>
              <div className="flex items-center justify-between px-1">
                <p className="text-xs font-semibold text-slate-500">
                  Total: <span className="font-bold text-slate-900">{totalItems}</span>
                </p>
                <label className="flex items-center gap-1.5 text-[11px] text-slate-500">
                  <span>Mostrar</span>
                  <select
                    value={currentPerPage}
                    onChange={(e) => handlePerPageChange(Number(e.target.value))}
                    className="px-2 py-1 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700"
                  >
                    {OPCIONES_POR_PAGINA.filter((n) => n <= 50).map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="space-y-2.5">
                {visibleItems.map((entry) => {
                  if (entry.kind === 'solicitud') {
                    const item = entry.item
                    return (
                      <button
                        key={`sol-${item.id ?? item.radicado}`}
                        type="button"
                        onClick={() => void cargarDetalleSolicitud(item.id, item)}
                        className="w-full text-left bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 hover:border-blue-300 hover:shadow-sm transition-all space-y-2.5 cursor-pointer"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                              {item.radicado}
                            </span>
                            <SolicitudEstadoBadge estado={item.estado} label={item.estado_label} />
                            <SolicitudPrioridadBadge
                              prioridad={item.prioridad}
                              label={item.prioridad_label}
                            />
                          </div>
                          <span className="text-[11px] text-slate-400">
                            {formatDateTime(item.fecha_creacion || item.created_at)}
                          </span>
                        </div>

                        <div>
                          <h3 className="text-sm font-bold text-slate-900 leading-snug">
                            {item.asunto}
                          </h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {[item.formulario_nombre, item.area, item.sede_nombre || item.sede]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        </div>

                        {item.total_respuestas != null && item.total_respuestas > 0 && (
                          <div className="flex items-center gap-1 text-[11px] font-semibold text-blue-700">
                            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>
                              {item.total_respuestas}{' '}
                              {item.total_respuestas === 1 ? 'mensaje' : 'mensajes'} en seguimiento
                            </span>
                          </div>
                        )}
                      </button>
                    )
                  }

                  const ticket = entry.item
                  return (
                    <button
                      key={`ti-${ticket.uuid || ticket.codigo}`}
                      type="button"
                      onClick={() => void cargarDetalleTicket(ticket.uuid || ticket.codigo, ticket)}
                      className="w-full text-left bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 hover:border-blue-300 hover:shadow-sm transition-all space-y-2 cursor-pointer"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
                            {ticket.codigo}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold">
                            <Headset className="w-3 h-3" aria-hidden="true" />
                            Soporte TI
                          </span>
                          <SolicitudEstadoBadge estado={ticket.estado} />
                          <SolicitudPrioridadBadge prioridad={ticket.prioridad} />
                        </div>
                        <span className="text-[11px] text-slate-400">
                          {formatDateTime(ticket.fecha_creacion)}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-sm font-bold text-slate-900 leading-snug">
                          {ticket.motivo}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {['Mesa de Ayuda TI', ticket.sede ? `Sede: ${ticket.sede}` : null]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>

              {totalPages > 1 && (
                <PaginationBar
                  pagina={currentPage}
                  paginas={totalPages}
                  inicio={inicioListado}
                  fin={finListado}
                  total={totalItems}
                  puedeAnterior={currentPage > 1}
                  puedeSiguiente={currentPage < totalPages}
                  onAnterior={() => handlePageChange(currentPage - 1)}
                  onSiguiente={() => handlePageChange(currentPage + 1)}
                />
              )}
            </>
          ) : null}
        </div>
      )}

      {/* TAB 2: NUEVA SOLICITUD (FORMULARIOS + SOPORTE TI INTEGRADO) */}
      {tab === 'nueva' && (
        <div className="space-y-4 animate-fade-in-entry">
          {!selectedSlug && !creatingSoporteTi && (
            <>
              <div className="flex items-center justify-between">
                <p className="text-xs font-black uppercase tracking-wider text-slate-500">
                  Selecciona un tipo de solicitud
                </p>
                <button
                  type="button"
                  onClick={formulariosCatalog.refetch}
                  disabled={formulariosCatalog.loading}
                  aria-label="Actualizar formularios"
                  className="w-8 h-8 rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:text-blue-700 cursor-pointer disabled:opacity-50"
                >
                  <RotateCcw
                    className={`w-3.5 h-3.5 ${formulariosCatalog.loading ? 'animate-spin text-blue-600' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {formulariosCatalog.error && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                    <span>{formulariosCatalog.error}</span>
                  </div>
                  <button
                    type="button"
                    onClick={formulariosCatalog.refetch}
                    className="px-2.5 py-1 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 shrink-0 cursor-pointer"
                  >
                    Reintentar
                  </button>
                </div>
              )}

              {formulariosCatalog.loading ? (
                <div className="py-12 flex flex-col items-center justify-center gap-3 text-slate-500">
                  <div className="w-9 h-9 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
                  <p className="text-xs font-medium">Cargando tipos de solicitud...</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {formulariosCatalog.formularios.map((form) => (
                    <button
                      key={form.id}
                      type="button"
                      onClick={() => abrirFormulario(form)}
                      className="text-left bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 hover:border-blue-300 hover:shadow-sm transition-all flex items-start gap-3.5 cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center shrink-0">
                        <SolicitudIcon icono={form.icono} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                          {form.area}
                        </span>
                        <h2 className="text-sm font-bold text-slate-900 leading-snug">
                          {form.nombre}
                        </h2>
                        {form.descripcion && (
                          <p className="text-xs text-slate-500 line-clamp-2">{form.descripcion}</p>
                        )}
                      </div>
                    </button>
                  ))}

                  {!hasSoporteDynamicForm && (
                    <button
                      type="button"
                      onClick={abrirSoporteTi}
                      className="text-left bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 hover:border-blue-300 hover:shadow-sm transition-all flex items-start gap-3.5 cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 flex items-center justify-center shrink-0">
                        <Headset className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <span className="inline-block px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-bold">
                          Mesa de Ayuda
                        </span>
                        <h2 className="text-sm font-bold text-slate-900 leading-snug">
                          Soporte TI
                        </h2>

                      </div>
                    </button>
                  )}
                </div>
              )}
            </>
          )}

          {creatingSoporteTi && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={volverACatalogo}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-700 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Cambiar tipo de solicitud</span>
              </button>

              <DoctorSoporteCreator
                prefill={soportePrefill}
                onVolverCatalogo={volverACatalogo}
                onIrMisSolicitudes={() => {
                  volverACatalogo()
                  seleccionarTab('mis-solicitudes')
                }}
                onTicketCreated={() => {
                  soporteList.refetch()
                  toast.success('Ticket de Soporte TI registrado correctamente.')
                }}
              />
            </div>
          )}

          {selectedSlug && !creatingSoporteTi && (
            <div className="space-y-4">
              <button
                type="button"
                onClick={volverACatalogo}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-blue-700 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Cambiar tipo de solicitud</span>
              </button>

              {loadingForm && (
                <div className="bg-white rounded-2xl border border-slate-200/80 p-10 flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 animate-spin text-blue-600" aria-hidden="true" />
                  <p className="text-xs font-medium text-slate-500">Cargando formulario...</p>
                </div>
              )}

              {!loadingForm && formError && (
                <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => iniciarCargaFormulario(selectedSlug)}
                    className="px-2.5 py-1 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 shrink-0 cursor-pointer"
                  >
                    Reintentar
                  </button>
                </div>
              )}

              {!loadingForm && !formError && radicadoExito && formDetail && (
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 text-center space-y-4 animate-fade-in-entry">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-lg font-black text-slate-900">
                      Solicitud radicada: {radicadoExito.radicado}
                    </h2>
                    <p className="text-xs text-slate-600">
                      Registrada el {formatDateTime(radicadoExito.fecha_creacion)} en{' '}
                      <strong>{formDetail.formulario.nombre}</strong>.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
                    {radicadoExito.id && (
                      <button
                        type="button"
                        onClick={() => {
                          const createdId = radicadoExito.id!
                          volverACatalogo()
                          seleccionarTab('mis-solicitudes')
                          void cargarDetalleSolicitud(createdId, null)
                        }}
                        className="px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold hover:bg-blue-800 cursor-pointer"
                      >
                        Ver detalle
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        volverACatalogo()
                        seleccionarTab('mis-solicitudes')
                      }}
                      className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:border-blue-300 hover:text-blue-700 cursor-pointer"
                    >
                      Ir a Mis solicitudes
                    </button>
                    <button
                      type="button"
                      onClick={volverACatalogo}
                      className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200 cursor-pointer"
                    >
                      Radicar otra
                    </button>
                  </div>
                </div>
              )}

              {!loadingForm && !formError && !radicadoExito && formDetail && (
                <>
                  <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
                    <h2 className="text-base font-black text-slate-900">
                      {formDetail.formulario.nombre}
                    </h2>
                    {formDetail.formulario.descripcion && (
                      <p className="text-xs text-slate-600 mt-1">
                        {formDetail.formulario.descripcion}
                      </p>
                    )}
                  </div>

                  <DynamicFormRenderer
                    key={formDetail.formulario.slug}
                    formulario={formDetail.formulario}
                    sucursales={formDetail.catalogos.sucursales || []}
                    mode="doctor"
                    solicitantePrefill={formDetail.solicitante}
                    isSubmitting={submittingForm}
                    serverErrors={serverErrors}
                    onSubmit={handleSubmitNueva}
                  />
                </>
              )}
            </div>
          )}
        </div>
      )}

      {/* Modales de detalle */}
      <SolicitudDetalleModal
        open={detalleModalOpen}
        onClose={() => setDetalleModalOpen(false)}
        detalle={detalleData}
        fallbackItem={selectedSolicitudItem}
        loading={loadingDetalle}
        error={detalleError}
        onRetry={
          detalleSolicitudId ? () => void cargarDetalleSolicitud(detalleSolicitudId) : undefined
        }
        onReplySuccess={() => {
          if (detalleSolicitudId) void cargarDetalleSolicitud(detalleSolicitudId)
          solicitudesList.refetch()
        }}
      />

      <SoporteTicketDetalleModal
        open={ticketModalOpen}
        onClose={() => setTicketModalOpen(false)}
        detalle={ticketDetalle}
        fallbackTicket={selectedTicketItem}
        loading={loadingTicket}
        error={ticketError}
        onRetry={ticketUuid ? () => void cargarDetalleTicket(ticketUuid) : undefined}
      />
    </div>
  )
}
