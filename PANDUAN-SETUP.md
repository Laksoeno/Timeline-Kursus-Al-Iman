# Panduan setup: Timeline Kursus al-Iman tanpa login

Cukup sekali, ±5 menit, di Google Sheet Anda. Hasilnya: satu link aplikasi yang bisa dibuka
siapa saja tanpa login. Data tersimpan di Sheet ini, file materi di Google Drive Anda.

1. Buka Google Sheet Anda.
2. Menu **Ekstensi → Apps Script**. Di tab baru, hapus semua tulisan yang ada (Ctrl+A, Delete).
3. Buka https://raw.githubusercontent.com/Laksoeno/Timeline-Kursus-Al-Iman/main/apps-script/Code.gs,
   tekan Ctrl+A lalu Ctrl+C. Kembali ke Apps Script, tekan Ctrl+V lalu Ctrl+S.
4. Klik tombol biru **Terapkan → Deployment baru** → ikon roda gigi ⚙ → **Aplikasi web**.
5. **Yang memiliki akses: Siapa saja**. Klik **Terapkan** → **Izinkan akses** → pilih akun Gmail.
   Jika ada peringatan: **Lanjutan → Buka … (tidak aman) → Izinkan**.
6. Salin **URL aplikasi web** yang muncul. **Itulah link aplikasinya** — buka, simpan sebagai
   bookmark, dan bagikan ke tim.

> Siapa pun yang punya link bisa melihat, menambah, mengubah dan menghapus kegiatan.
> Riwayat perubahan ada di Google Sheet: File → Histori versi.

## Opsional: alamat github.io
Agar juga bisa dibuka di https://laksoeno.github.io/Timeline-Kursus-Al-Iman/, isi URL dari langkah 6
ke `config.js`, lalu nyalakan GitHub Pages (Settings → Pages → Branch **main**, **/ (root)** → Save).

## Untuk pengembang
`apps-script/Code.gs` dibuat dari `apps-script/server.gs` + `index.html` (logo disisipkan) dengan
`python3 tools/build-apps-script.py`. Jalankan ulang setiap kali `index.html` diubah. Setelah menempel
kode baru di Apps Script, pakai **Terapkan → Kelola deployment → Edit → Versi baru** agar link tetap sama.
