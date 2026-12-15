# Smart Campus Project Monitoring Dashboard

Website dashboard ini dibuat dari workbook `Dashboard_Monitoring_Proyek_Smart_Campus.xlsx`.

## File
- `index.html` = halaman utama.
- `css/style.css` = desain website.
- `js/data.js` = data yang diambil dari Excel.
- `js/app.js` = fungsi menu, perhitungan, tabel dan grafik.

## Menjalankan di laptop
Ekstrak ZIP, lalu klik dua kali `index.html`. Koneksi internet dibutuhkan untuk memuat Chart.js dan Google Fonts.

## Upload ke GitHub Pages
1. Login ke https://github.com
2. Klik **New repository**. Beri nama `smart-campus-dashboard`.
3. Pilih Public (agar mudah diakses umum), lalu klik **Create repository**.
4. Klik **Add file** > **Upload files**.
5. Buka folder hasil ekstrak ZIP dan unggah ISI folder: `index.html`, folder `css`, folder `js`, dan `README.md`.
6. Klik **Commit changes**.
7. Masuk **Settings** > **Pages**.
8. Di Build and deployment pilih **Deploy from a branch**.
9. Pilih branch `main` dan folder `/(root)`, lalu klik **Save**.
10. Tunggu proses selesai. GitHub akan menampilkan alamat website seperti `https://USERNAME.github.io/smart-campus-dashboard/`.

## Mengubah data
Edit `js/data.js` menggunakan Notepad atau Visual Studio Code. Simpan dan unggah ulang file itu ke lokasi yang sama di GitHub.

## Rumus EVM
BAC Rp1.200.000.000; PV Rp840.000.000; EV Rp756.000.000; AC Rp720.000.000.
SV = EV - PV = -Rp84.000.000.
CV = EV - AC = +Rp36.000.000.
SPI = EV / PV = 0,90.
CPI = EV / AC = 1,05.
ETC = (BAC - EV) / CPI.
EAC = AC + ETC ≈ Rp1.142.857.143.
VAC = BAC - EAC ≈ Rp57.142.857.
Progress = EV / BAC = 63%.

Nama PIC tidak ditambahkan karena tidak tercantum pada workbook.
