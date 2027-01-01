// URL buat nyambung ke Google Sheet
const URL_SHEET = "https://script.google.com/macros/s/AKfycbyi05BZC9pUEgO6lXjs0rnoxQqd1tdZDSXmdoZKXNgF2mYAXa1TfyN2NxDpnIhjpK3q/exec";

// Ambil elemen HTML
const form = document.getElementById("formAbsen");
const btn = document.getElementById("btn");
const pesan = document.getElementById("pesan");
const selectKelompok = document.getElementById("kelompok");
const selectNama = document.getElementById("nama");
const boxNama = document.getElementById("boxNama");
// === [SEMENTARA AKHIR TAHUN] Elemen nama manual
const FITUR_NAMA_MANUAL = true;
const OPSI_NAMA_MANUAL = "__NAMA_MANUAL__";
const fieldNamaManual = document.getElementById("fieldNamaManual");
const boxNamaManual = document.getElementById("boxNamaManual");
const inputNamaManual = document.getElementById("namaManual");
// === [SEMENTARA AKHIR TAHUN] SELESAI ===
const selectJenjang = document.getElementById("jenjang");
const selectJk = document.getElementById("jk");
const selectStatus = document.getElementById("status");
const boxKeterangan = document.getElementById("boxKeterangan");
const inputKeterangan = document.getElementById("keterangan");
const lockBadge = document.getElementById("lockBadge");
const hintKeterangan = document.getElementById("hintKeterangan");
// === [BARU] Kolom tanggal, buat nulis Alfa susulan ===
const inputTanggal = document.getElementById("tanggalAbsen");

const allSelects = [selectKelompok, selectNama, selectJenjang, selectJk, selectStatus];

// Bersihkan tag HTML dari input
const bersih = (t) => t.replace(/<[^>]*>/g, "").trim();

