/* ---------- Elemen halaman ---------- */
const $ = id => document.getElementById(id);

const pesan = $("pesanKuis");
const overlay = $("overlay");
const soalEls = Array.from(document.querySelectorAll("#daftarSoal .soal"));

/* ---------- Tombol Jawab ---------- */
$("kuis").addEventListener("submit", e => {
  e.preventDefault();

  const jawab = soalEls.map(el =>
    el.querySelector("input[type='radio']:checked")
  );

  // Semua soal harus dijawab dulu
  if (jawab.some(j => !j)) {
    pesan.className = "pesan";
    pesan.textContent = "Jawab semua soal dulu sebelum menekan Jawab.";
    return;
  }

  let benar = 0;

  soalEls.forEach((el, i) => {
    const kunciIdx = Number(el.dataset.benar);
    const pilihan = el.querySelectorAll("label span");
    const ok = Number(jawab[i].value) === kunciIdx;

    el.classList.remove("benar", "salah");
    el.classList.add(ok ? "benar" : "salah");

    el.querySelector(".kunci").textContent = ok
      ? "Jawaban kamu benar."
      : "Jawaban yang benar: " + (pilihan[kunciIdx]?.textContent || "");

    if (ok) benar++;
  });

  const skor = Math.round((benar / soalEls.length) * 100);

  if ($("skor")) $("skor").textContent = `${skor}/100`;
  if ($("nBenar")) $("nBenar").textContent = benar;
  if ($("nSalah")) $("nSalah").textContent = soalEls.length - benar;
  if ($("terima")) {
    $("terima").innerHTML = "Terimakasih<br>Sudah Menjawab<br>Kuis Kami";
  }

  pesan.textContent = "";
  overlay.classList.add("buka");
});

/* ---------- Pop-up hasil ---------- */
const tutup = () => overlay.classList.remove("buka");

if ($("tutup")) $("tutup").onclick = tutup;

if ($("lihat")) {
  $("lihat").onclick = () => {
    tutup();
    soalEls[0]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
}

if ($("ulang")) {
  $("ulang").onclick = () => {
    tutup();
    soalEls.forEach(el => {
      el.classList.remove("benar", "salah");
      el.querySelectorAll("input[type='radio']").forEach(r => {
        r.checked = false;
      });
      const kunciEl = el.querySelector(".kunci");
      if (kunciEl) kunciEl.textContent = "";
    });
    pesan.textContent = "";
    $("kuis").scrollIntoView({ behavior: "smooth" });
  };
}

overlay?.addEventListener("click", e => {
  if (e.target === overlay) tutup();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") tutup();
});

/* ---------- Form saran ---------- */
$("formSaran")?.addEventListener("submit", e => {
  e.preventDefault();

  const p = $("pesanSaran");

  if (!$("saran").value.trim()) {
    p.className = "pesan";
    p.textContent = "Tulis saran kamu dulu sebelum menekan Kirim.";
    return;
  }

  p.className = "pesan sukses";
  p.textContent = "Terima kasih, saran kamu sudah terkirim. ";

  $("nama").value = "";
  $("saran").value = "";
});
