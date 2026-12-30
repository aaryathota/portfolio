import { site, whatsappLink } from '../config/site'
import { WhatsAppButton } from './ui/Buttons'
import { WipeHeading } from './ui/SectionHeading'

const YEAR = new Date().getFullYear()
const pages = [['Experience', 'experience'], ['Work', 'work'], ['Services', 'services'], ['About', 'about'], ['FAQ', 'faq']]
const out = { target: '_blank', rel: 'noopener noreferrer' }

export function Footer() {
  return (
    <footer className="foot">
      <div className="on-night folder">
        <p className="folder-tab">{site.location}</p>
        <WipeHeading className="big max-w-[16ch]">Got an idea? <span className="tint">Let’s get it live.</span></WipeHeading>
        <div className="mt-8"><WhatsAppButton /></div>
        <div className="mt-16 grid gap-10 border-t border-line pt-8 sm:grid-cols-[1fr_1fr_1.6fr] sm:mt-24">
          <nav aria-label="Footer">
            <ul className="space-y-1.5 text-lg">
              {pages.map(([t, id]) => <li key={id}><a className="line inline-block py-0.5" href={`${import.meta.env.BASE_URL}#${id}`}>{t}</a></li>)}
            </ul>
          </nav>
          <ul className="space-y-1.5 text-lg">
            <li><a className="line inline-block py-0.5" href={site.github} {...out}>GitHub</a></li>
            <li><a className="line inline-block py-0.5" href={site.instagram} {...out}>Instagram</a></li>
            {site.linkedin && <li><a className="line inline-block py-0.5" href={site.linkedin} {...out}>LinkedIn</a></li>}
          </ul>
          <div className="text-lg sm:text-right">
            <a className="line inline-block py-0.5" href={`mailto:${site.email}`}>{site.email}</a><br />
            <a className="line inline-block py-0.5" href={whatsappLink()} {...out}>{site.phoneDisplay}</a>
          </div>
        </div>
        <p className="mt-12 pb-12 text-sm text-muted sm:pb-0">© {YEAR} {site.name}. Designed and built by me.</p>
      </div>
    </footer>
  )
}
