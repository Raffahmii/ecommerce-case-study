import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

/**
 * BrowserRouter tidak mengurus scroll sama sekali. Komponen ini:
 *  - pindah halaman  -> scroll ke atas
 *  - ada #hash       -> scroll ke elemen itu (dicoba ulang karena halaman di-load lazy)
 *  - tombol Back     -> biarkan browser mengembalikan posisi scroll
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navType = useNavigationType()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      let tries = 0
      let timer
      const go = () => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ block: 'start' })
        } else if (tries++ < 30) {
          timer = setTimeout(go, 60)
        }
      }
      go()
      return () => clearTimeout(timer)
    }
    if (navType === 'POP') return
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash, key, navType])

  return null
}
