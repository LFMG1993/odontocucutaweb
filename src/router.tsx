import { Navigate, useLocation, type RouteObject } from "react-router-dom"
import { MainLayout } from "@/components/landing/layout/MainLayout"
import { HomePage } from "@/pages/HomePage"
import { NosotrosPage } from "@/pages/NosotrosPage"
import { ServiciosPage } from "@/pages/ServiciosPage"
import { CitaPage } from "@/pages/CitaPage"
import { BlogPage } from "@/pages/BlogPage"
import { ContactoPage } from "@/pages/ContactoPage"
import { ServicioDetallePage } from "@/pages/ServicioDetallePage"
import { BlogDetallePage } from "@/pages/BlogDetallePage"
import { AfiliatePage } from "@/pages/AfiliatePage"
import { ConveniosPage } from "@/pages/ConveniosPage"
import { CuidadosPostoperatoriosPage } from "@/pages/CuidadosPostoperatoriosPage"
import { CuidadoBucodentalPage } from "@/pages/CuidadoBucodentalPage"
import { SeguridadPacientePage } from "@/pages/SeguridadPacientePage"
import { DerechosDeberesPage } from "@/pages/DerechosDeberesPage"
import { ProteccionDatosPage } from "@/pages/ProteccionDatosPage"
import { SolicitudPublicaPage } from "@/pages/SolicitudPublicaPage"
import { SolicitudesPublicasPage } from "@/pages/SolicitudesPublicasPage"
import { SoportePage } from "@/pages/SoportePage"
import { NotFoundPage } from "@/pages/NotFoundPage"
import LandingPage2 from "@/pages/Landing2"

// Portal Profesionales
import {
  DoctorErrorFallback,
  DoctorLayout,
  ProtectedDoctorRoute,
} from "@/components/profesionales"
import {
  DoctorLoginPage,
  DoctorForgotPasswordPage,
  DoctorHomePage,
  DoctorLiquidacionesPage,
  DoctorPagosPage,
  DoctorAcuerdosPage,
  DoctorArchivosPage,
  DoctorPerfilPage,
  DoctorSolicitudesPage,
} from "@/pages/profesionales"

