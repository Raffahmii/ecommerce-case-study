import { motion, useReducedMotion } from 'motion/react'
import { Lightbulb } from 'lucide-react'

export default function InsightCard({ item, index }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative rounded-2xl border border-line bg-white p-6 hover:border-brand-300 hover:shadow-md transition-all group overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-50 rounded-bl-[4rem] group-hover:bg-brand-100 transition-colors pointer-events-none" />
      <div className="flex items-start justify-between gap-4">
        <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-brand-100 text-brand-800 shrink-0">
          <Lightbulb size={18} />
        </div>
        <span className="text-3xl font-extrabold text-brand-200/50 tabular-nums leading-none">
          #{item.id}
        </span>
      </div>
      <h3 className="mt-4 text-base font-bold text-ink">{item.title}</h3>
      <p className="mt-1 text-xl font-extrabold text-brand-700 tabular-nums">
        {item.metric}
      </p>
      <p className="mt-2 text-sm text-muted leading-relaxed">{item.desc}</p>
      <div className="mt-4 pt-4 border-t border-line/60">
        <p className="text-xs font-semibold text-ink uppercase tracking-wider mb-1">Artinya:</p>
        <p className="text-sm text-muted leading-relaxed">{item.implication}</p>
      </div>
    </motion.div>
  )
}