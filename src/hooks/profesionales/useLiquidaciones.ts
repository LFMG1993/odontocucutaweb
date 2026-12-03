import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { doctorService } from '@/services/profesionales/doctorService'
import type {
  LiquidacionResponse,
  LiquidacionFiltros,
  ProcedimientoLiquidado,
} from '@/types/profesionales'

export type TipoRegistroLiquidacion = 'todos' | 'clinicos' | 'laboratorios' | 'anteriores'

export function esYaLiquidadoAnteriormente(procedimiento: ProcedimientoLiquidado): boolean {
  return (
    Boolean(procedimiento.ya_liquidado_anteriormente) ||
    procedimiento.estado_liquidacion?.codigo === 'YA_LIQUIDADO_ANTERIORMENTE'
  )
}

export function esDeduccionLaboratorio(procedimiento: ProcedimientoLiquidado): boolean {
  if (esYaLiquidadoAnteriormente(procedimiento)) return false
  return (
    Boolean(procedimiento.es_deduccion_laboratorio) ||
    Number(procedimiento.pago_profesional) < 0
  )
}

// Utilidad para obtener el primer y último día del mes en formato YYYY-MM-DD
export function getDefaultPeriodo(): { desde: string; hasta: string } {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const lastDay = new Date(year, now.getMonth() + 1, 0).getDate()
  return {
    desde: `${year}-${month}-01`,
    hasta: `${year}-${month}-${String(lastDay).padStart(2, '0')}`,
  }
}

