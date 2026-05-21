# 📁 PANDUAN WEBSITE PORTFOLIO — Cut Fara Farisya
Dibuat dengan HTML, CSS, dan JavaScript murni (tanpa framework).
Semua file siap pakai — tinggal tambahkan gambar dan buka di browser.

---

## 🗂️ STRUKTUR FOLDER

```
portfolio-fara/
│
├── index.html          ← Halaman Utama (Hero + navigasi)
├── about.html          ← Tentang Saya
├── skills.html         ← Skills & Kemampuan
├── projects.html       ← Proyek
├── design.html         ← Design Portfolio (galeri)
├── experience.html     ← Pengalaman Kerja & Pendidikan
├── contact.html        ← Kontak & Form Pesan
│
├── css/
│   └── style.css       ← CSS utama (dibagikan semua halaman)
│
├── js/
│   └── script.js       ← JavaScript utama (dibagikan semua halaman)
│
├── images/             ← ⭐ FOLDER INI UNTUK SEMUA GAMBAR KAMU
│   └── (kosong — isi sesuai panduan di bawah)
│
└── PANDUAN.md          ← File ini
```

---

## 🚀 CARA MEMBUKA WEBSITE

### Cara 1 — Langsung (paling mudah):
Klik dua kali file `index.html` → otomatis terbuka di browser.

### Cara 2 — Via VS Code (disarankan):
1. Buka folder `portfolio-fara` di VS Code
2. Install ekstensi **Live Server**
3. Klik kanan `index.html` → **Open with Live Server**
4. Website terbuka di `http://localhost:5500`

---

## 📸 DAFTAR GAMBAR YANG PERLU DITAMBAHKAN

Simpan semua gambar di folder **`images/`** dengan nama file yang tepat.
Setelah menambahkan gambar, buka file HTML terkait dan:
- **Uncomment** baris `<img src="images/...">` (hapus tanda `<!--` dan `-->`)
- **Hapus** atau sembunyikan `<div class="img-placeholder">` di bawahnya

---

### 👩 FOTO DIRI

| File                    | Dipakai di     | Ukuran Ideal     | Keterangan              |
|-------------------------|----------------|------------------|-------------------------|
| `images/fara-profile.jpg` | index.html   | 400 × 400 px     | Foto persegi / square   |
| `images/fara-about.jpg`   | about.html   | 400 × 500 px     | Foto portrait / tegak   |

---

### 🚀 GAMBAR PREVIEW PROYEK

| File                              | Proyek                        | Ukuran Ideal   |
|-----------------------------------|-------------------------------|----------------|
| `images/project-deteksi-daun.jpg` | Website Deteksi Penyakit Daun | 600 × 360 px   |
| `images/project-whatsapp.jpg`     | WhatsApp Chat Generator       | 600 × 360 px   |
| `images/project-absensi.jpg`      | Sistem Absensi Koramil        | 600 × 360 px   |

> 💡 Bisa screenshot tampilan websitenya, lalu crop jadi ukuran di atas.

---

### 🎨 GAMBAR DESIGN PORTFOLIO (Galeri)

| File                  | Kategori       | Ukuran Ideal   |
|-----------------------|----------------|----------------|
| `images/design-1.jpg` | Poster         | 600 × 800 px   |
| `images/design-2.jpg` | Cover Buku     | 600 × 800 px   |
| `images/design-3.jpg` | Landing Page   | 600 × 400 px   |
| `images/design-4.jpg` | Social Media   | 600 × 600 px   |
| `images/design-5.jpg` | UI/UX Mockup   | 600 × 800 px   |
| `images/design-6.jpg` | Brand Identity | 600 × 600 px   |
| `images/design-7.jpg` | Infographic    | 600 × 800 px   |
| `images/design-8.jpg` | UI Design      | 600 × 400 px   |

---

### 🏢 LOGO PERUSAHAAN (opsional, di experience.html)

| File                       | Dipakai untuk          | Ukuran     |
|----------------------------|------------------------|------------|
| `images/logo-herba-hero.png` | Herba Hero           | 80 × 80 px |
| `images/logo-koramil.png`    | Koramil Ranto Peureulak | 80 × 80 px |
| `images/logo-uma.png`        | Universitas Medan Area | 80 × 80 px |

> Format PNG dengan background **transparan** sangat disarankan.

---

### 🏆 SERTIFIKAT (di experience.html → tab Sertifikat)

