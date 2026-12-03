export interface Servicio {
  slug: string
  titulo: string
  descripcionCorta: string
  descripcionLarga: string
  imagen: string
  icono: string
  caracteristicas: string[]
  beneficios: string[]
  modalidad?: string
}

export interface BlogPost {
  slug: string
  titulo: string
  extracto: string
  contenido: string
  imagen: string
  autor: string
  fecha: string
  categoria: string
  tags: string[]
  tiempoLectura: string
}

export interface Sede {
  id: string
  nombre: string
  nombreCorto: string
  direccion: string
  telefono: string
  celular: string
  email: string
  horario: string
  mapaUrl: string
}

export interface ConvenioEmpresa {
  id: string
  nombre: string
  categoria: "empresa" | "cooperativa" | "educacion" | "salud"
}

export interface FormaPago {
  id: string
  titulo: string
  descripcion: string
  icono: string
}

export interface EstadoFinanciero {
  periodo: string
  estadosUrl?: string
  dictamenUrl?: string
  notasUrl?: string
  revelacionesUrl?: string
}

export interface Estadistica {
  label: string
  valor: string | number
  icono: string
}
