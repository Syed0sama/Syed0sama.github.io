import { useEffect, useState } from 'react'
import Home from './pages/Home'
import Education from './pages/Education'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import Skills from './pages/Skills'
import Resume from './pages/Resume'
import Contact from './pages/Contact'
import NetworkBackground from './components/NetworkBackground'
import './App.css'

const links = [
  { id: 'home', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'resume', label: 'Resume' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
const sectionIds = links.map((l) => l.id)

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])

  return active
}

function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement
    const dark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : !window.matchMedia('(prefers-color-scheme: light)').matches
    const next = dark ? 'light' : 'dark'
    root.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* storage can be unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch theme"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-ink transition-colors hover:border-[var(--accent)]"
    >
      ◐
    </button>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  const linkClass = (id: string) => `nav-link ${active === id ? 'active' : ''}`

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--bg)_78%,transparent)] backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4">
        <a
          href="#home"
          className="font-display text-lg font-bold text-ink"
          onClick={() => setOpen(false)}
        >
          Osama
        </a>

        <div className="ml-auto hidden items-center gap-1 md:flex">
          {links.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={linkClass(id)}>
              {label}
            </a>
          ))}
          <span className="ml-3">
            <ThemeToggle />
          </span>
        </div>

        <div className="ml-auto flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] text-ink"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="text-lg leading-none">{open ? '×' : '≡'}</span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-[var(--line)] bg-[var(--bg)] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className={linkClass(id)}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

export default function App() {
  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme')
      if (saved === 'light' || saved === 'dark') document.documentElement.dataset.theme = saved
    } catch {
      /* storage can be unavailable */
    }
  }, [])

  return (
    <div className="tech-bg min-h-screen text-ink">
      <NetworkBackground />
      <Navbar />

      <main id="main">
        <section id="home"><Home /></section>
        <section id="experience"><Experience /></section>
        <section id="projects"><Projects /></section>
        <section id="skills"><Skills /></section>
        <section id="resume"><Resume /></section>
        <section id="education"><Education /></section>
        <section id="contact"><Contact /></section>
      </main>

      <footer className="mt-16 border-t border-[var(--line)]">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-2 px-4 py-8 sm:flex-row sm:items-center sm:gap-4">
          <span className="font-mono text-xs text-mute">
            © {new Date().getFullYear()} Syed Muhammad Osama
          </span>
          <span className="hidden text-mute sm:inline">/</span>
          <a
            href="mailto:syedmuhammadosama581@gmail.com"
            className="font-mono text-xs text-mute transition-colors hover:text-signal"
          >
            syedosama478@gmail.com
          </a>
        </div>
      </footer>
    </div>
  )
}