# Samasta

Prototipe sistem orkestrasi desa wisata dengan tiga mode demo: **Wisatawan**, **Mitra UMKM**, dan **Pengurus Desa**. Peran dapat dicoba tanpa akun terverifikasi; fitur panduan dan checkout meminta akun demo lokal.

## Menjalankan

```bash
npm ci
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Build produksi:

```bash
npm run build
npm start
```

## Rute utama

- `/` — Isi jumlah orang, durasi, dan budget untuk mencari paket.
- `/hasil-paket` — Lihat estimasi paket katalog; lanjut ke desa dengan layanan yang tersedia.
- `/partner` — Mode Mitra UMKM.
- `/partner/apply` — Pilih Penginapan, Guide, atau UMKM untuk membuka dashboard mitra dengan profil contoh; tidak meminta data pribadi.
- `/admin` — Mode Pengurus Desa: ekstraksi chat warga dan persetujuan distribusi tamu.
- `/village/[id]` dan `/place/[id]` — Detail desa dan layanan wisata.

Gunakan **Role Switcher** di navbar atau tombol akun demo di halaman masuk untuk berpindah mode. Pembuatan profil demo tersedia di `/register`.

## Catatan demo

Pencarian chat, estimasi paket, parser aturan, persetujuan distribusi, dan akun demo adalah simulasi tanpa backend/model AI generatif. Checkout hanya meminta tanggal dan jumlah pengunjung; permintaan tidak dikirim ke Mitra. Dashboard hanya menghitung minat demo di browser yang sama; pendapatan dan dampak ekonomi nyata belum terukur. Profil dan data demo disimpan lokal, lalu dihapus saat keluar. Jangan gunakan data pribadi atau konfigurasi demo ini sebagai kontrol akses produksi.
