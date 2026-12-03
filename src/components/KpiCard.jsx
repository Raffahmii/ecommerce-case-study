import { motion, useReducedMotion } from 'motion/react'
import CountUp from './CountUp'

export default function KpiCard({ item, index = 0 }) {
  const reduce = useReducedMotion()
  const Icon = item.icon
  const featured = item.featured

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -3 }}
      className={`group relative overflow-hidden rounded-2xl border p-4 sm:p-6 transition-shadow hover:shadow-lg ${
        item.wide ? 'col-span-2 lg:col-span-1' : ''
      } ${
        featured
          ? 'bg-brand-700 border-brand-700 text-white'
          : 'bg-white border-line hover:border-brand-300'
      }`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full transition-transform duration-500 group-hover:scale-125 ${
          featured ? 'bg-white/10' : 'bg-brand-50'
        }`}
      />

      <div className="relative flex items-start justify-between gap-3">
        <p
          className={`text-[11px] sm:text-xs font-semibold uppercase tracking-wider ${
            featured ? 'text-brand-100' : 'text-muted'
          }`}
        >
          {item.label}
        </p>
        {Icon && (
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${
              featured ? 'bg-white/15 text-white' : 'bg-brand-100 text-brand-800'
            }`}
          >
            <Icon size={18} />
          </span>
        )}
      </div>

      <div
        className={`relative mt-4 flex items-baseline gap-1 whitespace-nowrap font-extrabold tracking-tight tabular-nums ${
          item.wide ? 'text-3xl' : 'text-xl'
        } sm:text-3xl ${featured ? 'text-white' : 'text-brand-800'}`}
      >
        {item.prefix && (
          <span className={`text-base sm:text-xl ${featured ? 'text-brand-100' : 'text-brand-600'}`}>
            {item.prefix}
          </span>
        )}
        <CountUp value={item.value} decimals={item.decimals || 0} suffix={item.suffix || ''} />
      </div>

      {item.note && (
        <p
          className={`relative mt-2 text-[11px] sm:text-xs leading-snug ${
            featured ? 'text-brand-100/90' : 'text-muted'
          }`}
        >
          {item.note}
        </p>
      )}
    </motion.div>
  )
}
