// Pantun acak - halaman Sastra
// Pantun diambil dari kartu pada #kumpulan-pantun, jadi tidak perlu menulis ulang datanya.
document.addEventListener("DOMContentLoaded", function () {
  var kotak = document.getElementById("pantun-acak");
  var teks = document.getElementById("pantun-teks");
  var tombol = document.getElementById("tombol-pantun-acak");
  var kartu = document.querySelectorAll("#kumpulan-pantun .pantun-kartu");
  if (!kotak || !teks || !tombol || kartu.length === 0) return;


  // Makna tiap pantun. Kuncinya adalah baris pertama pantun (huruf kecil, tanpa tanda baca).
  // Pantun baru tanpa makna di sini tetap tampil; baris maknanya disembunyikan.
  var MAKNA = {
    "telah pulang ke tanah melayu sang haji": "Menyindir orang yang pulang membawa gelar atau oleh-oleh, tetapi belum pandai mengaji dan masih melawan orang tua.",
    "alangkah ramah cik gu menyapa": "Menyindir orang yang tampak ramah dan manis, tetapi tidak menjaga adab dan tata krama.",
    "mengait benang dengan peniti": "Menggambarkan kegembiraan hati ketika anak dan cucu datang berkunjung.",
    "ribut sekali makcik arisan": "Menasihati agar tidak bermalas-malasan, sebab hidup di kemudian hari bisa menjadi sulit.",
    "berjalan kaki menuju jimbaran": "Mengungkapkan kebahagiaan menyambut hari raya ketika keluarga besar berkumpul.",
    "ingin hati memakan kari": "Mengungkapkan rasa gembira yang tak terkira saat bertemu adik yang berbudi baik.",
    "pakcik dan makcik saling berkedip mata": "Pantun jenaka tentang salah sangka yang lucu: kelompok lanun yang dikira hendak merampok ternyata malah bernyanyi.",
    "alangkah elok emas dan intan": "Mengibaratkan usaha yang tidak punya tujuan jelas, seperti berlayar tanpa tahu apa yang dicari.",
    "saling tegur sapa saat berpapasan": "Menyindir orang yang tampak ramah tetapi berkelakuan buruk; rupa tidak menjamin budi pekerti.",
    "para berandal pembuat rusuh": "Menyindir keadaan ketika pembuat keributan ternyata orang terpandang, sehingga tidak ada yang berani menindak.",
    "panglima kelantan dari bacuk": "Mengibaratkan usaha keras yang belum berhasil: banyak hutan sudah dimasuki, tetapi harimau yang dicari belum ditemui.",
    "orang seberang menjual cawan": "Mengingatkan bahaya berkawan dengan orang yang garang atau berperangai buruk, sebab lama-lama bisa mencelakakan diri sendiri.",
    "rotan dilipat panjang lima": "Menyatakan kesetiaan cinta yang ingin sehidup semati.",
    "orang jawa hendak ke seberang": "Menasihati agar tidak mudah percaya pada janji kasih sayang, sebab hati manusia bisa berubah karena hal kecil.",
    "terbang melayang burung tekukur": "Menyatakan bahwa kasih sayang dapat diukur dari kesetiaan, asalkan hati hanya tertuju pada satu orang.",
    "jatuh bertabur buah mengkudu": "Menggambarkan rindu yang begitu dalam sehingga tidak dapat dihibur dengan bujukan apa pun.",
    "kelapa hijau dimasak minyak": "Menggambarkan rindu yang membuat makan tak kenyang dan tidur tak nyenyak, siang maupun malam.",
    "bunyi berderap suara di padang": "Mengibaratkan harapan yang tidak bertahan lama: bunga yang diharapkan berkembang, tetapi tak lama kemudian layu.",
    "dalam petak disemai padi": "Menasihati bahwa orang bijak tidak menonjolkan diri atau menyombongkan kepandaiannya.",
    "buah cempedak di luar pagar": "Dipakai untuk memperkenalkan diri dengan rendah hati: pembicara mengaku masih belajar dan meminta dibetulkan bila keliru.",
    "elok kayu kerana daunnya": "Menegaskan bahwa pantun menjadi kebanggaan Melayu karena berisi tunjuk ajar atau nasihat."
  };

  function kunci(html) {
    return html.split(/<br\s*\/?>/i)[0]
      .toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  }

  var elMakna = document.getElementById("pantun-makna");
  var garis = kotak.querySelector("hr");

  function tampilkanMakna(html) {
    if (!elMakna) return;
    var m = MAKNA[kunci(html)];
    elMakna.textContent = m || "";
    elMakna.hidden = !m;
    if (garis) garis.hidden = !m;
  }

  var tag = kotak.querySelector(".tag");
  var daftar = [];

  kartu.forEach(function (k) {
    var p = k.querySelector("p");
    var t = k.querySelector(".tag");
    if (p) daftar.push({ html: p.innerHTML.trim(), jenis: t ? t.textContent.trim() : "Pantun" });
  });

  // Acak urutan (Fisher-Yates) agar semua pantun tampil sekali dulu sebelum berulang.
  var antrean = [];
  var terakhir = teks.innerHTML.trim();

  function kocok() {
    antrean = daftar.slice();
    for (var i = antrean.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var sementara = antrean[i];
      antrean[i] = antrean[j];
      antrean[j] = sementara;
    }
  }

  function ambil() {
    if (antrean.length === 0) kocok();
    var item = antrean.pop();
    // Hindari pantun yang sama dua kali berturut-turut
    if (item.html === terakhir && antrean.length > 0) {
      var lain = antrean.pop();
      antrean.unshift(item);
      item = lain;
    }
    return item;
  }

  teks.setAttribute("aria-live", "polite");
  tampilkanMakna(teks.innerHTML);

  tombol.addEventListener("click", function () {
    var item = ambil();
    terakhir = item.html;
    kotak.classList.add("berganti");
    window.setTimeout(function () {
      teks.innerHTML = item.html;
      if (tag) tag.textContent = item.jenis;
      tampilkanMakna(item.html);
      kotak.classList.remove("berganti");
    }, 150);
  });
});