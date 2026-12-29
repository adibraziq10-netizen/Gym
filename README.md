# Gym Tracker

Aplikasi pencatat latihan gym sederhana dengan tampilan dark mode dan aksen merah. Dibuat menggunakan HTML, CSS, dan JavaScript tanpa framework agar mudah dikembangkan.

## Fitur awal

- Dashboard ringkasan jumlah sesi dan total volume latihan.
- Form pencatatan sesi latihan.
- Catatan gerakan, beban (kg), dan repetisi.
- Riwayat sesi latihan terbaru.
- Penyimpanan lokal melalui browser `localStorage`.
- Layout responsif untuk desktop dan ponsel.

## Menjalankan aplikasi

1. Clone repository:
   ```bash
   git clone https://github.com/adibraziq10-netizen/Gym.git
   cd Gym
   ```
2. Buka `index.html` di browser, atau jalankan local server:
   ```bash
   python -m http.server 8000
   ```
3. Buka http://localhost:8000.

## Struktur

```
Gym/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Catatan penyimpanan

Versi starter ini menyimpan data di browser/perangkat yang digunakan. Data belum tersinkronisasi antarperangkat dan belum memiliki akun pengguna atau backend. Untuk versi berikutnya, backend autentikasi dan database dapat ditambahkan (misalnya Supabase).

## Rencana pengembangan

- [ ] Akun pengguna dan sinkronisasi cloud.
- [ ] Program latihan dan jadwal mingguan.
- [ ] Banyak set per gerakan.
- [ ] Grafik progres beban dan volume.
- [ ] Timer istirahat antarset.
- [ ] Ekspor dan pencadangan data.

## Lisensi

Belum ditentukan.