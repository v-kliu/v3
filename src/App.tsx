'use client'

import { useState, useEffect, useRef } from 'react'
import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Education from './components/Education'
import Contact from './components/Contact'
import StatsForNerds from './components/StatsForNerds'
import SnakeGame from './components/SnakeGame'
import { pickActiveSection } from './lib/activeSection'

const SECTIONS = ['about', 'experience', 'education', 'contact'] as const
type SectionId = (typeof SECTIONS)[number]

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('about')

  // While a sidebar click is scrolling, keep the clicked section highlighted.
  const navScrolling = useRef(false)
  const settleTimer = useRef<ReturnType<typeof setTimeout>>()

  const settleSoon = () => {
    clearTimeout(settleTimer.current)
    settleTimer.current = setTimeout(() => { navScrolling.current = false }, 150)
  }

  const handleNavClick = (section: string) => {
    const el = document.getElementById(section)
    if (!el) return
    navScrolling.current = true
    settleSoon()
    setActiveSection(section as SectionId)
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    const onScroll = () => {
      if (navScrolling.current) {
        settleSoon()
        return
      }
      const positions = SECTIONS.flatMap((id) => {
        const el = document.getElementById(id)
        return el ? [{ id, top: el.getBoundingClientRect().top }] : []
      })
      const page = document.documentElement
      const atPageBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 2
      const next = pickActiveSection(positions, atPageBottom)
      if (next) setActiveSection(next)
    }
    // Scrolling by hand (wheel, touch, keyboard, scrollbar) takes over from a sidebar click.
    const manualEvents = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const
    const onManualScroll = () => { navScrolling.current = false }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    manualEvents.forEach((name) => window.addEventListener(name, onManualScroll, { passive: true }))
    return () => {
      clearTimeout(settleTimer.current)
      window.removeEventListener('scroll', onScroll)
      manualEvents.forEach((name) => window.removeEventListener(name, onManualScroll))
    }
  }, [])

  return (
    <>
      <SnakeGame />

      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
        {/* Sidebar — always visible */}
        <aside
          className="main-sidebar fixed left-0 top-0 h-screen w-[25%] overflow-y-auto border-r paper-crease"
          style={{ borderColor: 'var(--border)' }}
          aria-label="Site sidebar"
        >
          <Sidebar activeSection={activeSection} onNavClick={handleNavClick} />
        </aside>

        {/* Main content */}
        <main className="lg:ml-[25%]">
          <Hero />
          <About />
          <Experience />
          <Education />
          <Contact />
          <StatsForNerds />

          {/* Mobile-only footer — sidebar handles this on desktop */}
          <footer
            className="lg:hidden"
            style={{
              textAlign: 'center',
              padding: '1.5rem 1.25rem 2rem',
              fontSize: '0.78rem',
              color: 'var(--text-faint)',
              letterSpacing: '0.01em',
            }}
          >
            made with{' '}
            <a href="/dashboard/login" style={{ color: 'inherit', textDecoration: 'none' }}>❤️</a>
            {' '}by victor
          </footer>
        </main>
      </div>
    </>
  )
}
