import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowRight,
  FileText,
  Sparkles,
  ChevronDown,
  Eye,
  DollarSign,
  Receipt,
  ShoppingCart,
  Repeat,
  Percent,
  Package,
} from 'lucide-react'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import Typewriter from '../components/Typewriter'
import Marquee from '../components/Marquee'
import HeroPreview from '../components/HeroPreview'
import Reveal from '../components/Reveal'
import SectionHeader from '../components/SectionHeader'
import QuestionCard from '../components/QuestionCard'
import SummaryCard from '../components/SummaryCard'
import KpiCard from '../components/KpiCard'
import Timeline from '../components/Timeline'
import Lightbox from '../components/Lightbox'
import PillarSection from '../components/PillarSection'
import InsightCard from '../components/InsightCard'
import RecommendationCard from '../components/RecommendationCard'
import ResourceCard from '../components/ResourceCard'
import Gallery from '../components/Gallery'
import AuthorCard from '../components/AuthorCard'

import { project } from '../data/project'
import { pillars } from '../data/pillars'
import { insights } from '../data/insights'
import { recommendations } from '../data/recommendations'
import { resources } from '../data/resources'
import analysis from '../data/generated/analysis.json'

// Chart per Pilar (Batch 3)
import { MonthlyTrend, DayOfWeekBar, HourBar } from '../components/charts/WaktuCharts'
import { CategoryBar, CategoryBox } from '../components/charts/KategoriCharts'
import { DiscountBar, CorrelationCard } from '../components/charts/DiskonCharts'
import { FrequencyBar, TopCustomersTable, RfmSegments } from '../components/charts/PelangganCharts'
import { StatesBar, PaymentPie, PaymentByCategory } from '../components/charts/LokasiCharts'

const TYPEWRITER_WORDS = ['100.000 baris transaksi', '1 cerita bisnis']
const MARQUEE_ITEMS = ['Python', 'Pandas', 'SQL', 'Excel', 'Tableau', 'NumPy', 'Matplotlib']

