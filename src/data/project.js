export const project = {
  title: 'E-commerce Business Performance & Customer Segmentation Analysis',
  subtitle: 'Dari 100.000 baris transaksi ke keputusan bisnis',
  status: 'In Progress', // ganti ke 'Completed' setelah Tableau selesai
  hasTableau: false,

  summaryCards: [
    { key: 'dataset',  label: 'Dataset', value: '100.000 transaksi',       note: '10 kolom asli + 3 turunan' },
    { key: 'periode',  label: 'Periode',  value: 'Apr 2023 – Apr 2024',     note: '13 bulan, Apr 2023 parsial' },
    { key: 'tools',    label: 'Tools',    value: 'Python, SQL, Excel',     note: 'Tableau menyusul' },
    { key: 'cakupan',  label: 'Cakupan',  value: '4 kategori, 4 metode bayar', note: '95.215 pelanggan unik' },
    { key: 'output',   label: 'Output',   value: '5 pilar analisis',       note: 'SQL, Excel, notebook' },
    { key: 'status',   label: 'Status',   value: 'In Progress',            note: 'Tableau menyusul' },
  ],

  workflow: [
    { step: '01', title: 'Raw data',       note: '100.000 baris CSV' },
    { step: '02', title: 'Data cleaning',  note: 'Python + Pandas' },
    { step: '03', title: 'EDA',            note: 'Notebook 05' },
    { step: '04', title: 'SQL analysis',   note: 'PostgreSQL' },
    { step: '05', title: 'Excel dashboard',note: '8 pivot table' },
    { step: '06', title: 'Tableau',        note: 'menyusul', pending: true },
    { step: '07', title: 'Insight',        note: 'Rekomendasi bisnis' },
  ],

  questions: [
    {
      id: 'sales',
      title: 'Sales performance',
      desc: 'Bagaimana tren revenue bulanan, kategori mana yang paling besar kontribusinya, dan kapan jam/hari tersibuk?',
    },
    {
      id: 'customer',
      title: 'Customer behavior',
      desc: 'Siapa pelanggan bernilai tinggi, berapa repeat rate, dan bagaimana segmentasi RFM-nya?',
    },
    {
      id: 'optimization',
      title: 'Business optimization',
      desc: 'Apakah diskon besar benar-benar menaikkan penjualan? Wilayah dan metode bayar mana yang perlu perhatian?',
    },
  ],
}