import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"
import { Header } from "@/components/landing/layout/Header"
import { Footer } from "@/components/landing/layout/Footer"
import { WhatsAppChatButton } from "@/components/shared"

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = hash.slice(1)
      const scrollToTarget = () => {
        const el = document.getElementById(targetId)
        if (!el) return false
        el.scrollIntoView({ behavior: "smooth" })
        return true
      }

      if (scrollToTarget()) return

      const timer = window.setTimeout(scrollToTarget, 60)
      return () => window.clearTimeout(timer)
    }

    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Header />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppChatButton />
    </div>
  )
}
