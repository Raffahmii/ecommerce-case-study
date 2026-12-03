import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Halaman tidak ditemukan — Case Study', 'Halaman yang kamu cari tidak ditemukan.')
  return (
    <section className="max-w-xl mx-auto px-4 py-24 text-center">
      <p className="text-sm font-semibold tracking-wider uppercase text-brand-700">404</p>
      <h1 className="mt-3 text-3xl font-bold text-ink">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-muted">Mungkin URL-nya salah ketik, atau halaman ini belum ada.</p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-medium px-5 py-3"
      >
        <ArrowLeft size={16} /> Kembali ke Beranda
      </Link>
    </section>
  )
}