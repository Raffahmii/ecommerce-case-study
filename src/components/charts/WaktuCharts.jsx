import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine,
} from 'recharts'
import ChartCard from '../ChartCard'
import analysis from '../../data/generated/analysis.json'
import { fmtUSD, fmtJt, fmtInt } from '../../lib/format'

const brand = '#3F8A5F'
const hh = (h) => String(h).padStart(2, '0')

const CustomTooltip = ({ active, payload, label, labelFormat }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl bg-white border border-line shadow-lg p-3 text-xs">
      <p className="font-semibold text-ink">{labelFormat ? labelFormat(label) : label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="text-muted mt-1">
          <span className="inline-block w-2 h-2 rounded-full mr-1.5" style={{ background: p.color }} />
          {p.name}: <span className="text-ink font-medium">{p.name.toLowerCase().includes('revenue') ? fmtUSD(p.value) : fmtInt(p.value)}</span>
        </p>
      ))}
    </div>
  )
}

export function MonthlyTrend() {
  const data = analysis.monthly
  return (
    <ChartCard title="Tren Revenue Bulanan" subtitle="Apr 2023 parsial — hanya 264 transaksi">
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4F3EA" />
          <XAxis dataKey="Month_Year" tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} tickFormatter={(v) => fmtJt(v)} />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine x="2023-04" stroke="#A5D4B6" strokeDasharray="3 3" label={{ value: 'parsial', position: 'top', fill: '#5C6B62', fontSize: 10 }} />
          <Line type="monotone" dataKey="revenue" name="Revenue" stroke={brand} strokeWidth={2.5} dot={{ fill: brand, r: 4 }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function DayOfWeekBar() {
  const data = analysis.dayOfWeek
  return (
    <ChartCard title="Revenue per Hari" subtitle="Tidak ada hari yang benar-benar dominan">
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4F3EA" vertical={false} />
          <XAxis dataKey="Day" tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} tickFormatter={(v) => v.slice(0, 3)} />
          <YAxis tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} tickFormatter={(v) => fmtJt(v)} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="revenue" name="Revenue" fill={brand} radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function HourBar() {
  const data = analysis.hour
  return (
    <ChartCard title="Revenue per Jam" subtitle="Pola merata sepanjang hari">
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4F3EA" vertical={false} />
          <XAxis dataKey="Hour" tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} interval={2} tickFormatter={hh} />
          <YAxis tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} tickFormatter={(v) => fmtJt(v)} />
          <Tooltip content={<CustomTooltip labelFormat={(h) => `${hh(h)}:00`} />} />
          <Bar dataKey="revenue" name="Revenue" fill={brand} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}