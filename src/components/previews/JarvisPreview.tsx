import { motion, useReducedMotion } from 'framer-motion'
import { Mic } from 'lucide-react'

// Interface preview of the voice interaction. Commands are examples of features listed in the JARVIS README.
const modes = ['Work', 'Study', 'Creative', 'Developer']

export function JarvisPreview() {
  const reduce = useReducedMotion()
  return (
    <div
      className="relative flex size-full flex-col items-center justify-center overflow-hidden rounded-[inherit] bg-[#050b14] p-5 text-[#cfe9ff]"
      role="img"
      aria-label="Interface preview of the JARVIS voice assistant"
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.22),transparent_55%)]" />
      <div className="relative grid size-28 place-items-center sm:size-32">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="absolute inset-0 rounded-full border border-sky-400/40"
            animate={reduce ? undefined : { scale: [1, 1.55], opacity: [0.6, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.85, ease: 'easeOut' }}
          />
        ))}
        <span className="grid size-16 place-items-center rounded-full bg-gradient-to-br from-sky-400 to-indigo-500 shadow-[0_0_60px_rgba(56,189,248,0.6)] sm:size-20">
          <Mic className="size-6 text-white sm:size-7" />
        </span>
      </div>
      <p className="relative mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-sky-300/80">Listening…</p>
      <p className="relative mt-2 max-w-[18rem] text-center text-[13px] leading-snug sm:text-sm">
        “Add a reminder for the client call at 4 and check my calendar for tomorrow.”
      </p>
      <div className="relative mt-4 flex flex-wrap justify-center gap-1.5">
        {modes.map((m, i) => (
          <span key={m} className={`rounded-full border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.12em] ${i === 0 ? 'border-sky-400/60 bg-sky-400/15 text-sky-200' : 'border-white/10 text-white/60'}`}>
            {m}
          </span>
        ))}
      </div>
    </div>
  )
}
