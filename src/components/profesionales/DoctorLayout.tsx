import React, { useEffect } from 'react'
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom'
import {
  Home,
  Wallet,
  Receipt,
  User,
  LogOut,
  Stethoscope,
  FolderOpen,
  ClipboardList,
} from 'lucide-react'
import { useDoctorAuth } from '@/hooks/profesionales/useDoctorAuth'
import { useConfirm, useToast } from '@/components/ui'
import { PwaInstallPrompt } from '@/components/shared'

export const DoctorLayout: React.FC = () => {
  const { user, profile, logout } = useDoctorAuth()
  const confirmar = useConfirm()
  const toast = useToast()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const handleLogout = async () => {
    const confirmado = await confirmar({
      title: 'Cerrar sesión',
      description: '¿Deseas cerrar sesión del Portal de Profesionales?',
      confirmLabel: 'Cerrar sesión',
      destructive: true,
      icon: <LogOut className="w-5 h-5" />,
    })
    if (!confirmado) return

    await logout()
    toast.success('Sesión cerrada correctamente.')
    navigate('/login')
  }

  const bottomNavItems = [
    {
      to: '/profesionales',
      label: 'Inicio',
      icon: Home,
      end: true,
    },
    {
      to: '/profesionales/liquidaciones',
      label: 'Liquidaciones',
      icon: Wallet,
      end: false,
    },
    {
      to: '/profesionales/pagos',
      label: 'Pagos',
      icon: Receipt,
      end: false,
    },
    {
      to: '/profesionales/archivos',
      label: 'Archivos',
      icon: FolderOpen,
      end: false,
    },
    {
      to: '/profesionales/perfil',
      label: 'Mi Perfil',
      icon: User,
      end: false,
    },
  ]

  const desktopNavItems = [
    bottomNavItems[0],
    bottomNavItems[1],
    bottomNavItems[2],
    {
      to: '/profesionales/solicitudes',
      label: 'Solicitudes',
      icon: ClipboardList,
      end: false,
    },
    bottomNavItems[3],
    bottomNavItems[4],
  ]

  const doctorName =
    user?.first_name ||
    user?.nombre_profesional ||
    (profile ? `${profile.nombre} ${profile.apellidos}` : 'Doctor(a)')

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased text-slate-900 pb-20 md:pb-6">
      {/* Top Mobile/Tablet Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200/80 px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-700 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
              <Stethoscope className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-black text-slate-900 text-sm tracking-tight">
                  OdontoSync
                </span>
                <span className="hidden sm:inline-flex text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                  Doctor
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate max-w-[165px] sm:max-w-xs font-medium">
                {doctorName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1 mr-1" aria-label="Navegación portal">
              {desktopNavItems.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 font-semibold'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
            </nav>

            <button
              type="button"
              onClick={handleLogout}
              title="Cerrar sesión"
              aria-label="Cerrar sesión"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors shrink-0"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-4 sm:py-6">
        <Outlet />
      </main>

      <PwaInstallPrompt variant="portal" />

      {/* Bottom Navigation Bar (Mobile First) */}
      <nav
        aria-label="Menú inferior"
        className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-2 py-1.5 md:hidden shadow-lg shadow-slate-900/5"
      >
        <div className="max-w-md mx-auto grid grid-cols-5 gap-1">
          {bottomNavItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center py-1.5 px-2 rounded-xl text-[11px] font-medium transition-all ${
                    isActive
                      ? 'text-blue-700 font-semibold scale-105'
                      : 'text-slate-500 hover:text-slate-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`w-6 h-6 flex items-center justify-center rounded-lg transition-colors ${
                        isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-500'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <span className="mt-0.5 tracking-tight">{item.label}</span>
                  </>
                )}
              </NavLink>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
