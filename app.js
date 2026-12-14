// URL buat nyambung ke Google Sheet
const URL_SHEET = "https://script.google.com/macros/s/AKfycbyi05BZC9pUEgO6lXjs0rnoxQqd1tdZDSXmdoZKXNgF2mYAXa1TfyN2NxDpnIhjpK3q/exec";

// Ambil elemen HTML
const form = document.getElementById("formAbsen");
const btn = document.getElementById("btn");
const pesan = document.getElementById("pesan");
const selectKelompok = document.getElementById("kelompok");
const selectNama = document.getElementById("nama");
const boxNama = document.getElementById("boxNama");
const selectJenjang = document.getElementById("jenjang");
const selectJk = document.getElementById("jk");
const selectStatus = document.getElementById("status");
const boxKeterangan = document.getElementById("boxKeterangan");
const inputKeterangan = document.getElementById("keterangan");
const lockBadge = document.getElementById("lockBadge");
const hintKeterangan = document.getElementById("hintKeterangan");

const allSelects = [selectKelompok, selectNama, selectJenjang, selectJk, selectStatus];

// Bersihkan tag HTML dari input
const bersih = (t) => t.replace(/<[^>]*>/g, "").trim();

// Data nama mumi Teluk Pucung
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

// Tanggal lokal (YYYY-MM-DD) supaya reset tepat jam 00:00 waktu setempat
function getTanggalHariIni() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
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
  return `${kelompok}::${nama}`;
}

function sudahAbsenHariIni(kelompok, nama) {
  if (!kelompok || !nama) return false;
  const log = bacaLogHarian();
  return log[kunciNama(kelompok, nama)] === getTanggalHariIni();
}

function simpanAbsenHariIni(kelompok, nama) {
  try {
    const log = bacaLogHarian();
    log[kunciNama(kelompok, nama)] = getTanggalHariIni();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(log));
  } catch {
    // Abaikan jika storage dibatasi browser
  }
}

function syncSelectPlaceholder(selectEl) {
  selectEl.classList.toggle("is-placeholder", !selectEl.value);
}

function setPesan(teks, tipe = "") {
  pesan.textContent = teks;
  pesan.classList.remove("is-error", "is-success");
  if (tipe) pesan.classList.add(tipe);
}

function resetNamaDropdown(placeholderText = "Pilih kelompok dulu") {
  selectNama.innerHTML = `<option value="" selected disabled hidden>${placeholderText}</option>`;
  selectNama.value = "";
  selectNama.disabled = true;
  boxNama.classList.add("is-disabled");
  boxNama.classList.remove("is-error");
  syncSelectPlaceholder(selectNama);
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
  const kelompok = this.value;

  if (kelompok && dataNama[kelompok]) {
    selectNama.innerHTML = '<option value="" selected disabled hidden>Pilih Nama</option>';
    dataNama[kelompok].forEach((nama) => {
      const opt = document.createElement("option");
      const sudah = sudahAbsenHariIni(kelompok, nama);
      opt.value = nama;
      opt.textContent = sudah ? `${nama} (Sudah absen hari ini)` : nama;
      if (sudah) opt.disabled = true;
      selectNama.appendChild(opt);
    });
    selectNama.disabled = false;
    boxNama.classList.remove("is-disabled");
    syncSelectPlaceholder(selectNama);
  } else {
    resetNamaDropdown();
  }
});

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

// Kirim absen
form.onsubmit = (e) => {
  e.preventDefault();

  const nama = selectNama.value;
  const kelompok = selectKelompok.value;
  const jenjang = selectJenjang.value;
  const jk = selectJk.value;
  const status = selectStatus.value;
  const keterangan = status === "Izin" ? bersih(inputKeterangan.value) : "";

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

  if (sudahAbsenHariIni(kelompok, nama)) {
    boxNama.classList.add("is-error");
    setPesan(`⚠️ ${nama} sudah absen hari ini. Bisa absen lagi besok.`, "is-error");
    selectNama.focus();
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

  const dataKirim = { mode: "absen", nama, kelompok, jenjang, jk, status, keterangan };

  simpanAbsenHariIni(kelompok, nama);
  setPesan(`✅ Berhasil! Absen ${nama} (${status}) masuk.`, "is-success");
  form.reset();
  resetNamaDropdown();
  allSelects.forEach(syncSelectPlaceholder);
  updateKeteranganState();

  btn.disabled = true;
  btn.textContent = "Terkirim ✅";

  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = "Kirim Absen";
    setPesan("");
  }, 3000);

  // Kirim ke Google Sheet
  try {
    const blob = new Blob([JSON.stringify(dataKirim)], { type: "text/plain" });
    if (!navigator.sendBeacon(URL_SHEET, blob)) {
      fetch(URL_SHEET, { method: "POST", body: blob, mode: "no-cors", keepalive: true });
    }
  } catch (err) {
    fetch(URL_SHEET, { method: "POST", body: JSON.stringify(dataKirim), mode: "no-cors", keepalive: true });
  }
};
