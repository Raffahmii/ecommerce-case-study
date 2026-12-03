export const notebooks = [
  {
    id: '01',
    title: '01 — Data Cleaning (Awal)',
    file: '01_data_cleaning.ipynb',
    summary: 'Memuat raw CSV, cek null, cek duplikat, dan perbaiki tipe data. Menghasilkan `Retail_Transaction_Dataset_Cleaned.csv`.',
    highlights: ['Cek missing values', 'Rename kolom', 'Parse TransactionDate'],
  },
  {
    id: '02',
    title: '02 — Data Cleaning (Lanjutan)',
    file: '02_data_cleaning.ipynb',
    summary: 'Menangani outlier TotalAmount, memvalidasi rentang DiscountApplied (0–20%), dan normalisasi StoreLocation.',
    highlights: ['Outlier check', 'Validasi diskon', 'Normalisasi alamat'],
  },
  {
    id: '03',
    title: '03 — Data Cleaning (Final)',
    file: '03_data_cleaning.ipynb',
    summary: 'Feature engineering: Year, Month, Month_Year. Menghasilkan `Retail_Transaction_Dataset_Cleaned_2.csv` yang dipakai di SQL dan Excel.',
    highlights: ['Kolom turunan', 'Export cleaned_2', 'Validasi akhir'],
  },
  {
    id: '04',
    title: '04 — Import to SQL',
    file: '04_import_to_sql.ipynb',
    summary: 'Koneksi ke PostgreSQL, buat tabel, dan bulk insert 100.000 baris. Cek jumlah baris setelah import.',
    highlights: ['psycopg2 / sqlalchemy', 'CREATE TABLE', 'Bulk insert'],
  },
  {
    id: '05',
    title: '05 — EDA & Visualization',
    file: '05_eda_visualization.ipynb',
    summary: '8 chart EDA: monthly trend, category bar, payment pie, boxplot, diskon scatter, distribution, heatmap korelasi, dan dashboard preview.',
    highlights: ['Matplotlib + Seaborn', '8 chart PNG', 'Insight EDA'],
  },
];