import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { doctorService } from '@/services/profesionales/doctorService'
import {
  agruparLiquidaciones,
  esDeduccionLaboratorio,
  esYaLiquidadoAnteriormente,
  type GrupoProcedimientoClinico,
} from '@/utils/groupLiquidaciones'
import type {
  LiquidacionResponse,
  LiquidacionFiltros,
  ProcedimientoLiquidado,
} from '@/types/profesionales'

export { esYaLiquidadoAnteriormente, esDeduccionLaboratorio }

export type TipoRegistroLiquidacion = 'todos' | 'clinicos' | 'laboratorios' | 'anteriores'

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

function matchesSearchTerm(proc: ProcedimientoLiquidado, term: string): boolean {
  if (!term) return true
  const inFields =
    (proc.paciente_nombre || '').toLowerCase().includes(term) ||
    (proc.paciente_documento || '').toLowerCase().includes(term) ||
    (proc.nombre_prestacion || '').toLowerCase().includes(term) ||
    (proc.codigo_cups_visual || '').toLowerCase().includes(term) ||
    (proc.codigo_cups || '').toLowerCase().includes(term) ||
    (proc.folio_boleta || '').toLowerCase().includes(term) ||
    (proc.boletas_asociadas || '').toLowerCase().includes(term) ||
    (proc.nombre_tratamiento || '').toLowerCase().includes(term) ||
    (proc.sede_origen || '').toLowerCase().includes(term) ||
    (proc.procedimiento_asociado_texto || '').toLowerCase().includes(term) ||
    (proc.laboratorio_detalle?.laboratorio || '').toLowerCase().includes(term) ||
    (proc.estado_liquidacion?.etiqueta || '').toLowerCase().includes(term)

  if (inFields) return true

  const labItems = proc.laboratorios_asociados?.items
  if (labItems && labItems.length > 0) {
    return labItems.some(
      (item) =>
        (item.nombre_lab || '').toLowerCase().includes(term) ||
        (item.codigo_lab || '').toLowerCase().includes(term) ||
        (item.laboratorio || '').toLowerCase().includes(term)
    )
  }

  return false
}

function matchesSede(proc: ProcedimientoLiquidado, selectedSede: string): boolean {
  if (selectedSede === 'todas') return true
  return proc.sede === selectedSede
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

  // Reagrupar manteniendo el orden original del backend (sin reordenar por fecha)
  const agrupadas = useMemo(
    () => agruparLiquidaciones(data?.procedimientos ?? []),
    [data]
  )

  const normalizedTerm = searchTerm.trim().toLowerCase()

  // Grupos clínicos filtrados por sede y búsqueda (si coincide el padre o cualquiera de sus deducciones)
  const gruposFiltrados = useMemo<GrupoProcedimientoClinico[]>(() => {
    return agrupadas.gruposPrincipales.filter((grupo) => {
      const sedeOk =
        matchesSede(grupo.procedimiento, selectedSede) ||
        grupo.deducciones.some((ded) => matchesSede(ded, selectedSede))
      if (!sedeOk) return false

      if (!normalizedTerm) return true
      return (
        matchesSearchTerm(grupo.procedimiento, normalizedTerm) ||
        grupo.deducciones.some((ded) => matchesSearchTerm(ded, normalizedTerm))
      )
    })
  }, [agrupadas.gruposPrincipales, selectedSede, normalizedTerm])

  const deduccionesAnterioresFiltradas = useMemo<ProcedimientoLiquidado[]>(() => {
    return agrupadas.deduccionesDePeriodosAnteriores.filter(
      (proc) => matchesSede(proc, selectedSede) && matchesSearchTerm(proc, normalizedTerm)
    )
  }, [agrupadas.deduccionesDePeriodosAnteriores, selectedSede, normalizedTerm])

  const yaLiquidadosFiltrados = useMemo<ProcedimientoLiquidado[]>(() => {
    return agrupadas.yaLiquidadosAnteriormente.filter(
      (proc) => matchesSede(proc, selectedSede) && matchesSearchTerm(proc, normalizedTerm)
    )
  }, [agrupadas.yaLiquidadosAnteriormente, selectedSede, normalizedTerm])

  // Todas las deducciones de laboratorio que pasan sede y búsqueda (en orden del backend)
  const todasDeduccionesFiltradas = useMemo<ProcedimientoLiquidado[]>(() => {
    const lista = data?.procedimientos ?? []
    return lista.filter(
      (proc) =>
        esDeduccionLaboratorio(proc) &&
        matchesSede(proc, selectedSede) &&
        matchesSearchTerm(proc, normalizedTerm)
    )
  }, [data, selectedSede, normalizedTerm])

  // Conteos disponibles por tipo según sede y búsqueda actual
  const conteosPorTipo = useMemo(() => {
    return {
      todos: gruposFiltrados.length + deduccionesAnterioresFiltradas.length,
      clinicos: gruposFiltrados.length,
      laboratorios: todasDeduccionesFiltradas.length,
      anteriores: yaLiquidadosFiltrados.length,
    }
  }, [
    gruposFiltrados.length,
    deduccionesAnterioresFiltradas.length,
    todasDeduccionesFiltradas.length,
    yaLiquidadosFiltrados.length,
  ])

  // Lista plana filtrada para exportación y cálculo consistente de totales (sin doble conteo)
  const filteredProcedimientos = useMemo<ProcedimientoLiquidado[]>(() => {
    if (tipoRegistro === 'anteriores') return yaLiquidadosFiltrados
    if (tipoRegistro === 'laboratorios') return todasDeduccionesFiltradas
    if (tipoRegistro === 'clinicos') return gruposFiltrados.map((g) => g.procedimiento)

    return [
      ...gruposFiltrados.flatMap((g) => [g.procedimiento, ...g.deducciones]),
      ...deduccionesAnterioresFiltradas,
      ...yaLiquidadosFiltrados,
    ]
  }, [
    tipoRegistro,
    gruposFiltrados,
    deduccionesAnterioresFiltradas,
    todasDeduccionesFiltradas,
    yaLiquidadosFiltrados,
  ])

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
    gruposFiltrados,
    deduccionesAnterioresFiltradas,
    yaLiquidadosFiltrados,
    todasDeduccionesFiltradas,
    filteredProcedimientos,
    sedesDisponibles,
    totalActivosPeriodo,
    totalYaLiquidadosPeriodo,
    ...metricasFiltradas,
  }
}
