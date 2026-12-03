export const datasetDictionary = [
  { column: 'CustomerID',     type: 'integer',  desc: 'ID pelanggan (14 – 999.997)',       example: '109318' },
  { column: 'ProductID',      type: 'string',   desc: 'Kode produk kasar (A–D)',           example: 'C' },
  { column: 'Quantity',       type: 'integer',  desc: 'Jumlah unit yang dibeli',            example: '8' },
  { column: 'Price',          type: 'float',    desc: 'Harga per unit dalam USD',          example: '54.15' },
  { column: 'TransactionDate',type: 'timestamp',desc: 'Waktu transaksi',                    example: '2023-12-26 12:32' },
  { column: 'PaymentMethod',  type: 'string',   desc: 'Cash / Credit Card / Debit Card / PayPal', example: 'Cash' },
  { column: 'StoreLocation',  type: 'string',   desc: 'Alamat toko (parsing untuk state)', example: '176 Andrew Cliffs...' },
  { column: 'ProductCategory',type: 'string',   desc: 'Books / Clothing / Electronics / Home Decor', example: 'Books' },
  { column: 'DiscountApplied',type: 'float',    desc: 'Diskon (%) 0–20',                  example: '14.0' },
  { column: 'TotalAmount',    type: 'float',    desc: 'Nilai transaksi (USD)',            example: '$186,670,995.00' },
  { column: 'Year',           type: 'integer',  desc: 'Tahun (turunan)',                  example: '2023' },
  { column: 'Month',          type: 'integer',  desc: 'Bulan (turunan)',                  example: '12' },
  { column: 'Month_Year',     type: 'string',   desc: 'Label bulan-tahun (turunan)',      example: '2023-12' },
];

export const cleaningSteps = [
  'Hapus whitespace berlebih di kolom kategorikal.',
  'Konversi `TransactionDate` ke `datetime64` di Pandas.',
  'Validasi `DiscountApplied` dalam rentang 0–20.',
  'Cek outlier `TotalAmount` dan `Quantity` (tidak ada yang perlu dihapus).',
  'Feature engineering: `Year`, `Month`, `Month_Year`.',
  'Hapus duplikasi baris (0 duplikat ditemukan).',
  'Export ke `Retail_Transaction_Dataset_Cleaned_2.csv`.',
];

export const limitations = [
  { title: 'Tidak ada profit/cost',  desc: 'Kolom cost dan profit tidak tersedia, jadi margin tidak bisa dihitung.' },
  { title: 'ProductID kasar',        desc: 'Hanya A, B, C, D — bukan produk nyata. Tidak bisa analisis per produk.' },
  { title: 'Rentang 13 bulan',       desc: 'Apr 2023 – Apr 2024. Seasonality setahun penuh tidak valid.' },
  { title: 'Dataset sangat merata',  desc: 'Distribusi kategori dan metode bayar nyaris 25%. Insight dominan sulit dicari.' },
  { title: 'CustomerID acak',        desc: 'Sebagian besar pelanggan hanya muncul satu kali (repeat rate 4,85%).' },
];