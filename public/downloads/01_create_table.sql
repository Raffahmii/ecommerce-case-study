-- -- Hapus Table jika sudah ada
-- DROP TABLE IF EXISTS retail_transaction;
-- DROP TABLE IF EXISTS retail_transactions;

-- -- Buat Table retail_transactions Untuk Nampung Data Ecommerce
-- CREATE TABLE retail_transactions (
--     CustomerID INT,
--     ProductID VARCHAR(50),
--     Quantity INT,
--     Price NUMERIC(10, 2),
--     TransactionDate TIMESTAMP,
--     PaymentMethod VARCHAR(50),
--     StoreLocation Text,
--     ProductCategory VARCHAR(50),
--     "DiscountApplied(%)" NUMERIC(5, 2),
--     TotalAmount NUMERIC(12, 2),
--     Year INT,
--     Month INT,
--     Month_Year VARCHAR(20)
-- );

select count(*) from retail_transactions;