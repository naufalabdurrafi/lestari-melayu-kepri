// Script utama untuk website Warisan Budaya Melayu

// script.js : menu hamburger (dipakai semua halaman)
const tombolMenu = document.getElementById("tombol-menu");
const menu = document.getElementById("menu");

tombolMenu.addEventListener("click", function () {
  menu.classList.toggle("terbuka");
});

/* Penanda menu aktif yang bergeser halus antarhalaman */
(function () {
  const menu = document.getElementById('menu');
  if (!menu) return;

  const tautan = Array.from(menu.querySelectorAll('a'));
  const namaFile = (href) =>
    (href || '').split('#')[0].split('?')[0].split('/').pop() || 'index.html';
  const sekarang = namaFile(location.pathname);

  const aktif = tautan.find((a) => namaFile(a.getAttribute('href')) === sekarang);
  if (!aktif) return;
  aktif.setAttribute('aria-current', 'page');

  const penanda = document.createElement('span');
  penanda.className = 'penanda-nav';
  penanda.setAttribute('aria-hidden', 'true');
  menu.appendChild(penanda);
  if (getComputedStyle(menu).position === 'static') {
    menu.style.position = 'relative';
  }

  const PAD_X = 12;
  const PAD_Y = -10;

  function taruh(a, animasi) {
    if (!a || a.offsetWidth === 0) {
      menu.classList.remove('nav-geser');
      penanda.classList.remove('tampil');
      return false;
    }
    penanda.style.transition = animasi ? '' : 'none';
    penanda.style.left = a.offsetLeft - PAD_X + 'px';
    penanda.style.top = a.offsetTop - PAD_Y + 'px';
    penanda.style.width = a.offsetWidth + PAD_X * 2 + 'px';
    penanda.style.height = a.offsetHeight + PAD_Y * 2 + 'px';
    menu.classList.add('nav-geser');
    penanda.classList.add('tampil');
    return true;
  }

    function mulai() {
    let sebelumnya = null;
    try { sebelumnya = sessionStorage.getItem('nav-sebelumnya'); } catch (e) {}
    const asal = tautan.find((a) => namaFile(a.getAttribute('href')) === sebelumnya);

    if (asal && asal !== aktif && taruh(asal, false)) {
      penanda.getBoundingClientRect(); // paksa browser menggambar posisi awal
      requestAnimationFrame(() => {
        taruh(aktif, true);
        menu.classList.add('nav-aktif');
      });
    } else {
      taruh(aktif, false);
      menu.classList.add('nav-aktif');
    }
    try { sessionStorage.setItem('nav-sebelumnya', sekarang); } catch (e) {}
  }

  if (document.readyState === 'complete') mulai();
  else window.addEventListener('load', mulai);

  window.addEventListener('resize', () => taruh(aktif, false));

  const tombol = document.getElementById('tombol-menu');
  if (tombol) {
    tombol.addEventListener('click', () => setTimeout(() => taruh(aktif, false), 50));
  }
})();