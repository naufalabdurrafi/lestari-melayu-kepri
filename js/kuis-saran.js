/* kuis-saran.js : logika kuis dan form saran (html/kuis-saran.html) */

/* ---------- Data soal ----------
   q = pertanyaan, o = pilihan jawaban, k = nomor jawaban benar (mulai dari 0) */
const SOAL = [
  {
    q: "Siapa penulis Gurindam Dua Belas?",
    o: ["Raja Ali Haji", "Sultan Mahmud Riayat Syah", "Raja Haji Fisabilillah"],
    k: 0
  },
  {
    q: "Pada tahun berapa Kesultanan Riau-Lingga resmi berdiri setelah Traktat London?",
    o: ["1911", "1722", "1824"],
    k: 2
  },
  {
    q: "Raja Haji Fisabilillah, Yang Dipertuan Muda Riau IV, gugur saat melawan Belanda di...",
    o: ["Batavia", "Banda Aceh", "Teluk Ketapang"],
    k: 2
  },
  {
    q: "Pulau Penyengat diberikan oleh Sultan Mahmud Riayat Syah kepada Engku Puteri Raja Hamidah sebagai...",
    o: ["Mas kawin", "Tanda persahabatan dagang", "Hadiah kemenangan perang"],
    k: 0
  },
  {
    q: "Kuliner khas Kepulauan Riau yang terbuat dari mi sagu kenyal dengan kuah kari ikan bersantan adalah...",
    o: ["Gulai Ikan", "Otak-Otak", "Lakse"],
    k: 2
  },
  {
    q: "Gonggong, hidangan khas Kepulauan Riau, adalah olahan dari...",
    o: ["Siput laut", "Ubur-ubur", "Udang galah"],
    k: 0
  },
  {
    q: 'Hidangan khas Natuna dari sagu butir yang dipanggang pipih dan dijuluki "pizza ala Natuna" adalah...',
    o: ["Luti Gendang", "Tabel Mando", "Mie Lendir"],
    k: 1
  },
  {
    q: "Tarian Melayu yang dipengaruhi budaya Arab dan diiringi gambus serta marwas adalah...",
    o: ["Zapin", "Kecak", "Saman"],
    k: 0
  },
  {
    q: "Satu bait pantun terdiri atas sampiran dan...",
    o: ["Isi", "Refrain", "Prolog"],
    k: 0
  },
  {
    q: "Apa julukan puitis yang sering disematkan untuk Provinsi Kepulauan Riau?",
    o: ["Serambi Mekkah", "Bumi Segantang Lada", "Bumi Lancang Kuning"],
    k: 1
  }
];

/* ---------- Elemen halaman ---------- */
const $ = id => document.getElementById(id);

const daftar = $("daftarSoal");
const pesan = $("pesanKuis");
const overlay = $("overlay");

/* ---------- Tampilkan soal ---------- */
function render() {
  daftar.innerHTML = SOAL.map((s, i) =>
    `<div class="soal" id="s${i}">` +
      `<p>${s.q}</p>` +
      s.o.map((t, j) =>
        `<label><input type="radio" name="q${i}" value="${j}">${t}</label>`
      ).join("") +
      `<div class="kunci"></div>` +
    `</div>`
  ).join("");

  pesan.textContent = "";
}

render();

/* ---------- Tombol Jawab ---------- */
$("kuis").addEventListener("submit", e => {
  e.preventDefault();

  const jawab = SOAL.map((_, i) =>
    document.querySelector(`input[name=q${i}]:checked`)
  );

  // Semua soal harus dijawab dulu
  if (jawab.some(j => !j)) {
    pesan.className = "pesan";
    pesan.textContent = "Jawab semua soal dulu sebelum menekan Jawab.";
    return;
  }

  // Periksa jawaban satu per satu
  let benar = 0;

  SOAL.forEach((s, i) => {
    const ok = +jawab[i].value === s.k;
    const el = $("s" + i);

    el.classList.remove("benar", "salah");
    el.classList.add(ok ? "benar" : "salah");

    el.querySelector(".kunci").textContent = ok
      ? "Jawaban kamu benar."
      : "Jawaban yang benar: " + s.o[s.k];

    if (ok) benar++;
  });

  // Hitung skor dan isi pop-up
  const skor = Math.round(benar / SOAL.length * 100);

  $("skor").textContent = skor;
  $("nBenar").textContent = benar;
  $("nSalah").textContent = SOAL.length - benar;

  $("terima").textContent =
    skor === 100 ? "Luar biasa, sempurna!" :
    skor >= 50 ? "Bagus, terus belajar ya!" :
    "Ayo coba lagi!";

  pesan.textContent = "";
  overlay.classList.add("buka");
  $("lihat").focus();
});

/* ---------- Pop-up hasil ---------- */
const tutup = () => overlay.classList.remove("buka");

$("tutup").onclick = tutup;

$("lihat").onclick = () => {
  tutup();
  $("s0").scrollIntoView({ behavior: "smooth", block: "start" });
};

$("ulang").onclick = () => {
  tutup();
  render();
  $("kuis").scrollIntoView({ behavior: "smooth" });
};

// Klik area gelap di luar pop-up untuk menutup
overlay.addEventListener("click", e => {
  if (e.target === overlay) tutup();
});

// Tekan Esc untuk menutup
document.addEventListener("keydown", e => {
  if (e.key === "Escape") tutup();
});

/* ---------- Form saran ---------- */
$("formSaran").addEventListener("submit", e => {
  e.preventDefault();

  const p = $("pesanSaran");

  if 