const dataNama = {
  "Kelompok 1": [
    "Adnan Sulton M", "Anisa Bianca", "Apriliyani", "Al Drige",
    "Diaz Azis R", "Diva Aulia S", "Fatah Sabila R", "Frisca Berliyana N",
    "Hendri Wijaya A", "Laluna Putri N", "M Agung Nugroho", "M Dimas", "M Fadly",
    "M Faqih Restu D", "M Naufal A", "M Sofyan", "Nadia Dwianna", "Nadilla Rahma T",
    "Nazhifa Resti A", "Nisrina Shifa K", "Riky Hermawan", "Sabila Wahyu L", "Saipul",
    "Sakha Abi Manyu", "Syifa Audistiani N"
  ],
  "Kelompok 2": [
    "Aghni Putri Aulia S", "Agung Risqiawan", "Andika Daffa A", "Andreas Fatah Villanova",
    "Apik Bahiroh Ifannuri", "Aulia Lailata Z", "Bilqis Cynara Querida Dawud", "Chaira Aflaha Putri",
    "Delia Alya Syakila", "Dimas Ananta D", "Diva Cahaya N", "Fahmi Abdurofik", "Ihsan Maulana",
    "Kanaya Cilvi A", "Keyndra Alvian Aprilio", "Kheyza Cahaya N", "M Sulthon i,H",
    "M. Hafid Assidiq", "Meysun Faiha S", "Nasri Rahma R", "Rama Radithya Erlangga",
    "Raya Azka Fiddina", "Reno Erlangga", "Sabda Alferka", "Sean Ratu A,Z", "Sefti Dina P",
    "Yusri Anggun Jelita"
  ],
  "Kelompok 3": [
    "Arjuna Al Hasani", "Aulia Dwi Yuliana", "Bilqis Ridha Latifah", "Devri Glovani", "Dina Aulia",
    "Enrika Devinsky", "Gita Pertiwi Fadillah", "Hadwan Sanjaya Nakadena", "Ikhwan Nursetiawan",
    "Jovan Sulthan Fadillah", "Muhammad Nahala Rifki", "Muhammad Sahel Kemal Fasha",
    "M. Sulthon Bastian Nakadena", "Naila Nurhaliza", "Najwa Ulya Azizah",
    "Naufal Gustav Nakadena", "Nizam Akbar Al Fariz", "Ridho Zinta Maulani", "Royana Malik",
    "Syauqiya Bilqis Adlin", "Yasmin Berliana Putri"
  ],
  "Kelompok 4": [
    "Ahmad Surya Wardhani", "Aldi Aulia Firdaus", "Aldo Aulia Firdaus", "Amelia Pratiwi",
    "Anindya Ahlam Lestari", "Anjata Idufi Rizki", "Annisa Nur Indah Safitri", "Annisa Ramadhani",
    "Aulia Dinda Andriani", "Avina Dwi Safitri", "Bagus Fabregas", "Danny Cullzy Zuyyin.H.A",
    "Elvia Fadillah Azkiy.A", "Fachri Ubaidillah", "Fadhil Askha Ananda", "Ita Nurhasanah",
    "Junita Angeli", "Kanthi Larasati", "Klarisa Febriana Putri", "Kusna Laila", "Laurel Audia",
    "Lulu Yuniawati", "M.Gilang Ramadhan.P.N", "Maulana Yusuf", "M.Ilham Prasetyo",
    "M.Pristian Al Aliyu", "M.Sheva Yusuf", "Pandu Briliant Wicaksono", "Putri Sabila Zahrani",
    "Reyhan Baskara Putra", "Rizki Winda Sari", "Sandrina Sabriya", "Satrio Aji",
    "Sekar Sari Putri Nurjanah", "Sofwan Malik", "Thariza Maratun Sholeha",
    "Vania Nurila Danni", "Windy Shinsyria"
  ],
  "Kelompok 5": [
    "Ahmad Alfian Nugroho", "Alfi Nur Khasanah", "Aulia Rizki Nur.F", "Berliana", "Bintang Tri.O",
    "Diki Dwi Nugroho", "Dina Yulianti", "Ginar Putri Utami", "Keita Hary Putri", "Khansaa A'Uuriyah",
    "Khoirunnisa Aulia.R", "Kurnia Uswatun Khasanah", "Laila Fitroh. O", "M. Akhyar Al Ubaidah",
    "M.Tegar Firdaus", "Mohammad Rofiq Aziz", "Putriana Daif Syifa", "Qorina Maula Salasah",
    "Rifqi Nurhuda", "Sabrina Nurul Fauziah", "Tria Aulia", "Valanur Agil Utomo", "Wahyu Dwi Prasetyo"
  ]
};

const STORAGE_KEY = "absensi_tp_harian_v1";
const serverSudahAbsen = new Set();
let pesanTimer = null;
let sedangKirimKeServer = 0;
// === PERBAIKAN KEDIP: penanda render terakhir + render tertunda ===
let tandaRenderTerakhir = "";
let renderTertunda = false;
// === [BARU] Tanggal yang lagi dipilih, default hari ini ===
let tanggalAktif = getTanggalHariIni();

// Tanggal lokal (YYYY-MM-DD) supaya reset tepat jam 00:00 waktu setempat
function getTanggalHariIni() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// === [BARU] Ambil tanggal dari kolom tanggal, kalo kosong pake hari ini ===
function tanggalDipilih() {
  return (inputTanggal && inputTanggal.value) || getTanggalHariIni();
}

function bacaLogHarian() {
  const hariIni = getTanggalHariIni();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return {};
    // Bersihkan catatan hari kemarin otomatis
    const aktif = {};
    for (const [key, tgl] of Object.entries(parsed)) {
      if (tgl === hariIni) aktif[key] = tgl;
    }
    return aktif;
  } catch {
    return {};
  }
}

function kunciNama(kelompok, nama) {
  return `${String(kelompok).trim().toLowerCase()}::${String(nama).trim().toLowerCase()}`;
}

function sudahAbsenHariIni(kelompok, nama) {
  if (!kelompok || !nama) return false;
  const key = kunciNama(kelompok, nama);
  if (serverSudahAbsen.has(key)) return true;
  // === [BARU] Catatan lokal cuma berlaku buat hari ini ===
  if (tanggalAktif !== getTanggalHariIni()) return false;
  const log = bacaLogHarian();
  for (const [savedKey, tgl] of Object.entries(log)) {
    if (tgl === getTanggalHariIni() && savedKey.trim().toLowerCase() === key) {
      return true;
    }
  }
  return false;
}

