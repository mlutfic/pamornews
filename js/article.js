/* ===========================================================
   PAMORNEWS — Article page interactions
   =========================================================== */
(function () {
  'use strict';

  /* date */
  var elDate = document.getElementById('todayDate');
  if (elDate) {
    try { elDate.textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()); } catch (e) {}
  }

  /* sticky nav shrink */
  var nav = document.getElementById('nav');
  var navTop = nav.getBoundingClientRect().top + window.scrollY;
  window.addEventListener('scroll', function () {
    nav.classList.toggle('shrink', window.scrollY > navTop + 40);
  }, { passive: true });

  /* reading progress */
  var fill = document.getElementById('readbarFill');
  var article = document.querySelector('.article');
  var updateBar = function () {
    if (!article) return;
    var rect = article.getBoundingClientRect();
    var total = rect.height - window.innerHeight + 120;
    var passed = -rect.top + 120;
    var pct = Math.max(0, Math.min(1, passed / total));
    fill.style.width = (pct * 100) + '%';
  };
  window.addEventListener('scroll', updateBar, { passive: true });
  window.addEventListener('resize', updateBar);
  updateBar();

  /* theme */
  var themeBtn = document.getElementById('themeToggle');
  var apply = function (t) { if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark'); else document.documentElement.removeAttribute('data-theme'); };
  var saved = localStorage.getItem('pamor-theme');
  if (saved) apply(saved);
  themeBtn.addEventListener('click', function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    apply(next); localStorage.setItem('pamor-theme', next);
  });

  /* search */
  var ov = document.getElementById('searchOv');
  var input = document.getElementById('searchInput');
  document.getElementById('openSearch').addEventListener('click', function () { ov.classList.add('open'); setTimeout(function () { input.focus(); }, 180); });
  document.getElementById('closeSearch').addEventListener('click', function () { ov.classList.remove('open'); });
  ov.addEventListener('click', function (e) { if (e.target === ov) ov.classList.remove('open'); });

  /* mobile */
  var mm = document.getElementById('mobileMenu');
  document.getElementById('burger').addEventListener('click', function () { mm.classList.add('open'); });
  document.getElementById('mmClose').addEventListener('click', function () { mm.classList.remove('open'); });
  document.getElementById('mmScrim').addEventListener('click', function () { mm.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { ov.classList.remove('open'); mm.classList.remove('open'); } });

  /* popular list */
  var pop = [
    'Dugaan “Penyelamatan Jabatan” Kadis Perikanan Luwu Mencuat',
    'Beasiswa Pemda Morowali 2026 Masuk Tahap Verifikasi',
    'Tanggapan Asisten II Pemkot Palopo soal Kemendagri Award',
    'Cek Harga Properti IKN Terbaru, Investor Berdatangan',
    'Hilirisasi Nikel Morowali Dorong Pertumbuhan UMKM'
  ];
  var meta = ['12.4 rb dibaca', '9.1 rb dibaca', '7.8 rb dibaca', '6.5 rb dibaca', '5.9 rb dibaca'];
  var list = document.getElementById('popList');
  if (list) list.innerHTML = pop.map(function (t, i) {
    return '<a class="pop" href="article.html"><span class="rank">' + (i + 1) + '</span><span><h5>' + t + '</h5><span class="meta">' + meta[i] + '</span></span></a>';
  }).join('');

  /* copy link toast */
  var toast = document.getElementById('toast');
  var showToast = function (msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  };
  document.getElementById('copyLink').addEventListener('click', function () {
    var url = location.href;
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { showToast('Tautan disalin ✓'); }).catch(function () { showToast('Tautan disalin ✓'); });
    else showToast('Tautan disalin ✓');
  });
  document.querySelectorAll('.share .fb, .share .wa, .share .x').forEach(function (b) {
    b.addEventListener('click', function () { showToast('Membuka dialog berbagi…'); });
  });

})();
