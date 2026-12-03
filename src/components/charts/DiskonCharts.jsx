import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import ChartCard from '../ChartCard'
import analysis from '../../data/generated/analysis.json'
import { fmtUSD, fmtJt } from '../../lib/format'

const brand = '#3F8A5F'

const TT = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="rounded-xl bg-white border border-line shadow-lg p-3 text-xs">
      <p className="font-semibold text-ink">{d.DiscountRange}</p>
      <p className="text-muted mt-1">Revenue: <b className="text-ink">{fmtUSD(d.revenue)}</b></p>
      <p className="text-muted">Avg transaksi: <b className="text-ink">{fmtUSD(d.avg_amount, 2)}</b></p>
    </div>
  )
}

export function DiscountBar() {
  return (
    <ChartCard title="Revenue per Rentang Diskon" subtitle="Diskon 0-5% menghasilkan revenue paling tinggi">
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={analysis.discount}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4F3EA" vertical={false} />
          <XAxis dataKey="DiscountRange" tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} tickFormatter={(v) => fmtJt(v)} />
          <Tooltip content={<TT />} />
          <Bar dataKey="revenue" name="Revenue" fill={brand} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function CorrelationCard() {
  const c = analysis.correlations
  return (
    <ChartCard title="Korelasi" subtitle="Lemah negatif = diskon tinggi tidak menaikkan nilai transaksi">
      <div className="grid grid-cols-2 gap-3">
        <Stat label="Diskon vs TotalAmount" value={c.discount_vs_amount} />
        <Stat label="Diskon vs Quantity" value={c.discount_vs_qty} />
        <Stat label="Qty vs TotalAmount" value={c.qty_vs_amount} />
        <Stat label="Price vs TotalAmount" value={c.price_vs_amount} />
      </div>
    </ChartCard>
  )
}

function Stat({ label, value }) {
  const color = value < -0.05 ? 'text-rose-600' : value > 0.4 ? 'text-brand-700' : 'text-ink'
  return (
    <div className="rounded-xl bg-brand-50 p-3">
      <p className="text-[10px] uppercase tracking-wider text-muted font-semibold">{label}</p>
      <p className={`mt-1 text-lg font-bold tabular-nums ${color}`}>{value.toFixed(3)}</p>
    </div>
  )
}