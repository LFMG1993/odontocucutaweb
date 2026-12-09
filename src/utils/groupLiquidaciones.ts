import type { ProcedimientoLiquidado } from '@/types/profesionales'

export interface GrupoProcedimientoClinico {
  procedimiento: ProcedimientoLiquidado
  deducciones: ProcedimientoLiquidado[]
}

export interface LiquidacionesAgrupadas {
  gruposPrincipales: GrupoProcedimientoClinico[]
  deduccionesDePeriodosAnteriores: ProcedimientoLiquidado[]
  yaLiquidadosAnteriormente: ProcedimientoLiquidado[]
}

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
    procedimiento.estado_liquidacion?.codigo === 'DEDUCCION_LABORATORIO' ||
    Number(procedimiento.pago_profesional) < 0
  )
}

/**
 * Devuelve el código CUPS o referencia visual preservando ceros iniciales
 * (ej. "0560056").
 */
export function getCodigoCupsVisual(procedimiento: ProcedimientoLiquidado): string {
  return (procedimiento.codigo_cups_visual || procedimiento.codigo_cups || '').trim()
}

/**
 * Reagrupa en memoria la lista devuelta por el backend manteniendo intacto
 * el orden original dentro de cada bloque (no reordena por fecha).
 */
export function agruparLiquidaciones(items: ProcedimientoLiquidado[]): LiquidacionesAgrupadas {
  const deduccionesPorClinico = new Map<number, ProcedimientoLiquidado[]>()
  const deduccionesDePeriodosAnteriores: ProcedimientoLiquidado[] = []
  const yaLiquidadosAnteriormente: ProcedimientoLiquidado[] = []
  const clinicos: ProcedimientoLiquidado[] = []
  const idsClinicos = new Set<number>()

  for (const item of items) {
    if (esYaLiquidadoAnteriormente(item)) {
      yaLiquidadosAnteriormente.push(item)
      continue
    }

    if (esDeduccionLaboratorio(item)) {
      const asoc = item.procedimiento_asociado
      if (asoc?.en_este_periodo && asoc.id_detalle_clinico_dl > 0) {
        const list = deduccionesPorClinico.get(asoc.id_detalle_clinico_dl) ?? []
        list.push(item)
        deduccionesPorClinico.set(asoc.id_detalle_clinico_dl, list)
      } else {
        deduccionesDePeriodosAnteriores.push(item)
      }
      continue
    }

    clinicos.push(item)
    idsClinicos.add(item.id_detalle_dl)
  }

  // Fallback defensivo: si alguna deducción marcada en_este_periodo no encontró
  // su procedimiento clínico padre en el arreglo, evitar que se pierda.
  for (const [clinicoId, lista] of deduccionesPorClinico.entries()) {
    if (!idsClinicos.has(clinicoId)) {
      deduccionesDePeriodosAnteriores.push(...lista)
    }
  }

  const gruposPrincipales = clinicos.map((procedimiento) => ({
    procedimiento,
    deducciones: deduccionesPorClinico.get(procedimiento.id_detalle_dl) ?? [],
  }))

  return {
    gruposPrincipales,
    deduccionesDePeriodosAnteriores,
    yaLiquidadosAnteriormente,
  }
}
