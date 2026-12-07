import { MapPin } from 'lucide-react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { EXPERIENCES } from '@/data/portfolio'
import type { WorkExperience } from '@/types'

function ExperienceItem({ exp, index, isLast }: { exp: WorkExperience; index: number; isLast: boolean }) {
  const ref = useScrollReveal<HTMLDivElement>()
  const isCurrent = exp.endDate === null
  const delay = `reveal-delay-${Math.min(index + 1, 4)}`

  return (
    <div ref={ref} className={`reveal ${delay} relative flex gap-6`}>
      <div className="flex flex-col items-center">
        <div
          className="relative z-10 mt-1.5 flex h-2.5 w-2.5 shrink-0 rounded-full"
          style={{
            background: isCurrent ? 'var(--color-accent-bright)' : 'var(--color-border-bright)',
            boxShadow: isCurrent ? '0 0 10px rgba(96,165,250,0.7)' : 'none',
          }}
        >
          {isCurrent && (
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
              style={{ background: 'var(--color-accent-bright)' }}
            />
          )}
        </div>
        {!isLast && (
          <div
            className="mt-2 w-px flex-1"
            style={{ background: 'var(--color-border)', minHeight: '32px' }}
            aria-hidden="true"
          />
        )}
      </div>

      <div className="min-w-0 flex-1 pb-10">
        <div className="mb-0.5 flex flex-wrap items-start justify-between gap-2">
          <p className="text-[0.9375rem] font-semibold" style={{ color: 'var(--color-text-primary)' }}>
            {exp.company}
          </p>
          <span className="shrink-0 text-[0.6875rem] font-medium tabular-nums" style={{ color: 'var(--color-text-muted)' }}>
            {exp.startDate} — {isCurrent ? 'Presente' : exp.endDate}
          </span>
        </div>

        <p className="mb-1 text-sm font-medium" style={{ color: 'var(--color-accent-bright)' }}>
          {exp.role}
        </p>

        <p className="mb-3 flex items-center gap-1 text-xs" style={{ color: 'var(--color-text-muted)' }}>
          <MapPin size={11} aria-hidden="true" />
          {exp.location}
        </p>

        {exp.description && (
          <p className="mb-3 text-sm leading-[1.65]" style={{ color: 'var(--color-text-secondary)' }}>
            {exp.description}
          </p>
        )}

        {exp.highlights.length > 0 && (
          <ul className="mb-3 space-y-1.5">
            {exp.highlights.map((h, i) => (
              <li key={i} className="flex gap-2 text-sm leading-[1.6]" style={{ color: 'var(--color-text-secondary)' }}>
                <span className="mt-[0.3em] shrink-0" style={{ color: 'var(--color-accent)' }} aria-hidden="true">▸</span>
                {h}
              </li>
            ))}
          </ul>
        )}

        {exp.projects && exp.projects.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {exp.projects.map((p) => (
              <span
                key={p}
                className="px-2 py-0.5 text-[0.6875rem] font-medium"
                style={{
                  background: 'var(--color-accent-muted)',
                  border: '1px solid rgba(59,130,246,0.14)',
                  color: 'var(--color-text-secondary)',
                  borderRadius: '2px',
                }}
              >
                {p}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export function Experience() {
  const headingRef = useScrollReveal<HTMLHeadingElement>()

  return (
    <section
      id="experiencia"
      className="mx-auto max-w-6xl px-6 py-28"
      aria-labelledby="experience-heading"
    >
      <SectionLabel text="02 / Experiencia" className="mb-5 block" />

      <h2
        ref={headingRef}
        id="experience-heading"
        className="reveal mb-14 text-3xl font-bold tracking-tight sm:text-4xl"
        style={{ color: 'var(--color-text-primary)' }}
      >
        Trayectoria profesional
      </h2>

      <div className="max-w-2xl">
        {EXPERIENCES.map((exp, i) => (
          <ExperienceItem key={exp.id} exp={exp} index={i} isLast={i === EXPERIENCES.length - 1} />
        ))}
      </div>
    </section>
  )
}