| File                        | Keterangan            | Ukuran     |
|-----------------------------|-----------------------|------------|
| `images/sertifikat-1.jpg`   | Sertifikat pertama    | 600 × 420 px |
| `images/sertifikat-2.jpg`   | Sertifikat kedua      | 600 × 420 px |
| `images/sertifikat-3.jpg`   | Sertifikat ketiga     | 600 × 420 px |

> Bisa scan atau foto sertifikat fisik, atau screenshot dari sertifikat digital.

---

## ✏️ CARA EDIT KONTEN TEKS

Buka file HTML yang ingin diedit menggunakan **VS Code** atau **Notepad++**:

| Yang Ingin Diedit       | Buka File              |
|-------------------------|------------------------|
| Nama, deskripsi singkat | `index.html`           |
| Bio, info pribadi       | `about.html`           |
| Persentase skill        | `skills.html`          |
| Nama & deskripsi proyek | `projects.html`        |
| Keterangan desain       | `design.html`          |
| Riwayat kerja/kuliah    | `experience.html`      |
| Email, nomor HP         | `contact.html` + semua footer |

---

## 🎨 CARA GANTI WARNA TEMA

Buka `css/style.css`, cari bagian `:root { ... }` di paling atas.
Ubah nilai variabel warna sesuai keinginan:

```css
:root {
  --pink-deep:  #c94b72;   /* Warna utama (tombol, aksen) */
  --pink-main:  #e07090;   /* Warna medium */
  --pink-soft:  #f7d0e0;   /* Latar card / hover */
  --purple-light: #c8a8e0; /* Aksen ungu gradient */
}
```

---

## 🔗 CARA GANTI LINK SOSIAL MEDIA

Cari teks berikut di **setiap file HTML** (ada di navbar, footer, dan halaman kontak):

```html
<a href="#" class="footer-social-btn">
```

Ganti `#` dengan link profil kamu, misalnya:
```html
<a href="https://linkedin.com/in/cutfarafarisya" ...>
<a href="https://github.com/cutfara" ...>
<a href="https://instagram.com/cutfara_" ...>
```

---

## 📧 CARA AKTIFKAN FORM KONTAK (OPSIONAL)

Form saat ini hanya simulasi (tidak benar-benar mengirim email).
Untuk form yang benar-benar bisa kirim pesan, daftar di **EmailJS** (gratis):

1. Daftar di https://emailjs.com
2. Buat **Email Service** dan **Email Template**
3. Di `contact.html`, ganti bagian `setTimeout(() => {` dengan kode EmailJS:

```javascript
emailjs.send('SERVICE_ID', 'TEMPLATE_ID', {
  from_name: document.getElementById('fieldName').value,
  from_email: document.getElementById('fieldEmail').value,
  message: document.getElementById('fieldMessage').value,
}).then(() => {
  // tampilkan success banner
});
```

---

## 🌐 CARA UPLOAD KE INTERNET (GRATIS)

### Opsi 1 — Netlify (paling mudah):
1. Buka https://netlify.com dan daftar gratis
2. Drag & drop folder `portfolio-fara` ke dashboard Netlify
3. Website langsung online! Dapat link seperti `nama.netlify.app`

### Opsi 2 — GitHub Pages:
1. Upload semua file ke repository GitHub
2. Aktifkan GitHub Pages di Settings → Pages
3. Website online di `username.github.io/nama-repo`

---

## ⚡ FITUR YANG SUDAH ADA

- ✅ 7 halaman terpisah (multi-page)
- ✅ Navbar responsif dengan hamburger menu mobile
- ✅ Dark mode (toggle, tersimpan otomatis)
- ✅ Custom cursor (dot + ring)
- ✅ Loading animation di setiap halaman
- ✅ Scroll reveal animation
- ✅ Smooth page transition (fade)
- ✅ Scroll-to-top button
- ✅ Filter galeri desain
- ✅ Lightbox zoom untuk galeri
- ✅ Tab switch (Pengalaman: Kerja / Pendidikan / Sertifikat)
- ✅ Form kontak dengan validasi
- ✅ Placeholder gambar yang jelas di semua halaman
- ✅ Fully responsive (mobile, tablet, desktop)

---

## ❓ BUTUH BANTUAN?

Jika ada yang bingung, cari baris komentar di dalam file HTML yang ditandai dengan:

```
<!-- 📸 ... -->   ← penanda tempat gambar
<!--  PANDUAN  --> ← penjelasan cara edit
```

Semua placeholder sudah diberi label nama file yang harus digunakan. 🎉
