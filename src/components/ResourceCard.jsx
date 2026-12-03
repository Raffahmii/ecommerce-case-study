import { Link } from 'react-router-dom'
import { FileText, ArrowRight, ExternalLink, Code2, Table, BookOpen, Database } from 'lucide-react'

const icons = {
  SQL: Code2, Excel: Table, Jupyter: BookOpen, Dataset: Database, GitHub: ExternalLink,
}

export default function ResourceCard({ item }) {
  const Icon = icons[item.type] || FileText
  const external = !item.route
  const Wrapper = item.route ? Link : 'a'
  const wrapperProps = item.route
    ? { to: item.route }
    : { href: item.href, target: '_blank', rel: 'noreferrer noopener' }

  return (
    <Wrapper
      {...wrapperProps}
      className="group flex items-start gap-4 p-5 rounded-2xl border border-line bg-white hover:border-brand-300 hover:shadow-md transition-all"
    >
      <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-800 grid place-items-center shrink-0 group-hover:bg-brand-700 group-hover:text-white transition-colors">
        <Icon size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-ink truncate">{item.title}</h4>
          {item.meta && <span className="text-[10px] text-muted shrink-0">{item.meta}</span>}
        </div>
        <p className="mt-1 text-xs text-muted line-clamp-2">{item.desc}</p>
        <div className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-brand-700">
          {external ? 'Buka di GitHub' : 'Buka halaman'}
          {external ? (
            <ExternalLink size={12} className="transition-transform group-hover:translate-x-0.5" />
          ) : (
            <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          )}
        </div>
      </div>
    </Wrapper>
  )
}
