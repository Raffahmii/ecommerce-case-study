export const sqlQueries = [
  {
    id: 'q-1',
    title: 'Total Revenue & KPI Utama',
    question: 'Berapa total revenue, jumlah transaksi, AOV, dan rata-rata diskon?',
    sql: `SELECT
  COUNT(*)                      AS total_orders,
  SUM("TotalAmount")            AS total_revenue,
  ROUND(AVG("TotalAmount"), 2)  AS avg_order_value,
  ROUND(AVG("DiscountApplied"), 2) AS avg_discount,
  ROUND(AVG("Quantity"), 2)     AS avg_quantity
FROM transactions;`,
    result: {
      columns: ['total_orders', 'total_revenue', 'avg_order_value', 'avg_discount', 'avg_quantity'],
      rows: [['100000', '$24,833,495.51', '$248.33', '10.02', '5.01']],
    },
    insight: 'Revenue total hampir $25 juta dengan AOV $248,33. Ini jadi baseline semua analisis.',
  },
  {
    id: 'q-2',
    title: 'Tren Revenue Bulanan',
    question: 'Bagaimana tren revenue per bulan dari Apr 2023 sampai Apr 2024?',
    sql: `SELECT
  "Month_Year",
  COUNT(*)              AS total_orders,
  ROUND(SUM("TotalAmount")::numeric, 2) AS revenue,
  ROUND(AVG("TotalAmount")::numeric, 2) AS avg_order_value
FROM transactions
GROUP BY "Month_Year"
ORDER BY "Month_Year" ASC;   -- diperbaiki: sebelumnya ORDER BY total_orders`,
    result: {
      columns: ['Month_Year', 'total_orders', 'revenue', 'avg_order_value'],
      rows: [
        ['2023-04', '264',     '$60,840.79',   '$230.46'],
        ['2023-05', '8,388',   '$2,099,576.10','$250.31'],
        ['2023-06', '8,243',   '$2,066,364.82','$250.68'],
        ['…',       '…',       '…',            '…'],
        ['2023-12', '8,473',   '$2,125,651.07','$250.87'],
        ['2024-01', '8,543',   '$2,128,345.28','$249.13'],
        ['2024-02', '8,076',   '$1,973,154.12','$244.32'],
        ['2024-03', '8,457',   '$2,108,248.04','$249.29'],
        ['2024-04', '7,657',   '$1,878,349.53','$245.31'],
      ],
    },
    insight: 'Apr 2023 hanya 264 transaksi karena periode parsial. Bulan lain stabil di $2 juta.',
  },
  {
    id: 'q-3',
    title: 'Dampak Diskon (tanpa overlap)',
    question: 'Bagaimana revenue tersebar di setiap rentang diskon?',
    sql: `SELECT
  CASE
    WHEN "DiscountApplied" >= 0  AND "DiscountApplied" < 5  THEN '0-5%'
    WHEN "DiscountApplied" >= 5  AND "DiscountApplied" < 10 THEN '5-10%'
    WHEN "DiscountApplied" >= 10 AND "DiscountApplied" < 15 THEN '10-15%'
    ELSE '15-20%'
  END AS discount_range,
  COUNT(*)                  AS total_orders,
  ROUND(SUM("TotalAmount")::numeric, 2) AS revenue,
  ROUND(AVG("TotalAmount")::numeric, 2) AS avg_amount
FROM transactions
GROUP BY discount_range
ORDER BY MIN("DiscountApplied");   -- diperbaiki: BETWEEN tumpang tindih di angka 5; urut numerik, bukan alfabet`,
    result: {
      columns: ['discount_range', 'total_orders', 'revenue', 'avg_amount'],
      rows: [
        ['0-5%',   '24,994', '$6,716,113.72', '$268.71'],
        ['5-10%',  '24,868', '$6,363,390.77', '$255.89'],
        ['10-15%', '25,022', '$6,072,474.27', '$242.69'],
        ['15-20%', '25,116', '$5,681,516.74', '$226.21'],
      ],
    },
    insight: 'Diskon 0-5% punya avg transaksi tertinggi ($268). Diskon 15-20% justru terendah ($226).',
  },
  {
    id: 'q-4a',
    title: 'Revenue per Hari',
    question: 'Hari apa yang paling ramai?',
    sql: `SELECT
  TO_CHAR("TransactionDate", 'FMDay') AS day_name,
  COUNT(*)              AS total_orders,
  ROUND(SUM("TotalAmount")::numeric, 2) AS revenue
FROM transactions
GROUP BY day_name
ORDER BY revenue DESC;`,
    result: {
      columns: ['day_name', 'total_orders', 'revenue'],
      rows: [
        ['Thursday', '14,344', '$3,604,946.27'],
        ['Saturday', '14,354', '$3,581,301.90'],
        ['Friday',   '14,252', '$3,547,941.97'],
        ['Wednesday','14,288', '$3,540,644.81'],
        ['Sunday',   '14,291', '$3,535,349.55'],
        ['Tuesday',  '14,212', '$3,529,847.98'],
        ['Monday',   '14,259', '$3,493,463.02'],
      ],
    },
    insight: 'Semua hari nyaris seragam ($3,49–$3,60 juta). Tidak ada hari dominan.',
  },
  {
    id: 'q-4b',
    title: 'Revenue per Jam',
    question: 'Jam berapa transaksi paling ramai?',
    sql: `SELECT
  EXTRACT(HOUR FROM "TransactionDate") AS hour_of_day,
  COUNT(*)              AS total_orders,
  ROUND(SUM("TotalAmount")::numeric, 2) AS revenue
FROM transactions
GROUP BY hour_of_day
ORDER BY hour_of_day ASC;   -- diperbaiki: dipisah dari query hari`,
    result: {
      columns: ['hour_of_day', 'total_orders', 'revenue'],
      rows: [
        ['0',  '4,118', '$1,043,570.70'],
        ['1',  '4,247', '$1,067,015.12'],
        ['2',  '4,135', '$1,036,084.69'],
        ['…',  '…',     '…'],
        ['23', '4,128', '$1,023,419.10'],
      ],
    },
    insight: 'Pola transaksi merata sepanjang 24 jam. Ini indikasi dataset sintetis.',
  },
  {
    id: 'q-5',
    title: 'Repeat Customer & AOV',
    question: 'Berapa banyak pelanggan yang repeat order?',
    sql: `WITH customer_orders AS (
  SELECT "CustomerID", COUNT(*) AS order_count,
         SUM("TotalAmount") AS total_spend
  FROM transactions
  GROUP BY "CustomerID"
)
SELECT
  COUNT(*) FILTER (WHERE order_count = 1) AS one_time,
  COUNT(*) FILTER (WHERE order_count > 1) AS repeat,
  ROUND(100.0 * COUNT(*) FILTER (WHERE order_count > 1) / COUNT(*), 2) AS repeat_pct
FROM customer_orders;   -- diperbaiki: pembagian integer jadi 100.0`,
    result: {
      columns: ['one_time', 'repeat', 'repeat_pct'],
      rows: [['90,594', '4,621', '4.85']],
    },
    insight: 'Repeat rate hanya 4,85%. Sebagian besar pelanggan hanya muncul sekali.',
  },
  {
    id: 'q-6',
    title: 'Top State & Payment Method',
    question: 'Wilayah dan metode bayar mana yang paling besar kontribusinya?',
    sql: `-- State: diambil dari parsing alamat StoreLocation (parah, tapi bisa)
SELECT
  SUBSTRING("StoreLocation" FROM '[A-Z]{2}$') AS state,
  COUNT(*)              AS total_orders,
  ROUND(SUM("TotalAmount")::numeric, 2) AS revenue
FROM transactions
GROUP BY state
ORDER BY revenue DESC
LIMIT 10;

-- Payment method
SELECT "PaymentMethod",
  COUNT(*)              AS total_orders,
  ROUND(SUM("TotalAmount")::numeric, 2) AS revenue
FROM transactions
GROUP BY "PaymentMethod"
ORDER BY revenue DESC;`,
    result: {
      columns: ['group', 'top_1', 'top_2', 'top_3'],
      rows: [
        ['State',   'AA ($913k)', 'AE ($898k)', 'AP ($880k)'],
        ['Payment', 'PayPal',     'Cash',       'Credit Card'],
      ],
    },
    insight: 'Kode AA/AE/AP mendominasi karena parsing alamat. Metode bayar nyaris 25% semua.',
  },
  {
    id: 'q-7',
    title: 'Revenue per Kategori',
    question: 'Kategori produk mana yang paling besar kontribusinya terhadap revenue?',
    sql: `SELECT
  "ProductCategory",
  COUNT(*)                              AS total_orders,
  SUM("Quantity")                       AS units,
  ROUND(SUM("TotalAmount")::numeric, 2) AS revenue,
  ROUND(100.0 * SUM("TotalAmount") / SUM(SUM("TotalAmount")) OVER (), 1) AS share_pct
FROM transactions
GROUP BY "ProductCategory"
ORDER BY revenue DESC;`,
    result: {
      columns: ['ProductCategory', 'total_orders', 'units', 'revenue', 'share_pct'],
      rows: [
        ['Books', '25,031', '126,047', '$6,257,837.04', '25.2'],
        ['Clothing', '25,056', '125,044', '$6,205,502.35', '25.0'],
        ['Electronics', '24,990', '125,347', '$6,196,734.76', '24.9'],
        ['Home Decor', '24,923', '124,491', '$6,173,421.36', '24.9'],
      ],
    },
    insight: 'Keempat kategori nyaris sama besar (24,9%–25,2%). Books memimpin tipis, tidak ada kategori dominan.',
  },
];
