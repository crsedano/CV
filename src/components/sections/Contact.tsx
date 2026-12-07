import { ExternalLink, Mail, Phone, Share2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CONTACT_LINKS } from '@/data/portfolio'
import type { ContactLink } from '@/types'

const ICON_MAP: Record<string, LucideIcon> = { Mail, Phone, Linkedin: Share2, Github: ExternalLink }

function ContactItem({ link }: { link: ContactLink }) {
  const Icon = ICON_MAP[link.icon]
  const isComingSoon = link.href === '#'

  return (
    <a
      href={link.href}
      aria-disabled={isComingSoon}
      aria-label={
        isComingSoon ? `${link.platform} — próximamente` : `${link.platform}: ${link.label}`
      }
      className="group flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-200"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        opacity: isComingSoon ? 0.4 : 1,
        cursor: isComingSoon ? 'not-allowed' : 'pointer',
      }}
      onClick={isComingSoon ? (e) => e.preventDefault() : undefined}
      onMouseEnter={
        !isComingSoon
          ? (e) => {
              const el = e.currentTarget
              el.style.border = '1px solid rgba(59,130,246,0.4)'
              el.style.transform = 'translateY(-1px)'
              el.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3), 0 0 20px rgba(59,130,246,0.1)'
            }
          : undefined
      }
      onMouseLeave={
        !isComingSoon
          ? (e) => {
              const el = e.currentTarget
              el.style.border = '1px solid var(--color-border)'
              el.style.transform = 'translateY(0)'
              el.style.boxShadow = 'none'
            }
          : undefined
      }
    >
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
        style={{
          background: 'var(--color-accent-muted)',
          border: '1px solid rgba(59,130,246,0.15)',
        }}
      >
        {Icon && (
          <Icon size={18} className="text-[var(--color-accent-bright)]" aria-hidden="true" />
        )}
      </div>
      <div className="min-w-0">
        <p
          className="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase"
          style={{ color: 'var(--color-text-muted)' }}
        >
          {link.platform}
        </p>
        <p
          className="mt-0.5 truncate text-sm font-medium"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {link.label}
        </p>
      </div>
    </a>
  )
}

export function Contact() {
  return (
    <section
      id="contacto"
      className="mx-auto max-w-6xl px-6 py-28"
      aria-labelledby="contact-heading"
    >
      <SectionLabel text="06 / Contacto" className="mb-5 block" />

      <div className="grid gap-14 md:grid-cols-2 md:gap-20">
        <div>
          <h2
            id="contact-heading"
            className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: 'var(--color-text-primary)' }}
          >
            ¿Tienes un proyecto?
          </h2>
          <p
            className="text-[1.0625rem] leading-[1.72]"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            Estoy disponible para proyectos de desarrollo de software empresarial. Cuéntame sobre
            tu desafío y encontramos la solución adecuada.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {CONTACT_LINKS.map((link) => (
            <ContactItem key={link.platform} link={link} />
          ))}
        </div>
      </div>
    </section>
  )
}
