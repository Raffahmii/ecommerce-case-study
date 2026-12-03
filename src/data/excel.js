// Semua angka dibangun dari analysis.json, bukan diketik manual,
// jadi tidak bisa melenceng dari data dan baris tidak terpotong.
// Format en-US sengaja dipakai agar sama dengan tampilan file .xlsx aslinya.
import analysis from './generated/analysis.json'

const int = (n) => n.toLocaleString('en-US')
const usd = (n) =>
  '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

const { kpi, monthly, category, payment, dayOfWeek, hour, discount, states } = analysis

export const excelPivots = [
  {
    id: 'kpi-summary',
    title: 'KPI Summary',
    description: 'Ringkasan eksekutif: revenue, order, AOV, rata-rata diskon.',
    data: {
      columns: ['Metrik', 'Nilai'],
      rows: [
        ['Total Revenue', usd(kpi.revenue)],
        ['Total Orders', int(kpi.rows)],
        ['Average Order Value', usd(kpi.aov)],
        ['Average Discount', `${kpi.avg_discount.toFixed(2)}%`],
      ],
    },
  },
  {
    id: 'monthly-trend',
    title: 'Monthly Trend',
    description: `Revenue dan order per bulan (${monthly.length} baris).`,
    data: {
      columns: ['Bulan', 'Orders', 'Revenue'],
      rows: monthly.map((m) => [m.Month_Year, int(m.orders), usd(m.revenue)]),
    },
  },
  {
    id: 'category-perf',
    title: 'Category Performance',
    description: 'Revenue, unit, dan rata-rata per kategori.',
    data: {
      columns: ['Kategori', 'Orders', 'Revenue', 'Units', 'Avg Amount'],
      rows: category.map((c) => [
        c.ProductCategory, int(c.orders), usd(c.revenue), int(c.units), usd(c.avg_amount),
      ]),
    },
  },
  {
    id: 'payment-method',
    title: 'Payment Method',
    description: 'Orders dan revenue per metode bayar.',
    data: {
      columns: ['Metode', 'Orders', 'Revenue'],
      rows: payment.map((p) => [p.PaymentMethod, int(p.orders), usd(p.revenue)]),
    },
  },
  {
    id: 'day-of-week',
    title: 'Day of Week',
    description: 'Revenue per hari — semua merata.',
    data: {
      columns: ['Hari', 'Orders', 'Revenue'],
      rows: dayOfWeek.map((d) => [d.Day, int(d.orders), usd(d.revenue)]),
    },
  },
  {
    id: 'hour-of-day',
    title: 'Hour of Day',
    description: `Revenue per jam (${hour.length} baris). Merata juga.`,
    data: {
      columns: ['Jam', 'Orders', 'Revenue'],
      rows: hour.map((h) => [`${String(h.Hour).padStart(2, '0')}:00`, int(h.orders), usd(h.revenue)]),
    },
  },
  {
    id: 'discount-impact',
    title: 'Discount Impact',
    description: 'Revenue per rentang diskon.',
    data: {
      columns: ['Rentang', 'Orders', 'Revenue', 'Avg Amount'],
      rows: discount.map((d) => [d.DiscountRange, int(d.orders), usd(d.revenue), usd(d.avg_amount)]),
    },
  },
  {
    id: 'top-location',
    title: 'Top Location',
    description: 'Top 10 state — parsing alamat.',
    data: {
      columns: ['State', 'Orders', 'Revenue'],
      rows: states.top.slice(0, 10).map((s) => [s.State, int(s.orders), usd(s.revenue)]),
    },
  },
]
