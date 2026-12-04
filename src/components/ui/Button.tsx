interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  variant?: 'primary' | 'ghost'
  as?: 'button' | 'a'
  href?: string
  onClick?: React.MouseEventHandler<HTMLButtonElement | HTMLAnchorElement>
}

export function Button({
  variant = 'primary',
  as = 'button',
  href,
  className = '',
  children,
  onClick,
  ...props
}: ButtonProps) {
  const base =
    'btn-shimmer inline-flex items-center justify-center gap-2 rounded-none text-sm font-semibold tracking-wide transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--color-accent-bright)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] select-none active:scale-[0.97]'

  const primaryStyle: React.CSSProperties = {
    background: 'linear-gradient(135deg, #3b82f6 0%, #1a4fd8 100%)',
    boxShadow: '0 0 20px rgba(59,130,246,0.4), 0 0 60px rgba(59,130,246,0.1), 0 2px 8px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.14)',
    border: '1px solid rgba(99,160,255,0.35)',
    color: '#fff',
  }

  const ghostStyle: React.CSSProperties = {
    background: 'transparent',
    border: '1px solid rgba(59,130,246,0.3)',
    color: 'var(--color-accent-bright)',
  }

  const primaryHover = 'hover:shadow-[0_0_32px_rgba(59,130,246,0.65),0_0_80px_rgba(59,130,246,0.15),0_4px_12px_rgba(0,0,0,0.5)] hover:-translate-y-0.5'
  const ghostHover = 'hover:border-[rgba(59,130,246,0.6)] hover:bg-[rgba(59,130,246,0.08)] hover:text-white hover:-translate-y-0.5'

  const variantClass = variant === 'primary'
    ? `px-7 py-3 ${primaryHover}`
    : `px-6 py-2.5 ${ghostHover}`

  const style = variant === 'primary' ? primaryStyle : ghostStyle
  const classes = `${base} ${variantClass} ${className}`

  const inner = (
    <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
  )

  if (as === 'a' && href) {
    return (
      <a
        href={href}
        className={classes}
        style={style}
        onClick={onClick}
      >
        {inner}
      </a>
    )
  }

  return (
    <button className={classes} style={style} onClick={onClick} {...props}>
      {inner}
    </button>
  )
}
