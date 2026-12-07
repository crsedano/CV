import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { NAV_ITEMS } from '@/data/portfolio'
import { useActiveSection } from '@/hooks/useActiveSection'

const SECTION_IDS = ['perfil', 'experiencia', 'stack', 'especialidades', 'enfoque', 'contacto']

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const activeId = useActiveSection(SECTION_IDS)

  return (
    <header
      className="fixed inset-x-0 top-0 z-50"
      style={{
        background: 'rgba(6,10,20,0.75)',
        backdropFilter: 'blur(20px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
        borderBottom: '1px solid rgba(25,35,56,0.8)',
        boxShadow: '0 1px 0 rgba(59,130,246,0.04)',
      }}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4"
        aria-label="Navegación principal"
      >
        <a
          href="#"
          className="text-[0.9375rem] font-semibold text-[var(--color-text-primary)] transition-opacity duration-150 hover:opacity-70"
          aria-label="Ir al inicio"
        >
          Cristian Sedano
        </a>

        
        <ul className="hidden items-center gap-1 md:flex" role="list">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace('#', '')
            const isActive = activeId === id
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative block rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-150"
                  style={{ color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)' }}
                  aria-current={isActive ? 'true' : undefined}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full"
                      style={{ background: 'var(--color-accent)', boxShadow: '0 0 8px rgba(59,130,246,0.7)' }}
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <Button as="a" href="#contacto" className="hidden md:inline-flex text-xs py-2.5 px-5">
            Contactar
          </Button>

          <button
            className="rounded-lg p-2 text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface)] hover:text-white md:hidden"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[var(--color-border)] px-6 pb-4 md:hidden"
          style={{ background: 'rgba(6,10,20,0.95)' }}
        >
          <ul className="flex flex-col gap-1 pt-3" role="list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-surface)] hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <Button as="a" href="#contacto" className="w-full" onClick={() => setMenuOpen(false)}>
                Contactar
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
