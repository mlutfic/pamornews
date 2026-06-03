/* ===========================================================
   PAMORNEWS — interactions
   =========================================================== */
(function () {
  'use strict';

  /* ---------- Today's date (id locale) ---------- */
  var elDate = document.getElementById('todayDate');
  if (elDate) {
    try {
      var d = new Date();
      var fmt = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      elDate.textContent = fmt.format(d);
    } catch (e) {}
  }

  /* ---------- Ticker (seamless loop, content duplicated) ---------- */
  var tickerHeadlines = [
    'Polres Morowali gelar upacara Hari Lahir Pancasila',
    'Misnawati Djemmang pimpin PC FKPPI Luwu Utara 2026–2031',
    'Beasiswa Pemda Morowali 2026 masuk tahap verifikasi',
    'Turnamen voli putri dibuka di Desa Lampuawa',
    'Sentra sagu kering murni KIPA Palopo beroperasi penuh',
    'Pengunjung padati wisata Air Panas Pincara Masamba'
  ];
  var ticker = document.getElementById('ticker');
  if (ticker) {
    var build = function () {
      return tickerHeadlines.map(function (h, i) {
        return '<a href="article.html"><span class="tnum">' + String(i + 1).padStart(2, '0') + '</span>' + h + '</a>';
      }).join('');
    };
    ticker.innerHTML = build() + build(); // duplicate for -50% loop
  }

  /* ---------- Sticky nav shrink ---------- */
  var nav = document.getElementById('nav');
  var navTop = 0;
  var measure = function () {
    var r = nav.getBoundingClientRect();
    navTop = r.top + window.scrollY;
  };
  measure();
  window.addEventListener('resize', measure);
  window.addEventListener('scroll', function () {
    if (window.scrollY > navTop + 40) nav.classList.add('shrink');
    else nav.classList.remove('shrink');
  }, { passive: true });

  /* ---------- Search overlay ---------- */
  var ov = document.getElementById('searchOv');
  var input = document.getElementById('searchInput');
  var openSearch = function () { ov.classList.add('open'); setTimeout(function () { input && input.focus(); }, 180); };
  var closeSearch = function () { ov.classList.remove('open'); };
  document.getElementById('openSearch').addEventListener('click', openSearch);
  document.getElementById('closeSearch').addEventListener('click', closeSearch);
  ov.addEventListener('click', function (e) { if (e.target === ov) closeSearch(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeSearch(); closeMobile(); }
    if (e.key === '/' && !ov.classList.contains('open') && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault(); openSearch();
    }
  });

  /* ---------- Theme toggle ---------- */
  var themeBtn = document.getElementById('themeToggle');
  var applyTheme = function (t) {
    if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
    else document.documentElement.removeAttribute('data-theme');
  };
  var saved = localStorage.getItem('pamor-theme');
  if (saved) applyTheme(saved);
  themeBtn.addEventListener('click', function () {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var next = isDark ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('pamor-theme', next);
  });

  /* ---------- Mobile menu ---------- */
  var mm = document.getElementById('mobileMenu');
  var openMobile = function () { mm.classList.add('open'); };
  var closeMobile = function () { mm.classList.remove('open'); };
  document.getElementById('burger').addEventListener('click', openMobile);
  document.getElementById('mmClose').addEventListener('click', closeMobile);
  document.getElementById('mmScrim').addEventListener('click', closeMobile);

  /* ---------- Popular tabs ---------- */
  var popData = {
    hari: [
      'Dugaan “Penyelamatan Jabatan” Kadis Perikanan Luwu Mencuat',
      'Beasiswa Pemda Morowali 2026 Masuk Tahap Verifikasi',
      'Tanggapan Asisten II Pemkot Palopo soal Kemendagri Award',
      'Cek Harga Properti IKN Terbaru, Investor Berdatangan',
      'Polres Morowali Gelar Upacara Hari Lahir Pancasila'
    ],
    pekan: [
      'Hilirisasi Nikel Morowali Dorong Pertumbuhan UMKM Lokal',
      'Sentra Produksi Sagu Kering Murni KIPA Palopo',
      'Festival Budaya Rongkong Tarik Ribuan Wisatawan',
      'Ekspor Komoditas Pertanian Sulsel Naik 12%',
      'H+2 Iduladha, Pengunjung Padati Air Panas Pincara'
    ]
  };
  var popMeta = {
    hari: ['12.4 rb dibaca', '9.1 rb dibaca', '7.8 rb dibaca', '6.5 rb dibaca', '5.9 rb dibaca'],
    pekan: ['48 rb dibaca', '41 rb dibaca', '37 rb dibaca', '33 rb dibaca', '29 rb dibaca']
  };
  var popList = document.getElementById('popList');
  var renderPop = function (key) {
    popList.innerHTML = popData[key].map(function (t, i) {
      return '<a class="pop" href="article.html">' +
        '<span class="rank">' + (i + 1) + '</span>' +
        '<span><h5>' + t + '</h5><span class="meta">' + popMeta[key][i] + '</span></span>' +
        '</a>';
    }).join('');
  };
  renderPop('hari');
  var popTabs = document.getElementById('popTabs');
  popTabs.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    popTabs.querySelectorAll('button').forEach(function (x) { x.classList.remove('active'); });
    b.classList.add('active');
    renderPop(b.dataset.tab);
  });

  /* ---------- Load more (append a few synthesized stories) ---------- */
  var moreStories = [
    { cat: 'Industri', t: 'Kawasan Industri Palopo Tambah Investor Baru di Sektor Pengolahan', d: 'Sejumlah investor menyatakan minat membangun fasilitas pengolahan di kawasan industri, membuka ratusan lapangan kerja.', loc: 'Palopo', time: '29 Mei 2026 · 10:15 WIB', read: '4 mnt baca', seed: 'm1' },
    { cat: 'Health', t: 'Dinkes Luwu Utara Gencarkan Imunisasi Anak Pasca-Libur Panjang', d: 'Petugas kesehatan turun ke desa-desa untuk memastikan cakupan imunisasi tetap tinggi setelah masa libur.', loc: 'Luwu Utara', time: '28 Mei 2026 · 08:50 WIB', read: '3 mnt baca', seed: 'm2' },
    { cat: 'Properti', t: 'Permintaan Hunian Subsidi di Palopo Meningkat Jelang Akhir Tahun', d: 'Pengembang lokal mencatat lonjakan permintaan rumah subsidi seiring kemudahan skema pembiayaan.', loc: 'Palopo', time: '27 Mei 2026 · 16:30 WIB', read: '4 mnt baca', seed: 'm3' }
  ];
  var loadBtn = document.getElementById('loadMore');
  var feed = document.getElementById('feed');
  var loadedOnce = false;
  loadBtn.addEventListener('click', function () {
    if (loadedOnce) return;
    loadedOnce = true;
    var html = moreStories.map(function (s) {
      return '<article class="story">' +
        '<a class="thumb" href="article.html"><img src="https://picsum.photos/seed/pamor' + s.seed + '/520/360" alt=""></a>' +
        '<div class="st-body"><span class="cat-tag">' + s.cat + '</span>' +
        '<h3><a href="article.html">' + s.t + '</a></h3>' +
        '<p class="dek">' + s.d + '</p>' +
        '<div class="meta"><span>' + s.loc + '</span><span class="dot"></span><span>' + s.time + '</span><span class="dot"></span><span>' + s.read + '</span></div>' +
        '</div></article>';
    }).join('');
    feed.insertAdjacentHTML('beforeend', html);
    loadBtn.textContent = 'Anda sudah melihat berita terbaru';
    loadBtn.disabled = true;
    loadBtn.style.opacity = '.6';
    loadBtn.style.cursor = 'default';
  });

})();
