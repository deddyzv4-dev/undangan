/**
 * Penyimpan RSVP & Ucapan ke Google Sheets.
 * Cara pakai ada di README.md (bagian "Menghubungkan RSVP ke Google Sheets").
 */
const NAMA_SHEET = 'Ucapan';
// ID spreadsheet penyimpan (dari link docs.google.com/spreadsheets/d/<ID>/edit)
const SPREADSHEET_ID = '1BqbWQzFW7_74NoeRv_H6Z7PK65GkIxjqakNcJPGYT4o';

function doGet() {
  const rows = getSheet_().getDataRange().getValues().slice(1);
  const data = rows.reverse().slice(0, 300).map(r => ({
    waktu: r[0] instanceof Date ? r[0].toISOString() : r[0],
    nama: r[1],
    kehadiran: r[2],
    jumlah: r[3],
    ucapan: r[4]
  }));
  return json_(data);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    const kehadiranValid = ['Hadir', 'Tidak Hadir', 'Masih Ragu'];
    const nama = bersih_(d.nama, 80);
    const ucapan = bersih_(d.ucapan, 500);
    if (!nama || !ucapan) return json_({ ok: false });
    getSheet_().appendRow([
      new Date(),
      nama,
      kehadiranValid.indexOf(d.kehadiran) >= 0 ? d.kehadiran : 'Masih Ragu',
      Math.max(0, Math.min(10, Number(d.jumlah) || 0)),
      ucapan
    ]);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// Potong panjang teks dan cegah teks dianggap rumus spreadsheet
function bersih_(v, max) {
  let s = String(v == null ? '' : v).trim().slice(0, max);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function getSheet_() {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sh = ss.getSheetByName(NAMA_SHEET);
  if (!sh) {
    sh = ss.insertSheet(NAMA_SHEET);
    sh.appendRow(['Waktu', 'Nama', 'Kehadiran', 'Jumlah', 'Ucapan']);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
