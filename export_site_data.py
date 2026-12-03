"""Hasilkan src/data/generated/analysis.json dari dataset yang sudah dibersihkan.

Pemakaian (di folder repo website):
    python export_site_data.py "../ecommerce-business-analysis/data/processed/Retail_Transaction_Dataset_Cleaned_2.csv"
"""
import json
import sys
from pathlib import Path

import numpy as np
import pandas as pd

SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(
    "../ecommerce-business-analysis/data/processed/Retail_Transaction_Dataset_Cleaned_2.csv")
OUT = Path("src/data/generated")
OUT.mkdir(parents=True, exist_ok=True)

df = pd.read_csv(SRC)
df["TransactionDate"] = pd.to_datetime(df["TransactionDate"])
df = df.rename(columns={"DiscountApplied(%)": "Discount"})


def r(x, n=2):
    return None if pd.isna(x) else round(float(x), n)


def grp(key):
    g = df.groupby(key, observed=True).agg(
        orders=("TotalAmount", "size"),
        revenue=("TotalAmount", "sum"),
        units=("Quantity", "sum"),
        avg_amount=("TotalAmount", "mean"),
        avg_qty=("Quantity", "mean"),
        avg_price=("Price", "mean"),
    )
    g["share_pct"] = g["revenue"] / g["revenue"].sum() * 100
    return g.round(2).reset_index().to_dict("records")


# ---- pelanggan ----
cust = df.groupby("CustomerID").agg(
    orders=("TotalAmount", "size"),
    spend=("TotalAmount", "sum"),
    last=("TransactionDate", "max"),
)
ref = df["TransactionDate"].max() + pd.Timedelta(days=1)
cust["recency"] = (ref - cust["last"]).dt.days
cust["R"] = pd.qcut(cust["recency"].rank(method="first"), 4, labels=[4, 3, 2, 1]).astype(int)
cust["M"] = pd.qcut(cust["spend"].rank(method="first"), 4, labels=[1, 2, 3, 4]).astype(int)
cust["segment"] = np.select(
    [(cust.R >= 3) & (cust.M >= 3), (cust.R <= 2) & (cust.M >= 3), (cust.R >= 3) & (cust.M <= 2)],
    ["Active High-Value", "At-Risk High-Value", "Recent Low-Value"],
    default="Dormant Low-Value",
)

# ---- lokasi (state dari akhir alamat; AA/AE/AP = alamat militer) ----
df["State"] = df["StoreLocation"].str.extract(r"\b([A-Z]{2})\s+\d{5}(?:-\d{4})?\s*$")[0]
unmatched = int(df["State"].isna().sum())
df["State"] = df["State"].fillna("Unknown")

# ---- rentang diskon (>= x dan < y) ----
df["DiscountRange"] = pd.cut(df["Discount"], [0, 5, 10, 15, 20.001], right=False,
                             labels=["0-5%", "5-10%", "10-15%", "15-20%"])

days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
df["Day"] = df["TransactionDate"].dt.day_name()
df["Hour"] = df["TransactionDate"].dt.hour

counts, edges = np.histogram(df["TotalAmount"], bins=40)
q = df.groupby("ProductCategory")["TotalAmount"].quantile([0.25, 0.5, 0.75]).unstack().round(2)
q.columns = ["q1", "median", "q3"]
share = pd.crosstab(df["ProductCategory"], df["PaymentMethod"], normalize="index").mul(100).round(2)

analysis = {
    "kpi": {
        "rows": len(df),
        "revenue": r(df["TotalAmount"].sum()),
        "aov": r(df["TotalAmount"].mean()),
        "avg_qty": r(df["Quantity"].mean()),
        "avg_price": r(df["Price"].mean()),
        "avg_discount": r(df["Discount"].mean()),
        "customers": int(len(cust)),
        "repeat_customers": int((cust["orders"] > 1).sum()),
        "repeat_pct": r((cust["orders"] > 1).mean() * 100),
        "date_min": str(df["TransactionDate"].min()),
        "date_max": str(df["TransactionDate"].max()),
    },
    "monthly": grp("Month_Year"),
    "category": grp("ProductCategory"),
    "payment": grp("PaymentMethod"),
    "discount": grp("DiscountRange"),
    "correlations": {
        "discount_vs_amount": r(df["Discount"].corr(df["TotalAmount"]), 3),
        "discount_vs_qty": r(df["Discount"].corr(df["Quantity"]), 3),
        "qty_vs_amount": r(df["Quantity"].corr(df["TotalAmount"]), 3),
        "price_vs_amount": r(df["Price"].corr(df["TotalAmount"]), 3),
    },
    "dayOfWeek": pd.DataFrame(grp("Day")).set_index("Day").reindex(days).reset_index().to_dict("records"),
    "hour": grp("Hour"),
    "histogram": {"edges": [r(e) for e in edges], "counts": counts.tolist()},
    "categoryQuartiles": q.reset_index().to_dict("records"),
    "customerFrequency": cust["orders"].clip(upper=4).value_counts().sort_index()
        .rename_axis("orders").reset_index(name="customers").to_dict("records"),
    "topCustomers": cust.sort_values("spend", ascending=False).head(10)[["orders", "spend"]]
        .round(2).reset_index().to_dict("records"),
    "rfmSegments": cust.groupby("segment").agg(customers=("spend", "size"), avg_spend=("spend", "mean"),
                                               avg_orders=("orders", "mean")).round(2).reset_index().to_dict("records"),
    "states": {"unmatched_rows": unmatched, "top": sorted(grp("State"), key=lambda x: -x["revenue"])[:15]},
    "paymentByCategory": share.reset_index().to_dict("records"),
}

with open(OUT / "analysis.json", "w", encoding="utf-8") as f:
    json.dump(analysis, f, ensure_ascii=False, indent=1, default=lambda o: o.item() if hasattr(o, "item") else str(o))

print(json.dumps(analysis["kpi"], indent=1))
print("OK ->", OUT / "analysis.json")
