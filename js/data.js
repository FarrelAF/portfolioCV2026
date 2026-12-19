/* =========================================================
   DATA PORTOFOLIO — EDIT FILE INI SAJA
   Semua teks, foto, dan link ada di sini. File lain tidak
   perlu disentuh kecuali kamu ingin mengubah tampilan/logika.
   ========================================================= */

/* ---------- Profil & teks halaman ---------- */
const ME = {
  name:  "Farrel Athaya Firdaus",
  brand: "Farrel_AF",                       // teks logo di pojok kiri atas
  email: "farrelathayaf@gmail.com",
  photo: "assets/img/LinkedinPP.jpg",                               // contoh: "assets/img/foto.jpg" (kosong = tampil inisial nama)
  badge: "Informatika S1",     // label kecil di atas foto

  heroMeta:    "Mahasiswa Universitas Dipongeoro - Informatika S1",
  heroTagline: "Mahasiswa yang membangun game, website, dan alat ukur sinyal, lalu memenangkan lomba dengan hasilnya. Fokus pada teknologi, energi terbarukan, dan inovasi berbasis sains.",
  about:       "Saya mahasiswa semester 3 di Universitas Diponegoro yang suka mengubah masalah sains menjadi sesuatu yang bisa dijalankan: kode, alat ukur, atau karya tulis. Beberapa karya saya sudah masuk final dan memenangkan lomba.",

  ctaTitle: "Punya proyek atau peluang magang?",
  ctaText:  "Saya terbuka untuk magang, kolaborasi lomba, dan proyek freelance. Balasan biasanya dalam sehari.",

  // [nama tombol, url]
  links: [
    ["LinkedIn",  "https://www.linkedin.com/in/farrel-athaya-firdaus-3838482b6/"],
    ["GitHub",    "https://github.com/FarrelAF"],
    ["Instagram", "https://www.instagram.com/farrel.afs/?hl=id"]
  ]
};

/* ---------- Cara mengisi item (proyek, prestasi, kegiatan) ----------
   img   : path foto, mis. "assets/img/proyek-1.jpg" (kosong = placeholder)
   long  : deskripsi panjang di jendela detail
   links : tombol di "Cek Lebih Lanjut"
           {l:"teks", u:"https://..."}  -> link luar
           {l:"teks", p:2}              -> lompat ke proyek nomor 2 (mulai dari 0)
           {l:"teks", u:""}             -> tampil abu-abu "Segera"
   ------------------------------------------------------------------ */

/* ---------- Proyek digital ---------- */
const PROJECTS = [
  { t:"Uppertale", k:"Game", tags:["Game","Remake"],
    d:"Game bertema Undertale yang saya bangun ulang dari awal, saat ini berisi pertarungan melawan Undyne the Undying.",
    img:"assets/img/uppertale.png",
    long:"Uppertale adalah proyek remake Undertale yang saya bangun ulang dari nol sebagai latihan membuat game. Versi saat ini berfokus pada satu pertarungan boss, yaitu Undyne the Undying, dengan sistem pertarungan ala Undertale: menghindari serangan di dalam kotak, memilih aksi, dan membaca pola serangan musuh. Pertarungan ini saya jadikan fondasi untuk menguji mekanik inti sebelum menambah musuh, dialog, dan alur cerita yang lebih lengkap.",
    links:[{l:"Mainkan game",u:"https://fgsstudio.itch.io/uppertale"},{l:"Kode di GitHub",u:"https://github.com/FarrelAF/Uppertale"},{l:"Video gameplay",u:"https://youtu.be/s-GdxjPJRm0"}] },

  { t:"sreundip.com", k:"Website", tags:["Web","Organisasi"],
    d:"Website untuk program kerja SRE di Universitas Diponegoro. Dibuat agar informasi kegiatan mudah diakses anggota dan publik.",
    img:"assets/img/SREUndip.png",
    long:"Website untuk program kerja SRE di Universitas Diponegoro, dibuat agar informasi kegiatan mudah diakses anggota dan publik. Ceritakan fitur utama dan dampaknya bagi organisasi.",
    links:[{l:"Buka sreundip.com",u:"https://sreundip.com"}] },

  { t:"SigHeat", k:"Sinyal", tags:["Sinyal listrik","Deteksi"],
    d:"Sistem untuk mendeteksi sinyal listrik dan menampilkannya dalam bentuk yang mudah dibaca. Proyek ini juga menjadi inspirasi visual halaman ini.",
    img:"",
    long:"Sistem untuk mendeteksi sinyal listrik dan menampilkannya dalam bentuk yang mudah dibaca. Gelombang di bagian atas halaman ini terinspirasi darinya. Ceritakan komponen, cara kerja, dan hasil pengujiannya.",
    links:[{l:"Kode di GitHub",u:""},{l:"Laporan atau paper",u:""},{l:"Video demo",u:""}] },

  { t:"Kalkulator Praktikum", k:"Python", tags:["Python","Simulasi"],
    d:"Kalkulator Python untuk mensimulasikan perhitungan praktikum, sehingga data bisa dicek lebih cepat dan minim salah hitung.",
    img:"",
    long:"Kalkulator Python untuk mensimulasikan perhitungan praktikum, sehingga data bisa dicek lebih cepat dan minim salah hitung. Ceritakan praktikum apa yang didukung dan fitur utamanya.",
    links:[{l:"Kode di GitHub",u:""},{l:"Panduan penggunaan",u:""}] }
];