function simpanAbsenHariIni(kelompok, nama, tanggal = tanggalAktif) {
  const key = kunciNama(kelompok, nama);
  if (tanggal === tanggalAktif) serverSudahAbsen.add(key);
  // === [BARU] Tanggal kemarin gak masuk catatan lokal ===
  if (tanggal !== getTanggalHariIni()) return;
  try {
    const log = bacaLogHarian();
    log[key] = getTanggalHariIni();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
  } catch {
    // Abaikan jika storage dibatasi browser
  }
}

function hapusAbsenHariIni(kelompok, nama, tanggal = tanggalAktif) {
  const key = kunciNama(kelompok, nama);
  if (tanggal === tanggalAktif) serverSudahAbsen.delete(key);
  if (tanggal !== getTanggalHariIni()) return;
  try {
    const log = bacaLogHarian();
    delete log[key];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
  } catch {
    // Abaikan jika storage dibatasi browser
  }
}

// === [SEMENTARA AKHIR TAHUN] Helper tampil/sembunyi input nama manual MULAI ===
function formatNamaManual(teks) {
  const bersihSpasi = bersih(teks).replace(/\s+/g, " ");
  if (!bersihSpasi) return "";
  return bersihSpasi === bersihSpasi.toLowerCase()
    ? bersihSpasi.replace(/\b\w/g, (huruf) => huruf.toUpperCase())
    : bersihSpasi;
}

function updateNamaManualState() {
  if (!fieldNamaManual || !inputNamaManual || !boxNamaManual) return;
  const pakaiManual = FITUR_NAMA_MANUAL && selectNama.value === OPSI_NAMA_MANUAL;
  boxNamaManual.classList.remove("is-error");

  if (pakaiManual) {
    fieldNamaManual.classList.remove("is-hidden");
    inputNamaManual.required = true;
  } else {
    fieldNamaManual.classList.add("is-hidden");
    inputNamaManual.required = false;
    inputNamaManual.value = "";
  }
}
// === [SEMENTARA AKHIR TAHUN] SELESAI ===

function renderOpsiNama(kelompok, selectedNama = "") {
  if (!kelompok || !dataNama[kelompok]) {
    resetNamaDropdown();
    return;
  }

  // === PERBAIKAN KEDIP MULAI ===
  const daftarSudah = dataNama[kelompok].filter((n) => sudahAbsenHariIni(kelompok, n));
  // === [BARU] Tanggal ikut jadi penanda render ===
  const tanda = [tanggalAktif, kelompok, selectedNama, ...daftarSudah].join("|");
  if (tanda === tandaRenderTerakhir && selectNama.options.length > 1) return;

  if (document.activeElement === selectNama) {
    renderTertunda = true;
    return;
  }
  tandaRenderTerakhir = tanda;
  // === PERBAIKAN KEDIP SELESAI ===

  selectNama.innerHTML = '<option value="" selected disabled hidden>Pilih Nama</option>';

  // === [SEMENTARA AKHIR TAHUN] Opsi nama manual di paling atas dropdown Nama MULAI ===
  if (FITUR_NAMA_MANUAL && fieldNamaManual) {
    const optManual = document.createElement("option");
    optManual.value = OPSI_NAMA_MANUAL;
    optManual.textContent = "+ Tambah Nama Baru";
    selectNama.appendChild(optManual);
  }
  // === [SEMENTARA AKHIR TAHUN] SELESAI ===

  // === [BARU] Labelnya ngikutin tanggal yang dipilih ===
  const labelTanggal = tanggalAktif === getTanggalHariIni() ? "hari ini" : tanggalAktif;

  dataNama[kelompok].forEach((nama) => {
    const opt = document.createElement("option");
    const sudah = sudahAbsenHariIni(kelompok, nama);
    opt.value = nama;
    opt.textContent = sudah ? `${nama} (Sudah absen ${labelTanggal})` : nama;
    if (sudah) opt.disabled = true;
    selectNama.appendChild(opt);
  });

  if (
    selectedNama &&
    (selectedNama === OPSI_NAMA_MANUAL || !sudahAbsenHariIni(kelompok, selectedNama))
  ) {
    selectNama.value = selectedNama;
  }

  selectNama.disabled = false;
  boxNama.classList.remove("is-disabled");
  syncSelectPlaceholder(selectNama);
  updateNamaManualState();
}

