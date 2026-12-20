# Panduan setup: Timeline Kursus al-Iman tanpa login

Setelah langkah ini selesai, aplikasi bisa dibuka siapa saja lewat link
**https://laksoeno.github.io/Timeline-Kursus-Al-Iman/** tanpa login apa pun.
Data kegiatan tersimpan di Google Sheet milik Anda, dan file materi di Google Drive Anda.

> Penting: siapa pun yang punya link bisa melihat, menambah, mengubah dan menghapus kegiatan.
> Bagikan link hanya ke orang yang Anda percaya. Riwayat perubahan tetap bisa dilihat di
> Google Sheet (File → Histori versi).

## Langkah 1 — Nyalakan alamat web (GitHub Pages)
1. Buka https://github.com/Laksoeno/Timeline-Kursus-Al-Iman/settings/pages
2. Di **Branch**, pilih **main**, lalu di kotak sebelahnya pilih **/ (root)**.
3. Klik **Save**. Tunggu 1–2 menit.

## Langkah 2 — Buat Google Sheet
1. Buka https://sheets.new (pakai akun Gmail Anda).
2. Klik judul "Spreadsheet tanpa judul" di kiri atas, ganti menjadi **Timeline Kursus al-Iman**.

## Langkah 3 — Tempel kode
1. Di Google Sheet itu, klik menu **Ekstensi → Apps Script** (*Extensions → Apps Script*).
2. Halaman baru terbuka berisi kode `function myFunction() {...}`. **Hapus semuanya.**
3. Buka https://github.com/Laksoeno/Timeline-Kursus-Al-Iman/blob/main/apps-script/Code.gs
   lalu klik tombol **Copy raw file** (ikon dua kotak) di kanan atas kotak kode.
4. Kembali ke Apps Script, tempel (Ctrl+V), lalu klik ikon **disket / Simpan** (Ctrl+S).

## Langkah 4 — Terbitkan sebagai aplikasi web
1. Klik tombol biru **Terapkan → Deployment baru** (*Deploy → New deployment*).
2. Klik ikon **roda gigi** di samping "Pilih jenis", pilih **Aplikasi web** (*Web app*).
3. Isi:
   - **Jalankan sebagai** (*Execute as*): **Saya** (*Me*)
   - **Yang memiliki akses** (*Who has access*): **Siapa saja** (*Anyone*)
4. Klik **Terapkan** (*Deploy*), lalu **Izinkan akses** (*Authorize access*) dan pilih akun Gmail Anda.
5. Jika muncul "Google belum memverifikasi aplikasi ini": klik **Lanjutan** (*Advanced*) →
   **Buka Timeline Kursus al-Iman (tidak aman)** → **Izinkan** (*Allow*).
   Ini normal untuk kode buatan sendiri; kode ini hanya mengakses Sheet ini dan satu folder Drive.
6. Salin **URL aplikasi web** yang muncul (diawali `https://script.google.com/macros/s/...`).

## Langkah 5 — Hubungkan
Kirim URL tadi ke Claude, nanti Claude yang memasangnya.
(Atau ubah sendiri file `config.js` di GitHub: isi di antara tanda kutip `window.SHEETS_URL = "..."`.)

Selesai. Buka https://laksoeno.github.io/Timeline-Kursus-Al-Iman/ — di bawah kolom pencarian
akan tertulis "Tersimpan online di Google Sheets".

## Catatan
- File yang diunggah (maks. 15 MB) masuk ke folder Drive **Timeline Kursus al-Iman - Materi**
  dan bisa dibuka siapa pun yang punya tautannya.
- Jangan mengubah kolom **Data lengkap** di Sheet; kolom lain hanya ringkasan untuk dibaca.
- Jika nanti kode Apps Script diubah, gunakan **Terapkan → Kelola deployment → Edit → Versi baru**
  agar URL-nya tetap sama.
