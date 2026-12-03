export default function SectionHeader({ eyebrow, title, desc, align = 'left' }) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : ''
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      {eyebrow && (
        <p className="text-xs font-semibold tracking-wider uppercase text-brand-700">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-ink leading-tight">
        {title}
      </h2>
      {desc && <p className="mt-3 text-muted leading-relaxed">{desc}</p>}
    </div>
  )
}