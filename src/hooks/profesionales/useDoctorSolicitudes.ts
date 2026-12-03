import { useCallback, useEffect, useRef, useState } from 'react'
import { solicitudesService } from '@/services/solicitudes'
import { getApiErrorMessage } from '@/utils/apiErrors'
import type {
  DoctorSoporteTicketItem,
  FormularioSolicitudResumen,
  SolicitudItem,
} from '@/types/solicitudes'

export function useDoctorFormulariosCatalog() {
  const [formularios, setFormularios] = useState<FormularioSolicitudResumen[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [recarga, setRecarga] = useState<number>(0)
  const peticionRef = useRef(0)

  useEffect(() => {
    const peticion = ++peticionRef.current
    const cargar = async () => {
      try {
        const list = await solicitudesService.getDoctorFormularios()
        if (peticion === peticionRef.current) {
          setFormularios(list)
          setError(null)
        }
      } catch (err: unknown) {
        if (peticion === peticionRef.current) {
          setError(getApiErrorMessage(err, 'No se pudieron cargar los formularios disponibles.'))
        }
      } finally {
        if (peticion === peticionRef.current) setLoading(false)
      }
    }
    void cargar()
  }, [recarga])

  const refetch = useCallback(() => {
    setLoading(true)
    setError(null)
    setRecarga((v) => v + 1)
  }, [])

  return { formularios, loading, error, refetch }
}

export function useDoctorSolicitudesList(initialPerPage = 50) {
  const [items, setItems] = useState<SolicitudItem[]>([])
  const [total, setTotal] = useState<number>(0)
  const [page, setPageState] = useState<number>(1)
  const [perPage, setPerPageState] = useState<number>(initialPerPage)
  const [estado, setEstadoState] = useState<string>('')
  const [formularioId, setFormularioIdState] = useState<number | ''>('')
  const [search, setSearchState] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [recarga, setRecarga] = useState<number>(0)
  const peticionRef = useRef(0)

  useEffect(() => {
    const peticion = ++peticionRef.current
    const cargar = async () => {
      try {
        const res = await solicitudesService.getDoctorSolicitudes({
          page,
          per_page: perPage,
          estado: estado || undefined,
          formulario_id: formularioId || undefined,
          search: search.trim() || undefined,
        })
        if (peticion === peticionRef.current) {
          setItems(res.items || [])
          setTotal(res.total || 0)
          setError(null)
        }
      } catch (err: unknown) {
        if (peticion === peticionRef.current) {
          setError(getApiErrorMessage(err, 'No se pudieron cargar tus solicitudes.'))
        }
      } finally {
        if (peticion === peticionRef.current) setLoading(false)
      }
    }
    void cargar()
  }, [page, perPage, estado, formularioId, search, recarga])

  const setPage = useCallback((nextPage: number) => {
    setLoading(true)
    setError(null)
    setPageState(Math.max(1, nextPage))
  }, [])

  const setPerPage = useCallback((nextPerPage: number) => {
    setLoading(true)
    setError(null)
    setPerPageState(nextPerPage)
    setPageState(1)
  }, [])

  const setEstado = useCallback((nextEstado: string) => {
    setLoading(true)
    setError(null)
    setEstadoState(nextEstado)
    setPageState(1)
  }, [])

  const setFormularioId = useCallback((nextId: number | '') => {
    setLoading(true)
    setError(null)
    setFormularioIdState(nextId)
    setPageState(1)
  }, [])

  const setSearch = useCallback((nextSearch: string) => {
    setLoading(true)
    setError(null)
    setSearchState(nextSearch)
    setPageState(1)
  }, [])

  const refetch = useCallback(() => {
    setLoading(true)
    setError(null)
    setRecarga((v) => v + 1)
  }, [])

  return {
    items,
    total,
    page,
    perPage,
    estado,
    formularioId,
    search,
    loading,
    error,
    setPage,
    setPerPage,
    setEstado,
    setFormularioId,
    setSearch,
    refetch,
  }
}

export function useDoctorSoporteTickets(initialPerPage = 50) {
  const [items, setItems] = useState<DoctorSoporteTicketItem[]>([])
  const [total, setTotal] = useState<number>(0)
  const [page, setPageState] = useState<number>(1)
  const [perPage, setPerPageState] = useState<number>(initialPerPage)
  const [estado, setEstadoState] = useState<string>('')
  const [search, setSearchState] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [recarga, setRecarga] = useState<number>(0)
  const peticionRef = useRef(0)

  useEffect(() => {
    const peticion = ++peticionRef.current
    const cargar = async () => {
      try {
        const res = await solicitudesService.getDoctorSoporteTickets({
          page,
          per_page: perPage,
          estado: estado || undefined,
          search: search.trim() || undefined,
        })
        if (peticion === peticionRef.current) {
          setItems(res.items || [])
          setTotal(res.total || 0)
          setError(null)
        }
      } catch (err: unknown) {
        if (peticion === peticionRef.current) {
          setError(getApiErrorMessage(err, 'No se pudieron cargar los tickets de Soporte TI.'))
        }
      } finally {
        if (peticion === peticionRef.current) setLoading(false)
      }
    }
    void cargar()
  }, [page, perPage, estado, search, recarga])

  const setPage = useCallback((nextPage: number) => {
    setLoading(true)
    setError(null)
    setPageState(Math.max(1, nextPage))
  }, [])

  const setPerPage = useCallback((nextPerPage: number) => {
    setLoading(true)
    setError(null)
    setPerPageState(nextPerPage)
    setPageState(1)
  }, [])

  const setEstado = useCallback((nextEstado: string) => {
    setLoading(true)
    setError(null)
    setEstadoState(nextEstado)
    setPageState(1)
  }, [])

  const setSearch = useCallback((nextSearch: string) => {
    setLoading(true)
    setError(null)
    setSearchState(nextSearch)
    setPageState(1)
  }, [])

  const refetch = useCallback(() => {
    setLoading(true)
    setError(null)
    setRecarga((v) => v + 1)
  }, [])

  return {
    items,
    total,
    page,
    perPage,
    estado,
    search,
    loading,
    error,
    setPage,
    setPerPage,
    setEstado,
    setSearch,
    refetch,
  }
}
