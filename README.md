# ZAM OPERATION

Sistem operasi Restoran Zam Ikan Bakar (Lot 8, 9 dan 11): semakan kebersihan dan laporan harian supervisor.
Laman statik untuk GitHub Pages, dengan Supabase sebagai database, storan gambar dan API.

- `index.html` : laman staf, leader dan manager
- `config.js` : alamat API dan kunci awam
- Database dan fungsi `api` sudah dipasang dalam projek Supabase "ZAM OPERATION"

Jangan letak kunci `service_role` atau `secret` dalam repo ini.

## Order malam
- `order.html` : customer tulis order sendiri (`?m=12` untuk Meja 12)
- `cashier.html` : skrin cashier; order dikey in ke POS secara manual
- `pelayan.html` : pelayan semak meja mana sudah order (fungsi `meja`, login staf)
- `qr-meja.html` : cetak QR meja (`qrcode.js`, lesen MIT)
- Fungsi `pesanan` dan jadual `pesanan`, `pesanan_skrin`, `pesanan_tetap` dalam Supabase

## KPI
- `kpi.html` : kehadiran, prestasi kerja dan kenaikan gaji (Manager dan HR sahaja, disemak oleh fungsi `kpi`)
- Jadual `hr_rekod` dan `kpi_nilai`. Tiada jumlah gaji disimpan.
