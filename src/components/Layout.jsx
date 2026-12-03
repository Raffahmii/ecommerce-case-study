import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import BottomNav from './BottomNav'
import ScrollProgress from './ScrollProgress'
import ScrollManager from './ScrollManager'
import Footer from './Footer'

function Loading() {
  return (
    <div className="min-h-[60vh] grid place-items-center text-muted text-sm" role="status">
      Memuat…
    </div>
  )
}

export default function Layout() {
  return (
    // pb-16 (mobile) = tinggi BottomNav, supaya footer tidak tertutup
    <div className="min-h-screen flex flex-col bg-white pb-16 md:pb-0">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-brand-700 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Lewati ke konten
      </a>
      <ScrollManager />
      <ScrollProgress />
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 pt-16 outline-none">
        {/* Suspense di sini (bukan di App) supaya navbar & footer tidak hilang saat halaman di-load */}
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <BottomNav />
    </div>
  )
}
