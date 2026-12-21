# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Warga Desa Cibungur (utama):** Mencari informasi layanan administrasi surat-menyurat, berita/pengumuman desa, serta saluran kontak dan aspirasi resmi.
- **Masyarakat Umum & Wisatawan (utama):** Mencari profil desa, struktur pemerintahan, potensi wisata, serta produk UMKM lokal untuk dihubungi langsung.

## Product Purpose

Portal informasi dan pelayanan publik resmi Pemerintah Desa Cibungur, Kecamatan Parungponteng, Kabupaten Tasikmalaya, Provinsi Jawa Barat. Keberhasilan produk diukur dari kemudahan warga mengakses persyaratan administrasi, keterbukaan informasi berita/profil desa, serta tersambungnya pengunjung dengan pelaku UMKM/wisata lokal.

## Positioning

Portal pemerintahan desa resmi yang menggabungkan data administratif aktual Desa Cibungur tahun 2026 (5.541 jiwa, 7 dusun, 15 perangkat desa) dengan akses langsung ke layanan warga (`mailto:`) dan kontak WhatsApp pelaku usaha lokal.

## Operating Context

- **Penggunaan:** Akses melalui perangkat mobile maupun desktop oleh warga desa dan pengunjung luar.
- **Alur Layanan & Aspirasi:** Formulir pengajuan di `/layanan` membuka percakapan WhatsApp ke `+62 852-1360-1893` dengan teks pengajuan terisi otomatis, sedangkan formulir aspirasi di `/kontak` dikirim langsung ke email desa melalui Web3Forms.
- **Sumber Data Terpusat:** Seluruh konten statis dikelola terpusat di `src/data/desa.ts`.

## Capabilities and Constraints

- **Rute Aktif:** `/` (Beranda), `/profil`, `/potensi`, `/berita`, `/berita/[slug]`, `/layanan`, `/kontak`.
- **Data & Foto Asli:** Foto perangkat desa dan data resmi tahun 2026 bersifat tetap dan tidak boleh diubah atau diganti dengan data fiktif.
- **Kebersihan Konten:** Hindari emoji generik/AI-slop; gunakan ikon vektor minimalis dari `lucide-react`.

## Brand Commitments

- **Nama Resmi:** Pemerintah Desa Cibungur, Kecamatan Parungponteng, Kabupaten Tasikmalaya.
- **Aset Resmi:** Logo Kabupaten Tasikmalaya (`public/images/logo-tasikmalaya.jpg`), foto formal perangkat desa (`public/images/perangkat/`), dan foto tanpa background (`public/images/perangkat-nobg/`).

## Evidence on Hand

- `src/data/desa.ts`: Data resmi kependudukan (5.541 jiwa), wilayah (6,66 Km², 7 dusun, 14 RW, 31 RT), visi/misi, sejarah, dan 15 perangkat desa beserta NIPD.
- `public/images/perangkat/` & `public/images/perangkat-nobg/`: 13 foto asli perangkat desa.
- `public/images/logo-tasikmalaya.jpg`: Lambang resmi Kabupaten Tasikmalaya.
- **Belum tersedia:** Foto asli untuk hero lanskap desa, foto produk UMKM/wisata, dan dokumentasi foto berita.

## Product Principles

1. **Kredibilitas Resmi:** Selalu tampilkan data dan identitas resmi Desa Cibungur secara akurat dan terstruktur.
2. **Aksesibilitas Cepat:** Pastikan layanan warga, pencarian berita, dan kontak desa mudah ditemukan di mobile maupun desktop.
3. **Kejelasan Tanpa Hiasan Berlebihan:** Utamakan keterbacaan informasi publik dibandingkan dekorasi atau teks yang berulang.
