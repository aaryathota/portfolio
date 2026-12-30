import { WhatsAppIcon } from './icons'
import { whatsappLink } from '../../config/site'

interface WaProps {
  label?: string
  message?: string
  size?: 'md' | 'lg'
  className?: string
}

/** Primary conversion button. Always opens WhatsApp with the pre-filled mockup message. */
export function WhatsAppButton({ label = 'Get Your Free Website Mockup', message, size = 'lg', className = '' }: WaProps) {
  const pad = size === 'lg' ? 'h-14 pl-2 pr-6 text-[17px]' : 'h-12 pl-1.5 pr-4 text-[16px]'
  const iconBox = size === 'lg' ? 'size-10' : 'size-8'
  const btn = (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative inline-flex rounded-full items-center gap-3 overflow-hidden bg-wa font-medium leading-none text-wa-ink transition-[transform,background-color,color] duration-300 ease-out hover:bg-[#ffc83d] hover:text-[#1c1738] active:scale-[0.97] ${pad} ${className}`}
    >
      <span className={`relative grid ${iconBox} place-items-center rounded-full bg-wa-ink text-wa `}>
        <WhatsAppIcon className="size-[55%]" />
      </span>
      <span className="relative">{label}</span>
    </a>
  )
  return btn
}

/** Quiet second button: a small disc that opens into the whole pill on hover. Sources in styles/page.css. */
export function ArrowButton({ children, onClick, href }: { children: string; onClick?: () => void; href?: string }) {
  const inner = (
    <>
      <span className="learn-fill" aria-hidden="true" />
      <svg className="learn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path className="learn-shaft" d="M4 12h15" />
        <path d="M13 6l6 6-6 6" />
      </svg>
      <span className="learn-text">{children}</span>
    </>
  )
  return href ? <a href={href} className="learn-btn">{inner}</a> : <button type="button" onClick={onClick} className="learn-btn">{inner}</button>
}
