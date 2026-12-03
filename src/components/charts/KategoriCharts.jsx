import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts'
import ChartCard from '../ChartCard'
import analysis from '../../data/generated/analysis.json'
import { fmtUSD, fmtJt, fmtInt } from '../../lib/format'

const brand = '#3F8A5F'
const brandLight = '#A5D4B6'
const colors = [brand, brandLight, '#7BBF95', '#C9E6D4']

const TT = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="rounded-xl bg-white border border-line shadow-lg p-3 text-xs">
      <p className="font-semibold text-ink">{d.ProductCategory}</p>
      <p className="text-muted mt-1">Revenue: <b className="text-ink">{fmtUSD(d.revenue)}</b></p>
      <p className="text-muted">Unit: <b className="text-ink">{fmtInt(d.units)}</b></p>
    </div>
  )
}

export function CategoryBar() {
  return (
    <ChartCard title="Revenue per Kategori" subtitle="Keempat kategori nyaris kompak — selisih < 1,5%">
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={analysis.category} layout="vertical" margin={{ left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4F3EA" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} tickFormatter={(v) => fmtJt(v)} />
          <YAxis type="category" dataKey="ProductCategory" tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} width={80} />
          <Tooltip content={<TT />} />
          <Bar dataKey="revenue" radius={[0, 6, 6, 0]}>
            {analysis.category.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function CategoryBox() {
  const data = analysis.categoryQuartiles
  return (
    <ChartCard title="Sebaran Nilai Transaksi per Kategori" subtitle="Q1 – Median – Q3 (dalam USD)">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {data.map((d) => (
          <div key={d.ProductCategory} className="rounded-xl bg-brand-50 p-3 text-xs">
            <p className="font-semibold text-ink text-[11px] mb-2">{d.ProductCategory}</p>
            <div className="space-y-1.5">
              <Row label="Q3" value={d.q3} />
              <Row label="Median" value={d.median} highlight />
              <Row label="Q1" value={d.q1} />
            </div>
          </div>
        ))}
      </div>
    </ChartCard>
  )
}

function Row({ label, value, highlight }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted">{label}</span>
      <span className={highlight ? 'font-bold text-brand-800' : 'text-ink'}>{fmtUSD(value, 2)}</span>
    </div>
  )
}