export default function Home() {
  useDocumentTitle(
    'E-commerce Business Performance & Customer Segmentation Analysis — M Raffa Izzel Hendro',
    'Case study analisis 100.000 transaksi e-commerce: revenue, kategori, diskon, pelanggan, dan lokasi.'
  )

  const [lightboxOpen, setLightboxOpen] = useState(false)
  const previewImages = [
    {
      src: '/assets/charts/dashboard-excel-preview.png',
      alt: 'Preview dashboard eksekutif',
      caption: 'Executive Sales Performance Dashboard',
    },
  ]

  return (
    <>
      <Hero onPreviewClick={() => setLightboxOpen(true)} />

      {/* ── 1. Pertanyaan Bisnis ─────────────────────────── */}
      <section id="pertanyaan" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <Reveal>
          <SectionHeader
            eyebrow="Pertanyaan Bisnis"
            title="Tiga pertanyaan yang menggerakkan analisis"
            desc="Sebelum masuk ke chart dan angka, kita perlu tahu apa yang sebenarnya ingin dijawab. Ketiga pertanyaan ini membingkai seluruh case study."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {project.questions.map((q, i) => (
            <QuestionCard key={q.id} item={q} index={i} />
          ))}
        </div>
      </section>

      {/* ── 2. Ringkasan ─────────────────────────────────── */}
      <section id="ringkasan" className="border-y border-line bg-brand-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <Reveal>
            <SectionHeader
              eyebrow="Ringkasan"
              title="Project dalam enam kartu"
              desc="Sekilas tentang dataset, periode, tools, cakupan, output, dan status pengerjaan."
            />
          </Reveal>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.summaryCards.map((s, i) => (
              <SummaryCard key={s.key} item={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. KPI ───────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <Reveal>
          <SectionHeader
            eyebrow="KPI Utama"
            title="Angka yang harus kamu tahu dulu"
            desc="Semua angka berasal langsung dari dataset yang telah dibersihkan, bukan estimasi."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          <KpiCard
            index={0}
            item={{
              label: 'Total Revenue',
              icon: DollarSign,
              featured: true,
              wide: true,
              prefix: '$',
              value: analysis.kpi.revenue,
              decimals: 0,
              note: 'akumulasi Apr 2023–Apr 2024',
            }}
          />
          <KpiCard
            index={1}
            item={{
              label: 'Transaksi',
              icon: Receipt,
              value: analysis.kpi.rows,
              decimals: 0,
              note: 'baris data bersih',
            }}
          />
          <KpiCard
            index={2}
            item={{
              label: 'Avg. Order Value',
              icon: ShoppingCart,
              prefix: '$',
              value: analysis.kpi.aov,
              decimals: 2,
              note: 'rata-rata per transaksi',
            }}
          />
          <KpiCard
            index={3}
            item={{
              label: 'Repeat Rate',
              icon: Repeat,
              value: analysis.kpi.repeat_pct,
              decimals: 2,
              suffix: '%',
              note: `${analysis.kpi.repeat_customers.toLocaleString('id-ID')} pelanggan`,
            }}
          />
          <KpiCard
            index={4}
            item={{
              label: 'Diskon Rata-rata',
              icon: Percent,
              value: analysis.kpi.avg_discount,
              decimals: 2,
              suffix: '%',
              note: 'rentang 0–20%',
            }}
          />
          <KpiCard
            index={5}
            item={{
              label: 'Qty / Transaksi',
              icon: Package,
              wide: true,
              value: analysis.kpi.avg_qty,
              decimals: 2,
              note: 'rata-rata unit',
            }}
          />
        </div>
      </section>

      {/* ── 4. Alur Kerja ────────────────────────────────── */}
      <section className="border-y border-line bg-brand-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <Reveal>
            <SectionHeader
              eyebrow="Alur Kerja"
              title="Tujuh langkah, satu cerita utuh"
              desc="Dari CSV mentah sampai rekomendasi bisnis, semua tahap terlihat dan bisa diaudit."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-12 rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8 lg:p-10">
              <Timeline steps={project.workflow} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── 5. Lima Pilar Analisis ───────────────────────── */}
      <section id="analisis" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <Reveal>
          <SectionHeader
            eyebrow="Lima Pilar Analisis"
            title="Dari banyak sudut, satu cerita yang utuh"
            desc="Setiap pilar punya satu pertanyaan, satu temuan utama, dan limitasi yang ditulis terang."
          />
        </Reveal>

        <div className="mt-12 space-y-16">
          {/* Pilar 1: Waktu */}
          <PillarSection pillar={pillars[0]}>
            <MonthlyTrend />
            <div className="grid md:grid-cols-2 gap-4">
              <DayOfWeekBar />
              <HourBar />
            </div>
          </PillarSection>

          {/* Pilar 2: Kategori */}
          <PillarSection pillar={pillars[1]} reversed>
            <CategoryBar />
            <CategoryBox />
          </PillarSection>

          {/* Pilar 3: Diskon */}
          <PillarSection pillar={pillars[2]}>
            <div className="grid md:grid-cols-2 gap-4">
              <DiscountBar />
              <CorrelationCard />
            </div>
          </PillarSection>

          {/* Pilar 4: Pelanggan */}
          <PillarSection pillar={pillars[3]} reversed>
            <div className="grid md:grid-cols-2 gap-4">
              <FrequencyBar />
              <RfmSegments />
            </div>
            <TopCustomersTable />
          </PillarSection>

          {/* Pilar 5: Lokasi & Pembayaran */}
          <PillarSection pillar={pillars[4]}>
            <div className="grid md:grid-cols-2 gap-4">
              <StatesBar />
              <PaymentPie />
            </div>
            <PaymentByCategory />
          </PillarSection>
        </div>
      </section>

      {/* ── 6. Key Insights ──────────────────────────────── */}
      <section id="insight" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 border-t border-line">
        <Reveal>
          <SectionHeader
            eyebrow="Key Insights"
            title="Apa yang sebenarnya diceritakan data ini?"
            desc="Empat temuan utama yang membentuk rekomendasi bisnis di bawah."
          />
        </Reveal>
        <div className="mt-10 grid sm:grid-cols-2 gap-5">
          {insights.map((item, i) => (
            <InsightCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </section>

      {/* ── 7. Rekomendasi ───────────────────────────────── */}
      <section className="bg-brand-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-brand-300">Rekomendasi Bisnis</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold leading-tight">Langkah apa yang sebaiknya diambil?</h2>
              <p className="mt-3 text-brand-200 leading-relaxed">Setiap rekomendasi di bawah ini diturunkan langsung dari insight di atas. Bukan tebakan, tapi kesimpulan dari data.</p>
            </div>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {recommendations.map((item, i) => (
              <RecommendationCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. Limitasi & Catatan Jujur ──────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 bg-white">
        <Reveal>
          <SectionHeader
            eyebrow="Catatan Jujur"
            title="Apa yang tidak bisa dijawab oleh data ini?"
            desc="Menulis limitasi bukan tanda kelemahan, tapi tanda analis yang paham batas datanya."
          />
        </Reveal>
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-line p-5 bg-amber-50/30">
            <h3 className="text-sm font-bold text-ink">Tidak ada data profit/cost</h3>
            <p className="mt-1 text-sm text-muted">Karena tidak ada kolom cost, margin per kategori tidak bisa dihitung. Efisiensi diskon hanya bisa diukur dari revenue.</p>
          </div>
          <div className="rounded-2xl border border-line p-5 bg-amber-50/30">
            <h3 className="text-sm font-bold text-ink">ProductID hanya A, B, C, D</h3>
            <p className="mt-1 text-sm text-muted">Tidak ada nama produk atau SKU nyata. Analisis produk terpaksa dilakukan di level kategori, bukan per item.</p>
          </div>
          <div className="rounded-2xl border border-line p-5 bg-amber-50/30">
            <h3 className="text-sm font-bold text-ink">Periode 13 bulan</h3>
            <p className="mt-1 text-sm text-muted">April 2023 bersifat parsial (hanya 264 transaksi). Klaim musiman setahun penuh tidak valid.</p>
          </div>
          <div className="rounded-2xl border border-line p-5 bg-amber-50/30">
            <h3 className="text-sm font-bold text-ink">Dataset sangat merata</h3>
            <p className="mt-1 text-sm text-muted">Distribusi kategori dan metode bayar nyaris sempurna 25%. Insight yang dihasilkan lebih banyak bersifat "tidak ada yang dominan".</p>
          </div>
        </div>
      </section>

      {/* ── 9. Bukti & Unduhan ───────────────────────────── */}
      <section id="bukti" className="bg-brand-50 border-y border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
          <Reveal>
            <SectionHeader
              eyebrow="Bukti & Unduhan"
              title="Periksa sendiri, bukan cuma percaya"
              desc="Semua klaim di halaman ini bisa dilacak ke file aslinya. Unduh atau buka langsung."
            />
          </Reveal>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.map((item) => (
              <ResourceCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 10. Gallery ──────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <Reveal>
          <SectionHeader
            eyebrow="Gallery"
            title="Output visual dari notebook"
            desc="Chart-chart ini dirender ulang dengan Recharts di atas, tapi PNG asli dari notebook EDA tetap disimpan untuk verifikasi."
          />
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10">
            <Gallery />
          </div>
        </Reveal>
      </section>

      {/* ── 11. Author & CTA ─────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <Reveal>
          <AuthorCard />
        </Reveal>
      </section>

      {/* Lightbox Global */}
      <Lightbox
        open={lightboxOpen}
        images={previewImages}
        index={0}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  )
}

function Hero({ onPreviewClick }) {
  const reduce = useReducedMotion()

  return (
    <section
      id="overview"
      className="relative flex min-h-[calc(100svh-8rem)] md:min-h-[calc(100svh-4rem)] flex-col overflow-hidden"
    >
      {/* Blob dekoratif */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-40 w-[32rem] h-[32rem] rounded-full bg-brand-100/70 blur-3xl"
        animate={reduce ? undefined : { x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-32 w-96 h-96 rounded-full bg-brand-50 blur-3xl"
        animate={reduce ? undefined : { x: [0, -20, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative flex flex-1 flex-col justify-center w-full max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12 items-center">
          <div className="text-center lg:text-left">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 text-brand-800 text-xs font-semibold px-3 py-1 ring-1 ring-brand-200 shadow-sm">
                <Sparkles size={12} /> Case Study
              </span>
            </motion.div>

            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink leading-[1.1]"
            >
              E-commerce Business{' '}
              <span className="text-brand-700">Performance</span> &amp; Customer{' '}
              <span className="relative inline-block">
                <span className="relative z-10">Segmentation</span>
                <motion.span
                  aria-hidden
                  initial={reduce ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                  className="absolute inset-x-0 bottom-1 h-3 bg-brand-200/70 origin-left rounded"
                />
              </span>{' '}
              Analysis
            </motion.h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-4 text-base sm:text-lg text-muted max-w-xl mx-auto lg:mx-0"
            >
              Dari{' '}
              <Typewriter
                words={TYPEWRITER_WORDS}
                className="text-brand-700 font-semibold"
              />{' '}
              ke keputusan bisnis yang lebih jelas.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <a
                href="#pertanyaan"
                className="group inline-flex items-center gap-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-medium px-5 py-3 transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                Mulai Baca{' '}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#bukti"
                className="group inline-flex items-center gap-2 rounded-xl bg-white border border-line hover:border-brand-300 text-ink font-medium px-5 py-3 transition-all hover:shadow-md hover:-translate-y-0.5"
              >
                <FileText size={16} /> Lihat Bukti
              </a>
            </motion.div>
          </div>

          <div className="lg:pl-4">
            <button
              type="button"
              onClick={onPreviewClick}
              aria-label="Perbesar preview dashboard"
              className="block w-full text-left group relative"
            >
              <HeroPreview />
              <span className="absolute -bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-white text-brand-800 text-[11px] font-medium rounded-full px-3 py-1 shadow-md inline-flex items-center gap-1">
                <Eye size={12} /> Perbesar
              </span>
            </button>
          </div>
        </div>

        {!reduce && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="hidden lg:flex mt-8 flex-col items-center gap-1 text-muted text-[11px]"
          >
            <span>scroll</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown size={16} />
            </motion.div>
          </motion.div>
        )}
      </div>

      <div className="relative">
        <Marquee items={MARQUEE_ITEMS} />
      </div>
    </section>
  )
}