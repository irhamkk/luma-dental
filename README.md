# Luma Dental

Konsep situs klinik gigi keluarga fiktif di Bandung untuk portofolio desain dan pengembangan web. Nama, ulasan, rating, jadwal, serta harga merupakan data contoh. Alur reservasi berjalan di browser tanpa menyimpan atau mengirim data.

## Menjalankan situs

Buka `index.html` secara langsung atau buka terminal di folder yang berisi file tersebut dan jalankan perintah berikut dengan Python 3.

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Buka [localhost:4173](http://localhost:4173/). Untuk menghentikan server yang dijalankan dari terminal, tekan Ctrl+C di terminal tersebut.

## Mengedit konten

- `index.html` berisi navigasi, pengantar, informasi studio, dan FAQ.
- `style.css` mengatur warna, tipografi, animasi, dan tata letak responsif.
- `app.js` berisi daftar perawatan, harga, ulasan, dan simulasi reservasi.
- `assets/` menyimpan logo, gambar, font, serta lisensi font. Tidak ada ketergantungan pada CDN.

## Aset

Maskot Lumi dan ilustrasi layanan dibuat dengan bantuan AI untuk proyek ini. Font Plus Jakarta Sans, DM Sans, dan Caveat berasal dari Fontsource dengan lisensi SIL Open Font License.

Foto ilustratif dari Unsplash yang dirujuk oleh HTML contoh meliputi [studio](https://images.unsplash.com/photo-1629909613654-28e377c37b09), [dokter](https://images.unsplash.com/photo-1588776814546-1ffcf47267a5), serta potret [satu](https://images.unsplash.com/photo-1489278353717-f64c6ee8a4d2), [dua](https://images.unsplash.com/photo-1592234789031-94bf65f630ed), [tiga](https://images.unsplash.com/photo-1611695434369-a8f5d76ceb7b), dan [empat](https://images.unsplash.com/photo-1616286608358-0e1b143f7d2f). Ulasan fiktif dibuat untuk simulasi antarmuka. Orang dalam foto tidak memberikan ulasan tersebut.
