# Timeline-Kursus-Al-Iman

Agenda kegiatan bergaya Notion untuk mencatat **deadline** dan **materi pendukung** setiap kegiatan.

- Tampilan daftar (dikelompokkan per tenggat), papan status (kanban), dan kalender bulanan
- Halaman detail per kegiatan: status, deadline + jam, prioritas, kategori, tempat/PIC, keterangan, checklist
- Materi pendukung: tautan dan file lampiran
- Pencarian, filter kategori, tombol urungkan

Seluruh aplikasi ada di satu file, `index.html`. Saat dibuka sebagai artifact di claude.ai, data disimpan online (kapabilitas `db`) dan file diunggah lewat kapabilitas `assets`. Jika dibuka langsung di browser, data disimpan di `localStorage` browser tersebut.
