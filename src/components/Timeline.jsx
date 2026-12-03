import { motion, useReducedMotion } from 'motion/react'
import { Clock } from 'lucide-react'

export default function Timeline({ steps = [] }) {
  const reduce = useReducedMotion()

  return (
    <div className="relative">
      {/* Garis horizontal desktop: dari tengah dot pertama ke tengah dot terakhir (7 kolom -> 1/14 = 7,14%) */}
      <div
        aria-hidden
        className="absolute left-[7.14%] right-[7.14%] top-5 hidden h-0.5 bg-line lg:block"
      >
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-brand-400 via-brand-600 to-brand-400"
          initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
        />
      </div>

      {/* Garis vertikal mobile/tablet */}
      <div
        aria-hidden
        className="absolute bottom-5 left-5 top-5 w-0.5 -translate-x-1/2 bg-gradient-to-b from-brand-400 via-brand-300 to-line lg:hidden"
      />

      <ol className="relative grid grid-cols-1 gap-7 lg:grid-cols-7 lg:gap-3">
        {steps.map((s, i) => (
          <motion.li
            key={s.step}
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
            className="relative flex items-start gap-4 lg:flex-col lg:items-center lg:gap-4"
          >
            {/* Dot */}
            <span
              className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-bold ring-4 ring-white ${
                s.pending
                  ? 'border border-dashed border-brand-300 bg-brand-50 text-muted'
                  : 'bg-brand-700 text-white shadow-md shadow-brand-700/20'
              }`}
            >
              {s.pending ? <Clock size={16} /> : s.step}
            </span>

            {/* Teks */}
            <div className="min-w-0 pt-1 lg:pt-0 lg:text-center">
              <p
                className={`text-sm font-semibold leading-snug ${
                  s.pending ? 'text-muted' : 'text-ink'
                }`}
              >
                {s.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{s.note}</p>
              {s.pending && (
                <span className="mt-2 inline-block rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-700 ring-1 ring-brand-200">
                  menyusul
                </span>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
