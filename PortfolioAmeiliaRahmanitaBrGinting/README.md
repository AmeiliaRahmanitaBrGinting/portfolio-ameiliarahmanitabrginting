# Ameilia Rahmanita Br Ginting — Digital Portfolio

Portofolio satu halaman dengan HTML, CSS, dan JavaScript murni. Desain responsif bernuansa dark editorial dengan aksen pink, lavender, dan cyan. Memuat tiga project asli, profil, keahlian, dan bagian perjalanan belajar cloud computing.

## Fitur
- Hero dengan foto profil dari `projects/cv/img/profil.webp`.
- Navigasi desktop dan mobile.
- Bagian profil, keahlian, cloud journey, proyek, dan kontak.
- Diagram konseptual alur deployment website statis.
- Filter tiga project asli: Website Artikel, CV & Profil Mahasiswa, dan Tabel Multimedia.
- Tautan project membuka halaman masing-masing.
- Tombol salin email dan form yang menyiapkan draft melalui aplikasi email (`mailto:`).
- Metadata SEO dasar, Open Graph, JSON-LD, fokus keyboard, dan dukungan `prefers-reduced-motion`.

## Struktur folder
```text
Ameilia-Digital-Portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
└── projects/
    ├── artikel/index.html
    ├── cv/index.html
    ├── cv/img/profil.webp
    └── multimedia/index.html
```

## Menjalankan di VS Code
1. Ekstrak ZIP.
2. Buka folder hasil ekstrak di VS Code (`File` → `Open Folder`).
3. Pasang ekstensi **Live Server** jika belum ada.
4. Klik kanan `index.html` → **Open with Live Server**.

## Deploy ke Vercel
1. Upload seluruh isi folder ini ke root repository GitHub (jangan upload ZIP sebagai satu file).
2. Di Vercel pilih **Add New → Project**, lalu impor repository.
3. Framework Preset: **Other**.
4. Build Command dan Output Directory dapat dibiarkan kosong untuk website statis ini.
5. Klik **Deploy**.
6. Setelah deployment, uji URL publik dan semua tautan project. Pastikan folder `projects/` ikut terunggah.

## Catatan teknis
- Tidak membutuhkan Node.js, framework, database, atau build step.
- Google Fonts memerlukan koneksi internet; jika offline, font fallback tetap digunakan.
- Form kontak tidak mengirim data ke server. Form membuka aplikasi email pengguna melalui `mailto:`. Untuk pengiriman pesan tanpa aplikasi email diperlukan backend atau layanan form eksternal.
- Bagian Cloud Journey adalah diagram pembelajaran konseptual, bukan klaim bahwa website sudah memakai arsitektur cloud produksi.
- Ganti `ameilia@example.com` di `index.html` dan `script.js` dengan alamat email aktif sebelum dipublikasikan.
- Periksa kembali informasi kontak pada halaman CV sebelum membagikan website secara publik.
