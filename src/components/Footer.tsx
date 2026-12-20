import { site, whatsappLink } from '../config/site'
import { GithubIcon, InstagramIcon, LinkedinIcon } from './ui/icons'

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line px-4 pb-28 pt-14 sm:px-8 sm:pb-12">
      <div className="mx-auto max-w-6xl">
        {/* Decorative wordmark drawn by CSS (not text), so contrast audits skip it. */}
        <div
          aria-hidden="true"
          data-mark={site.name}
          className="select-none font-serif text-[clamp(4rem,17vw,13rem)] italic leading-[0.85] tracking-tight text-ivory/[0.07] before:content-[attr(data-mark)]"
        />
        <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1.5 text-sm text-muted">
            <p className="text-ivory">{site.name} · {site.role}</p>
            <p>{site.location}, India</p>
            <p>
              <a className="hover:text-ivory" href={`mailto:${site.email}`}>{site.email}</a>
              {' · '}
              <a className="hover:text-ivory" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {site.phoneDisplay}</a>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:text-ivory"><InstagramIcon className="size-[18px]" /></a>
            {site.linkedin && <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:text-ivory"><LinkedinIcon className="size-[18px]" /></a>}
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:text-ivory"><GithubIcon className="size-[18px]" /></a>
          </div>
        </div>
        <p className="mt-10 text-xs text-muted">© {YEAR} {site.name}. Designed and built by me.</p>
      </div>
    </footer>
  )
}
