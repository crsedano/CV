import type { MouseEvent } from 'react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { PERSON } from '@/data/portfolio'

export function About() {
  const headingRef = useScrollReveal<HTMLHeadingElement>()
  const cardRef = useScrollReveal<HTMLDivElement>()

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    e.currentTarget.style.background = `radial-gradient(400px circle at ${x}px ${y}px, rgba(59,130,246,0.09) 0%, transparent 60%), var(--color-surface)`
  }

  const onLeave = (e: MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.background = 'var(--color-surface)'
  }

  return (
    <section
      id="perfil"
      className="mx-auto max-w-6xl px-6 py-28"
      aria-labelledby="about-heading"
    >
      <SectionLabel text="01 / Sobre mí" className="mb-5 block" />

      <div className="grid gap-14 md:grid-cols-[1fr_320px] md:gap-20 lg:grid-cols-[1fr_360px]">
        {/* Bio */}
        <div>
          <h2
            ref={headingRef}
            id="about-heading"
            className="reveal mb-7 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--color-text-primary)' }}
          >
            Sobre mí
          </h2>
          <div className="space-y-5">
            {PERSON.about.map((paragraph, i) => (
              <p
                key={i}
                className="text-[1.0625rem] leading-[1.72]"
                style={{ color: 'var(--color-text-secondary)' }}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        
        <div
          ref={cardRef}
          className="reveal reveal-delay-2 p-6 transition-all duration-200"
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: '2px',
          }}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
        >
          <h3
            className="mb-6 text-[0.6875rem] font-semibold tracking-[0.14em] uppercase"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Experiencia
          </h3>

          <div className="space-y-6">
            <div>
              <p
                className="text-4xl font-black leading-none tracking-tight"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {PERSON.experience}
              </p>
              <p className="mt-1.5 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                en desarrollo de software
              </p>
            </div>

            <div
              className="h-px"
              style={{ background: 'linear-gradient(90deg, var(--color-border-bright), transparent)' }}
              aria-hidden="true"
            />

            <div className="space-y-4">
              <StatRow label="Especialidad" value={PERSON.specialty} />
              <StatRow label="Ubicación" value={PERSON.location} />
              <StatRow label="Formación" value={PERSON.education} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p
        className="mb-1.5 text-[0.6875rem] font-semibold tracking-[0.14em] uppercase"
        style={{ color: 'var(--color-text-muted)' }}
      >
        {label}
      </p>
      <p className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
        {value}
      </p>
    </div>
  )
}
