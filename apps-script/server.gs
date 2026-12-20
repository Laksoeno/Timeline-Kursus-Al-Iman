/**
 * Timeline Kursus al-Iman — penyimpanan di Google Sheets.
 * Tempel seluruh isi Code.gs di Ekstensi > Apps Script pada Google Sheet Anda,
 * lalu Terapkan > Deployment baru > Aplikasi web (Siapa saja). Link aplikasi web
 * yang muncul langsung membuka aplikasinya.
 * Sumber: apps-script/server.gs + index.html, digabung oleh tools/build-apps-script.py.
 */
const SHEET_NAME = 'Kegiatan';
const FOLDER_NAME = 'Timeline Kursus al-Iman - Materi';
const STATUS = { todo: 'Belum mulai', doing: 'Sedang dikerjakan', done: 'Selesai' };

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['ID', 'Kegiatan', 'Deadline', 'Jam', 'Status', 'Kategori', 'Tempat / PIC', 'Diperbarui', 'Data lengkap (jangan diubah)']);
    sh.setFrozenRows(1);
    sh.getRange('A1:I1').setFontWeight('bold');
  }
  return sh;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function rowOf_(sh, id) {
  const last = sh.getLastRow();
  if (last < 2) return -1;
  const ids = sh.getRange(2, 1, last - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) return i + 2;
  return -1;
}

function folder_() {
  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('FOLDER_ID');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  const f = DriveApp.createFolder(FOLDER_NAME);
  props.setProperty('FOLDER_ID', f.getId());
  return f;
}

function doGet(e) {
  if (!e || !e.parameter || e.parameter.action !== 'list') {
    const html = APP_HTML.replace('__SHEETS_URL__', JSON.stringify(ScriptApp.getService().getUrl()));
    return HtmlService.createHtmlOutput(html)
      .setTitle('Timeline Kursus al-Iman')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
  }
  return out_(apiList());
}

function doPost(e) {
  return out_(apiPost(e && e.postData ? e.postData.contents : ''));
}

/** Dipanggil lewat fetch (dari GitHub Pages) atau google.script.run (dari halaman Apps Script). */
function apiList() {
  try {
    const sh = sheet_();
    const last = sh.getLastRow();
    const items = [];
    if (last >= 2) {
      sh.getRange(2, 1, last - 1, 9).getValues().forEach(function (r) {
        if (!r[0]) return;
        try { items.push(JSON.parse(r[8])); } catch (e) {}
      });
    }
    return { ok: true, items: items };
  } catch (e) {
    return { ok: false, error: String(e && e.message || e) };
  }
}

function apiPost(body) {
  try {
    const b = JSON.parse(body);

    if (b.action === 'upload') {
      const blob = Utilities.newBlob(Utilities.base64Decode(b.data), b.type || 'application/octet-stream', b.name || 'file');
      const file = folder_().createFile(blob);
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
      return { ok: true, id: file.getId(), url: file.getUrl() };
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const sh = sheet_();
      if (b.action === 'save') {
        const it = b.item || {};
        const id = String(it.id || '');
        if (!id) throw new Error('ID kosong');
        const json = JSON.stringify(it);
        if (json.length > 49000) throw new Error('Isi kegiatan terlalu panjang');
        const row = [id, it.title || '', it.due || '', it.time || '', STATUS[it.status] || '', it.cat || '', it.place || '', new Date(), json];
        const r = rowOf_(sh, id);
        if (r > 0) sh.getRange(r, 1, 1, 9).setValues([row]); else sh.appendRow(row);
        return { ok: true };
      }
      if (b.action === 'delete') {
        const r = rowOf_(sh, String(b.id || ''));
        if (r > 0) sh.deleteRow(r);
        return { ok: true };
      }
      throw new Error('Perintah tidak dikenal');
    } finally {
      lock.releaseLock();
    }
  } catch (err) {
    return { ok: false, error: String(err && err.message || err) };
  }
}
