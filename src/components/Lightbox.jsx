import { useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'motion/react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

export default function Lightbox({
  open,
  images = [],
  index = 0,
  onClose,
  onPrev,
  onNext,
}) {
  const reduce = useReducedMotion()
  const closeRef = useRef(null)
  const dialogRef = useRef(null)

  const handleKey = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose?.()
      if (e.key === 'ArrowRight' && images.length > 1) onNext?.()
      if (e.key === 'ArrowLeft' && images.length > 1) onPrev?.()
    },
    [onClose, onNext, onPrev, images.length]
  )

  useEffect(() => {
    if (!open) return
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [open, handleKey])

  // Trap focus
  const handleTab = (e) => {
    if (e.key !== 'Tab' || !dialogRef.current) return
    const focusables = dialogRef.current.querySelectorAll(
      'button, [href], [tabindex]:not([tabindex="-1"])'
    )
    if (!focusables.length) return
    const first = focusables[0]
    const last = focusables[focusables.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const current = images[index]

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          key="lightbox-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[90] bg-brand-900/85 backdrop-blur-sm grid place-items-center p-4"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={current.alt || 'Preview gambar'}
        >
          <motion.div
            ref={dialogRef}
            onKeyDown={handleTab}
            initial={reduce ? false : { scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Tutup"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/95 hover:bg-white text-ink grid place-items-center shadow-md transition-colors"
            >
              <X size={20} />
            </button>

            <img
              src={current.src}
              alt={current.alt || ''}
              className="w-full max-h-[80vh] object-contain rounded-2xl bg-white shadow-2xl"
              loading="lazy"
            />

            {current.caption && (
              <p className="mt-3 text-center text-sm text-brand-100/90">{current.caption}</p>
            )}

            {images.length > 1 && (
              <>
                <button
                  onClick={onPrev}
                  aria-label="Sebelumnya"
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-ink grid place-items-center shadow-md transition-colors"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={onNext}
                  aria-label="Berikutnya"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-ink grid place-items-center shadow-md transition-colors"
                >
                  <ChevronRight size={22} />
                </button>
                <p className="mt-3 text-center text-xs text-brand-200">
                  {index + 1} / {images.length}
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}