# PRD – Website Portofolio Rahmatika Laila Adhani, S.Pd

**Versi:** 1.0  
**Stack:** React (Vite) + Tailwind CSS  
**Referensi desain:** gambar template "Véora" (landing page fashion bernuansa lavender/ungu, kartu membulat, hero besar dengan foto cut-out). Seluruh gaya visualnya diadaptasi untuk portofolio profesional, **bukan** toko online.

---

## 1. Ringkasan

Website portofolio satu halaman (single page, scroll antar-section) untuk **Rahmatika Laila Adhani, S.Pd**, lulusan S1 Bimbingan dan Konseling, Universitas Negeri Padang. Tujuannya menampilkan kompetensi, pengalaman, dan dokumen pendukung agar mudah ditemukan sekolah, lembaga, atau perekrut yang mencari tenaga konselor/pendidik.

**Section wajib:** Home, Skills, Project, Attachment, About, Kontak.

## 2. Tujuan dan Target Pengguna

**Tujuan**
- Membangun citra profesional sebagai konselor/pendidik muda.
- Memudahkan perekrut melihat keahlian, pengalaman, dan mengunduh CV serta berkas lamaran.
- Memudahkan orang menghubungi lewat WhatsApp atau email.

**Target pengguna:** HRD sekolah/yayasan, kepala sekolah, lembaga pendidikan dan konseling, dosen/rekan sejawat, serta organisasi yang membuka lowongan.

**Indikator keberhasilan:** halaman dimuat < 3 detik, tampil rapi di HP dan desktop, tombol Download CV dan Hubungi berfungsi, skor Lighthouse ≥ 90 (Performance, Accessibility, SEO).

## 3. Data Pemilik (isi awal)

| Data | Nilai |
|---|---|
| Nama lengkap | Rahmatika Laila Adhani |
| Gelar | S.Pd |
| Pendidikan | S1 Bimbingan dan Konseling, Universitas Negeri Padang |
| Peran/label | Konselor Pendidikan (Fresh Graduate) |
| Lokasi | `[ISI: kota/provinsi]` |
| Email | `[ISI]` |
| WhatsApp | `[ISI: format 62xxxxxxxxxx]` |
| Instagram / LinkedIn | `[ISI, opsional]` |
| Tahun lulus / IPK | `[ISI, opsional]` |

> Semua teks bertanda `[ISI]` adalah placeholder. Agent AI **tidak boleh mengarang** data pribadi, pengalaman, atau sertifikat. Gunakan placeholder yang jelas dan simpan semua konten di satu file data (lihat bagian 8).

## 4. Sistem Desain (mengikuti gambar referensi)

### 4.1 Warna
| Token | Hex | Pemakaian |
|---|---|---|
| `--primary` | `#6D4FD8` | Tombol utama, kata aksen di heading, ikon |
| `--primary-soft` | `#E9E3FA` | Blob/lingkaran di belakang foto, latar ikon, badge |
| `--bg` | `#F8F7FD` | Latar halaman |
| `--surface` | `#FFFFFF` | Kartu |
| `--dark` | `#2B1F5C` | Banner gelap (section statistik) dan footer aksen |
| `--text` | `#14102B` | Teks utama |
| `--muted` | `#6B6785` | Teks sekunder |
| `--border` | `#ECE8F8` | Garis kartu |

### 4.2 Tipografi
- Heading: **Plus Jakarta Sans** (alternatif: Poppins), ExtraBold, ukuran hero 56–72px desktop / 36–44px mobile. Satu kata kunci diberi warna `--primary`.
- Body: Plus Jakarta Sans/Inter Regular 15–16px.
- Eyebrow: huruf kapital kecil, letter-spacing lebar, warna `--primary`, diawali garis pendek (contoh: `—— TENTANG SAYA`).
- Aksen tulisan tangan miring (seperti "Trendy Looks Better You"): font **Caveat** atau **Kalam**, warna `--primary`, dengan ikon hati/bintang kecil.

### 4.3 Komponen visual
- Radius kartu 20–24px, tombol pill (radius penuh), input radius 12px.
- Shadow sangat lembut, berwarna ungu transparan (`0 10px 30px rgba(109,79,216,.10)`).
- Latar dekoratif: blob/gradien lavender blur di sudut halaman dan di belakang foto.
- Ikon: **lucide-react**, stroke tipis, dalam lingkaran/kotak `--primary-soft`.
- Navbar berbentuk kapsul putih transparan melayang (glass), logo inisial **"RL"** (atau monogram) di kiri, menu di tengah, tombol aksi di kanan.

## 5. Teknologi

