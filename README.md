# Novi Herlambang — Portfolio & Resume

Portfolio pribadi bergaya minimalis dan text-first, terinspirasi dari [saugi.me](https://saugi.me).
Dibangun dengan **React 19 + TypeScript + Vite + Tailwind CSS**.

Data diadaptasi penuh dari resume resmi: [novihe.github.io/CV](https://novihe.github.io/CV).

---

## Fitur

- **Desain minimalis ala saugi.me** — konten satu kolom, lebar baca nyaman (`65ch`), tipografi Lexend + Inter.
- **Mode terang & gelap** — mengikuti preferensi sistem, bisa diganti lewat tombol tema, dan tersimpan di `localStorage`.
- **Dua bahasa (EN / ID)** — default English, bisa diganti lewat tombol `EN / ID` di navbar; pilihan tersimpan di `localStorage`.
- **Halaman terpisah**:
  - `/` — Tentang & bio singkat.
  - `/journey` — perjalanan karier, pendidikan, dan proyek IoT.
  - `/projects` — daftar proyek dengan screenshot, deskripsi, dan stack teknologi.
  - `/contact` - tautan email, GitHub, LinkedIn, Instagram, Facebook, serta unduhan CV.
  - `/resume` - pratinjau PDF langsung di browser sebelum diunduh.
- **Routing hash ringan** — tetap bekerja di GitHub Pages, Vercel, dan Netlify tanpa konfigurasi rewrite.
- **Responsif** — navigasi kolaps di mobile, grid proyek 1/2/3 kolom.
- **Aksesibel** — skip link, label ARIA, fokus yang jelas, dan dukungan `prefers-reduced-motion`.

---

## Tech Stack

- **Framework**: React 19
- **Language**: TypeScript
- **Bundler**: Vite 8
- **Styling**: Tailwind CSS 3.4
- **Icons**: Lucide React + ikon brand SVG kustom
- **PDF preview**: pdfjs-dist (render canvas, tanpa download otomatis)
- **Deployment**: GitHub Pages, Vercel, Netlify

---

## Menjalankan di Komputer Lokal

1. **Masuk ke folder project**:
   ```bash
   cd "d:/Laravel/portfolio resume"
   ```

2. **Jalankan development server**:
   ```bash
   npm run dev
   ```
   Buka URL yang tertera (biasanya `http://localhost:5173/`).

3. **Build untuk production**:
   ```bash
   npm run build
   ```

4. **Preview hasil build**:
   ```bash
   npm run preview
   ```

---

## Struktur Singkat

```text
src/
├── components/      # Navbar, Footer, ProjectCard, Icons
├── pages/           # About, Journey, Projects, Contact
├── hooks/           # useRoute (hash router), useTheme
├── data/            # resumeData.ts (profil dan timeline), projects/ (data proyek EN/ID)
├── App.tsx
└── index.css
public/
├── assets/img/      # foto profil & screenshot proyek
└── assets/file/     # CV PDF
```

---

## Kelola Proyek di Pages CMS

1. Masuk dengan GitHub ke [Pages CMS](https://app.pagescms.org/). Saat memasang GitHub App, pilih **Only select repositories** dan beri akses ke `NoviHe/novihe-resume`.
2. Buka repo `novihe-resume`, pilih branch `content`, lalu buka menu **Proyek**. Isi nama dan deskripsi EN/ID, pilih screenshot, dan tambahkan tautan demo, GitHub, atau daftar teknologi sesuai kebutuhan. Angka urutan yang lebih kecil tampil lebih dulu.
3. Klik **Save** untuk menyimpan perubahan di branch `content`. Cek hasilnya di Vercel Preview.
4. Dari daftar **Proyek**, klik **Publish ke situs** dan konfirmasi. Tombol ini menerbitkan perubahan proyek yang sudah tersimpan di `content` ke `main` setelah preview berhasil. Status publikasi tampil di panel Pages CMS.

Formulir diatur oleh `.pages.yml`. Setiap proyek tersimpan di satu file JSON di `src/data/projects/`, dengan screenshot di `public/assets/img/portfolio/`.

---

## Panduan Deploy

Project sudah memakai `base: './'` di `vite.config.ts`, sehingga aman dijalankan dari sub-path.

### GitHub Pages

1. Buat repository di GitHub.
2. Hubungkan remote lalu push:
   ```bash
   git remote add origin https://github.com/NoviHe/<nama-repo>.git
   git branch -M main
   git push -u origin main
   ```
3. Di **Settings → Pages**, pilih **GitHub Actions** sebagai source. Workflow di `.github/workflows/deploy.yml` akan melakukan build dan deploy otomatis.

Deploy manual via `gh-pages`:
```bash
npm run deploy
```

### Vercel

1. Import repository di [vercel.com](https://vercel.com).
2. Vercel mendeteksi Vite secara otomatis (build `npm run build`, output `dist`).
3. Klik **Deploy**.

### Netlify

1. Hubungkan repository atau drag & drop folder `dist` ke [netlify.com](https://netlify.com).
2. Build command: `npm run build`, publish directory: `dist`.

---

## Profil

- **Nama**: Novi Herlambang
- **Email**: [noovv9@gmail.com](mailto:noovv9@gmail.com)
- **GitHub**: [@NoviHe](https://github.com/NoviHe/)
- **LinkedIn**: [Novi Herlambang](https://www.linkedin.com/in/novi-herlambang/)
- **Instagram**: [@herlambang.saja](https://www.instagram.com/herlambang.saja/)
- **Domisili**: Pangandaran, Jawa Barat, Indonesia
