// ============================================================
// GOOGLE APPS SCRIPT - SILEBAH EDU MATEMATIKA
// Simpan hasil kuis ke Google Sheets secara otomatis
// Cara pakai: Copy semua kode ini ke Google Apps Script
// ============================================================

// *** KONFIGURASI ***
// Nama Spreadsheet yang akan dibuat/digunakan secara otomatis
const SPREADSHEET_NAME = "SILEBAH EDU - Rekap Hasil Kuis";

// ============================================================
// FUNGSI UTAMA: Menangani semua request dari aplikasi web
// ============================================================
function doPost(e) {
  // Mengizinkan akses dari semua domain (CORS)
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json"
  };

  try {
    // Parsing data JSON yang dikirim dari aplikasi
    const data = JSON.parse(e.postData.contents);
    
    // Mendapatkan atau membuat spreadsheet
    const ss = getOrCreateSpreadsheet();
    
    // Mendapatkan atau membuat sheet berdasarkan nama kelas
    const kelas = data.kelas || "Umum";
    const sheet = getOrCreateSheet(ss, kelas);
    
    // Menyimpan setiap pemain sebagai baris baru
    const timestamp = new Date();
    const tanggal = Utilities.formatDate(timestamp, "Asia/Jakarta", "dd/MM/yyyy");
    const waktu = Utilities.formatDate(timestamp, "Asia/Jakarta", "HH:mm:ss");
    
    // Loop untuk setiap pemain (1 sampai 4)
    for (let i = 0; i < data.pemain.length; i++) {
      const pemain = data.pemain[i];
      sheet.appendRow([
        tanggal,                          // Kolom A: Tanggal
        waktu,                            // Kolom B: Waktu
        data.sekolah || "-",              // Kolom C: Asal Sekolah
        kelas,                            // Kolom D: Kelas
        data.bab || "-",                  // Kolom E: Bab/Materi
        data.jumlahSoal || 0,             // Kolom F: Jumlah Soal
        i + 1,                            // Kolom G: No. Pemain
        pemain.nama || "Pemain " + (i+1), // Kolom H: Nama Pemain
        pemain.benar || 0,                // Kolom I: Jawaban Benar
        pemain.salah || 0,                // Kolom J: Jawaban Salah
        pemain.nilai || 0,                // Kolom K: Nilai Akhir
        pemain.peringkat || "-"           // Kolom L: Peringkat
      ]);
    }
    
    // Mendapatkan URL spreadsheet untuk link download
    const spreadsheetUrl = ss.getUrl();
    
    // Mengembalikan respons sukses beserta link spreadsheet
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Data berhasil disimpan!",
      spreadsheetUrl: spreadsheetUrl,
      spreadsheetId: ss.getId(),
      sheetName: sheet.getName(),
      jumlahPemain: data.pemain.length
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    // Jika ada error, kembalikan pesan error
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: "Gagal menyimpan data: " + error.message
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// ============================================================
// Menangani request GET (misalnya untuk mendapatkan link)
// ============================================================
function doGet(e) {
  try {
    const ss = getOrCreateSpreadsheet();
    return ContentService.createTextOutput(JSON.stringify({
      status: "success",
      message: "Google Apps Script SILEBAH EDU aktif!",
      spreadsheetUrl: ss.getUrl(),
      spreadsheetName: ss.getName()
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: "error",
      message: error.message
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// ============================================================
// FUNGSI HELPER: Mendapatkan spreadsheet yang sudah ada
// atau membuat baru jika belum ada
// ============================================================
function getOrCreateSpreadsheet() {
  // Cari spreadsheet dengan nama yang sudah ditentukan
  const files = DriveApp.getFilesByName(SPREADSHEET_NAME);
  
  if (files.hasNext()) {
    // Jika sudah ada, gunakan yang existing
    const file = files.next();
    return SpreadsheetApp.openById(file.getId());
  } else {
    // Jika belum ada, buat spreadsheet baru
    const ss = SpreadsheetApp.create(SPREADSHEET_NAME);
    
    // Hapus sheet default "Sheet1" yang kosong jangan dihapus
    // Biarkan saja, kita akan rename
    const defaultSheet = ss.getSheets()[0];
    defaultSheet.setName("DASHBOARD");
    
    // Setup halaman dashboard
    setupDashboard(ss, defaultSheet);
    
    return ss;
  }
}

// ============================================================
// FUNGSI HELPER: Mendapatkan atau membuat sheet per Kelas
// ============================================================
function getOrCreateSheet(ss, namaSheet) {
  let sheet = ss.getSheetByName(namaSheet);
  
  if (!sheet) {
    // Buat sheet baru untuk kelas ini
    sheet = ss.insertSheet(namaSheet);
    
    // Setup header kolom
    setupSheetHeader(sheet, namaSheet);
  }
  
  return sheet;
}

// ============================================================
// Setup dashboard utama spreadsheet
// ============================================================
function setupDashboard(ss, sheet) {
  // Judul aplikasi
  sheet.getRange("A1:L1").merge();
  sheet.getRange("A1").setValue("📊 REKAP HASIL KUIS - SILEBAH EDU MATEMATIKA");
  sheet.getRange("A1").setFontSize(16)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setBackground("#F57F17")
    .setFontColor("#FFFFFF");
  sheet.setRowHeight(1, 50);
  
  // Informasi aplikasi
  sheet.getRange("A3").setValue("Nama Aplikasi:");
  sheet.getRange("B3").setValue("SILEBAH EDU MATEMATIKA");
  sheet.getRange("B3").setFontWeight("bold");
  
  sheet.getRange("A4").setValue("Dibuat oleh:");
  sheet.getRange("B4").setValue("Fudak Winduko");
  sheet.getRange("B4").setFontWeight("bold");
  
  sheet.getRange("A5").setValue("Keterangan:");
  sheet.getRange("B5").setValue("Data hasil kuis disimpan otomatis per kelas di tab sheet masing-masing");
  
  sheet.getRange("A7").setValue("⚠️ PETUNJUK:");
  sheet.getRange("A7").setFontWeight("bold").setFontColor("#d32f2f");
  sheet.getRange("A8").setValue("Lihat data per kelas di tab sheet di bagian bawah (misal: Kelas 1, Kelas 2, dst)");
  
  // Lebar kolom
  sheet.setColumnWidth(1, 180);
  sheet.setColumnWidth(2, 400);
}

// ============================================================
// Setup header kolom untuk setiap sheet kelas
// ============================================================
function setupSheetHeader(sheet, namaKelas) {
  // Judul sheet
  sheet.getRange("A1:L1").merge();
  sheet.getRange("A1").setValue("📝 DATA HASIL KUIS - " + namaKelas.toUpperCase() + " | SILEBAH EDU MATEMATIKA");
  sheet.getRange("A1").setFontSize(14)
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setBackground("#FF9800")
    .setFontColor("#FFFFFF");
  sheet.setRowHeight(1, 45);
  
  // Header kolom pada baris ke-2
  const headers = [
    "📅 Tanggal",
    "⏰ Waktu",
    "🏫 Asal Sekolah",
    "🎓 Kelas",
    "📖 Bab/Materi",
    "❓ Jumlah Soal",
    "👤 No. Pemain",
    "📝 Nama Pemain",
    "✅ Jawaban Benar",
    "❌ Jawaban Salah",
    "🏆 Nilai Akhir",
    "🥇 Peringkat"
  ];
  
  const headerRange = sheet.getRange(2, 1, 1, headers.length);
  headerRange.setValues([headers]);
  headerRange.setFontWeight("bold")
    .setBackground("#FFC107")
    .setFontColor("#000000")
    .setHorizontalAlignment("center")
    .setBorder(true, true, true, true, true, true);
  sheet.setRowHeight(2, 40);
  
  // Freeze baris header agar tidak ter-scroll
  sheet.setFrozenRows(2);
  
  // Atur lebar kolom agar rapi
  sheet.setColumnWidth(1, 100);  // Tanggal
  sheet.setColumnWidth(2, 90);   // Waktu
  sheet.setColumnWidth(3, 200);  // Sekolah
  sheet.setColumnWidth(4, 100);  // Kelas
  sheet.setColumnWidth(5, 250);  // Bab
  sheet.setColumnWidth(6, 100);  // Jml Soal
  sheet.setColumnWidth(7, 90);   // No Pemain
  sheet.setColumnWidth(8, 180);  // Nama Pemain
  sheet.setColumnWidth(9, 120);  // Jawaban Benar
  sheet.setColumnWidth(10, 120); // Jawaban Salah
  sheet.setColumnWidth(11, 100); // Nilai Akhir
  sheet.setColumnWidth(12, 100); // Peringkat
}
