/* ===========================================================
   PAMORNEWS — Category page: data + rendering + chrome
   =========================================================== */
(function () {
  'use strict';

  /* ---------- Category dataset ---------- */
  var CATS = {
    terkini: {
      title: 'Terkini', desc: 'Kabar terbaru dari seluruh penjuru Sulawesi, diperbarui sepanjang hari.',
      items: [
        ['Polres Morowali Gelar Upacara Peringatan Hari Lahir Pancasila', 'Morowali', '3 Jun · 17:32'],
        ['Misnawati Djemmang Pimpin PC FKPPI Luwu Utara 2026–2031', 'Luwu Utara', '2 Jun · 16:57'],
        ['Kadisporapar Lutra Buka Turnamen Bola Voli Putri di Lampuawa', 'Lutra', '1 Jun · 16:33'],
        ['Beasiswa Pemda Morowali 2026 Masuk Tahap Verifikasi', 'Morowali', '31 Mei · 17:20'],
        ['Tanggapan Asisten II Pemkot Palopo soal Kemendagri Award 2026', 'Palopo', '31 Mei · 15:47'],
        ['Sinergi Cegah Kekerasan dan TPPO di Forum Anak Al-Falah', 'Luwu Utara', '31 Mei · 13:04'],
        ['Pengunjung Padati Wisata Air Panas Pincara Masamba', 'Lutra', '31 Mei · 12:54'],
        ['Ustaz Suparman Sosialisasi Pengabdian Masyarakat di Masjid An-Nur', 'Lutra', '31 Mei · 12:37'],
        ['Opu Lam Tawarkan Cetak Biru Forum Aspirasi Lintas Daerah', 'Palopo', '30 Mei · 18:47']
      ]
    },
    bisnis: {
      title: 'Bisnis', desc: 'Ekonomi daerah, UMKM, perdagangan, dan dinamika dunia usaha di Sulawesi.',
      items: [
        ['Sentra Produksi Sagu Kering Murni di KIPA Palopo Beroperasi Penuh', 'Palopo', '5 Jul · 21:06'],
        ['Pelaku UMKM Luwu Raya Manfaatkan Digitalisasi Pembayaran', 'Luwu', '2 Jun · 10:20'],
        ['Ekspor Komoditas Pertanian Sulsel Naik 12% Sepanjang 2026', 'Sulsel', '1 Jun · 09:10'],
        ['Pasar Tradisional Palopo Direvitalisasi, Pedagang Sumringah', 'Palopo', '30 Mei · 14:00'],
        ['Koperasi Petani Kakao Lutra Tembus Pasar Ekspor', 'Lutra', '29 Mei · 11:30'],
        ['Harga Cengkih Naik, Petani Luwu Bergairah', 'Luwu', '28 Mei · 08:45'],
        ['Bank Daerah Dorong Kredit Mikro untuk UMKM Pesisir', 'Sulsel', '27 Mei · 16:15'],
        ['Geliat Kuliner Malam Palopo Angkat Ekonomi Warga', 'Palopo', '26 Mei · 20:05'],
        ['Pelatihan Wirausaha Muda Digelar di Masamba', 'Lutra', '25 Mei · 13:40']
      ]
    },
    industri: {
      title: 'Industri', desc: 'Hilirisasi, kawasan industri, manufaktur, dan tenaga kerja sektor industri.',
      items: [
        ['Hilirisasi Nikel Morowali Dorong Pertumbuhan UMKM Lokal', 'Morowali', '2 Jun · 12:00'],
        ['Kawasan Industri Palopo Tambah Investor Baru Sektor Pengolahan', 'Palopo', '1 Jun · 10:15'],
        ['Smelter Bahodopi Serap Ribuan Tenaga Kerja Lokal', 'Morowali', '31 Mei · 09:30'],
        ['Pabrik Pengolahan Sagu Modern Dibangun di Luwu', 'Luwu', '30 Mei · 15:20'],
        ['Industri Perikanan Luwu Timur Tingkatkan Kapasitas Produksi', 'Luwu Timur', '29 Mei · 11:00'],
        ['Energi Terbarukan Mulai Dilirik Kawasan Industri Morowali', 'Morowali', '28 Mei · 14:45'],
        ['Pengelolaan Limbah Industri Diperketat, Sungai Tetap Terjaga', 'Morowali', '27 Mei · 09:50'],
        ['Pelatihan Vokasi Disiapkan untuk Calon Pekerja Smelter', 'Morowali', '26 Mei · 13:10'],
        ['Logistik Pelabuhan Morowali Ditingkatkan Dukung Ekspor', 'Morowali', '25 Mei · 16:30']
      ]
    },
    properti: {
      title: 'Properti', desc: 'Hunian, lahan, investasi, dan perkembangan kawasan properti terkini.',
      items: [
        ['Cek Harga Properti IKN Terbaru, Investor Mulai Berdatangan', 'Nasional', '2 Jun · 08:00'],
        ['Permintaan Hunian Subsidi di Palopo Meningkat Jelang Akhir Tahun', 'Palopo', '1 Jun · 16:30'],
        ['Kawasan Komersial Baru Tumbuh di Pinggiran Kota Palopo', 'Palopo', '31 Mei · 10:40'],
        ['Tren Rumah Tumbuh Diminati Keluarga Muda Luwu', 'Luwu', '30 Mei · 12:15'],
        ['Harga Tanah Sepanjang Trans Sulawesi Merangkak Naik', 'Sulsel', '29 Mei · 09:25'],
        ['Pengembang Lokal Luncurkan Perumahan Hijau di Masamba', 'Lutra', '28 Mei · 14:05'],
        ['Apartemen Pertama Palopo Mulai Dipasarkan', 'Palopo', '27 Mei · 11:50'],
        ['Sewa Ruko Pusat Kota Palopo Tetap Stabil', 'Palopo', '26 Mei · 15:35'],
        ['Tips Aman Membeli Tanah di Daerah Berkembang', 'Tips', '25 Mei · 10:10']
      ]
    },
    health: {
      title: 'Health', desc: 'Layanan kesehatan, fasilitas medis, dan gaya hidup sehat masyarakat.',
      items: [
        ['Dinkes Luwu Utara Gencarkan Imunisasi Anak Pasca-Libur Panjang', 'Luwu Utara', '2 Jun · 08:50'],
        ['Pemda Morowali Resmikan Puskesmas Baru di Kawasan Industri', 'Morowali', '1 Jun · 14:12'],
        ['RSUD Sawerigading Tambah Layanan Dokter Spesialis', 'Palopo', '31 Mei · 09:00'],
        ['Kampanye Cegah Stunting Digalakkan hingga ke Desa', 'Lutra', '30 Mei · 13:25'],
        ['Donor Darah Massal Digelar PMI Kota Palopo', 'Palopo', '29 Mei · 10:30'],
        ['Posyandu Digital Mulai Diterapkan di Luwu Utara', 'Luwu Utara', '28 Mei · 11:40'],
        ['Waspada DBD Saat Musim Pancaroba, Ini Imbauan Dinkes', 'Sulsel', '27 Mei · 09:15'],
        ['Layanan Telemedisin Hadir di Puskesmas Pedesaan', 'Lutra', '26 Mei · 15:00'],
        ['Gizi Seimbang Disosialisasikan ke Sekolah Dasar', 'Palopo', '25 Mei · 10:45']
      ]
    },
    daerah: {
      title: 'Daerah', desc: 'Pemerintahan, sosial, budaya, dan peristiwa dari kabupaten/kota se-Sulawesi.',
      items: [
        ['Dugaan “Penyelamatan Jabatan” Kadis Perikanan Luwu Mencuat', 'Luwu', '30 Mei · 11:19'],
        ['Pemkot Palopo Percepat Penataan Kawasan Wisata Pantai Labombo', 'Palopo', '29 Mei · 09:40'],
        ['Festival Budaya Rongkong Tarik Ribuan Wisatawan ke Luwu Utara', 'Luwu Utara', '27 Mei · 19:05'],
        ['Polres Morowali Gelar Upacara Peringatan Hari Lahir Pancasila', 'Morowali', '3 Jun · 17:32'],
        ['Beasiswa Pemda Morowali 2026 Masuk Tahap Verifikasi', 'Morowali', '31 Mei · 17:20'],
        ['Pengunjung Padati Wisata Air Panas Pincara Masamba', 'Lutra', '31 Mei · 12:54'],
        ['Turnamen Bola Voli Putri Dibuka di Desa Lampuawa', 'Lutra', '1 Jun · 16:33'],
        ['Forum Anak Lutra Dapat Edukasi Cegah Kekerasan dan TPPO', 'Luwu Utara', '31 Mei · 13:04'],
        ['Opu Lam Tawarkan Cetak Biru Forum Aspirasi Lintas Daerah', 'Palopo', '30 Mei · 18:47']
      ]
    }
  };

  var LOKER = {
    title: 'Loker', desc: 'Lowongan kerja terverifikasi dari perusahaan & instansi di Sulawesi.',
    jobs: [
      ['Operator Produksi (Smelter)', 'PT Indonesia Morowali · Bahodopi', ['Full-time', 'SMA/SMK', 'Shift'], 'Rp 4,8 – 6,2 jt', '#0c7a4d', 'IM'],
      ['Jurnalis Daerah Luwu Raya', 'Pamornews · Palopo', ['Full-time', 'S1', 'Lapangan'], 'Negosiasi', '#047BC1', 'PN'],
      ['Perawat IGD', 'RSUD Sawerigading · Palopo', ['Kontrak', 'D3/S1 Kep.', 'STR aktif'], 'Rp 3,5 – 4,5 jt', '#b8260f', 'RS'],
      ['Teknisi Mekanik', 'PT IMIP · Morowali', ['Full-time', 'D3 Teknik', 'Pengalaman 2th'], 'Rp 5,5 – 7 jt', '#374151', 'IP'],
      ['Staf Administrasi', 'Pemkot Palopo · Palopo', ['Kontrak', 'D3/S1', 'MS Office'], 'Rp 3 – 3,8 jt', '#047BC1', 'PP'],
      ['Marketing Properti', 'Griya Palopo Asri · Palopo', ['Full-time', 'SMA/S1', 'Komisi'], 'Pokok + Komisi', '#0d7a5f', 'GP'],
      ['Guru SD (Honorer)', 'Dinas Pendidikan Lutra · Masamba', ['Honorer', 'S1 PGSD', 'Sertifikat'], 'Rp 2,5 jt', '#5b34c4', 'DP'],
      ['Sopir SIM B2', 'Logistik Morowali · Bungku', ['Full-time', 'SIM B2', 'Sehat'], 'Rp 4 – 5 jt', '#374151', 'LM']
    ]
  };

  var POP = [
    'Dugaan “Penyelamatan Jabatan” Kadis Perikanan Luwu Mencuat',
    'Beasiswa Pemda Morowali 2026 Masuk Tahap Verifikasi',
    'Hilirisasi Nikel Morowali Dorong Pertumbuhan UMKM',
    'Cek Harga Properti IKN Terbaru, Investor Berdatangan',
    'Sentra Produksi Sagu Kering Murni KIPA Palopo'
  ];
  var POPMETA = ['12.4 rb dibaca', '9.1 rb dibaca', '7.8 rb dibaca', '6.5 rb dibaca', '5.9 rb dibaca'];

  /* ---------- Resolve category from URL ---------- */
  var params = new URLSearchParams(location.search);
  var key = (params.get('cat') || 'terkini').toLowerCase();
  var isLoker = key === 'loker';
  var data = isLoker ? LOKER : (CATS[key] || CATS.terkini);
  if (!isLoker && !CATS[key]) key = 'terkini';

  document.title = data.title + ' — Pamornews';

  /* ---------- Active nav state ---------- */
  document.querySelectorAll('[data-nav]').forEach(function (a) {
    if (a.getAttribute('data-nav') === key) a.classList.add('active');
    else a.classList.remove('active');
  });

  /* ---------- Banner ---------- */
  var banner = document.getElementById('catBanner');
  banner.innerHTML =
    '<div class="wrap">' +
      '<div class="cat-eyebrow"><a class="crumbs-a" href="index.html">Home</a> › <span>' + data.title + '</span></div>' +
      '<h1>' + data.title + '</h1>' +
      '<p>' + data.desc + '</p>' +
      (isLoker
        ? '<div class="cat-stat"><span class="st"><b>' + data.jobs.length + '</b><span>lowongan aktif</span></span><span class="st"><b>12</b><span>perusahaan</span></span><span class="st"><b>5</b><span>kabupaten/kota</span></span></div>'
        : '<div class="cat-stat"><span class="st"><b>' + data.items.length + '</b><span>artikel terbaru</span></span><span class="st"><b>24</b><span>jam pembaruan</span></span></div>') +
    '</div>';

  /* ---------- Content ---------- */
  var seedBase = key;
  var card = function (it, i) {
    return '<a class="card" href="article.html">' +
      '<span class="thumb"><span class="cat-tag is-solid">' + it[1] + '</span>' +
      '<img src="https://picsum.photos/seed/' + seedBase + i + '/500/320" alt="" loading="lazy"></span>' +
      '<span class="c-body"><h3>' + it[0] + '</h3>' +
      '<span class="meta">' + it[2] + ' WIB</span></span></a>';
  };

  var main = document.getElementById('catMain');

  if (isLoker) {
    main.innerHTML = '<div class="loker-board">' + data.jobs.map(function (j) {
      return '<a class="job" href="#">' +
        '<div class="job-top"><span class="job-logo" style="background:' + j[4] + '">' + j[5] + '</span>' +
        '<span><h4>' + j[0] + '</h4><span class="company">' + j[1] + '</span></span></div>' +
        '<div class="job-tags">' + j[2].map(function (t) { return '<span class="chip">' + t + '</span>'; }).join('') + '</div>' +
        '<div class="job-foot"><span class="sal">' + j[3] + '</span><span class="apply">Lamar →</span></div>' +
        '</a>';
    }).join('') + '</div>';
  } else {
    var items = data.items;
    var lead = items[0];
    var rest = items.slice(1);
    var leadHtml =
      '<div class="cat-lead">' +
        '<a class="feat-main" href="article.html"><img src="https://picsum.photos/seed/' + seedBase + 'lead/900/600" alt="">' +
          '<div class="fm-body"><span class="cat-tag is-solid">' + lead[1] + '</span><h3>' + lead[0] + '</h3><div class="meta">' + lead[2] + ' WIB</div></div>' +
        '</a>' +
        '<div class="feat-list">' + rest.slice(0, 4).map(function (it, i) {
          return '<a class="feat-row" href="article.html"><span class="thumb"><img src="https://picsum.photos/seed/' + seedBase + 'r' + i + '/200/160" alt=""></span>' +
            '<span><h4>' + it[0] + '</h4><span class="meta">' + it[1] + ' · ' + it[2] + '</span></span></a>';
        }).join('') + '</div>' +
      '</div>';
    var gridHtml = '<div class="cat-grid">' + rest.slice(4).map(function (it, i) { return card(it, i); }).join('') + '</div>';
    main.innerHTML = leadHtml + gridHtml;
  }

  /* ---------- Sidebar popular ---------- */
  var sideList = document.getElementById('catPop');
  if (sideList) sideList.innerHTML = POP.map(function (t, i) {
    return '<a class="pop" href="article.html"><span class="rank">' + (i + 1) + '</span><span><h5>' + t + '</h5><span class="meta">' + POPMETA[i] + '</span></span></a>';
  }).join('');

  /* ---------- Toolbar sort (visual) ---------- */
  var seg = document.getElementById('catSeg');
  if (seg) seg.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    seg.querySelectorAll('button').forEach(function (x) { x.classList.remove('active'); });
    b.classList.add('active');
  });

  /* =========================================================
     SHARED CHROME (date, ticker, nav shrink, search, theme, mobile)
     ========================================================= */
  var elDate = document.getElementById('todayDate');
  if (elDate) { try { elDate.textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()); } catch (e) {} }

  var tickerHeadlines = [
    'Polres Morowali gelar upacara Hari Lahir Pancasila',
    'Misnawati Djemmang pimpin PC FKPPI Luwu Utara 2026–2031',
    'Beasiswa Pemda Morowali 2026 masuk tahap verifikasi',
    'Turnamen voli putri dibuka di Desa Lampuawa',
    'Sentra sagu kering murni KIPA Palopo beroperasi penuh'
  ];
  var ticker = document.getElementById('ticker');
  if (ticker) {
    var b = function () { return tickerHeadlines.map(function (h, i) { return '<a href="article.html"><span class="tnum">' + String(i + 1).padStart(2, '0') + '</span>' + h + '</a>'; }).join(''); };
    ticker.innerHTML = b() + b();
  }

  var nav = document.getElementById('nav');
  var navTop = nav.getBoundingClientRect().top + window.scrollY;
  window.addEventListener('scroll', function () { nav.classList.toggle('shrink', window.scrollY > navTop + 40); }, { passive: true });

  var ov = document.getElementById('searchOv');
  var input = document.getElementById('searchInput');
  document.getElementById('openSearch').addEventListener('click', function () { ov.classList.add('open'); setTimeout(function () { input.focus(); }, 180); });
  document.getElementById('closeSearch').addEventListener('click', function () { ov.classList.remove('open'); });
  ov.addEventListener('click', function (e) { if (e.target === ov) ov.classList.remove('open'); });

  var themeBtn = document.getElementById('themeToggle');
  var apply = function (t) { if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark'); else document.documentElement.removeAttribute('data-theme'); };
  var saved = localStorage.getItem('pamor-theme'); if (saved) apply(saved);
  themeBtn.addEventListener('click', function () { var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'; apply(next); localStorage.setItem('pamor-theme', next); });

  var mm = document.getElementById('mobileMenu');
  document.getElementById('burger').addEventListener('click', function () { mm.classList.add('open'); });
  document.getElementById('mmClose').addEventListener('click', function () { mm.classList.remove('open'); });
  document.getElementById('mmScrim').addEventListener('click', function () { mm.classList.remove('open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { ov.classList.remove('open'); mm.classList.remove('open'); } });

})();
