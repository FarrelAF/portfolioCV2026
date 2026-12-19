# Portofolio Website

Website portofolio statis (HTML + Tailwind CDN + JavaScript biasa). Tanpa build step, tanpa instalasi.

## Struktur

```
portfolio/
├── index.html          # kerangka halaman & meta SEO
├── css/
│   └── style.css       # tema, komponen, animasi
├── js/
│   ├── data.js         # ← SEMUA ISI KONTEN ADA DI SINI
│   ├── main.js         # render, modal detail, tema
│   └── signal.js       # animasi gelombang sinyal
└── assets/
    ├── favicon.svg
    └── img/            # taruh foto profil & dokumentasi di sini
```

## Cara pakai

1. Buka `js/data.js`, ganti nama, email, link, proyek, prestasi, kegiatan, dst.
2. Taruh foto di `assets/img/`, lalu isi path-nya, contoh `photo: "assets/img/foto.jpg"`
   atau `img: "assets/img/proyek-1.jpg"`.
3. Ubah `<title>` dan `<meta>` di `index.html` (nama, deskripsi, og:title).
4. Buka `index.html` di browser, atau jalankan server lokal: `python -m http.server`.

## Deploy

Upload seluruh folder ke GitHub Pages, Netlify, atau Vercel (static site). Tidak perlu konfigurasi.

## Catatan

- Tailwind dimuat lewat CDN, jadi butuh internet saat membuka halaman.
- Urutan script di `index.html` harus tetap: `data.js` → `main.js` → `signal.js`.
- Warna tema ada di bagian atas `css/style.css` (`--sig` biru, `--heat` oranye).
