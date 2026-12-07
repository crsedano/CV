import { ArrowRight, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { PERSON } from '@/data/portfolio'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-16 overflow-hidden px-6 pb-20 pt-28 md:flex-row md:gap-20 md:pt-20"
      aria-labelledby="hero-heading"
    >
      
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="blob-1 absolute -top-48 -left-24 h-[600px] w-[600px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.14) 0%, transparent 70%)' }}
        />
        <div
          className="blob-2 absolute top-1/2 -right-32 h-[400px] w-[400px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.09) 0%, transparent 70%)' }}
        />
        <div
          className="blob-3 absolute -bottom-24 left-1/3 h-[320px] w-[320px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)' }}
        />
        {/* Top glow line */}
        <div
          className="absolute top-0 left-1/2 h-px w-96 -translate-x-1/2"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.6), transparent)' }}
        />
      </div>

      {/* Left — text */}
      <div className="relative flex-1 text-center md:text-left">
        <SectionLabel text={PERSON.role} className="mb-6 block" />

        <h1
          id="hero-heading"
          className="text-gradient-animated mb-6 text-[2.75rem] font-black leading-[1.07] tracking-[-0.035em] sm:text-6xl lg:text-[4.5rem]"
        >
          {PERSON.name}
        </h1>

        <p
          className="mb-10 max-w-[480px] text-[1.0625rem] leading-[1.72]"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          {PERSON.tagline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
          <Button as="a" href="#experiencia">
            Ver experiencia
            <ArrowRight size={15} />
          </Button>
          <Button as="a" href="#contacto" variant="ghost">
            Contactar
          </Button>
          <Button variant="ghost" onClick={() => window.print()}>
            <Download size={15} />
            Descargar CV
          </Button>
        </div>
      </div>

      
      <div className="relative w-full shrink-0 sm:max-w-[300px] md:w-[272px] lg:w-[292px]">
        <ProfileCard />
      </div>
    </section>
  )
}

function ProfileCard() {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid rgba(59,130,246,0.2)',
        boxShadow:
          '0 0 0 1px rgba(59,130,246,0.05), 0 0 100px -20px rgba(59,130,246,0.35), 0 32px 64px rgba(0,0,0,0.6)',
        borderRadius: '2px',
      }}
    >
      
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(147,197,253,0.6), transparent)' }}
        aria-hidden="true"
      />

      
      <div className="flex items-center justify-between px-5 pb-3 pt-5">
        <p
          className="text-[0.6875rem] font-semibold tracking-[0.14em] uppercase"
          style={{ color: 'var(--color-text-muted)' }}
        >
          Perfil profesional
        </p>
        <AvailableBadge />
      </div>

      
      <div className="relative mx-3 overflow-hidden" style={{ height: '296px', borderRadius: '1px' }}>
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(ellipse 100% 65% at 50% 0%, rgba(59,130,246,0.4) 0%, rgba(59,130,246,0.06) 55%, transparent 100%)',
          }}
          aria-hidden="true"
        />
        <img
          src={PERSON.photo}
          alt={`${PERSON.shortName}, ${PERSON.role}`}
          className="relative z-10 h-full w-full object-cover"
          style={{ objectPosition: 'center 8%' }}
          onError={(e) => {
            const target = e.currentTarget
            target.style.display = 'none'
            const fb = target.nextElementSibling as HTMLElement | null
            if (fb) fb.style.display = 'flex'
          }}
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-28"
          style={{ background: 'linear-gradient(to top, var(--color-surface) 0%, transparent 100%)' }}
          aria-hidden="true"
        />
        <div className="hidden h-full items-center justify-center text-5xl" aria-hidden="true">
          👤
        </div>
      </div>

      
      <div className="px-5 py-4">
        <p className="text-[0.9375rem] font-semibold" style={{ color: 'var(--color-text-primary)' }}>
          {PERSON.shortName}
        </p>
        <p className="mt-0.5 text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          {PERSON.specialty}
        </p>
      </div>

      
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.4), transparent)' }}
        aria-hidden="true"
      />
    </div>
  )
}

function AvailableBadge() {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[0.6875rem] font-semibold"
      style={{
        background: 'rgba(16,185,129,0.08)',
        border: '1px solid rgba(16,185,129,0.22)',
        color: '#34d399',
        borderRadius: '2px',
      }}
    >
      <span className="relative flex h-1.5 w-1.5">
        <span
          className="animate-ping absolute inline-flex h-full w-full rounded-full"
          style={{ background: '#34d399', opacity: 0.7 }}
        />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: '#34d399' }} />
      </span>
      Disponible
    </span>
  )
}
