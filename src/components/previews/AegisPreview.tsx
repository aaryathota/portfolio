import { motion, useReducedMotion } from 'framer-motion'
import { Eye, Brain, GitBranch, Zap, ShieldCheck } from 'lucide-react'

// Interface preview recreated from the project description, with placeholder data.
const loop = [
  { icon: Eye, label: 'Observe' },
  { icon: Brain, label: 'Reason' },
  { icon: GitBranch, label: 'Decide' },
  { icon: Zap, label: 'Act' },
]
const tickets = [
  { id: '#4821', title: 'Checkout fails after migration', conf: 92, risk: 'Low', auto: true },
  { id: '#4822', title: 'Product images missing', conf: 87, risk: 'Low', auto: true },
  { id: '#4825', title: 'Bulk refund requested', conf: 74, risk: 'High', auto: false },
]

export function AegisPreview({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion()
  return (
    <div
      className="relative size-full overflow-hidden rounded-[inherit] bg-[#071416] p-4 text-[#d9f4f1] sm:p-5"
      role="img"
      aria-label="Interface preview of the AEGIS triage dashboard with placeholder data"
    >
      <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full bg-[#3fb8af]/25 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-20 left-10 size-56 rounded-full bg-[#5b7cfa]/15 blur-3xl" />
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-[#3fb8af]" />
          <span className="text-[13px] font-semibold tracking-wide">AEGIS</span>
          <span className="font-mono text-[9px] text-[#d9f4f1]/50">triage console</span>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-[9px] text-[#3fb8af]"><span className="size-1.5 rounded-full bg-[#3fb8af]" /> LIVE</span>
      </div>

      {/* Agent loop */}
      <div className="relative mt-4 grid grid-cols-4 gap-1.5">
        {loop.map((s, i) => (
          <motion.div
            key={s.label}
            className="rounded-xl border border-white/10 bg-white/[0.04] px-2 py-2.5 text-center backdrop-blur"
            animate={reduce ? undefined : { borderColor: ['rgba(255,255,255,0.1)', 'rgba(63,184,175,0.7)', 'rgba(255,255,255,0.1)'] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.6, ease: 'easeInOut' }}
          >
            <s.icon className="mx-auto size-3.5 text-[#3fb8af]" />
            <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[#d9f4f1]/70">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="relative mt-3 space-y-1.5">
        {tickets.slice(0, compact ? 2 : 3).map((t) => (
          <div key={t.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 backdrop-blur">
            <span className="font-mono text-[9.5px] text-[#d9f4f1]/70">{t.id}</span>
            <span className="flex-1 truncate text-[11.5px]">{t.title}</span>
            <span className="hidden font-mono text-[9.5px] text-[#d9f4f1]/75 sm:inline">{t.conf}%</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[9.5px] font-medium ${
                t.auto ? 'bg-[#3fb8af]/15 text-[#7fe0d8]' : 'bg-amber-400/15 text-amber-300'
              }`}
            >
              {t.auto ? 'Auto-resolved' : 'Needs approval'}
            </span>
          </div>
        ))}
      </div>
      <p className="relative mt-3 font-mono text-[9px] text-[#d9f4f1]/40">Placeholder data · interface preview</p>
    </div>
  )
}