// eslint-disable-next-line react-refresh/only-export-components
function LegacyRedirect({ to }: { to: string }) {
  const location = useLocation()
  const [pathname, rawHash] = to.split("#")
  const hash = rawHash ? `#${rawHash}` : location.hash
  return (
    <Navigate
      to={{ pathname, search: location.search, hash }}
      state={location.state}
      replace
    />
  )
}

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "landing2", element: <LandingPage2 /> },
      { path: "nosotros", element: <NosotrosPage /> },
      { path: "servicios", element: <ServiciosPage /> },
      { path: "servicios/:slug", element: <ServicioDetallePage /> },
      { path: "afiliate", element: <AfiliatePage /> },
      { path: "convenios", element: <ConveniosPage /> },
      { path: "formas-de-pago", element: <ConveniosPage /> },
      { path: "cuidados-postoperatorios", element: <CuidadosPostoperatoriosPage /> },
      { path: "cuidado-bucodental", element: <CuidadoBucodentalPage /> },
      { path: "seguridad-del-paciente", element: <SeguridadPacientePage /> },
      { path: "derechos-y-deberes", element: <DerechosDeberesPage /> },
      { path: "ley-proteccion-de-datos", element: <ProteccionDatosPage /> },
      { path: "cita", element: <CitaPage /> },
      { path: "blog", element: <BlogPage /> },
      { path: "blog/:slug", element: <BlogDetallePage /> },
      { path: "contacto", element: <ContactoPage /> },
      { path: "soporte", element: <SoportePage /> },
      { path: "solicitudes", element: <SolicitudesPublicasPage /> },
      { path: "solicitudes/:slug", element: <SolicitudPublicaPage /> },

      // Alias y redirecciones del sitio anterior (WordPress)
      { path: "quien-somos", element: <LegacyRedirect to="/nosotros" /> },
      { path: "mision-y-vision", element: <LegacyRedirect to="/nosotros#mision-vision" /> },
      { path: "objetivos-de-calidad", element: <LegacyRedirect to="/nosotros#calidad" /> },
      { path: "estados-financieros", element: <LegacyRedirect to="/nosotros#estados-financieros" /> },
      { path: "politica-de-privacidad", element: <LegacyRedirect to="/ley-proteccion-de-datos" /> },
      { path: "terminos-y-condiciones", element: <LegacyRedirect to="/derechos-y-deberes" /> },
      { path: "faq", element: <LegacyRedirect to="/#faq" /> },
      { path: "pide-tu-cita", element: <LegacyRedirect to="/cita" /> },
      { path: "sedes", element: <LegacyRedirect to="/contacto#sedes" /> },
      { path: "nuestras-sedes", element: <LegacyRedirect to="/contacto#sedes" /> },
      { path: "sugerencias", element: <LegacyRedirect to="/contacto#sugerencias" /> },
      { path: "derechos-y-deberes/derechos-2", element: <LegacyRedirect to="/derechos-y-deberes" /> },
      { path: "derechos-y-deberes/deberes", element: <LegacyRedirect to="/derechos-y-deberes" /> },

      // Especialidades en raíz (URLs heredadas de WordPress)
      { path: "odontologia-general", element: <LegacyRedirect to="/servicios/odontologia-general" /> },
      { path: "cirugia-maxilofacial", element: <LegacyRedirect to="/servicios/cirugia-maxilofacial" /> },
      { path: "ortodoncia-general", element: <LegacyRedirect to="/servicios/ortodoncia" /> },
      { path: "implantologia", element: <LegacyRedirect to="/servicios/implantologia" /> },
      { path: "odontopediatria", element: <LegacyRedirect to="/servicios/odontopediatria" /> },
      { path: "estomatologia", element: <LegacyRedirect to="/servicios/estomatologia" /> },
      { path: "periodoncia", element: <LegacyRedirect to="/servicios/periodoncia" /> },
      { path: "rehabilitacion-oral", element: <LegacyRedirect to="/servicios/rehabilitacion-oral" /> },
      { path: "endodoncia", element: <LegacyRedirect to="/servicios/endodoncia" /> },
      { path: "bichectomia", element: <LegacyRedirect to="/servicios/bichectomia" /> },
      { path: "odontologia-laser", element: <LegacyRedirect to="/servicios/odontologia-laser" /> },

      // Entradas del blog en raíz (URLs heredadas de WordPress)
      { path: "barniz-fluor-fluoruro", element: <LegacyRedirect to="/blog/barniz-fluor-fluoruro" /> },
      { path: "la-importancia-la-exodoncia-cordales", element: <LegacyRedirect to="/blog/importancia-exodoncia-cordales" /> },
      { path: "prevencion-infecciones-odontologia", element: <LegacyRedirect to="/blog/prevencion-infecciones-odontologia" /> },
      { path: "visite-al-odontologo", element: <LegacyRedirect to="/blog/visite-al-odontologo" /> },
      { path: "cuidado-bucal-ninos", element: <LegacyRedirect to="/blog/cuidado-bucal-ninos" /> },
    ],
  },

  // Acceso unificado
  {
    path: "/login",
    element: <DoctorLoginPage />,
    errorElement: <NotFoundPage />,
  },
  {
    path: "/recuperar-password",
    element: <DoctorForgotPasswordPage />,
    errorElement: <NotFoundPage />,
  },

  // Rutas legacy
  {
    path: "/profesionales/login",
    element: <LegacyRedirect to="/login" />,
  },
  {
    path: "/profesionales/recuperar-password",
    element: <LegacyRedirect to="/recuperar-password" />,
  },

  {
    path: "/profesionales",
    element: (
      <ProtectedDoctorRoute>
        <DoctorLayout />
      </ProtectedDoctorRoute>
    ),
    errorElement: <DoctorErrorFallback />,
    children: [
      { index: true, element: <DoctorHomePage /> },
      { path: "liquidaciones", element: <DoctorLiquidacionesPage /> },
      { path: "pagos", element: <DoctorPagosPage /> },
      { path: "acuerdos", element: <DoctorAcuerdosPage /> },
      { path: "archivos", element: <DoctorArchivosPage /> },
      { path: "solicitudes", element: <DoctorSolicitudesPage /> },
      { path: "perfil", element: <DoctorPerfilPage /> },
    ],
  },
]
