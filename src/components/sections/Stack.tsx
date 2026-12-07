import type { MouseEvent } from 'react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { TECH_STACK } from '@/data/portfolio'
import type { TechGroup } from '@/types'

function TechGroupCard({ group, delay }: { group: TechGroup; delay: string }) {
  const ref = useScrollReveal<HTMLDivElement>()

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.background = `radial-gradient(320px circle at ${x}px ${y}px, rgba(59,130,246,0.11) 0%, transparent 60%), var(--color-surface)`
  }

  const onLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.background = 'var(--color-surface)'
  }

  return (
    <div
      ref={ref}
      className={`reveal ${delay} p-5 transition-colors duration-200`}
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: '2px',
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <h3
        className="mb-4 text-[0.6875rem] font-semibold tracking-[0.14em] uppercase"
        style={{ color: 'var(--color-text-muted)' }}
      >
        {group.category}
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {group.items.map((item) => (
          <span
            key={item}
            className="px-2.5 py-1 text-xs font-medium"
            style={{
              background: 'var(--color-accent-muted)',
              border: '1px solid rgba(59,130,246,0.18)',
              color: 'var(--color-text-secondary)',
              borderRadius: '2px',
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export function Stack() {
  const headingRef = useScrollReveal<HTMLHeadingElement>()

  return (
    <section
      id="stack"
      className="mx-auto max-w-6xl px-6 py-28"
      aria-labelledby="stack-heading"
    >
      <SectionLabel text="03 / Stack tecnológico" className="mb-5 block" />

      <h2
        ref={headingRef}
        id="stack-heading"
        className="reveal mb-14 text-3xl font-bold tracking-tight sm:text-4xl"
        style={{ color: 'var(--color-text-primary)' }}
      >
        Tecnologías
      </h2>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TECH_STACK.map((group, i) => (
          <TechGroupCard key={group.category} group={group} delay={`reveal-delay-${Math.min(i + 1, 4)}`} />
        ))}
      </div>
    </section>
  )
}
