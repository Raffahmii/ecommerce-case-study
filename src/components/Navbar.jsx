import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { motion } from 'motion/react'
import { site } from '../data/site'

const anchors = [
  { id: 'overview',  label: 'Overview' },
  { id: 'analisis',  label: 'Analisis' },
  { id: 'insight',   label: 'Insight' },
  { id: 'bukti',     label: 'Bukti' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('overview')
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Track active section
  useEffect(() => {
    if (!onHome) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )
    anchors.forEach((a) => {
      const el = document.getElementById(a.id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [onHome])

  const anchorHref = (id) => (onHome ? `#${id}` : `/#${id}`)

  return (
    // TAMBAHKAN hidden md:block DI SINI BIAR HILANG DI MOBILE
    <header
      className={`hidden md:block fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-xl border-b border-line shadow-[0_1px_0_rgba(31,66,48,0.04)]'
          : 'bg-transparent'
      }`}
    >
      <div
        aria-hidden
        className={`absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent transition-opacity duration-300 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          to="/"
          aria-label={`${site.name} — beranda`}
          className="group relative flex items-center"
        >
          <motion.span
            aria-hidden
            className="absolute inset-0 rounded-xl bg-brand-400/30"
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeOut' }}
          />
          <motion.span
            whileHover={{ rotate: 6, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 text-white grid place-items-center font-bold text-sm shadow-md ring-1 ring-brand-700/30"
          >
            <span className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative">{site.initials}</span>
          </motion.span>
        </Link>

        <div className="hidden md:flex items-center gap-1 relative">
          {anchors.map((a) => {
            const isActive = onHome && active === a.id
            return (
              <a
                key={a.id}
                href={anchorHref(a.id)}
                className={`relative px-4 py-2 text-sm rounded-lg transition-colors ${
                  isActive
                    ? 'text-brand-800 font-medium'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-brand-100 rounded-lg -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {a.label}
              </a>
            )
          })}
        </div>

        <motion.a
          href={site.mainPortfolioUrl}
          target="_blank"
          rel="noreferrer noopener"
          whileHover={{ y: -1 }}
          whileTap={{ y: 0 }}
          className="hidden md:inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-brand-700 to-brand-800 hover:from-brand-800 hover:to-brand-900 text-white text-sm font-medium px-4 py-2 shadow-sm hover:shadow-md transition-all"
        >
          Portfolio Utama
          <ExternalLink size={14} className="transition-transform group-hover:translate-x-0.5" />
        </motion.a>
      </nav>
    </header>
  )
}