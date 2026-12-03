import { useCallback, useEffect, useRef, useState, type FC } from 'react'
import { RefreshCw, Sparkles } from 'lucide-react'
import { Modal } from '@/components/ui'
import { Button } from './Button'

const CHECK_INTERVAL_MS = 5 * 60 * 1000
const CHECK_THROTTLE_MS = 30 * 1000
const SKIP_WAITING_TIMEOUT_MS = 1500
const REVALIDATE_TIMEOUT_MS = 1200

async function clearAllCaches(): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return
  try {
    const keys = await window.caches.keys()
    await Promise.all(keys.map((key) => window.caches.delete(key)))
  } catch {
    // Ignorar errores de Cache Storage en navegadores restringidos
  }
}

async function unregisterAllServiceWorkers(): Promise<void> {
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return
  try {
    const registrations = await navigator.serviceWorker.getRegistrations()
    await Promise.all(registrations.map((reg) => reg.unregister()))
  } catch {
    // Ignorar errores al desregistrar workers
  }
}

async function revalidateDocumentCache(): Promise<void> {
  if (typeof window === 'undefined') return
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), REVALIDATE_TIMEOUT_MS)
  try {
    await fetch(window.location.href, {
      cache: 'reload',
      credentials: 'same-origin',
      signal: controller.signal,
    })
  } catch {
    // Ignorar si hay red lenta o sin conexión
  } finally {
    window.clearTimeout(timeoutId)
  }
}