- **React 18 + Vite**, JavaScript atau TypeScript (pilih TypeScript jika memungkinkan).
- **Tailwind CSS** dengan token warna di `tailwind.config`.
- **Framer Motion** untuk animasi, **lucide-react** untuk ikon.
- Navigasi: satu halaman dengan anchor + smooth scroll, menu aktif mengikuti posisi scroll (IntersectionObserver). `react-router` tidak diperlukan.
- Form kontak: **EmailJS** atau **Formspree** (tanpa backend). Alternatif sederhana: tombol `mailto:` dan `wa.me`.
- Deploy: Vercel atau Netlify.

## 6. Struktur Folder

```
src/
  assets/            # foto, ilustrasi, logo
  components/
    Navbar.jsx
    Footer.jsx
    SectionHeading.jsx   # eyebrow + judul + link kanan
    Button.jsx
    Card.jsx
  sections/
    Home.jsx
    Skills.jsx
    Projects.jsx
    Attachments.jsx
    About.jsx
    Contact.jsx
  data/
    profile.js
    skills.js
    projects.js
    attachments.js
  hooks/
    useActiveSection.js
  App.jsx
  main.jsx
public/
  files/             # CV.pdf, ijazah, transkrip, sertifikat
  favicon.svg
```

## 7. Spesifikasi Tiap Bagian

### 7.1 Navbar
- Menu: **Home, Skills, Project, Attachment, About, Kontak**. Tombol kanan: **Hubungi Saya** (pill ungu, membuka section Kontak).
- Sticky di atas, efek blur saat di-scroll, menu aktif ditandai warna ungu.
- Mobile: hamburger yang membuka drawer/menu penuh. Tombol dan menu tidak boleh saling menumpuk.

### 7.2 Home (hero)
Mengikuti hero gambar referensi: teks di kiri, foto cut-out besar di kanan dengan blob lavender di belakangnya.
- Eyebrow: `—— BIMBINGAN & KONSELING`
- Heading (boleh diubah): **"Membimbing dengan Hati, Tumbuh Bersama"** dengan kata *Tumbuh* berwarna ungu. Alternatif: "Halo, Saya Rahmatika".
- Sub-teks 2–3 baris: lulusan S1 Bimbingan dan Konseling UNP yang peduli pada perkembangan pribadi, sosial, belajar, dan karier peserta didik.
- Tombol: **Lihat Project** (pill ungu penuh) dan **Download CV** (outline/ikon play diganti ikon unduh).
- Teks aksen tulisan tangan di kanan atas foto, misalnya *"Setiap Cerita Berarti"* ♡.
- Foto: PNG tanpa latar (cut-out) setengah badan, dengan blob/lingkaran lavender di belakangnya. Jika foto belum ada, tampilkan placeholder siluet.
- Kartu mengambang kecil di dekat foto: avatar + "Open to Work · Fresh Graduate".
- **Baris keunggulan** di bawah hero (4 item berikon, seperti Free Shipping/Secure Payments pada referensi): Konseling Individu, Konseling Kelompok, Bimbingan Karier, Asesmen Peserta Didik.
- Opsional: mockup HP di sisi kanan (seperti referensi) yang menampilkan pratinjau versi mobile situs. Boleh dilewati jika memakan waktu.

### 7.3 Skills
Meniru section "Shop by Category / Find Your Perfect Style": eyebrow `—— KEAHLIAN`, judul **"Keahlian yang Saya Bawa"**, link kanan opsional.
- 4 kartu kategori (foto/ikon di atas, judul, tautan kecil "Lihat detail →"):
  1. **Layanan Konseling** – konseling individu, kelompok, teknik dasar komunikasi konseling, bimbingan klasikal.
  2. **Asesmen & Pemahaman Peserta Didik** – asesmen non-tes, angket, observasi, studi kasus.
  3. **Pengembangan Diri & Karier** – bimbingan karier, minat-bakat, motivasi belajar, pelatihan/seminar.
  4. **Digital & Administrasi** – Microsoft Office/Google Workspace, Canva, penyusunan program BK, laporan layanan.
- Di bawahnya, daftar **soft skill** sebagai chip/badge (empati, komunikasi, mendengarkan aktif, kerja sama, manajemen waktu).
- Klik kartu membuka modal/accordion berisi rincian. Isi dapat diedit di `data/skills.js`; daftar di atas hanya usulan awal dan harus disesuaikan dengan kompetensi nyata.

