import React, { useEffect } from 'react'
import { Link, isRouteErrorResponse, useRouteError } from 'react-router-dom'
import { AlertTriangle, Home, RotateCcw } from 'lucide-react'

export const DoctorErrorFallback: React.FC = () => {
  const error = useRouteError()

  useEffect(() => {
    console.error('Error en Portal de Profesionales:', error)
  }, [error])

  const isNotFound = isRouteErrorResponse(error) && error.status === 404

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 text-center space-y-4">
        <div className="w-12 h-12 mx-auto rounded-2xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center">
          <AlertTriangle className="w-6 h-6" aria-hidden="true" />
        </div>

        <div className="space-y-1.5">
          <h1 className="text-lg font-black text-slate-900">
            {isNotFound
              ? 'Sección no encontrada en el portal'
              : 'Ocurrió un error al mostrar esta vista'}
          </h1>
          <p className="text-xs text-slate-600 leading-relaxed">
            {isNotFound
              ? 'La ruta solicitada no existe dentro del Portal de Profesionales.'
              : 'Tu sesión sigue protegida. Puedes reintentar o volver al inicio del portal sin perder tu acceso.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reintentar</span>
          </button>

          <Link
            to="/profesionales"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:text-blue-700 text-slate-700 text-xs font-bold transition-colors"
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ir al inicio del portal</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
