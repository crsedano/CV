interface CardProps {
  children: React.ReactNode
  className?: string
  hoverable?: boolean
}

export function Card({ children, className = '', hoverable = false }: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-[var(--color-surface)] p-6 ${hoverable ? 'transition-all duration-250 cursor-default' : ''} ${className}`}
      style={{
        border: '1px solid var(--color-border)',
        ...(hoverable
          ? undefined
          : {}),
      }}
      onMouseEnter={
        hoverable
          ? (e) => {
              const el = e.currentTarget
              el.style.border = '1px solid rgba(59,130,246,0.35)'
              el.style.transform = 'translateY(-2px)'
              el.style.boxShadow = '0 8px 32px rgba(0,0,0,0.3), 0 0 24px rgba(59,130,246,0.08)'
            }
          : undefined
      }
      onMouseLeave={
        hoverable
          ? (e) => {
              const el = e.currentTarget
              el.style.border = '1px solid var(--color-border)'
              el.style.transform = 'translateY(0)'
              el.style.boxShadow = 'none'
            }
          : undefined
      }
    >
      {children}
    </div>
  )
}
