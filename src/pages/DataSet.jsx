import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { ArrowLeft, Database, AlertTriangle, ListChecks, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { datasetDictionary, cleaningSteps, limitations } from '../data/dataset'
import { site } from '../data/site'

export default function DataSet() {
  useDocumentTitle('Dataset — Case Study', 'Data dictionary 13 kolom, langkah cleaning, dan limitasi.')

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink mb-6">
        <ArrowLeft size={14} /> Kembali
      </Link>

      <div className="mb-8">
        <p className="text-xs font-semibold tracking-wider uppercase text-brand-700">Deep-Dive</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink mt-1">Dataset</h1>
        <p className="mt-2 text-muted max-w-2xl">Apa isinya, bagaimana dibersihkan, dan apa yang tidak bisa dijawab.</p>
      </div>

      {/* Dictionary */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-3">
          <Database size={16} className="text-brand-700" />
          <h2 className="text-lg font-bold text-ink">Data Dictionary — 13 kolom</h2>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full text-xs">
            <thead className="bg-brand-50">
              <tr>
                {['Kolom', 'Tipe', 'Deskripsi', 'Contoh'].map((h) => (
                  <th key={h} className="text-left px-3 py-2 text-[10px] uppercase tracking-wider text-muted font-semibold whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {datasetDictionary.map((d) => (
                <tr key={d.column} className="border-t border-line/60">
                  <td className="px-3 py-2 font-mono text-[11px] text-ink">{d.column}</td>
                  <td className="px-3 py-2 text-muted">{d.type}</td>
                  <td className="px-3 py-2 text-ink">{d.desc}</td>
                  <td className="px-3 py-2 text-muted font-mono text-[11px]">{d.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Cleaning */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-3">
          <ListChecks size={16} className="text-brand-700" />
          <h2 className="text-lg font-bold text-ink">Langkah Cleaning</h2>
        </div>
        <ol className="space-y-2 list-decimal list-inside text-sm text-muted">
          {cleaningSteps.map((s, i) => (
            <li key={i} className="pl-1 leading-relaxed">{s}</li>
          ))}
        </ol>
      </section>

      {/* Limitasi */}
      <section className="mb-12">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle size={16} className="text-amber-600" />
          <h2 className="text-lg font-bold text-ink">Limitasi</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
          {limitations.map((l, i) => (
            <div key={i} className="rounded-xl border border-amber-200/60 bg-amber-50/40 p-4">
              <p className="text-sm font-bold text-ink">{l.title}</p>
              <p className="mt-1 text-xs text-muted">{l.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sumber */}
      <section>
        <h2 className="text-lg font-bold text-ink mb-3">Sumber & Lisensi</h2>
        <div className="rounded-2xl border border-line bg-brand-50 p-5 text-sm text-ink">
          <p>Dataset asli tidak disalin ke repo website ini. Untuk data mentah dan cleaned version, buka repo analisis:</p>
          <a href={site.githubAnalysis} target="_blank" rel="noreferrer noopener" className="mt-2 inline-flex items-center gap-1 font-semibold text-brand-700 hover:underline">
            <ExternalLink size={14} /> {site.githubAnalysis}
          </a>
          <p className="mt-3 text-xs text-muted">Lisensi dataset mengikuti sumber aslinya (Kaggle).</p>
        </div>
      </section>
    </div>
  )
}