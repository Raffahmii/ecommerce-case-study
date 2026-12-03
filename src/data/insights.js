export const insights = [
  {
    id: 1,
    title: 'Revenue tinggi tapi bisa dibilang flat',
    metric: '$24,83 juta',
    desc: 'Total revenue dari Apr 2023 sampai Apr 2024 mencapai $24,8 juta. Tapi tren bulanannya (selain Apr 2023 yang parsial) sangat stabil di kisaran $2 juta. Tidak ada lonjakan musiman yang ekstrem.',
    implication: 'Tim bisnis tidak bisa hanya mengandalkan momentum musiman. Pertumbuhan harus diciptakan lewat strategi yang lebih terarah, bukan menunggu momen tertentu.',
  },
  {
    id: 2,
    title: 'Kategori produk sangat merata',
    metric: '~25% per kategori',
    desc: 'Books (25,2%), Clothing (25,0%), Electronics (25,0%), dan Home Decor (24,9%) memiliki kontribusi revenue yang hampir identik. Tidak ada satu kategori pun yang mendominasi.',
    implication: 'Risiko ketergantungan pada satu kategori rendah, tapi ini juga berarti tidak ada "cash cow" yang jelas. Perlu evaluasi margin per kategori untuk menentukan prioritas.',
  },
  {
    id: 3,
    title: 'Diskon besar tidak selalu menaikkan nilai transaksi',
    metric: 'Korelasi -0,088',
    desc: 'Transaksi dengan diskon 0-5% memiliki rata-rata nilai tertinggi ($268,71), sementara diskon 15-20% justru memiliki rata-rata terendah ($226,21). Korelasi diskon dengan TotalAmount negatif.',
    implication: 'Strategi diskon agresif tidak efektif dalam meningkatkan nilai keranjang. Diskon sebaiknya difokuskan pada akuisisi pelanggan baru atau produk slow-moving, bukan sebagai strategi umum.',
  },
  {
    id: 4,
    title: 'Pelanggan setia sangat langka',
    metric: 'Repeat rate 4,85%',
    desc: 'Dari 95.215 pelanggan unik, hanya 4.621 (4,85%) yang bertransaksi lebih dari sekali. Lebih dari 90% pelanggan hanya muncul satu kali dalam dataset.',
    implication: 'Fokus utama seharusnya pada strategi retensi (loyalty program, email marketing, personalisasi) karena biaya akuisisi pelanggan baru jauh lebih mahal.',
  },
];