export const PwaUpdatePrompt: FC = () => {
  const registrationRef = useRef<ServiceWorkerRegistration | null>(null)
  const lastCheckRef = useRef<number>(0)
  const updatingRef = useRef<boolean>(false)
  const reloadedRef = useRef<boolean>(false)
  const chunkErrorRef = useRef<boolean>(false)

  const [updateAvailable, setUpdateAvailable] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)

  const performHardRefresh = useCallback(async () => {
    if (updatingRef.current || reloadedRef.current) return
    updatingRef.current = true
    setIsUpdating(true)

    const finalizeReload = async (stuckFallback: boolean) => {
      if (reloadedRef.current) return
      reloadedRef.current = true

      if (stuckFallback || chunkErrorRef.current) {
        await clearAllCaches()
        if (stuckFallback) {
          await unregisterAllServiceWorkers()
        }
      }

      await revalidateDocumentCache()
      window.location.reload()
    }

    const registration = registrationRef.current
    const waitingWorker = registration?.waiting

    if (waitingWorker && 'serviceWorker' in navigator) {
      let resolved = false

      const onControllerChange = () => {
        if (resolved) return
        resolved = true
        navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange)
        void finalizeReload(false)
      }

      navigator.serviceWorker.addEventListener('controllerchange', onControllerChange)

      window.setTimeout(() => {
        if (resolved) return
        resolved = true
        navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange)
        void finalizeReload(true)
      }, SKIP_WAITING_TIMEOUT_MS)

      try {
        waitingWorker.postMessage({ type: 'SKIP_WAITING' })
      } catch {
        if (!resolved) {
          resolved = true
          navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange)
          await finalizeReload(true)
        }
      }
      return
    }

    await finalizeReload(true)
  }, [])

  const checkForUpdate = useCallback(async (bypassThrottle = false) => {
    const registration = registrationRef.current
    if (!registration || registration.installing) return
    if (typeof navigator !== 'undefined' && !navigator.onLine) return

    const now = Date.now()
    if (!bypassThrottle && now - lastCheckRef.current < CHECK_THROTTLE_MS) return
    lastCheckRef.current = now

    try {
      const resp = await fetch('/sw.js', {
        cache: 'no-store',
        headers: {
          cache: 'no-store',
          'cache-control': 'no-cache',
        },
      })
      if (resp.status !== 200) return
      await registration.update()
      if (registration.waiting && navigator.serviceWorker.controller) {
        setUpdateAvailable(true)
      }
    } catch {
      // Silencia fallos puntuales de red al comprobar actualizaciones
    }
  }, [])

  useEffect(() => {
    const handlePreloadError = (event: Event) => {
      event.preventDefault()
      chunkErrorRef.current = true
      setUpdateAvailable(true)
    }

    window.addEventListener('vite:preloadError', handlePreloadError)

    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) {
      return () => {
        window.removeEventListener('vite:preloadError', handlePreloadError)
      }
    }

    let cancelled = false
    let activeRegistration: ServiceWorkerRegistration | null = null
    let hadController = Boolean(navigator.serviceWorker.controller)

    const markUpdateReady = () => {
      if (cancelled || updatingRef.current) return
      setUpdateAvailable(true)
    }

    const trackInstalling = (worker: ServiceWorker | null) => {
      if (!worker) return
      worker.addEventListener('statechange', () => {
        if (worker.state === 'installed' && navigator.serviceWorker.controller) {
          markUpdateReady()
        }
      })
    }

    const handleUpdateFound = () => {
      trackInstalling(activeRegistration?.installing ?? null)
    }

    const handleControllerChange = () => {
      // Ignorar el primer claim cuando no había controlador previo (instalación inicial o tras desregistrar)
      if (!hadController) {
        hadController = true
        return
      }
      if (updatingRef.current || reloadedRef.current) return
      markUpdateReady()
    }

    navigator.serviceWorker.addEventListener('controllerchange', handleControllerChange)

    navigator.serviceWorker
      .register('/sw.js', { scope: '/', updateViaCache: 'none' })
      .then((registration) => {
        if (cancelled) return
        activeRegistration = registration
        registrationRef.current = registration

        if (registration.waiting && navigator.serviceWorker.controller) {
          markUpdateReady()
        } else if (registration.installing) {
          trackInstalling(registration.installing)
        }

        registration.addEventListener('updatefound', handleUpdateFound)
        void checkForUpdate(true)
      })
      .catch((err) => {
        console.error('Error al registrar el Service Worker:', err)
      })

    const intervalId = window.setInterval(() => {
      void checkForUpdate()
    }, CHECK_INTERVAL_MS)

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void checkForUpdate()
      }
    }

    const handleFocusOrPageShow = () => {
      void checkForUpdate()
    }

    const handleOnline = () => {
      void checkForUpdate()
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('focus', handleFocusOrPageShow)
    window.addEventListener('pageshow', handleFocusOrPageShow)
    window.addEventListener('online', handleOnline)

    return () => {
      cancelled = true
      window.clearInterval(intervalId)
      window.removeEventListener('vite:preloadError', handlePreloadError)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('focus', handleFocusOrPageShow)
      window.removeEventListener('pageshow', handleFocusOrPageShow)
      window.removeEventListener('online', handleOnline)
      navigator.serviceWorker.removeEventListener('controllerchange', handleControllerChange)
      activeRegistration?.removeEventListener('updatefound', handleUpdateFound)
    }
  }, [checkForUpdate])

  return (
    <Modal
      open={updateAvailable}
      onClose={() => {}}
      centered
      closeOnBackdrop={false}
      closeOnEscape={false}
      hideCloseButton
      title="Nueva versión disponible"
      description="Hay una actualización obligatoria de Odontocúcuta lista para cargar."
      icon={<RefreshCw className={`w-5 h-5 ${isUpdating ? 'animate-spin' : ''}`} aria-hidden="true" />}
      size="sm"
      footer={
        <Button
          type="button"
          variant="primary"
          size="md"
          isLoading={isUpdating}
          onClick={() => void performHardRefresh()}
          className="w-full rounded-xl text-xs bg-[#1D358E] hover:bg-[#15276b] text-white font-bold"
        >
          {isUpdating ? 'Actualizando aplicación...' : 'Actualizar ahora'}
        </Button>
      }
    >
      <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 leading-relaxed flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-[#1D358E] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          Presiona <strong>Actualizar ahora</strong> para limpiar la caché anterior y cargar la
          versión más reciente de la plataforma.
        </p>
      </div>
    </Modal>
  )
}