/* ---------- Prestasi ----------
   s: "win" = pemenang, "fin" = finalis (dipakai untuk filter & warna) */
const AWARDS = [
  { y:"2026", t:"Nama Lomba 1", r:"Juara 1", s:"win",
    d:"Tuliskan judul karya dan penyelenggara lomba.", img:"",
    long:"Ceritakan lombanya: tema, penyelenggara, tim, karya yang diajukan, dan apa yang membuat karyamu menang.",
    links:[{l:"Lihat sertifikat",u:""},{l:"Proyek terkait: SigHeat",p:2},{l:"Dokumentasi lomba",u:""}] },

  { y:"2025", t:"Nama Lomba 2", r:"Juara 2", s:"win",
    d:"Tuliskan judul karya dan penyelenggara lomba.", img:"",
    long:"Ceritakan lombanya: tema, penyelenggara, tim, karya yang diajukan, dan hasil penjurian.",
    links:[{l:"Lihat sertifikat",u:""},{l:"Naskah karya ilmiah",u:""}] },

  { y:"2025", t:"Nama Lomba 3", r:"Finalis", s:"fin",
    d:"Tuliskan judul karya dan penyelenggara lomba.", img:"",
    long:"Ceritakan lombanya: tema, penyelenggara, tahap seleksi yang kamu lewati, dan pelajaran dari presentasi final.",
    links:[{l:"Lihat sertifikat",u:""},{l:"Proyek terkait: Kalkulator Praktikum",p:3}] }
];

/* ---------- Kegiatan ---------- */
const ACTS = [
  { t:"Organisasi SRE", d:"Peran dan tahun kamu", y:"2025", r:"Pengurus", img:"",
    long:"Ceritakan peranmu di SRE, program kerja yang dijalankan, dan hasil yang dicapai.",
    links:[{l:"Website sreundip.com",u:"https://sreundip.com"},{l:"Proyek terkait: sreundip.com",p:1}] },

  { t:"Kepanitiaan", d:"Nama acara dan peran", y:"2025", r:"Panitia", img:"",
    long:"Ceritakan acaranya, divisimu, dan tanggung jawab yang kamu pegang.",
    links:[{l:"Dokumentasi acara",u:""},{l:"Sertifikat kepanitiaan",u:""}] },

  { t:"Riset dan karya ilmiah", d:"Topik dan hasil", y:"2026", r:"Peneliti", img:"",
    long:"Ceritakan topik risetmu, metode, dan hasil yang sudah didapat.",
    links:[{l:"Naskah karya ilmiah",u:""},{l:"Proyek terkait: SigHeat",p:2}] },

  { t:"Komunitas", d:"Nama komunitas dan kontribusi", y:"2025", r:"Anggota", img:"",
    long:"Ceritakan komunitasnya dan kontribusimu, misalnya proyek atau pelatihan yang kamu ikuti.",
    links:[{l:"Profil komunitas",u:""},{l:"Proyek terkait: Uppertale",p:0}] }
];

/* ---------- Bidang yang dikerjakan: [judul, deskripsi] ---------- */
const FIELDS = [
  ["Karya ilmiah", "Menyusun penelitian, makalah, dan proposal yang siap dilombakan."],
  ["Teknologi", "Software, game, dan perangkat lunak pendukung eksperimen."],
  ["Lingkungan dan energi terbarukan", "Mencari solusi hemat energi dan rendah emisi."],
  ["Inovasi berbasis sains", "Mengubah konsep sains menjadi prototipe yang bisa diuji."]
];

/* ---------- Keahlian: [kategori, [skill, ...]] ---------- */
const SKILLS = [
  ["Pemrograman",     ["Python","Pengembangan web","Pengembangan game"]],
  ["Sains dan teknik",["Deteksi sinyal listrik","Simulasi praktikum","Energi terbarukan"]],
  ["Riset",           ["Penulisan karya ilmiah","Inovasi berbasis sains","Presentasi lomba"]]
];

/* ---------- Label statistik (angkanya dihitung otomatis dari data di atas) ---------- */
const STAT_LABELS = {
  projects: "proyek digital",
  wins:     "kali juara",
  awards:   "lomba diikuti",
  fields:   "bidang riset"
};
