// Semua angka di website memakai locale id-ID (titik ribuan, koma desimal)
// supaya konsisten antara teks, KPI, tooltip chart, dan hero.
const num = (n, min = 0, max = min) =>
  n.toLocaleString('id-ID', { minimumFractionDigits: min, maximumFractionDigits: max })

export function fmtUSD(n, decimals = 0) {
  return `$${num(n, decimals)}`
}

// 24833495 -> "$24,8 jt"
export function fmtJt(n, decimals = 1) {
  return `$${num(n / 1e6, decimals)} jt`
}

export function fmtPct(n, decimals = 2) {
  return `${num(n, decimals)}%`
}

export function fmtInt(n) {
  return num(n)
}
