import { Building2, FileText, GraduationCap, Landmark } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { MouseEvent } from 'react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SPECIALTIES } from '@/data/portfolio'
import type { Specialty } from '@/types'

const ICON_MAP: Record<string, LucideIcon> = {
  GraduationCap,
  Building2,
  FileText,
  Landmark,
}

function SpecialtyCard({ specialty, delay }: { specialty: Specialty; delay: string }) {
  const ref = useScrollReveal<HTMLDivElement>()
  const Icon = ICON_MAP[specialty.icon]

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.background = `radial-gradient(320px circle at ${x}px ${y}px, rgba(59,130,246,0.11) 0%, transparent 60%), var(--color-surface)`
  }

  const onLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.background = 'var(--color-surface)'
    e.currentTarget.style.border = '1px solid var(--color-border)'
    e.currentTarget.style.transform = 'translateY(0)'
    e.currentTarget.style.boxShadow = 'none'
  }

  const onEnter = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.border = '1px solid rgba(59,130,246,0.35)'
    e.currentTarget.style.transform = 'translateY(-4px)'
    e.currentTarget.style.boxShadow = '0 16px 48px rgba(0,0,0,0.4), 0 0 32px rgba(59,130,246,0.07)'
  }

  return (
    <div
      ref={ref}
      className={`reveal ${delay} flex flex-col gap-5 p-6 transition-all duration-250`}
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '2px',
      }}
      onMouseMove={onMove}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div className="flex items-start justify-between">
        <div
          className="flex h-11 w-11 items-center justify-center"
          style={{
            background: 'var(--color-accent-muted)',
            border: '1px solid rgba(59,130,246,0.14)',
            borderRadius: '2px',
          }}
        >
          {Icon && <Icon size={19} className="text-[var(--color-accent-bright)]" aria-hidden="true" />}
        </div>
        <span
          className="text-[0.6875rem] font-bold tracking-[0.12em]"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {specialty.number}
        </span>
      </div>

      <div>
        <h3 className="mb-2.5 text-[0.9375rem] font-semibold" style={{ color: 'var(--color-text-primary)' }}>
          {specialty.title}
        </h3>
        <p className="text-sm leading-[1.65]" style={{ color: 'var(--color-text-secondary)' }}>
          {specialty.description}
        </p>
      </div>
    </div>
  )
}

export function Specialties() {
  const headingRef = useScrollReveal<HTMLHeadingElement>()

  return (
    <section
      id="especialidades"
      className="mx-auto max-w-6xl px-6 py-28"
      aria-labelledby="specialties-heading"
    >
      <SectionLabel text="04 / Especialidades" className="mb-5 block" />

      <h2
        ref={headingRef}
        id="specialties-heading"
        className="reveal mb-14 text-3xl font-bold tracking-tight sm:text-4xl"
        style={{ color: 'var(--color-text-primary)' }}
      >
        Áreas de especialización
      </h2>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {SPECIALTIES.map((specialty, i) => (
          <SpecialtyCard
            key={specialty.id}
            specialty={specialty}
            delay={`reveal-delay-${i + 1}`}
          />
        ))}
      </div>
    </section>
  )
}
