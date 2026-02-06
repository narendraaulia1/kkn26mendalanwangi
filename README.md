# Website KKN Desa Sukoanyar

Website resmi Kuliah Kerja Nyata (KKN) Desa Sukoanyar, Mendalanwangi.

## Fitur Website

### Halaman
1. **Home** - Halaman utama dengan slider gambar full screen, profil desa, dan link media sosial
2. **Our Program** - Daftar program kerja KKN dengan deskripsi lengkap
3. **Our Team** - Struktur organisasi tim KKN dengan foto dan informasi anggota

### Fitur Utama
- ✅ Navbar transparan yang berubah solid saat scroll
- ✅ Navbar sticky (mengikuti scroll)
- ✅ Hero slider full screen (1 layar penuh) dengan transisi otomatis
- ✅ Responsive design untuk semua device (laptop hingga HP kecil)
- ✅ Modal pop-up untuk detail anggota tim dengan link Instagram
- ✅ Tombol scroll to top di pojok kanan bawah
- ✅ Footer dengan logo, media sosial, dan Google Maps embed
- ✅ Animasi smooth pada semua interaksi
- ✅ Design modern dan minimalis

### Struktur File
```
/
├── index.html          # Halaman Home
├── program.html        # Halaman Our Program
├── team.html          # Halaman Our Team
├── navbar.js          # Script untuk navbar dan footer (digunakan di semua halaman)
├── script.js          # Script umum (slider, scroll to top, modal, dll)
├── style.css          # Styling lengkap untuk semua halaman
├── logo.png           # Logo KKN (ganti dengan logo Anda)
└── README.md          # Dokumentasi ini
```

## Cara Menggunakan

1. **Ganti Logo**
   - Replace file `logo.png` dengan logo KKN Anda
   - Ukuran rekomendasi: 200x200px (PNG dengan background transparan)

2. **Edit Informasi Tim**
   - Buka `team.html`
   - Ganti nama, jabatan, dan link Instagram setiap anggota
   - Untuk menghapus link Instagram, kosongkan atribut `data-ig=""`

3. **Edit Program Kerja**
   - Buka `program.html`
   - Ganti judul, deskripsi, dan gambar program
   - Ganti URL gambar di `src` dengan gambar program Anda

4. **Edit Lokasi Google Maps**
   - Buka `navbar.js`
   - Cari bagian footer dengan iframe Google Maps
   - Ganti URL embed dengan lokasi sebenarnya:
     1. Buka Google Maps
     2. Cari lokasi Desa Sukoanyar, Mendalanwangi
     3. Klik "Share" > "Embed a map"
     4. Copy URL dan ganti di iframe src

5. **Edit Link Media Sosial**
   - Buka setiap file HTML
   - Cari link Instagram, TikTok, dan YouTube
   - Ganti dengan username/link akun KKN Anda

## Kustomisasi

### Warna
Edit variabel CSS di `style.css`:
```css
:root {
    --primary: #059669;       /* Warna utama */
    --primary-dark: #047857;  /* Warna primary gelap */
    --secondary: #0891b2;     /* Warna sekunder */
    --accent: #f59e0b;        /* Warna aksen */
}
```

### Gambar Slider
Edit di `index.html`, bagian hero slider:
```html
<img src="URL_GAMBAR_ANDA" alt="Deskripsi">
```

## Teknologi
- HTML5
- CSS3 (Flexbox & Grid)
- Vanilla JavaScript (No dependencies)
- Google Maps Embed
- Responsive Design

## Browser Support
- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers

## Lisensi
© 2026 KKN Desa Sukoanyar - Mendalanwangi

---

**Catatan**: Website ini sudah fully responsive dan siap digunakan. Tinggal ganti konten sesuai kebutuhan!
