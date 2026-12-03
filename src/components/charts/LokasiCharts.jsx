import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell } from 'recharts'
import ChartCard from '../ChartCard'
import analysis from '../../data/generated/analysis.json'
import { fmtUSD, fmtInt } from '../../lib/format'

const brand = '#3F8A5F'
const colors = ['#1F4230', '#3F8A5F', '#7BBF95', '#A5D4B6']

export function StatesBar() {
  const top = analysis.states.top.slice(0, 10)
  return (
    <ChartCard title="Top 10 State" subtitle="Kode AA/AE/AP dominan karena karakteristik alamat">
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={top} layout="vertical" margin={{ left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4F3EA" horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} tickFormatter={(v) => `$${(v / 1e3).toFixed(0)}k`} />
          <YAxis type="category" dataKey="State" tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} width={40} />
          <Tooltip formatter={(v) => fmtUSD(v)} />
          <Bar dataKey="revenue" radius={[0, 6, 6, 0]} fill={brand} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function PaymentPie() {
  return (
    <ChartCard title="Metode Bayar" subtitle="Keempat metode nyaris 25% masing-masing">
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie data={analysis.payment} dataKey="orders" nameKey="PaymentMethod" cx="50%" cy="50%" outerRadius={80} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
            {analysis.payment.map((_, i) => <Cell key={i} fill={colors[i]} />)}
          </Pie>
          <Tooltip formatter={(v) => `${fmtInt(v)} transaksi`} />
        </PieChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}

export function PaymentByCategory() {
  return (
    <ChartCard title="Metode Bayar per Kategori" subtitle="Distribusi % — nyaris seragam">
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={analysis.paymentByCategory}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E4F3EA" vertical={false} />
          <XAxis dataKey="ProductCategory" tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: '#5C6B62' }} tickLine={false} tickFormatter={(v) => `${v}%`} domain={[0, 35]} />
          <Tooltip formatter={(v) => `${v.toFixed(2)}%`} />
          <Bar dataKey="Cash" stackId="a" fill="#1F4230" />
          <Bar dataKey="Credit Card" stackId="a" fill="#3F8A5F" />
          <Bar dataKey="Debit Card" stackId="a" fill="#7BBF95" />
          <Bar dataKey="PayPal" stackId="a" fill="#A5D4B6" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  )
}