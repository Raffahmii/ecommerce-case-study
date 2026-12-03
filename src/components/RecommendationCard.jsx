import { motion, useReducedMotion } from 'motion/react'
import { Target } from 'lucide-react'

export default function RecommendationCard({ item, index }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="relative rounded-2xl border border-line bg-white p-6 hover:border-brand-400 hover:shadow-lg transition-all group"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[10px] font-bold uppercase tracking-wider bg-brand-100 text-brand-800 px-2 py-0.5 rounded">
          Berdasarkan Insight #{item.basedOnInsight}
        </span>
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${item.priority === 'Kritis' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'}`}>
          {item.priority}
        </span>
      </div>
      <h3 className="text-base font-bold text-ink group-hover:text-brand-700 transition-colors">
        {item.title}
      </h3>
      <p className="mt-2 text-sm text-muted leading-relaxed">{item.desc}</p>
      <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-brand-700">
        <Target size={14} /> Action item
      </div>
    </motion.div>
  )
}