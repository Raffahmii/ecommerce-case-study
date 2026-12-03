import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { Lightbulb, AlertCircle, Code2 } from 'lucide-react'

export default function PillarSection({ pillar, children, reversed }) {
  const reduce = useReducedMotion()

  return (
    <motion.article
      id={pillar.id}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-8 items-start ${
        reversed ? 'lg:[&>*:first-child]:order-2' : ''
      }`}
    >
      <div className="lg:sticky lg:top-24">
        <div className="flex items-baseline gap-3">
          <span className="text-4xl font-extrabold text-brand-200 tabular-nums">{pillar.number}</span>
          <h3 className="text-xl sm:text-2xl font-bold text-ink">{pillar.title}</h3>
        </div>

        <p className="mt-4 text-sm text-muted leading-relaxed">
          <span className="font-semibold text-ink">Pertanyaan: </span>
          {pillar.question}
        </p>

        <div className="mt-4 rounded-xl bg-brand-50 border border-line p-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-800 mb-1.5">
            <Lightbulb size={14} /> Temuan
          </div>
          <p className="text-sm text-ink leading-relaxed">{pillar.finding}</p>
        </div>

        <div className="mt-3 rounded-xl bg-amber-50/60 border border-amber-200/60 p-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 mb-1.5">
            <AlertCircle size={14} /> Limitasi
          </div>
          <p className="text-xs text-amber-900/80 leading-relaxed">{pillar.limitation}</p>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {pillar.sqlRefs.map((ref) => (
            <Link
              key={ref}
              to={{ pathname: '/sql', hash: `#${ref}` }}
              className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full bg-brand-100 text-brand-800 hover:bg-brand-200 transition-colors font-medium"
            >
              <Code2 size={11} /> {ref}
            </Link>
          ))}
        </div>
      </div>

      <div className="space-y-4">{children}</div>
    </motion.article>
  )
}