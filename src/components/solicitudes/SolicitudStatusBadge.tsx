import React from 'react'
import {
  Box,
  Building2,
  Calendar,
  ClipboardCheck,
  CreditCard,
  FileText,
  Headphones,
  HeartPulse,
  Laptop,
  LayoutGrid,
  Mail,
  MessageSquare,
  ShieldCheck,
  ShoppingCart,
  UserCheck,
  Users,
  Wrench,
} from 'lucide-react'
import {
  getPrioridadMeta,
  getSolicitudEstadoMeta,
} from '@/utils/solicitudes'

interface SolicitudIconProps {
  icono?: string | null
  className?: string
}

export const SolicitudIcon: React.FC<SolicitudIconProps> = ({ icono, className = 'w-5 h-5' }) => {
  const key = (icono || '').toLowerCase().trim()
  if (key.includes('cart') || key.includes('bag') || key.includes('shop')) {
    return <ShoppingCart className={className} aria-hidden="true" />
  }
  if (key.includes('wrench') || key.includes('tool') || key.includes('gear')) {
    return <Wrench className={className} aria-hidden="true" />
  }
  if (key.includes('laptop') || key.includes('pc') || key.includes('display')) {
    return <Laptop className={className} aria-hidden="true" />
  }
  if (key.includes('headset') || key.includes('support')) {
    return <Headphones className={className} aria-hidden="true" />
  }
  if (key.includes('cash') || key.includes('coin') || key.includes('credit') || key.includes('wallet')) {
    return <CreditCard className={className} aria-hidden="true" />
  }
  if (key.includes('building') || key.includes('hospital')) {
    return <Building2 className={className} aria-hidden="true" />
  }
  if (key.includes('people') || key.includes('group')) {
    return <Users className={className} aria-hidden="true" />
  }
  if (key.includes('person') || key.includes('user')) {
    return <UserCheck className={className} aria-hidden="true" />
  }
  if (key.includes('shield')) {
    return <ShieldCheck className={className} aria-hidden="true" />
  }
  if (key.includes('heart')) {
    return <HeartPulse className={className} aria-hidden="true" />
  }
  if (key.includes('calendar')) {
    return <Calendar className={className} aria-hidden="true" />
  }
  if (key.includes('box')) {
    return <Box className={className} aria-hidden="true" />
  }
  if (key.includes('envelope') || key.includes('mail')) {
    return <Mail className={className} aria-hidden="true" />
  }
  if (key.includes('chat') || key.includes('message')) {
    return <MessageSquare className={className} aria-hidden="true" />
  }
  if (key.includes('clipboard')) {
    return <ClipboardCheck className={className} aria-hidden="true" />
  }
  if (key.includes('grid') || key.includes('checks')) {
    return <LayoutGrid className={className} aria-hidden="true" />
  }
  return <FileText className={className} aria-hidden="true" />
}

interface SolicitudEstadoBadgeProps {
  estado: string
  label?: string
}

export const SolicitudEstadoBadge: React.FC<SolicitudEstadoBadgeProps> = ({ estado, label }) => {
  const meta = getSolicitudEstadoMeta(estado, label)
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border whitespace-nowrap ${meta.className}`}
    >
      {meta.label}
    </span>
  )
}

interface SolicitudPrioridadBadgeProps {
  prioridad: string
  label?: string
}

export const SolicitudPrioridadBadge: React.FC<SolicitudPrioridadBadgeProps> = ({
  prioridad,
  label,
}) => {
  const meta = getPrioridadMeta(prioridad, label)
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border whitespace-nowrap ${meta.className}`}
    >
      Prioridad {meta.label}
    </span>
  )
}
