const MASK = 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)'

// Tidak pakai `gap` supaya lebar tiap set persis sama -> loop mulus tanpa "lompat".
// 4 salinan supaya tidak ada ruang kosong di layar lebar; animasi geser -50% = 2 salinan.
export default function Marquee({ items = [], className = '' }) {
  const loop = [...items, ...items, ...items, ...items]
  return (
    <div
      className={`relative overflow-hidden border-y border-line py-3 ${className}`}
      style={{ maskImage: MASK, WebkitMaskImage: MASK }}
    >
      <div className="flex w-max whitespace-nowrap animate-[marquee_32s_linear_infinite]">
        {loop.map((it, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length ? true : undefined}
            className="inline-flex items-center text-sm font-medium text-muted"
          >
            {it}
            <span className="mx-5 text-brand-300">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