export function useLiquidaciones(initialFiltros?: LiquidacionFiltros) {
  const defaultPeriodo = useMemo(() => getDefaultPeriodo(), [])

  const [filtros, setFiltros] = useState<LiquidacionFiltros>({
    desde: initialFiltros?.desde || defaultPeriodo.desde,
    hasta: initialFiltros?.hasta || defaultPeriodo.hasta,
  })

  const [data, setData] = useState<LiquidacionResponse | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Filtros locales en memoria (mobile-friendly)
  const [searchTerm, setSearchTerm] = useState<string>('')
  const [selectedSede, setSelectedSede] = useState<string>('todas')
  const [tipoRegistro, setTipoRegistro] = useState<TipoRegistroLiquidacion>('todos')

  const peticionRef = useRef(0)

  const fetchLiquidaciones = useCallback(async () => {
    const peticion = ++peticionRef.current
    setLoading(true)
    setError(null)
    try {
      const response = await doctorService.getLiquidaciones(filtros)
      if (peticion === peticionRef.current) {
        setData(response)
      }
    } catch (err: unknown) {
      if (peticion === peticionRef.current) {
        console.error('Error cargando liquidaciones:', err)
        const msg = err instanceof Error ? err.message : 'Error al obtener la liquidación del periodo'
        setError(msg)
      }
    } finally {
      if (peticion === peticionRef.current) {
        setLoading(false)
      }
    }
  }, [filtros])

  useEffect(() => {
    const peticion = ++peticionRef.current
    const load = async () => {
      try {
        const response = await doctorService.getLiquidaciones(filtros)
        if (peticion === peticionRef.current) {
          setData(response)
          setError(null)
        }
      } catch (err: unknown) {
        if (peticion === peticionRef.current) {
          const msg = err instanceof Error ? err.message : 'Error al obtener la liquidación'
          setError(msg)
        }
      } finally {
        if (peticion === peticionRef.current) {
          setLoading(false)
        }
      }
    }
    void load()
  }, [filtros])

  // Filtrado por sede y búsqueda (antes del filtro por tipo, para mostrar conteos reales en los chips)
  const procedsSedeYBusqueda = useMemo<ProcedimientoLiquidado[]>(() => {
    const lista = data?.procedimientos
    if (!lista) return []

    const term = searchTerm.trim().toLowerCase()

    return lista.filter((proc) => {
      if (selectedSede !== 'todas' && proc.sede !== selectedSede) {
        return false
      }

      if (!term) return true
      return (
        (proc.paciente_nombre || '').toLowerCase().includes(term) ||
        (proc.paciente_documento || '').toLowerCase().includes(term) ||
        (proc.nombre_prestacion || '').toLowerCase().includes(term) ||
        (proc.codigo_cups || '').toLowerCase().includes(term) ||
        (proc.folio_boleta || '').toLowerCase().includes(term) ||
        (proc.nombre_tratamiento || '').toLowerCase().includes(term) ||
        (proc.estado_liquidacion?.etiqueta || '').toLowerCase().includes(term)
      )
    })
  }, [data, selectedSede, searchTerm])

  // Conteos disponibles por tipo según sede y búsqueda actual
  const conteosPorTipo = useMemo(() => {
    let clinicos = 0
    let laboratorios = 0
    let anteriores = 0
    for (const proc of procedsSedeYBusqueda) {
      if (esYaLiquidadoAnteriormente(proc)) {
        anteriores += 1
      } else if (esDeduccionLaboratorio(proc)) {
        laboratorios += 1
      } else {
        clinicos += 1
      }
    }
    return {
      todos: procedsSedeYBusqueda.length,
      clinicos,
      laboratorios,
      anteriores,
    }
  }, [procedsSedeYBusqueda])

  // Filtrado reactivo final (sede + búsqueda + tipoRegistro)
  const filteredProcedimientos = useMemo<ProcedimientoLiquidado[]>(() => {
    if (tipoRegistro === 'todos') return procedsSedeYBusqueda

    return procedsSedeYBusqueda.filter((proc) => {
      if (tipoRegistro === 'anteriores') return esYaLiquidadoAnteriormente(proc)
      if (tipoRegistro === 'laboratorios') return esDeduccionLaboratorio(proc)
      return !esYaLiquidadoAnteriormente(proc) && !esDeduccionLaboratorio(proc)
    })
  }, [procedsSedeYBusqueda, tipoRegistro])

  // Métricas calculadas sobre filteredProcedimientos separando clínicos, laboratorios e informativos
  const metricasFiltradas = useMemo(() => {
    let cantidadClinicos = 0
    let cantidadLaboratorios = 0
    let cantidadAnteriores = 0
    let totalBrutoFiltrado = 0
    let totalDeduccionesLabFiltrado = 0
    let totalNetoFiltrado = 0

    for (const proc of filteredProcedimientos) {
      const pago = Number(proc.pago_profesional) || 0
      totalNetoFiltrado += pago

      if (esYaLiquidadoAnteriormente(proc)) {
        cantidadAnteriores += 1
      } else if (esDeduccionLaboratorio(proc)) {
        cantidadLaboratorios += 1
        totalDeduccionesLabFiltrado += Math.abs(pago)
      } else {
        cantidadClinicos += 1
        totalBrutoFiltrado += pago
      }
    }

    return {
      cantidadClinicos,
      cantidadLaboratorios,
      cantidadAnteriores,
      totalBrutoFiltrado,
      totalDeduccionesLabFiltrado,
      totalNetoFiltrado,
    }
  }, [filteredProcedimientos])

  // Conteos totales del periodo (excluyendo informativos ya liquidados en meses anteriores)
  const { totalActivosPeriodo, totalYaLiquidadosPeriodo } = useMemo(() => {
    if (!data) {
      return { totalActivosPeriodo: 0, totalYaLiquidadosPeriodo: 0 }
    }
    const lista = data.procedimientos ?? []
    let activos = 0
    let yaLiquidadosEnLista = 0
    for (const proc of lista) {
      if (esYaLiquidadoAnteriormente(proc)) {
        yaLiquidadosEnLista += 1
      } else {
        activos += 1
      }
    }
    return {
      totalActivosPeriodo: lista.length > 0 ? activos : data.resumen.total_procedimientos,
      totalYaLiquidadosPeriodo:
        data.resumen.total_ya_liquidados_periodo_anterior ?? yaLiquidadosEnLista,
    }
  }, [data])

  // Lista de sedes únicas para el filtro
  const sedesDisponibles = useMemo<string[]>(() => {
    const lista = data?.procedimientos
    if (!lista) return []
    const set = new Set<string>()
    lista.forEach((p) => {
      if (p.sede) set.add(p.sede)
    })
    return Array.from(set)
  }, [data])

  return {
    data,
    loading,
    error,
    filtros,
    setFiltros,
    refetch: fetchLiquidaciones,
    searchTerm,
    setSearchTerm,
    selectedSede,
    setSelectedSede,
    tipoRegistro,
    setTipoRegistro,
    conteosPorTipo,
    filteredProcedimientos,
    sedesDisponibles,
    totalActivosPeriodo,
    totalYaLiquidadosPeriodo,
    ...metricasFiltradas,
  }
}
