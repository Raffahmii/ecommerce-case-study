import { motion, useReducedMotion } from 'motion/react'
import { TrendingUp, Users, Settings2, ArrowRight } from 'lucide-react'

const iconMap = {
  sales: TrendingUp,
  customer: Users,
  optimization: Settings2,
}

// Tiap pertanyaan langsung ke pilar yang menjawabnya (id ada di data/pillars.js)
const targetMap = {
  sales: '#waktu',
  customer: '#pelanggan',
  optimization: '#diskon',
}

export default function QuestionCard({ item, index, href }) {
  const reduce = useReducedMotion()
  const Icon = iconMap[item.id] || TrendingUp
  const link = href ?? targetMap[item.id] ?? '#analisis'

  return (
    <motion.a
      href={link}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -4 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-white p-6 sm:p-7 transition-all hover:border-brand-300 hover:shadow-lg"
    >
      {/* Ornamen sudut */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-bl-[5rem] bg-brand-50 transition-colors group-hover:bg-brand-100"
      />
      {/* Nomor besar */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-5 top-3 text-4xl font-extrabold tabular-nums text-brand-200 transition-colors group-hover:text-brand-300"
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="relative flex flex-1 flex-col">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-800 transition-all duration-300 group-hover:scale-110 group-hover:bg-brand-700 group-hover:text-white">
          <Icon size={22} />
        </div>

        <h3 className="mt-5 text-lg font-bold leading-snug text-ink">{item.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.desc}</p>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs font-semibold text-brand-700">
          Lihat analisis
          <ArrowRight
            size={16}
            className="transition-transform group-hover:translate-x-1"
          />
        </div>
      </div>
    </motion.a>
  )
}
