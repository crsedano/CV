import { Cursor } from '@/components/ui/Cursor'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { About } from '@/components/sections/About'
import { Approach } from '@/components/sections/Approach'
import { Contact } from '@/components/sections/Contact'
import { Experience } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
import { Specialties } from '@/components/sections/Specialties'
import { Stack } from '@/components/sections/Stack'

function Divider() {
  return (
    <div className="mx-auto max-w-6xl px-6" aria-hidden="true">
      <div
        className="h-px"
        style={{ background: 'linear-gradient(90deg, transparent, var(--color-border), transparent)' }}
      />
    </div>
  )
}

export default function App() {
  return (
    <>
      <Cursor />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-none focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Saltar al contenido principal
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Experience />
        <Divider />
        <Stack />
        <Divider />
        <Specialties />
        <Divider />
        <Approach />
        <Divider />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
