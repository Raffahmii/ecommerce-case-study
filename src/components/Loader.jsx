import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { site } from '../data/site'

// Loader hanya tampil sekali per sesi tab. Tanpa ini, setiap kali halaman
// di-reload / dibuka ulang pengunjung harus menunggu animasi ±1,6 detik lagi.
const SEEN_KEY = 'ra-loader-seen'
const seenBefore = () => {
  try { return sessionStorage.getItem(SEEN_KEY) === '1' } catch { return false }
}

export default function Loader({ children }) {
  const [loading, setLoading] = useState(() => !seenBefore())
  const [progress, setProgress] = useState(0)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (seenBefore()) return
    // Simulasi progress; sesuaikan durasi sesuai kebutuhan
    const start = performance.now()
    const duration = 1100
    let raf
    let timer
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      // Easing ease-out
      const eased = 1 - Math.pow(1 - p, 3)
      setProgress(Math.round(eased * 100))
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        timer = setTimeout(() => {
          try { sessionStorage.setItem(SEEN_KEY, '1') } catch { /* abaikan */ }
          setLoading(false)
        }, 200)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center"
          >
            {/* Blob dekoratif */}
            {!reduce && (
              <>
                <motion.div
                  aria-hidden
                  className="absolute w-[28rem] h-[28rem] rounded-full bg-brand-100/60 blur-3xl"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  aria-hidden
                  className="absolute w-72 h-72 rounded-full bg-brand-200/50 blur-3xl"
                  animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                />
              </>
            )}

            {/* Logo di tengah */}
            <motion.div
              initial={reduce ? false : { scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Ring berputar */}
              <motion.span
                aria-hidden
                className="absolute -inset-4 rounded-3xl border-2 border-brand-200 border-t-brand-600"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              />
              <span className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 text-white grid place-items-center font-bold text-xl shadow-lg">
                {site.initials}
              </span>
            </motion.div>

            {/* Nama */}
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="mt-8 text-sm font-semibold text-ink tracking-wide"
            >
              {site.name}
            </motion.p>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="mt-1 text-xs text-muted"
            >
              Memuat case study…
            </motion.p>

            {/* Progress bar */}
            <div className="mt-8 w-48 h-1 rounded-full bg-brand-100 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-brand-500 to-brand-700"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-[11px] text-muted tabular-nums">{progress}%</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Konten utama — fade in setelah loading */}
      <motion.div
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {children}
      </motion.div>
    </>
  )
}