async function sinkronkanAbsenDariServer() {
  // === [BARU] Minta daftar sudah absen buat tanggal yang dipilih ===
  const tgl = tanggalDipilih();
  try {
    const res = await fetch(`${URL_SHEET}?mode=sudahAbsenSemua&tanggal=${tgl}&t=${Date.now()}`);
    if (!res.ok) return;
    const data = await res.json();
    if (tgl !== tanggalDipilih()) return;
    tanggalAktif = tgl;
    if (data && data.status === "ok" && Array.isArray(data.sudahAbsen)) {
      if (sedangKirimKeServer === 0) {
        serverSudahAbsen.clear();
      }
      data.sudahAbsen.forEach((key) => serverSudahAbsen.add(String(key).trim().toLowerCase()));
      tandaRenderTerakhir = "";
      if (selectKelompok.value) {
        renderOpsiNama(selectKelompok.value, selectNama.value);
      }
    }
  } catch {
    // Tetap berjalan normal meski sinkronisasi awal gagal
  }
}

function syncSelectPlaceholder(selectEl) {
  selectEl.classList.toggle("is-placeholder", !selectEl.value);
}

function setPesan(teks, tipe = "") {
  if (pesanTimer) {
    clearTimeout(pesanTimer);
    pesanTimer = null;
  }
  pesan.textContent = teks;
  pesan.classList.remove("is-error", "is-success");
  if (tipe) pesan.classList.add(tipe);
}

function resetNamaDropdown(placeholderText = "Pilih kelompok dulu") {
  tandaRenderTerakhir = "";
  selectNama.innerHTML = `<option value="" selected disabled hidden>${placeholderText}</option>`;
  selectNama.value = "";
  selectNama.disabled = true;
  boxNama.classList.add("is-disabled");
  boxNama.classList.remove("is-error");
  syncSelectPlaceholder(selectNama);
  updateNamaManualState();
}

function updateKeteranganState() {
  const isIzin = selectStatus.value === "Izin";

  boxKeterangan.classList.remove("is-error");
  hintKeterangan.classList.remove("is-error");

  if (isIzin) {
    inputKeterangan.disabled = false;
    inputKeterangan.required = true;
    inputKeterangan.placeholder = "Contoh: Sakit, acara keluarga, kerja";
    boxKeterangan.classList.remove("is-disabled");
    lockBadge.classList.add("is-hidden");
    hintKeterangan.textContent = "Wajib diisi alasan izin (minimal 3 karakter).";
    hintKeterangan.classList.add("is-required");
  } else {
    inputKeterangan.value = "";
    inputKeterangan.disabled = true;
    inputKeterangan.required = false;
    inputKeterangan.placeholder = "Khusus Izin";
    boxKeterangan.classList.add("is-disabled");
    lockBadge.classList.remove("is-hidden");
    hintKeterangan.textContent = "";
    hintKeterangan.classList.remove("is-required");
  }
}

allSelects.forEach((selectEl) => {
  selectEl.addEventListener("change", () => {
    syncSelectPlaceholder(selectEl);
    selectEl.closest(".input-group")?.classList.remove("is-error");
    if (pesan.classList.contains("is-error")) setPesan("");
  });
});

// Pilih kelompok dulu baru nama muncul
selectKelompok.addEventListener("change", function () {
  renderOpsiNama(this.value);
});

// === [BARU] Ganti tanggal: daftar kekunci dimuat ulang ===
if (inputTanggal) {
  inputTanggal.value = getTanggalHariIni();
  inputTanggal.max = getTanggalHariIni();
  inputTanggal.addEventListener("change", () => {
    if (!inputTanggal.value) inputTanggal.value = getTanggalHariIni();
    tanggalAktif = inputTanggal.value;
    serverSudahAbsen.clear();
    tandaRenderTerakhir = "";
    if (selectKelompok.value) renderOpsiNama(selectKelompok.value);
    sinkronkanAbsenDariServer();
  });
}

