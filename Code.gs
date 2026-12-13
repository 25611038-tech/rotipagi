// Google Apps Script: menerima data formulir (POST) dan menyimpannya ke Google Sheets
const HEADERS = {
  custom: ["Timestamp", "Nama Lengkap", "Jenis Kue", "Tanggal Pengambilan", "Jumlah Pesanan", "Nomor WhatsApp"],
  online: ["Timestamp", "Nama Lengkap", "Pilihan Produk", "Jumlah", "Metode Pengambilan", "Nomor WhatsApp"],
};
const NAMA_SHEET = { custom: "Kue Custom", online: "Pemesanan Online" };

// Mengambil sheet sesuai jenis formulir; dibuat otomatis beserta header jika belum ada
function getSheet(tipe) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(NAMA_SHEET[tipe]);
  if (!sheet) {
    sheet = ss.insertSheet(NAMA_SHEET[tipe]);
    sheet.appendRow(HEADERS[tipe]);
    sheet.getRange(1, 1, 1, HEADERS[tipe].length).setFontWeight("bold");
  }
  return sheet;
}

// Jalankan sekali secara manual (tombol Run) untuk membuat kedua sheet dan memberi izin akses
function setup() {
  getSheet("custom");
  getSheet("online");
  Logger.log("Sheet 'Kue Custom' dan 'Pemesanan Online' siap digunakan.");
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.tryLock(10000);

  try {
    const p = e.parameter;
    const tipe = p.form_type === "online" ? "online" : "custom";
    const sheet = getSheet(tipe);

    let baris;
    if (tipe === "custom") {
      baris = [new Date(), p.nama, p.jenis_kue, p.tanggal_pengambilan, p.jumlah, "'" + p.whatsapp];
    } else {
      baris = [new Date(), p.nama, p.produk, p.jumlah, p.metode_pengambilan, "'" + p.whatsapp];
    }
    sheet.appendRow(baris);

    return ContentService.createTextOutput(JSON.stringify({ result: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ result: "error", message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