### 7.4 Project
Meniru section "Best Sellers / Featured Products": eyebrow `—— PROJECT UNGGULAN`, judul **"Pengalaman & Karya"**.
- Grid kartu 4 kolom desktop / 2 tablet / 1 mobile. Tiap kartu: gambar/thumbnail latar abu lembut, badge kategori di pojok (pengganti badge diskon), tombol ikon di kanan atas (pengganti hati) untuk membuka detail/tautan, judul, kategori, tahun/lokasi, 2–3 tag, tautan "Lihat Detail →".
- Kategori contoh untuk filter: **PPL/PLP, Skripsi/Penelitian, Program Layanan BK, Seminar/Pelatihan, Organisasi**.
- Klik kartu membuka modal berisi deskripsi, peran, hasil, dan galeri foto/dokumen.
- Isi awal berupa placeholder, misalnya: "Praktik Layanan BK di `[nama sekolah]`", "Skripsi: `[judul]`", "Media Bimbingan `[topik]`", "Seminar/Workshop `[nama]`".
- Tombol **Lihat Semua Project** di kanan judul (jika lebih dari 8 item, tampilkan sebagian dulu).

### 7.5 Attachment
Pusat dokumen pendukung. Tampilan kartu bersih dengan ikon file.
- Daftar: **CV, Ijazah/SKL, Transkrip Nilai, Sertifikat (pelatihan/seminar/kompetensi), Surat Rekomendasi, Surat Lamaran (opsional)**.
- Tiap kartu: ikon jenis file, nama dokumen, ukuran file, tombol **Lihat** (modal pratinjau PDF/gambar) dan **Unduh**.
- Tab/filter: Semua, Dokumen Akademik, Sertifikat, Lainnya.
- Untuk dokumen sensitif (misalnya nomor induk atau alamat pada ijazah), beri catatan agar pemilik menyamarkan data pribadi sebelum diunggah.

### 7.6 About
Meniru banner gelap "Quality Fashion At Your Fingertips": kartu lebar berlatar `--dark` dengan blob ungu, foto di kiri, teks di tengah, statistik di kanan.
- Eyebrow `—— TENTANG SAYA`, judul **"Konselor yang Mendengar, Pendidik yang Menguatkan"**.
- Paragraf profil singkat (3–4 kalimat) dan nilai/prinsip kerja.
- Tombol **Download CV** (pill ungu muda).
- 3 statistik berikon (pengganti 10K+/500+/Worldwide), isi dengan angka nyata milik pemilik, contoh: jam praktik konseling, jumlah sertifikat, jumlah project. Jika belum ada angka, sembunyikan statistik tersebut.
- **Timeline pendidikan & pengalaman** di bawah banner: S1 Bimbingan dan Konseling UNP (`[tahun]`), PPL/PLP, organisasi, pelatihan.

### 7.7 Kontak
- Eyebrow `—— HUBUNGI SAYA`, judul **"Mari Berkolaborasi"**.
- Kiri: kartu info (email, WhatsApp, lokasi, media sosial) dengan tombol cepat **Chat WhatsApp** (`https://wa.me/62...`) dan **Kirim Email**.
- Kanan: form (Nama, Email, Pesan, tombol Kirim) dengan validasi, status loading, dan pesan sukses/gagal.
- Hindari menampilkan alamat rumah lengkap.

### 7.8 Footer
Mengikuti footer referensi: logo + tagline di kiri, kolom **Quick Links** (Home, Skills, Project, Attachment, About, Kontak), kolom **Kontak** (email, WhatsApp, lokasi), dan ikon sosial. Kolom "Stay Updated" pada referensi diganti ajakan singkat "Punya pertanyaan? Hubungi saya" dengan tombol ke section Kontak. Baris hak cipta: `© 2026 Rahmatika Laila Adhani, S.Pd`.

## 8. Struktur Data (satu sumber konten)

Semua teks, tautan, dan file dibaca dari `src/data/*`, sehingga pemilik cukup mengubah data tanpa menyentuh komponen.

```js
// profile.js
export const profile = {
  name: "Rahmatika Laila Adhani",
  title: "S.Pd",
  role: "Konselor Pendidikan (Fresh Graduate)",
  education: "S1 Bimbingan dan Konseling, Universitas Negeri Padang",
  location: "[ISI]",
  email: "[ISI]",
  whatsapp: "[ISI]",
  socials: { instagram: "", linkedin: "" },
  cv: "/files/CV-Rahmatika-Laila-Adhani.pdf",
  photo: "/src/assets/rahmatika-cutout.png",
};

// projects.js (contoh item)
{ id: 1, title: "[ISI]", category: "PPL/PLP", year: "[ISI]",
  tags: ["Konseling", "Bimbingan Klasikal"], thumbnail: "", description: "[ISI]",
  role: "[ISI]", gallery: [] }

// attachments.js (contoh item)
{ id: 1, name: "Curriculum Vitae", type: "pdf", group: "Lainnya",
  file: "/files/CV-Rahmatika-Laila-Adhani.pdf", size: "[otomatis/ISI]" }
```

## 9. Animasi dan Interaksi