// === [SEMENTARA AKHIR TAHUN] Event buka/tutup kolom nama manual MULAI ===
selectNama.addEventListener("change", () => {
  updateNamaManualState();
  if (FITUR_NAMA_MANUAL && selectNama.value === OPSI_NAMA_MANUAL && inputNamaManual) {
    inputNamaManual.focus();
  }
});

if (inputNamaManual) {
  inputNamaManual.addEventListener("input", () => {
    if (bersih(inputNamaManual.value).length >= 3) {
      boxNamaManual?.classList.remove("is-error");
      if (pesan.classList.contains("is-error")) setPesan("");
    }
  });
}
// === [SEMENTARA AKHIR TAHUN] SELESAI ===

// Kunci kolom keterangan kecuali memilih Izin
selectStatus.addEventListener("change", () => {
  updateKeteranganState();
  if (selectStatus.value === "Izin") {
    inputKeterangan.focus();
  }
});

inputKeterangan.addEventListener("input", () => {
  if (bersih(inputKeterangan.value).length >= 3) {
    boxKeterangan.classList.remove("is-error");
    hintKeterangan.classList.remove("is-error");
    if (selectStatus.value === "Izin") {
      hintKeterangan.textContent = "Wajib diisi alasan izin (minimal 3 karakter).";
      hintKeterangan.classList.add("is-required");
    }
    if (pesan.classList.contains("is-error")) setPesan("");
  }
});

// Inisialisasi state awal halaman
updateKeteranganState();
allSelects.forEach(syncSelectPlaceholder);
sinkronkanAbsenDariServer();

// Kirim ke server di background supaya user tidak menunggu jeda
async function kirimKeServerBackground(dataKirim) {
  sedangKirimKeServer++;
  try {
    const response = await fetch(URL_SHEET, {
      method: "POST",
      body: JSON.stringify(dataKirim),
      keepalive: true
    });

    const text = await response.text();
    let result;
    try {
      result = JSON.parse(text);
    } catch {
      result = { status: text.trim() === "ok" ? "ok" : "error" };
    }

    if (result.status === "duplicate") {
      simpanAbsenHariIni(dataKirim.kelompok, dataKirim.nama, dataKirim.tanggal);
      if (selectKelompok.value === dataKirim.kelompok) {
        renderOpsiNama(dataKirim.kelompok);
      }
      setPesan(`⚠️ ${result.message || `${dataKirim.nama} sudah absen di tanggal itu.`}`, "is-error");
      return;
    }

    if (result.status !== "ok") {
      hapusAbsenHariIni(dataKirim.kelompok, dataKirim.nama, dataKirim.tanggal);
      if (selectKelompok.value === dataKirim.kelompok) {
        renderOpsiNama(dataKirim.kelompok);
      }
      setPesan(`❌ ${result.message || "Gagal menyimpan absen. Silakan kirim ulang."}`, "is-error");
    }
  } catch {
    hapusAbsenHariIni(dataKirim.kelompok, dataKirim.nama, dataKirim.tanggal);
    if (selectKelompok.value === dataKirim.kelompok) {
      renderOpsiNama(dataKirim.kelompok);
    }
    setPesan(`❌ Gagal terhubung ke server untuk absen ${dataKirim.nama}. Periksa internet lalu kirim ulang.`, "is-error");
  } finally {
    sedangKirimKeServer = Math.max(0, sedangKirimKeServer - 1);
  }
}

