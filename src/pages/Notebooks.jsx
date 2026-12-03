import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { ArrowLeft, BookOpen, Download, ExternalLink } from 'lucide-react'
import { Link } from 'react-router-dom'
import { notebooks } from '../data/notebooks'

export default function Notebooks() {
  useDocumentTitle('Notebooks — Case Study', 'Lima notebook Python dari cleaning sampai EDA.')

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-ink mb-6 transition-colors">
        <ArrowLeft size={14} /> Kembali ke Beranda
      </Link>

      <div className="mb-8">
        <p className="text-xs font-semibold tracking-wider uppercase text-brand-700">Deep-Dive</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-ink mt-1">Python Notebooks</h1>
        <p className="mt-2 text-muted max-w-2xl leading-relaxed">
          Lima notebook Python berisi alur kerja dari data mentah sampai siap dianalisis. 
          Klik <strong>"Buka versi baca"</strong> untuk melihat hasil render HTML, atau unduh <code>.ipynb</code> aslinya.
        </p>
      </div>

      <div className="space-y-4">
        {notebooks.map((nb) => {
          // Menghasilkan nama file html: "01_data_cleaning.ipynb" -> "01_data_cleaning.html"
          const htmlFileName = nb.file.replace('.ipynb', '.html')
          
          return (
            <div 
              key={nb.id} 
              className="rounded-2xl border border-line bg-white p-5 flex flex-col sm:flex-row sm:items-start gap-5 hover:border-brand-300 hover:shadow-sm transition-all"
            >
              {/* Nomor */}
              <div className="w-12 h-12 rounded-xl bg-brand-100 text-brand-800 grid place-items-center font-extrabold text-lg shrink-0">
                {nb.id}
              </div>

              {/* Konten */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <BookOpen size={16} className="text-brand-600" />
                  <h3 className="text-base font-bold text-ink">{nb.title}</h3>
                </div>
                
                <p className="mt-1.5 text-sm text-muted leading-relaxed">
                  {nb.summary}
                </p>
                
                {/* Badges */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {nb.highlights.map((h) => (
                    <span 
                      key={h} 
                      className="text-[10px] px-2.5 py-1 rounded-md bg-brand-50 text-brand-800 font-semibold tracking-wide"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                {/* Tombol Aksi */}
                <div className="mt-4 pt-4 border-t border-line/60 flex flex-wrap items-center gap-4">
                  <a 
                    href={`/notebooks/${htmlFileName}`} 
                    target="_blank" 
                    rel="noreferrer noopener" 
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-700 hover:text-brand-900 transition-colors"
                  >
                    <ExternalLink size={14} /> Buka versi baca
                  </a>
                  
                  <a 
                    href={`/downloads/${nb.file}`} 
                    download 
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-ink transition-colors"
                  >
                    <Download size={14} /> Unduh .ipynb
                  </a>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}