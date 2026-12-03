import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { ArrowLeft, Download, Table } from 'lucide-react'
import { Link } from 'react-router-dom'
import { excelPivots } from '../data/excel'
import ResultTable from '../components/ResultTable'

export default function ExcelExplorer() {
  useDocumentTitle('Excel Explorer — Case Study', 'Delapan pivot table dan dashboard Excel.')
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink mb-6">
        <ArrowLeft size={14} /> Kembali
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-semibold tracking-wider uppercase text-brand-700">Deep-Dive</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-ink mt-1">Excel Explorer</h1>
          <p className="mt-2 text-muted max-w-2xl">Dashboard Excel punya angka rusak sebelum diperbaiki. Semua angka di sini diambil langsung dari <code className="text-[12px] px-1 py-0.5 bg-brand-50 rounded">analysis.json</code>.</p>
        </div>
        <a href="/downloads/analysis_dashboard.xlsx" download className="inline-flex items-center gap-1.5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-sm font-medium px-4 py-2">
          <Download size={14} /> Unduh .xlsx
        </a>
      </div>

      <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
        <strong>Catatan:</strong> Excel versi lama menampilkan angka yang salah (Total Revenue $353 M). Versi di bawah sudah menggunakan angka yang benar.
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {excelPivots.map((p) => (
          <div key={p.id} className="rounded-2xl border border-line bg-white p-5">
            <div className="flex items-center gap-2 mb-2">
              <Table size={14} className="text-brand-700" />
              <h3 className="text-sm font-bold text-ink">{p.title}</h3>
            </div>
            <p className="text-xs text-muted mb-3">{p.description}</p>
            <div className={p.data.rows.length > 10 ? 'max-h-80 overflow-y-auto rounded-xl' : ''}>
              <ResultTable columns={p.data.columns} rows={p.data.rows} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}