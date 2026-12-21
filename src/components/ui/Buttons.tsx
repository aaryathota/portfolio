import { Magnetic } from './Magnetic'
import { WhatsAppIcon } from './icons'
import { whatsappLink } from '../../config/site'
import { LiquidLayers, liquidPointer } from './Liquid'

interface WaProps {
  label?: string
  message?: string
  size?: 'md' | 'lg'
  className?: string
  magnetic?: boolean
}

/** Primary conversion button. Always opens WhatsApp with the pre-filled mockup message. */
export function WhatsAppButton({ label = 'Get Your Free Website Mockup', message, size = 'lg', className = '', magnetic = true }: WaProps) {
  const pad = size === 'lg' ? 'h-14 pl-2 pr-6 text-[20px]' : 'h-12 pl-1.5 pr-4 text-[18px]'
  const iconBox = size === 'lg' ? 'size-10' : 'size-8'
  const btn = (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onPointerMove={liquidPointer}
      className={`btn-liquid group relative inline-flex items-center gap-3 overflow-hidden bg-wa font-display uppercase leading-none text-wa-ink transition-transform duration-300 ease-out active:scale-[0.97] ${pad} ${className}`}
    >
      <LiquidLayers />
      <span className={`relative grid ${iconBox} place-items-center bg-wa-ink text-wa transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-[-12deg]`}>
        <WhatsAppIcon className="size-[55%]" />
      </span>
      <span className="relative">{label}</span>
    </a>
  )
  return magnetic ? <Magnetic intensity={0.25}>{btn}</Magnetic> : btn
}
