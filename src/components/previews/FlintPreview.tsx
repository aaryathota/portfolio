import { Phone, Search, FileText } from 'lucide-react'

// Interface preview with placeholder data — the real system is private.
const calls = [
  { who: 'Client call · Intake', time: '09:12', len: '14:32', active: true },
  { who: 'Client call · Follow-up', time: '10:40', len: '06:18' },
  { who: 'Client call · Document review', time: '12:05', len: '22:47' },
  { who: 'Client call · Scheduling', time: '14:30', len: '03:51' },
]

export function FlintPreview({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex size-full overflow-hidden rounded-[inherit] bg-[#f6f2ea] text-[#1d1a15]" role="img" aria-label="Interface preview of a call transcript dashboard with placeholder data">
      <aside className={`${compact ? 'hidden' : 'hidden sm:flex'} w-[34%] flex-col border-r border-black/10 bg-white/60 p-3`}>
        <div className="mb-3 flex items-center gap-2 rounded-lg border border-black/10 bg-white px-2.5 py-2 text-[11px] text-black/60">
          <Search className="size-3.5" /> Search transcripts
        </div>
        <p className="mb-2 px-1 font-mono text-[9px] uppercase tracking-[0.14em] text-black/60">Today</p>
        <ul className="space-y-1.5">
          {calls.map((c) => (
            <li key={c.time} className={`rounded-lg px-2.5 py-2 text-[11px] ${c.active ? 'bg-[#1d1a15] text-[#f6f2ea]' : 'hover:bg-black/5'}`}>
              <div className="flex items-center justify-between">
                <span className="truncate font-medium">{c.who}</span>
              </div>
              <div className={`mt-0.5 flex gap-2 font-mono text-[9px] ${c.active ? 'text-white/60' : 'text-black/60'}`}>
                <span>{c.time}</span><span>{c.len}</span>
              </div>
            </li>
          ))}
        </ul>
      </aside>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-full bg-[#C9A36B]/25 text-[#8a6a3a]"><Phone className="size-4" /></span>
            <div>
              <p className="text-[13px] font-semibold">Client call · Intake</p>
              <p className="font-mono text-[10px] text-black/60">Transcribed automatically · 14:32</p>
            </div>
          </div>
          <span className="rounded-full bg-emerald-600/10 px-2.5 py-1 text-[10px] font-medium text-emerald-800">Saved to records</span>
        </div>
        {/* waveform */}
        <div className="mt-4 flex h-10 items-center gap-[3px]" aria-hidden="true">
          {Array.from({ length: 64 }).map((_, i) => (
            <span key={i} className="flex-1 rounded-full bg-[#1d1a15]/70" style={{ height: `${18 + Math.abs(Math.sin(i * 1.7) * 70) + (i % 5) * 3}%`, opacity: i < 26 ? 1 : 0.25 }} />
          ))}
        </div>
        <div className="mt-4 space-y-3 overflow-hidden text-[11.5px] leading-relaxed sm:text-[12px]">
          {[
            ['Attorney', 'Thanks for calling. Let’s start with the timeline of what happened.'],
            ['Client', 'Sure — the first notice arrived in early March, then a second one…'],
            ['Attorney', 'Got it. I’ll note both dates and we’ll request the documents.'],
          ].map(([who, text], i) => (
            <div key={i} className="flex gap-3">
              <span className="w-14 shrink-0 font-mono text-[9.5px] uppercase tracking-[0.1em] text-black/60">{who}</span>
              <p className={i === 2 ? 'text-black/60' : ''}>{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-auto flex items-center gap-2 pt-3 text-[10px] text-black/60">
          <FileText className="size-3.5" /> Placeholder data · interface preview
        </div>
      </div>
    </div>
  )
}
