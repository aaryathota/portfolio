import type { Project } from '../data/projects'
import { AegisPreview } from './previews/AegisPreview'
import { FlintPreview } from './previews/FlintPreview'
import { JarvisPreview } from './previews/JarvisPreview'

/** Browser-framed visual: a real screenshot when we have one, otherwise a labelled coded preview. */
export function ProjectVisual({ project, compact = false, className = '' }: { project: Project; compact?: boolean; className?: string }) {
  const host = project.slug.replace(/-/g, '')
  return (
    <div className={`relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d0c] shadow-[0_30px_80px_-30px_rgb(2_10_6/0.85)] ${className}`}>
      <div className="flex h-8 shrink-0 items-center gap-1.5 border-b border-white/10 px-3" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-3 hidden h-5 flex-1 items-center rounded-md bg-white/5 px-2 font-mono text-[10px] text-white/60 sm:flex">{host}</span>
        {project.preview && (
          <span className="ml-auto rounded-full bg-coral/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-coral sm:ml-3">Interface preview</span>
        )}
      </div>
      <div className="relative min-h-0 flex-1 rounded-b-2xl">
        {project.preview ? (
          // Coded mock interface: announced as one labelled image, its inner text is decorative.
          <div role="img" aria-label={`${project.name}: coded interface preview with placeholder data`} className="size-full">
            <div aria-hidden="true" className="size-full">
            {project.preview === 'aegis' && <AegisPreview compact={compact} />}
            {project.preview === 'flint' && <FlintPreview compact={compact} />}
            {project.preview === 'jarvis' && <JarvisPreview />}
            </div>
          </div>
        ) : (
          project.cover && (
            <img
              src={project.cover}
              alt={`${project.name} — ${project.gallery[0]?.caption ?? 'screenshot'}`}
              loading="lazy"
              decoding="async"
              width={1500}
              height={938}
              className="size-full object-cover object-top"
            />
          )
        )}
      </div>
    </div>
  )
}
