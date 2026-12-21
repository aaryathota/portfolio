import { useRef, useState, type FormEvent } from 'react'
import { Mail, Phone, ArrowUpRight, Loader2 } from 'lucide-react'
import { site, whatsappLink } from '../../config/site'
import { WhatsAppButton } from '../ui/Buttons'
import { Reveal } from '../ui/Reveal'
import { InstagramIcon, LinkedinIcon, GithubIcon, WhatsAppIcon } from '../ui/icons'

const needs = ['Business website', 'Landing page', 'E-commerce', 'Web app', 'Dashboard / admin', 'AI automation', 'Redesign']

// FormSubmit forwards submissions to the inbox below with no backend or account.
// The first submission sends a one-time activation email to this address.
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${site.email}`

type Status = 'idle' | 'sending' | 'sent' | 'error'

export function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [picked, setPicked] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const formRef = useRef<HTMLFormElement>(null)

  const toggle = (n: string) => setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]))

  const shake = (name: string) => {
    // transitions.dev "Error state shake": restart by removing the class, reflowing, re-adding.
    const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${name}"]`)
    if (!el) return
    el.classList.remove('is-shaking')
    void el.offsetWidth
    el.classList.add('is-shaking')
  }

  const read = () => {
    const fd = new FormData(formRef.current!)
    return {
      name: String(fd.get('name') ?? '').trim(),
      business: String(fd.get('business') ?? '').trim(),
      phone: String(fd.get('phone') ?? '').trim(),
      message: String(fd.get('message') ?? '').trim(),
      honey: String(fd.get('_honey') ?? ''),
    }
  }

  const validate = (v: ReturnType<typeof read>) => {
    const e: Record<string, string> = {}
    if (v.name.length < 2) e.name = 'Please tell me your name.'
    if (!/^[+\d][\d\s-]{7,}$/.test(v.phone)) e.phone = 'Please add a phone or WhatsApp number.'
    setErrors(e)
    Object.keys(e).forEach(shake)
    return Object.keys(e).length === 0
  }

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    const v = read()
    if (v.honey || !validate(v)) return
    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `New website enquiry from ${v.name}${v.business ? ` (${v.business})` : ''}`,
          _template: 'table',
          _captcha: 'false',
          Name: v.name,
          Business: v.business || '—',
          'Phone / WhatsApp': v.phone,
          Interested_in: picked.join(', ') || '—',
          Message: v.message || '—',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || String(data.success) === 'false') throw new Error('send failed')
      setStatus('sent')
      formRef.current?.reset()
      setPicked([])
    } catch {
      setStatus('error')
    }
  }

  const whatsappFromForm = () => {
    const v = formRef.current ? read() : { name: '', business: '', message: '' }
    const parts = [
      'Hi Aarya! I came across your portfolio and I’d like a free website mockup.',
      v.name && `Name: ${v.name}`,
      v.business && `Business: ${v.business}`,
      picked.length ? `Interested in: ${picked.join(', ')}` : '',
      v.message && `Details: ${v.message}`,
    ].filter(Boolean)
    return whatsappLink(parts.join('\n'))
  }

  const field = 'w-full rounded-2xl border border-line bg-ink px-4 py-3.5 text-[15px] text-ivory placeholder:text-muted/70 outline-none transition-colors focus:border-ivory/40'

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden px-4 py-24 sm:px-8 sm:py-32">
      <div aria-hidden="true" className="glow-drift pointer-events-none absolute left-1/2 top-0 h-[60vh] w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.022),transparent)] blur-2xl" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-coral">Let’s build yours</p>
          <h2 id="contact-title" className="mx-auto mt-5 max-w-4xl text-balance text-[clamp(2.6rem,7vw,5.6rem)] font-medium leading-[0.98] tracking-[-0.045em]">
            Your business deserves <span className="serif-em text-coral">a better website.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Message me on WhatsApp and get a free mockup of your homepage in {site.mockupTurnaround}. No cost, no obligation.
          </p>
          <div className="mt-9 flex justify-center">
            <WhatsAppButton />
          </div>
        </Reveal>

        <div className="mt-20 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <Reveal>
            <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-[28px] border border-line bg-surface p-6 sm:p-8" aria-describedby="form-note">
              <h3 className="text-2xl font-medium tracking-tight">Prefer a form? Tell me about your project.</h3>
              <p id="form-note" className="mt-2 text-sm text-muted">I usually reply within a day, on WhatsApp or email.</p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className={`t-input-wrap ${errors.name ? 'is-error' : ''}`}>
                  <label htmlFor="f-name" className="mb-2 block text-sm text-ivory/80">Your name *</label>
                  <div data-field="name" className={`t-input ${errors.name ? 'is-error' : ''}`}>
                    <input id="f-name" name="name" autoComplete="name" className={`${field} ${errors.name ? '!border-coral' : ''}`} placeholder="Priya Shah" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined} />
                  </div>
                  {errors.name && <p id="e-name" className="mt-1.5 text-sm text-coral">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="f-business" className="mb-2 block text-sm text-ivory/80">Business name</label>
                  <input id="f-business" name="business" autoComplete="organization" className={field} placeholder="Shah Interiors" />
                </div>
                <div className={`t-input-wrap sm:col-span-2 ${errors.phone ? 'is-error' : ''}`}>
                  <label htmlFor="f-phone" className="mb-2 block text-sm text-ivory/80">Phone / WhatsApp *</label>
                  <div data-field="phone" className={`t-input ${errors.phone ? 'is-error' : ''}`}>
                    <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={`${field} ${errors.phone ? '!border-coral' : ''}`} placeholder="+91 98xxx xxxxx" aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'e-phone' : undefined} />
                  </div>
                  {errors.phone && <p id="e-phone" className="mt-1.5 text-sm text-coral">{errors.phone}</p>}
                </div>
              </div>

              <fieldset className="mt-6">
                <legend className="mb-3 text-sm text-ivory/80">What do you need?</legend>
                <div className="flex flex-wrap gap-2">
                  {needs.map((n) => {
                    const on = picked.includes(n)
                    return (
                      <button
                        type="button"
                        key={n}
                        aria-pressed={on}
                        onClick={() => toggle(n)}
                        className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 active:scale-95 ${on ? 'border-coral bg-coral text-ink' : 'border-line text-ivory/80 hover:border-ivory/30'}`}
                      >
                        {n}
                      </button>
                    )
                  })}
                </div>
              </fieldset>

              <div className="mt-6">
                <label htmlFor="f-msg" className="mb-2 block text-sm text-ivory/80">Anything else?</label>
                <textarea id="f-msg" name="message" rows={4} className={`${field} resize-none`} placeholder="What does your business do, and what should the website help with?" />
              </div>
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-ivory px-6 font-medium text-ink transition-transform active:scale-95 disabled:opacity-70"
                >
                  {status === 'sending' ? <><Loader2 className="size-4 animate-spin" /> Sending…</> : 'Send enquiry'}
                </button>
                <a href={whatsappLink()} onClick={(e) => { e.currentTarget.href = whatsappFromForm() }} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-5 text-sm text-ivory transition-colors hover:border-wa/50 hover:text-wa">
                  <WhatsAppIcon className="size-4" /> Send on WhatsApp instead
                </a>
              </div>

              <div aria-live="polite" className="min-h-[1.5rem]">
                {status === 'sent' && (
                  <p className="mt-5 flex items-center gap-3 text-ivory">
                    <span className="t-success-check grid size-8 place-items-center rounded-full bg-wa/15 text-wa" data-state="in">
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                    </span>
                    Thanks! Your message is on its way. I’ll get back to you soon.
                  </p>
                )}
                {status === 'error' && (
                  <p className="mt-5 text-sm text-coral">
                    Something went wrong sending that. Please use the WhatsApp button, or email me at{' '}
                    <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
                  </p>
                )}
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex h-full flex-col gap-3">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-3xl border border-wa/25 bg-wa/[0.07] p-5 transition-colors hover:bg-wa/[0.12]">
                <span className="grid size-12 place-items-center rounded-2xl bg-wa text-wa-ink"><WhatsAppIcon className="size-6" /></span>
                <span className="flex-1"><span className="block text-sm text-muted">WhatsApp, fastest</span><span className="block font-medium">{site.phoneDisplay}</span></span>
                <ArrowUpRight className="size-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent('Website enquiry')}`} className="group flex items-center gap-4 rounded-3xl border border-line bg-surface p-5 transition-colors hover:border-ivory/25">
                <span className="grid size-12 place-items-center rounded-2xl bg-ivory/10"><Mail className="size-5" /></span>
                <span className="min-w-0 flex-1"><span className="block text-sm text-muted">Email</span><span className="block truncate font-medium">{site.email}</span></span>
                <ArrowUpRight className="size-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a href={`tel:+${site.whatsapp}`} className="group flex items-center gap-4 rounded-3xl border border-line bg-surface p-5 transition-colors hover:border-ivory/25">
                <span className="grid size-12 place-items-center rounded-2xl bg-ivory/10"><Phone className="size-5" /></span>
                <span className="flex-1"><span className="block text-sm text-muted">Call</span><span className="block font-medium">{site.phoneDisplay}</span></span>
                <ArrowUpRight className="size-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <div className="mt-auto flex gap-2 pt-2">
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${site.instagramHandle}`} className="grid size-12 place-items-center rounded-2xl border border-line transition-colors hover:border-ivory/30"><InstagramIcon className="size-5" /></a>
                {site.linkedin && <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-12 place-items-center rounded-2xl border border-line transition-colors hover:border-ivory/30"><LinkedinIcon className="size-5" /></a>}
                <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-12 place-items-center rounded-2xl border border-line transition-colors hover:border-ivory/30"><GithubIcon className="size-5" /></a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
