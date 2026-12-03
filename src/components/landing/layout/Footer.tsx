import { Link, useLocation } from "react-router-dom"
import { MapPin, Phone, Mail, ChevronUp } from "lucide-react"
import { cn } from "@/utils/cn"
import { servicios } from "@/data/siteData"
import { sedesConfig, siteConfig } from "@/data/siteConfig"
import { telLink, waLink } from "@/utils/contact"

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
  </svg>
)

const footerLinks = {
  nosotros: [
    { label: "Quiénes Somos", href: "/nosotros" },
    { label: "Misión y Visión", href: "/nosotros#mision-vision" },
    { label: "Objetivos de Calidad", href: "/nosotros#calidad" },
    { label: "Historia desde 1992", href: "/nosotros#historia" },
    { label: "Estados Financieros", href: "/nosotros#estados-financieros" },
  ],
  pacientes: [
    { label: "Afíliate", href: "/afiliate" },
    { label: "Convenios Empresariales", href: "/convenios" },
    { label: "Formas de Pago", href: "/formas-de-pago" },
    { label: "Cuidados Postoperatorios", href: "/cuidados-postoperatorios" },
    { label: "Cuidado Bucodental", href: "/cuidado-bucodental" },
    { label: "Seguridad del Paciente", href: "/seguridad-del-paciente" },
  ],
  contacto: [
    { label: "Pide tu Cita", href: "/cita" },
    { label: "Sedes y Contacto", href: "/contacto" },
    { label: "Sugerencias / PQRS", href: "/contacto#sugerencias" },
    { label: "Blog", href: "/blog" },
    { label: "Centro de Solicitudes", href: "/solicitudes" },
    { label: "Portal Profesionales", href: "/login" },
  ],
}

const socialLinks = [
  { icon: FacebookIcon, href: "https://www.facebook.com/Odontocucuta", label: "Facebook" },
  { icon: InstagramIcon, href: "https://www.instagram.com/odontocucuta/", label: "Instagram" },
  { icon: TwitterIcon, href: "https://twitter.com/odontocucuta1", label: "Twitter" },
]

export function Footer() {
  const location = useLocation()
  const sedePrincipal = sedesConfig[0]

  return (
    <footer className="bg-text text-white relative overflow-hidden" role="contentinfo">
      <div
        className="absolute inset-0 bg-linear-to-br from-primary/20 via-transparent to-accent/20"
        aria-hidden="true"
      />
      <div className="container-main relative py-16 lg:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10 lg:gap-8">
          {/* Logo & Description */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="flex items-center gap-2" aria-label="Odontocúcuta Inicio">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <svg className="w-7 h-7 text-primary" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                </svg>
              </div>
              <span className="font-heading font-bold text-2xl">{siteConfig.name}</span>
            </Link>
            <p className="text-slate-300 text-sm leading-relaxed max-w-xs">
              Clínica odontológica en Cúcuta y Pamplona con trayectoria desde 1992. Asistencia odontológica
              completa en 11 especialidades con atención humana y segura.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300",
                    "hover:bg-primary hover:text-white hover:scale-110"
                  )}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5 text-white/80" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Servicios */}
          <div>
            <h3 className="font-heading text-base font-semibold mb-5 text-white">Especialidades</h3>
            <nav aria-label="Enlaces de especialidades">
              <ul className="space-y-2.5">
                {servicios.map((servicio) => {
                  const href = `/servicios/${servicio.slug}`
                  return (
                    <li key={servicio.slug}>
                      <Link
                        to={href}
                        className={cn(
                          "text-slate-300 hover:text-primary transition-colors text-sm",
                          location.pathname === href && "text-primary font-medium"
                        )}
                      >
                        {servicio.titulo}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>

          {/* Column 3: Nosotros */}
          <div>
            <h3 className="font-heading text-base font-semibold mb-5 text-white">Nosotros</h3>
            <nav aria-label="Enlaces sobre nosotros">
              <ul className="space-y-3">
                {footerLinks.nosotros.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className={cn(
                        "text-slate-300 hover:text-primary transition-colors text-sm",
                        location.pathname === link.href && "text-primary font-medium"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 4: Pacientes & Otros */}
          <div>
            <h3 className="font-heading text-base font-semibold mb-5 text-white">Pacientes</h3>
            <nav aria-label="Enlaces de pacientes">
              <ul className="space-y-2.5 mb-6">
                {footerLinks.pacientes.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className={cn(
                        "text-slate-300 hover:text-primary transition-colors text-sm",
                        location.pathname === link.href && "text-primary font-medium"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <h3 className="font-heading text-base font-semibold mb-4 text-white">Otros</h3>
            <nav aria-label="Otros enlaces">
              <ul className="space-y-2.5">
                {footerLinks.contacto.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className={cn(
                        "text-slate-300 hover:text-primary transition-colors text-sm",
                        location.pathname === link.href && "text-primary font-medium"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 5: Sedes y Contacto */}
          <div>
            <h3 className="font-heading text-base font-semibold mb-5 text-white">Sedes y Contacto</h3>
            <address className="not-italic space-y-5 text-sm text-slate-300">
              <div className="space-y-2">
                <p className="font-medium text-white">{sedePrincipal.nombre}</p>
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{sedePrincipal.direccion}</span>
                </p>
                <a
                  href={telLink(sedePrincipal.telefono)}
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>PBX: 607 595 5068</span>
                </a>
                <a
                  href={waLink(sedePrincipal.celular, "Hola, quiero comunicarme con la Sede Caobos de OdontoCúcuta.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 text-green-500 shrink-0" aria-hidden="true" />
                  <span>WhatsApp: 318 144 1442</span>
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-white/10 text-xs">
                <p className="text-white font-medium mb-2">Otras Sedes:</p>
                <p className="mb-2">Sedes Atalaya, La Libertad y Pamplona.</p>
                <Link
                  to="/contacto"
                  className="text-primary hover:text-white font-semibold transition-colors inline-block"
                >
                  Ver direcciones y horarios →
                </Link>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-sm text-slate-400 text-center sm:text-left">
            <p>
              © {new Date().getFullYear()} {siteConfig.name} Todos los derechos reservados.
            </p>
            <span className="hidden sm:inline text-white/20">•</span>
            <p className="text-xs sm:text-sm">
              Creado y Desarrollado por{" "}
              <a
                href="https://molink.com.co"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-primary font-semibold transition-colors underline decoration-white/30 underline-offset-4 hover:decoration-primary"
              >
                Molink Tecnología
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-300">
            <Link to="/derechos-y-deberes" className="hover:text-primary transition-colors">
              Derechos y Deberes
            </Link>
            <Link to="/ley-proteccion-de-datos" className="hover:text-primary transition-colors">
              Protección de Datos
            </Link>
          </div>
          <button
            type="button"
            className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-white hover:bg-primary transition-colors shrink-0"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Volver arriba"
          >
            <ChevronUp className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
