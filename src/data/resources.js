import { site } from './site'

// `route` = halaman internal (pakai <Link>), `href` = tautan luar.
// `meta` menggantikan `size` yang sebelumnya angka karangan; ukuran file asli tidak diketahui di kode.
export const resources = [
  {
    id: 'sql',
    title: 'SQL Queries',
    desc: 'Query SQL untuk membuat tabel, business analysis, dan advanced analysis, lengkap dengan snapshot hasilnya.',
    type: 'SQL',
    meta: '3 file .sql',
    route: '/sql',
  },
  {
    id: 'excel',
    title: 'Excel Dashboard',
    desc: 'Dashboard Excel dengan 8 pivot table dan executive dashboard.',
    type: 'Excel',
    meta: '.xlsx · 8 pivot',
    route: '/excel',
  },
  {
    id: 'notebooks',
    title: 'Python Notebooks',
    desc: '5 notebook mulai dari data cleaning, EDA, sampai import ke SQL. Bisa dibaca online atau diunduh.',
    type: 'Jupyter',
    meta: '5 notebook',
    route: '/notebooks',
  },
  {
    id: 'data',
    title: 'Dataset Dictionary',
    desc: 'Penjelasan 13 kolom, langkah cleaning, dan catatan limitasi.',
    type: 'Dataset',
    meta: '13 kolom',
    route: '/data',
  },
  {
    id: 'github',
    title: 'GitHub Repository',
    desc: 'Source code lengkap: notebook, SQL, Excel, dan file pendukung lainnya.',
    type: 'GitHub',
    meta: 'Repo',
    href: site.githubAnalysis,
  },
]
