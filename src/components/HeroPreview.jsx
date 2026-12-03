import { motion, useReducedMotion } from 'motion/react'
import analysis from '../data/generated/analysis.json'
import { fmtUSD, fmtJt, fmtInt } from '../lib/format'

export default function HeroPreview() {
  const reduce = useReducedMotion()
  const { kpi, category } = analysis

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24, rotate: -1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      {/* Glow orbit di belakang card */}
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[2rem] bg-brand-200/40 blur-2xl"
      />
      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-3xl ring-1 ring-brand-200/60"
        animate={reduce ? undefined : { scale: [1, 1.02, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Card utama */}
      <div className="relative card-soft overflow-hidden">
        {/* Header jendela */}
        <div className="flex items-center gap-1.5 px-4 py-3 bg-brand-50 border-b border-line">
          <span className="w-2.5 h-2.5 rounded-full bg-brand-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-brand-200" />
          <span className="w-2.5 h-2.5 rounded-full bg-brand-100" />
          <span className="ml-2 text-xs text-muted">dashboard preview</span>
        </div>

        <div className="p-5 sm:p-6 space-y-4">
          {/* Tiga tile KPI */}
          <div className="grid grid-cols-3 gap-2.5">
            <Tile label="Revenue" value={fmtJt(kpi.revenue, 2)} delay={0.1} />
            <Tile label="Transaksi" value={fmtInt(kpi.rows)} delay={0.2} />
            <Tile label="AOV" value={fmtUSD(kpi.aov, 2)} delay={0.3} />
          </div>

          {/* Chart mockup dengan shimmer */}
          <div className="relative h-28 rounded-xl bg-gradient-to-b from-brand-100 to-brand-50 overflow-hidden">
            {/* shimmer sweep */}
            {!reduce && (
              <motion.div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
              />
            )}
            <div className="absolute inset-x-4 bottom-3 flex items-end gap-1.5 h-20">
              {[40, 55, 48, 62, 58, 70, 66, 72, 60, 68, 74, 65].map((h, i) => (
                <motion.div
                  key={i}
                  initial={reduce ? false : { height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.04, ease: 'easeOut' }}
                  className="flex-1 bg-brand-500/80 rounded-sm"
                />
              ))}
            </div>
          </div>

          {/* Chip kategori */}
          <div className="grid grid-cols-4 gap-2 text-center">
            {category.map((c, i) => (
              <motion.div
                key={c.ProductCategory}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.08, duration: 0.4 }}
                className="rounded-lg bg-brand-50 py-2 text-[11px] text-brand-800 font-medium hover:bg-brand-100 transition-colors"
              >
                {c.ProductCategory}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function Tile({ label, value, delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="rounded-xl bg-white border border-line p-3 hover:border-brand-300 transition-colors"
    >
      <p className="text-[10px] uppercase tracking-wider text-muted">{label}</p>
      <p className="mt-1 text-sm sm:text-base font-bold text-brand-800 tabular-nums">
        {value}
      </p>
    </motion.div>
  )
}