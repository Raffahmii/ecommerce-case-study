-- File disini ber tujuan untuk menjawab lebih spesifik ke bagian objective.txt di folder reports/

-- 1. Analisis Dampak Diskon (Discount Impact Analysis)
-- Mengelompokkan range diskon untuk melihat efektivitasnya terhadap total penjualan & quantity
SELECT
    CASE
        WHEN "DiscountApplied(%)" BETWEEN 0 AND 5 THEN '0-5%'
        WHEN "DiscountApplied(%)" BETWEEN 5 AND 10 THEN '5-10%'
        WHEN "DiscountApplied(%)" BETWEEN 10 AND 15 THEN '10-15%'
        ELSE '15-20%'
    END AS discount_range,
    COUNT(*) AS total_transactions,
    SUM("Quantity") AS total_items_sold,
    SUM("TotalAmount") AS total_revenue,
    AVG("TotalAmount") AS avg_revenue_per_transaction
FROM retail_transactions
GROUP BY discount_range
ORDER BY discount_range ASC;

-- 2. Perilaku Pelanggan (Top 10 Customers)
-- Mencari pelanggan dengan total pengeluaran kumulatif tertinggi
SELECT
    "CustomerID",
    COUNT(*) As frequency_orders,
    SUM("TotalAmount") AS lifetime_spend,
    AVG("TotalAmount") AS avg_order_value
FROM retail_transactions
GROUP BY "CustomerID"
ORDER BY lifetime_spend DESC
LIMIT 10;

-- 3. Persentase Repeat Order Customers
-- Menghitung berapa banyak pelanggan yang belanja lebih dari 1 kali
WITH customer_orders as (
    SELECT 
        "CustomerID", 
        COUNT(*) AS total_orders
    FROM retail_transactions
    GROUP BY "CustomerID"
)
SELECT
    COUNT(CASE WHEN total_orders > 1 THEN 1 END) AS repeat_customers,
    COUNT(CASE WHEN total_orders = 1 THEN 1 END) AS one_time_customers,
    COUNT(*) AS total_unique_customers,
    ROUND(COUNT(CASE WHEN total_orders > 1 THEN 1 END) * 100 / COUNT(*), 2) AS repeat_customer_percentage
FROM customer_orders;

-- 4. Pola Waktu Transaksi (Peak Days & Peak Hours)
-- Mengecek hari dalam seminggu dan jam teramai transaksi
SELECT
    TO_CHAR("TransactionDate"::TIMESTAMP, 'Day') AS day_of_week,
    EXTRACT(HOUR FROM "TransactionDate"::TIMESTAMP) AS transaction_hour,
    COUNT(*) AS total_transactions,
    SUM("TotalAmount") AS hourly_revenue
FROM retail_transactions
GROUP BY day_of_week, transaction_hour
ORDER BY total_transactions DESC
LIMIT 10;