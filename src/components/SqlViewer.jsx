import { useMemo, useState } from 'react'
import { Copy, Check, Database } from 'lucide-react'

const KEYWORDS = [
  'SELECT', 'FROM', 'WHERE', 'GROUP BY', 'ORDER BY', 'LIMIT', 'JOIN', 'LEFT', 'RIGHT',
  'INNER', 'OUTER', 'ON', 'AS', 'WITH', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END', 'HAVING',
  'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'ROUND', 'EXTRACT', 'SUBSTRING', 'TO_CHAR',
  'FILTER', 'DISTINCT', 'DESC', 'ASC', 'AND', 'OR', 'NOT', 'IN', 'IS', 'NULL', 'BETWEEN',
  'OVER', 'PARTITION BY', 'UNION', 'ALL',
]

// Satu regex dengan NAMED group (tidak ada capture group bersarang yang menggeser indeks).
// Urutan penting: komentar -> string -> identifier ber-kutip -> keyword -> angka.
const TOKEN = new RegExp(
  [
    String.raw`(?<comment>--[^\n]*)`,
    String.raw`(?<string>'(?:[^']|'')*')`,
    String.raw`(?<ident>"[^"\n]*")`,
    String.raw`(?<keyword>\b(?:${KEYWORDS.map((k) => k.replace(' ', String.raw`\s+`)).join('|')})\b)`,
    String.raw`(?<number>\b\d+(?:\.\d+)?\b)`,
  ].join('|'),
  'gi'
)

const CLS = {
  comment: 'text-emerald-400 italic',
  string: 'text-amber-300',
  ident: 'text-teal-200',
  keyword: 'text-pink-300 font-semibold',
  number: 'text-sky-300',
}

export function tokenize(sql) {
  const out = []
  let last = 0
  for (const m of sql.matchAll(TOKEN)) {
    if (m.index > last) out.push({ text: sql.slice(last, m.index), cls: '' })
    const type = Object.keys(m.groups).find((k) => m.groups[k] !== undefined)
    out.push({ text: m[0], cls: CLS[type] })
    last = m.index + m[0].length
  }
  if (last < sql.length) out.push({ text: sql.slice(last), cls: '' })
  return out
}

export default function SqlViewer({ sql = '', sqlId = '' }) {
  const [copied, setCopied] = useState(false)
  const tokens = useMemo(() => tokenize(sql), [sql])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sql)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      /* clipboard bisa ditolak (mis. http non-localhost); abaikan */
    }
  }

  return (
    <div className="relative rounded-2xl overflow-hidden border border-brand-800/30">
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#1E2B24] border-b border-brand-800/40">
        <div className="flex items-center gap-2 text-[11px] text-brand-300 font-mono">
          <Database size={12} /> {sqlId || 'query.sql'}
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1 text-[11px] text-brand-200 hover:text-white px-2 py-1 rounded-md hover:bg-white/5 transition-colors"
        >
          {copied ? <><Check size={12} /> tersalin</> : <><Copy size={12} /> copy</>}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto bg-[#14201A] text-slate-200 text-xs leading-relaxed font-mono">
        <code>
          {tokens.map((t, i) =>
            t.cls ? <span key={i} className={t.cls}>{t.text}</span> : t.text
          )}
        </code>
      </pre>
    </div>
  )
}
