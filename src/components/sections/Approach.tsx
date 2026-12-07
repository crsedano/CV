import { SectionLabel } from '@/components/ui/SectionLabel'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { APPROACH_STEPS } from '@/data/portfolio'
import type { ApproachStep } from '@/types'

function StepCard({ step, index, total }: { step: ApproachStep; index: number; total: number }) {
  const isLast = index === total - 1
  const ref = useScrollReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`reveal reveal-delay-${index + 1} relative flex gap-5 md:flex-col md:gap-0`}
    >
      
      <div className="flex flex-col items-center md:mb-7 md:flex-row md:items-center">
        <div
          className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center text-[0.8125rem] font-bold"
          style={{
            background: 'var(--color-bg)',
            border: '2px solid var(--color-accent)',
            color: 'var(--color-accent-bright)',
            boxShadow: '0 0 20px rgba(59,130,246,0.3), 0 0 40px rgba(59,130,246,0.1)',
            borderRadius: '2px',
          }}
        >
          {step.number}
      
          <span
            className="absolute inset-0 opacity-20"
            style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.6) 0%, transparent 70%)', borderRadius: '2px' }}
            aria-hidden="true"
          />
        </div>

        {!isLast && (
          <>
            <div
              className="w-px flex-1 md:hidden"
              style={{ background: 'linear-gradient(to bottom, rgba(59,130,246,0.6) 0%, var(--color-border) 100%)', minHeight: '32px' }}
              aria-hidden="true"
            />
            <div
              className="hidden h-px flex-1 md:block"
              style={{ background: 'linear-gradient(to right, rgba(59,130,246,0.6) 0%, var(--color-border) 100%)' }}
              aria-hidden="true"
            />
          </>
        )}
      </div>

      <div className="pb-10 md:pb-0 md:pr-8">
        <h3 className="mb-2.5 text-[0.9375rem] font-semibold" style={{ color: 'var(--color-text-primary)' }}>
          {step.title}
        </h3>
        <p className="text-sm leading-[1.65]" style={{ color: 'var(--color-text-secondary)' }}>
          {step.description}
        </p>
      </div>
    </div>
  )
}

export function Approach() {
  const headingRef = useScrollReveal<HTMLHeadingElement>()

  return (
    <section
      id="enfoque"
      className="mx-auto max-w-6xl px-6 py-28"
      aria-labelledby="approach-heading"
    >
      <SectionLabel text="05 / Enfoque de trabajo" className="mb-5 block" />

      <h2
        ref={headingRef}
        id="approach-heading"
        className="reveal mb-16 text-3xl font-bold tracking-tight sm:text-4xl"
        style={{ color: 'var(--color-text-primary)' }}
      >
        Cómo trabajo
      </h2>

      <div className="grid gap-0 md:grid-cols-4">
        {APPROACH_STEPS.map((step, i) => (
          <StepCard key={step.number} step={step} index={i} total={APPROACH_STEPS.length} />
        ))}
      </div>
    </section>
  )
}
