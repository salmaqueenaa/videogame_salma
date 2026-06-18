# Video Game Analytics Dashboard

Sederhana — situs statis HTML/CSS/JS yang menampilkan tiga dashboard Tableau Public: Situation, Complication, dan Resolution.

Status
- Dashboard embeds sudah ditambahkan untuk:
  - Situation
  - Complication
  - Resolution

Struktur proyek
- `index.html` — halaman utama dengan tiga section (`#situation`, `#complication`, `#resolution`).
- `css/style.css` — styling dan aturan responsif untuk embed Tableau.
- `js/script.js` — file script (placeholder).
- `assets/` — folder untuk aset (gambar, dll.).

Menjalankan lokal (quick test)
- Cara tercepat: buka file `index.html` langsung di browser (double‑click atau `Start-Process` di PowerShell).

PowerShell (rekomendasi) — jalankan server sederhana dan buka di browser:
```powershell
Set-Location 'D:\DAVIS\web davis\web davis'
python -m http.server 8000
# lalu buka http://localhost:8000 di browser atau
Start-Process 'http://localhost:8000'
```

Catatan tentang Tableau
- Embed iframe berada di `index.html` menggunakan `.tableau-embed`.
- Jika embed diblokir, setiap section juga menyediakan link fallback ke Tableau Public.
- Jika Anda ingin mengubah URL Tableau, edit atribut `src` pada iframe di bagian section yang relevan.

Penyesuaian tinggi/embed
- Default menjaga rasio 16:9. Untuk membuat embed terasa lebih "full-screen" saya bisa mengganti ke `height: 80vh` atau menyesuaikan padding-top; beri tahu pilihan Anda.

Lisensi & kredit
- Konten ini dibuat oleh Anda (pemilik repo).

