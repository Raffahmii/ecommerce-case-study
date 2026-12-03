import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from 'recharts'
import ChartCard from '../ChartCard'
import analysis from '../../data/generated/analysis.json'
import { fmtUSD, fmtInt } from '../../lib/format'

const brand = '#3F8A5F'

export function FrequencyBar() {
  return (
    <ChartCard title="Distribusi Frekuensi Order" subtitle="90.594 pelanggan (95%) hanya bertransaksi sekali">
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={analysis.customerFrequency}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4F3EA" vertical={false} />
          <XAxis dataKey="orders" tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} tickFormatter={(v) => `${v}×`} />
          <YAxis tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v} />
          <Tooltip formatter={(v) => fmtInt(v)} />
          <Bar dataKey="customers" name="Pelanggan" fill={brand} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function TopCustomersTable() {
  return (
    <ChartCard title="Top 10 Pelanggan" subtitle="Berdasarkan total spend">
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-[10px] uppercase tracking-wider text-muted border-b border-line">
              <th className="text-left py-2 pr-3">Rank</th>
              <th className="text-left py-2 pr-3">CustomerID</th>
              <th className="text-right py-2 pr-3">Orders</th>
              <th className="text-right py-2">Spend</th>
            </tr>
          </thead>
          <tbody>
            {analysis.topCustomers.map((c, i) => (
              <tr key={c.CustomerID} className="border-b border-line/60 last:border-0 hover:bg-brand-50/60 transition-colors">
                <td className="py-1.5 pr-3 text-muted">#{i + 1}</td>
                <td className="py-1.5 pr-3 font-medium text-ink tabular-nums">{c.CustomerID}</td>
                <td className="py-1.5 pr-3 text-right tabular-nums">{c.orders}</td>
                <td className="py-1.5 text-right font-semibold text-brand-700 tabular-nums">{fmtUSD(c.spend, 2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ChartCard>
  )
}

export function RfmSegments() {
  const colors = ['#3F8A5F', '#7BBF95', '#A5D4B6', '#C9E6D4']
  return (
    <ChartCard title="Segmen RFM" subtitle="4 segmen, jumlah merata">
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={analysis.rfmSegments} layout="vertical" margin={{ left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4F3EA" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
          <YAxis type="category" dataKey="segment" tick={{ fontSize: 10, fill: '#5C6B62' }} tickLine={false} width={120} />
          <Tooltip formatter={(v) => `${fmtInt(v)} pelanggan`} />
          <Bar dataKey="customers" radius={[0, 6, 6, 0]}>
            {analysis.rfmSegments.map((_, i) => <Cell key={i} fill={colors[i]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}