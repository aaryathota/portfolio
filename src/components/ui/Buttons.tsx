import { Magnetic } from './Magnetic'
import { WhatsAppIcon } from './icons'
import { whatsappLink } from '../../config/site'

interface WaProps {
  label?: string
  message?: string
  size?: 'md' | 'lg'
  className?: string
  magnetic?: boolean
}

/** Primary conversion button. Always opens WhatsApp with the pre-filled mockup message. */
export function WhatsAppButton({ label = 'Get Your Free Website Mockup', message, size = 'lg', className = '', magnetic = true }: WaProps) {
  const pad = size === 'lg' ? 'h-14 pl-2 pr-6 text-[15px]' : 'h-11 pl-1.5 pr-4 text-sm'
  const iconBox = size === 'lg' ? 'size-10' : 'size-8'
  const btn = (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-wa font-medium text-wa-ink shadow-[0_10px_40px_-10px_rgb(37_211_102/0.6)] transition-[transform,box-shadow] duration-300 ease-out hover:shadow-[0_14px_50px_-8px_rgb(37_211_102/0.75)] active:scale-[0.97] ${pad} ${className}`}
    >
      <span className={`grid ${iconBox} place-items-center rounded-full bg-wa-ink text-wa transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-[-12deg]`}>
        <WhatsAppIcon className="size-[55%]" />
      </span>
      <span className="relative">{label}</span>
      {/* sheen */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-full -skew-x-12 bg-white/35 opacity-0 transition-[transform,opacity] duration-[600ms] ease-out group-hover:translate-x-[320%] group-hover:opacity-100" />
    </a>
  )
  return magnetic ? <Magnetic intensity={0.25}>{btn}</Magnetic> : btn
}
