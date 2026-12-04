import { PERSON } from '@/data/portfolio'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--color-border)] py-8">
      <div className="mx-auto max-w-6xl px-6 text-center text-sm text-[var(--color-text-muted)]">
        <p>
          &copy; {year} {PERSON.shortName}. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
