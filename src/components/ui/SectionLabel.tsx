interface SectionLabelProps {
  text: string
  className?: string
}

export function SectionLabel({ text, className = '' }: SectionLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-accent-bright)] ${className}`}
    >
      <span
        className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]"
        style={{ boxShadow: '0 0 6px rgba(59,130,246,0.8)' }}
        aria-hidden="true"
      />
      {text}
    </span>
  )
}