// Kirim absen (langsung tampil berhasil tanpa jeda)
form.onsubmit = (e) => {
  e.preventDefault();

  let nama = selectNama.value;
  // === [SEMENTARA AKHIR TAHUN] Ambil nilai nama manual jika dipilih MULAI ===
  const pakaiNamaManual = FITUR_NAMA_MANUAL && selectNama.value === OPSI_NAMA_MANUAL && inputNamaManual;
  if (pakaiNamaManual) {
    nama = formatNamaManual(inputNamaManual.value);
  }
  // === [SEMENTARA AKHIR TAHUN] SELESAI ===
  const kelompok = selectKelompok.value;
  const jenjang = selectJenjang.value;
  const jk = selectJk.value;
  const status = selectStatus.value;
  const keterangan = status === "Izin" ? bersih(inputKeterangan.value) : "";
  // === [BARU] Tanggal yang dipilih ikut dikirim ===
  const tanggal = tanggalDipilih();

  // Tandai field yang belum dipilih
  let adaKosong = false;
  [selectKelompok, selectNama, selectJenjang, selectJk, selectStatus].forEach((el) => {
    const group = el.closest(".input-group");
    if (!el.value) {
      group?.classList.add("is-error");
      adaKosong = true;
    } else {
      group?.classList.remove("is-error");
    }
  });

  if (adaKosong) {
    setPesan("❌ Lengkapi semua kolom yang wajib dipilih.", "is-error");
    const firstEmpty = [selectKelompok, selectNama, selectJenjang, selectJk, selectStatus].find((el) => !el.value && !el.disabled);
    firstEmpty?.focus();
    return;
  }

  // === [SEMENTARA AKHIR TAHUN] Validasi input nama manual MULAI ===
  if (pakaiNamaManual && nama.length < 3) {
    boxNamaManual?.classList.add("is-error");
    setPesan("❌ Ketik nama lengkap minimal 3 karakter.", "is-error");
    inputNamaManual.focus();
    return;
  }
  // === [SEMENTARA AKHIR TAHUN] SELESAI ===

  if (sudahAbsenHariIni(kelompok, nama)) {
    (pakaiNamaManual ? boxNamaManual : boxNama)?.classList.add("is-error");
    setPesan(`⚠️ ${nama} sudah absen di tanggal itu.`, "is-error");
    (pakaiNamaManual ? inputNamaManual : selectNama).focus();
    return;
  }

  if (status === "Izin" && keterangan.length < 3) {
    boxKeterangan.classList.add("is-error");
    hintKeterangan.classList.remove("is-required");
    hintKeterangan.classList.add("is-error");
    hintKeterangan.textContent = "Keterangan wajib diisi minimal 3 karakter saat memilih Izin.";
    setPesan("❌ Keterangan wajib diisi jika memilih Izin.", "is-error");
    inputKeterangan.focus();
    return;
  }

  const dataKirim = { mode: "absen", nama, kelompok, jenjang, jk, status, keterangan, tanggal };

  // Langsung kunci nama & tampilkan sukses tanpa menunggu respon server
  simpanAbsenHariIni(kelompok, nama, tanggal);
  setPesan(`✅ Berhasil! Absen ${nama} (${status}) masuk.`, "is-success");
  form.reset();
  // === [BARU] Tanggal jangan ikut kereset ===
  if (inputTanggal) inputTanggal.value = tanggal;
  resetNamaDropdown();
  allSelects.forEach(syncSelectPlaceholder);
  updateKeteranganState();

  pesanTimer = setTimeout(() => {
    if (pesan.classList.contains("is-success")) {
      setPesan("");
    }
  }, 3000);

  kirimKeServerBackground(dataKirim);
};

// ===== TAMBAHAN BARU: sinkron ulang daftar sudah absen, biar sama di semua perangkat =====
selectKelompok.addEventListener("change", sinkronkanAbsenDariServer);
window.addEventListener("focus", sinkronkanAbsenDariServer);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) sinkronkanAbsenDariServer();
});
// PERBAIKAN KEDIP: render yang ditunda jalan pas dropdown selesai dipake
selectNama.addEventListener("blur", () => {
  if (renderTertunda && selectKelompok.value) {
    renderTertunda = false;
    tandaRenderTerakhir = "";
    renderOpsiNama(selectKelompok.value, selectNama.value);
  }
});
setInterval(() => {
  if (!document.hidden) sinkronkanAbsenDariServer();
}, 10000);
// ===== AKHIR TAMBAHAN BARU =====
