-- Kita Check Beberapa Query Analitik Penting Yang Biasa Nya Di Cari Sama Stakeholders atau Perusahaan Retail
-- Seperti :
-- Total Pendapatan Keseluruhan & Per Bulan
-- Kategori Produk Dengan Penjualan Tertinggi
-- Metode Pembayaran Yang Paling Sering Digunakan
-- Analisis Pengaruh Diskon Terhadap Total Penjualan

-- SELECT * FROM retail_transactions LIMIT 10;

-- 1. Total Keseluruhan Pendapatan dan Jumlah Transaksi
SELECT
    COUNT(*) AS total_transactions,
    SUM("TotalAmount") AS total_revenue,
    AVG("TotalAmount") AS avg_transaction_value
FROM retail_transactions;

-- 2. Pendapatan Per Bulan ( Monthly Revenue )
SELECT
    "Month_Year",
    COUNT(*) AS total_orders,
    SUM("TotalAmount") AS monthly_revenue
FROM retail_transactions
GROUP BY "Month_Year"
ORDER BY "total_orders" ASC;

-- 3. Performa Penjualan Berdasarkan Kategori Produk ( Product Category Performance )
SELECT
    "ProductCategory",
    SUM("Quantity") AS total_items_sold,
    SUM("TotalAmount") AS category_revenue
FROM retail_transactions
GROUP BY "ProductCategory"
ORDER BY category_revenue DESC;

-- 4. Metode Pembayaran Yang Paling Sering Digunakan ( Most Used Payment Method )
SELECT
    "PaymentMethod",
    COUNT(*) AS usage_count,    
    SUM("TotalAmount") AS total_revenue_by_method
FROM retail_transactions
GROUP BY "PaymentMethod"
ORDER BY usage_count DESC;
