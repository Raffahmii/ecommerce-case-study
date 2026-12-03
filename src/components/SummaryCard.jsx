import { motion, useReducedMotion } from 'motion/react'
import {
  Database,
  CalendarRange,
  Wrench,
  Layers,
  FileOutput,
  Activity,
} from 'lucide-react'

const iconMap = {
  dataset: Database,
  periode: CalendarRange,
  tools: Wrench,
  cakupan: Layers,
  output: FileOutput,
  status: Activity,
}

export default function SummaryCard({ item, index = 0 }) {
  const reduce = useReducedMotion()
  const Icon = iconMap[item.key] || Database

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: 'easeOut' }}
      whileHover={reduce ? undefined : { y: -3 }}
      className="group flex items-start gap-4 rounded-2xl border border-line bg-white p-5 transition-all hover:border-brand-300 hover:shadow-md"
    >
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-100 text-brand-800 transition-all duration-300 group-hover:scale-105 group-hover:bg-brand-700 group-hover:text-white">
        <Icon size={20} />
      </div>

      <div className="min-w-0">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          {item.label}
        </span>
        <p className="mt-1 text-base font-bold leading-snug text-ink">{item.value}</p>
        {item.note && (
          <p className="mt-1 text-xs leading-relaxed text-muted">{item.note}</p>
        )}
      </div>
    </motion.div>
  )
}
