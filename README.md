# Timeline Kursus al-Iman

Timeline kegiatan bergaya Notion untuk mencatat **deadline** dan **materi pendukung** setiap kegiatan Kursus al-Iman.

- **Tanpa login:** https://laksoeno.github.io/Timeline-Kursus-Al-Iman/ (data di Google Sheets lewat Apps Script — lihat [PANDUAN-SETUP.md](PANDUAN-SETUP.md))
- **Versi claude.ai** (perlu login Claude, data terpisah): https://claude.ai/artifact/2Ho44EsPmv3Wht6RrYS3YH

Fitur: tampilan daftar per tenggat, papan status (kanban), kalender bulanan; halaman detail per kegiatan
(status, deadline + jam, prioritas, kategori, tempat/PIC, keterangan, checklist, tautan, file); tab **Tracking Tugas Individu** (per kru: tugas, deadline, target bulanan, centang sudah dikerjakan, catatan); tab **KPI Kursus** (KPI, target, jumlah capaian otomatis, centang + keterangan, indikator pencapaian); pencarian; urungkan.

## Isi repositori
- `index.html` — seluruh aplikasi.
- `config.js` — alamat Web App Google Apps Script (`window.SHEETS_URL`). Jika kosong, data disimpan di browser saja.
- `apps-script/Code.gs` — satu file untuk ditempel di Apps Script: menyimpan data ke Sheet dan menampilkan aplikasinya. Dibuat dari `apps-script/server.gs` + `index.html` oleh `tools/build-apps-script.py`.
- `logo.png`, `icon.png` — logo Kursus Al-Iman.
- `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` — membuat aplikasi bisa dipasang dari Chrome (PWA).

Penyimpanan dipilih otomatis: Google Sheets bila `SHEETS_URL` terisi; penyimpanan Claude (`db`, `assets`) bila dibuka sebagai artifact claude.ai; selain itu `localStorage`.