- Saat halaman dibuka: teks hero masuk bergiliran (stagger) dari bawah dengan sedikit rotasi 3D, foto masuk dari kanan dengan scale dan fade, blob lavender membesar pelan.
- Setiap section muncul dengan fade + slide-up sekali saat pertama terlihat (scroll reveal).
- Foto dan kartu mengambang naik-turun beberapa piksel secara halus.
- Hover kartu: naik 4–6px, shadow menebal, sedikit tilt. Hover tombol: perubahan warna halus.
- Hanya animasikan `transform` dan `opacity`. Hormati `prefers-reduced-motion`. Durasi animasi masuk total ≤ 2 detik.

## 10. Responsif

- Breakpoint: mobile < 640px, tablet 640–1024px, desktop > 1024px.
- Mobile: hero menjadi satu kolom (foto di atas atau bawah teks), grid Skills 2 kolom, Project 1 kolom, banner About ditumpuk vertikal.
- Tidak boleh ada horizontal scroll di ukuran layar apa pun. Target sentuh minimal 44px.

## 11. Kebutuhan Non-Fungsional

- **Performa:** gambar WebP/AVIF, lazy loading, font di-preload, bundle kecil.
- **SEO:** title, meta description, Open Graph (gambar pratinjau saat link dibagikan), `lang="id"`, heading berurutan (satu `h1`).
- **Aksesibilitas:** kontras teks memenuhi WCAG AA, `alt` pada semua gambar, navigasi keyboard, focus ring terlihat, label pada form.
- **Privasi:** jangan mencantumkan NIK, alamat rumah, atau nomor pribadi yang tidak ingin dipublikasikan.

## 12. Kriteria Penerimaan

- [ ] Keenam section (Home, Skills, Project, Attachment, About, Kontak) tampil dan bisa dicapai dari navbar.
- [ ] Tampilan secara visual mengikuti referensi: palet lavender, kartu membulat, hero dengan foto cut-out, banner gelap, footer berkolom.
- [ ] Menu aktif berubah sesuai posisi scroll.
- [ ] Tombol Download CV mengunduh file, tombol WhatsApp membuka chat, form kontak terkirim dan menampilkan status.
- [ ] Modal Project dan pratinjau Attachment bekerja di desktop dan mobile.
- [ ] Animasi masuk berjalan halus dan bisa dimatikan lewat `prefers-reduced-motion`.
- [ ] Tidak ada teks bertumpuk atau terpotong di lebar layar 360px sampai 1440px.
- [ ] Semua konten dapat diubah hanya lewat folder `data/`.

## 13. Di Luar Cakupan (v1)

Login/admin panel, blog, sistem komentar, keranjang/pembayaran (elemen e-commerce pada referensi tidak dipakai), dan multi-bahasa.

## 14. Aset yang Perlu Disiapkan Pemilik

1. Foto formal/semi-formal, idealnya sudah dihapus latarnya (PNG transparan), resolusi minimal 1200px tinggi.
2. CV dalam format PDF.
3. Ijazah/SKL, transkrip, dan sertifikat (PDF atau gambar).
4. Daftar project/pengalaman beserta foto dokumentasi.
5. Teks "Tentang Saya" singkat dan daftar keahlian yang sesuai kemampuan.
6. Email, nomor WhatsApp, dan tautan media sosial yang ingin ditampilkan.

## 15. Urutan Pengerjaan

1. Inisialisasi Vite + React + Tailwind, pasang font, token warna, dan komponen dasar (Button, Card, SectionHeading).
2. Navbar + Footer + smooth scroll + active section.
3. Home (hero, foto, baris keunggulan).
4. Skills, lalu Project (dengan modal dan filter).
5. Attachment (pratinjau dan unduh).
6. About (banner gelap, statistik, timeline) dan Kontak (form).
7. Animasi, responsif, SEO, aksesibilitas, optimasi gambar.
8. Deploy ke Vercel/Netlify dan uji di HP asli.

---

## 16. Prompt Siap Pakai untuk Agent AI

```
Baca file PRD ini sampai selesai, lalu buat website portofolio sesuai isinya
menggunakan React (Vite) + Tailwind CSS + Framer Motion + lucide-react.

Aturan:
- Ikuti sistem desain di bagian 4 (palet lavender, kartu membulat, hero dengan foto
  cut-out, banner gelap, footer berkolom) seperti gambar referensi yang saya lampirkan.
- Buat 6 section: Home, Skills, Project, Attachment, About, Kontak.
- Semua konten disimpan di src/data/*. Jangan mengarang data pribadi, pengalaman,
  atau sertifikat; pakai placeholder [ISI] yang jelas.
- Kerjakan bertahap sesuai bagian 15, dan jelaskan file yang dibuat di tiap tahap.
- Pastikan responsif (tanpa horizontal scroll), animasi hanya memakai transform
  dan opacity, dan hormati prefers-reduced-motion.
- Setelah selesai, jalankan build, perbaiki error, dan berikan cara menjalankan
  serta cara mengganti konten.
```
