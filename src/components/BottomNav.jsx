import { useLocation, useNavigate } from 'react-router-dom'
import { Home, BarChart3, Lightbulb, FolderOpen, User } from 'lucide-react'
import { site } from '../data/site'

const SUB_PAGES = ['/sql', '/excel', '/notebooks', '/data']

const items = [
  { label: 'Home',      icon: Home,       anchor: 'overview' },
  { label: 'Analisis',  icon: BarChart3,  anchor: 'analisis' },
  { label: 'Insight',   icon: Lightbulb,  anchor: 'insight' },
  { label: 'Bukti',     icon: FolderOpen, anchor: 'bukti', matchPrefix: SUB_PAGES },
  { label: 'Portfolio', icon: User,       href: site.mainPortfolioUrl, external: true },
]

export default function BottomNav() {
  const { pathname, hash } = useLocation()
  const navigate = useNavigate()
  
  const handleNav = (item) => {
    if (item.external) return
    
    // Kalau lagi gak di home, balik ke home dulu bawa hash-nya
    if (pathname !== '/') {
      navigate(`/#${item.anchor}`)
    } else {
      // Kalau udah di home, scroll smooth ke section
      const el = document.getElementById(item.anchor)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        // Update hash di URL tanpa reload
        window.history.replaceState(null, '', `#${item.anchor}`)
      }
    }
  }

  const checkActive = (item) => {
    if (item.external) return false
    // Cek kalau lagi di sub-halaman (misal /sql) dan klik "Bukti"
    if (item.matchPrefix && item.matchPrefix.some((p) => pathname.startsWith(p))) {
      return true
    }
    // Cek kalau lagi di Home dan hash cocok
    if (pathname === '/' && (hash === `#${item.anchor}` || (!hash && item.anchor === 'overview'))) {
      return true
    }
    return false
  }

  return (
    <nav
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/90 backdrop-blur-xl border-t border-line safe-bottom shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.05)]"
      aria-label="Navigasi utama"
    >
      <ul className="grid grid-cols-5 h-16">
        {items.map((item) => {
          const Icon = item.icon
          const isActive = checkActive(item)

          const content = (
            <div className="relative flex flex-col items-center justify-center w-full h-full gap-1 group">
              {/* Indikator Garis Atas */}
              {isActive && (
                <span className="absolute top-0 w-8 h-0.5 bg-brand-600 rounded-b-full shadow-[0_0_8px_rgba(63,138,95,0.8)]" />
              )}
              
              <Icon
                size={20}
                strokeWidth={isActive ? 2.5 : 2}
                className={`transition-all duration-300 ${
                  isActive ? 'text-brand-700 -translate-y-0.5' : 'text-muted group-hover:text-brand-500'
                }`}
              />
              
              <span
                className={`text-[10px] transition-colors ${
                  isActive ? 'text-brand-800 font-bold' : 'text-muted font-medium'
                }`}
              >
                {item.label}
              </span>
            </div>
          )

          return (
            <li key={item.label}>
              {item.external ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex flex-col items-center justify-center w-full h-full hover:bg-brand-50 transition-colors"
                >
                  {content}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => handleNav(item)}
                  aria-current={isActive ? 'page' : undefined}
                  className="w-full h-full hover:bg-brand-50 transition-colors"
                >
                  {content}
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </nav>
  )
}