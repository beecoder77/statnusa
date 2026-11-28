// Page views for StatNusa. Each render function returns the HTML of
// one hash-route page. Every figure shown carries its source and year
// in a visible "Sumber:" line, and every control on a page works:
// chart switchers redraw their chart, the province table sorts and
// filters, and every link is a real hash route.

import {
  INDICATORS, GDP_GROWTH, POVERTY_SERIES, HDI_SERIES, POPULATION_SERIES,
  SECTORS, AGE_STRUCTURE, TRADE, FACTS, sourceLine,
} from './data.js';
import { PROVINCES, density, topProvinces, islandTotals } from './provinces.js';
import { fmtNum, fmtInt } from './format.js';

function kpiCard(ind) {
  return `<a class="kpi" href="${ind.route}">
    <span class="kpi-label">${ind.label}</span>
    <span class="kpi-value">${ind.display}</span>
    <span class="kpi-note">${ind.note}</span>
    <span class="kpi-src">${sourceLine(ind.source, ind.year)}</span>
  </a>`;
}

function sectionHead(title, sub) {
  return `<div class="section-head"><h2>${title}</h2><p>${sub}</p></div>`;
}

export function renderDashboard() {
  const cards = INDICATORS.map(kpiCard).join('');
  return `
  <section class="hero">
    <p class="eyebrow">Badan Pusat Statistik · Data 2024</p>
    <h1>Indonesia dalam angka</h1>
    <p class="lede">Delapan indikator utama, enam seri waktu, seluruh 38 provinsi, dan dua alat interaktif — semuanya dengan sumber dan tahun yang jelas, dalam satu dasbor yang bisa dibaca sekilas.</p>
  </section>
  <section class="kpi-grid" aria-label="Indikator utama">${cards}</section>
  <section class="panel">
    ${sectionHead('Pertumbuhan ekonomi 2015–2024', 'PDB tumbuh 5,03% pada 2024. Pilih seri lain untuk membandingkan tren. ' + sourceLine('BPS', 2024))}
    <div class="controls" role="group" aria-label="Pilih seri grafik">
      <button type="button" class="chip active" data-series="gdp">Pertumbuhan PDB (%)</button>
      <button type="button" class="chip" data-series="poverty">Kemiskinan Maret (%)</button>
      <button type="button" class="chip" data-series="hdi">IPM (poin)</button>
      <button type="button" class="chip" data-series="pop">Penduduk (juta jiwa)</button>
      <button type="button" class="chip" data-series="inflation">Inflasi Desember (%)</button>
      <button type="button" class="chip" data-series="tpt">Pengangguran Agustus (%)</button>
    </div>
    <canvas id="dash-chart" class="chart" width="900" height="300" aria-label="Grafik seri waktu"></canvas>
    <p class="caption" id="dash-caption">Pertumbuhan PDB tahunan (c-to-c), persen. Sumber: BPS, 2024.</p>
  </section>
  <section class="two-col">
    <div class="panel">
      ${sectionHead('Komposisi PDB 2024', 'Lima sektor terbesar menurut lapangan usaha. ' + sourceLine('BPS', 2024))}
      <canvas id="dash-donut" class="chart donut" width="360" height="260" aria-label="Donat komposisi PDB"></canvas>
      <ul class="legend">${SECTORS.map((s) => `<li><span class="dot" style="background:${donutColor(s.name)}"></span>${s.name} — <strong>${fmtNum(s.share, 1)}%</strong></li>`).join('')}</ul>
    </div>
    <div class="panel">
      ${sectionHead('Fakta singkat', 'Angka-angka dasar Indonesia. ' + sourceLine('BPS', '2023–2024'))}
      <dl class="facts">${FACTS.map((f) => `<div><dt>${f.label}</dt><dd>${f.value}</dd><dd class="src">${sourceLine(f.source, f.year)}</dd></div>`).join('')}</dl>
    </div>
  </section>
  <section class="panel">
    ${sectionHead('Penduduk per kepulauan', 'Pangsa penduduk tiap gugus kepulauan, dihitung dari tabel lengkap 38 provinsi. ' + sourceLine('BPS', 2024))}
    <ul class="share-list">${islandTotals().map((g) => `<li><span class="share-name">${g.name} <span class="share-count">(${g.count} provinsi)</span></span><span class="cmp-bar a"><span style="width:${g.share.toFixed(1)}%"></span></span><span class="share-val"><strong>${fmtNum(g.share, 1)}%</strong> · ${fmtNum(g.population / 1000, 1)} jt jiwa</span></li>`).join('')}</ul>
    <p class="caption">Jawa menampung 55,7% penduduk Indonesia; seluruh kepulauan lain digabung tidak mencapai separuhnya. Bandingkan dua provinsi di halaman <a href="#/bandingkan">Bandingkan</a>. Sumber: BPS, Statistik Indonesia 2025, Tabel 3.1.1.</p>
  </section>`;
}

function donutColor(name) {
  const map = {
    'Industri Pengolahan': '#0e7490',
    Perdagangan: '#d97706',
    'Pertanian, Kehutanan & Perikanan': '#15803d',
    Konstruksi: '#7c3aed',
    'Pertambangan & Penggalian': '#be123c',
    Lainnya: '#64748b',
  };
  return map[name] || '#64748b';
}

export function renderEkonomi() {
  const rows = TRADE.map((t) => {
    const surplus = t.exports - t.imports;
    return `<tr><td>${t.year}</td><td class="num">${fmtNum(t.exports, 2)}</td><td class="num">${fmtNum(t.imports, 2)}</td><td class="num">${surplus >= 0 ? '+' : ''}${fmtNum(surplus, 2)}</td></tr>`;
  }).join('');
  return `
  <section class="hero slim">
    <p class="eyebrow">Ekonomi</p>
    <h1>Perekonomian Indonesia</h1>
    <p class="lede">PDB Rp22.139,0 triliun pada 2024, tumbuh 5,03%. PDB per kapita Rp78,62 juta (US$4.960,33). ${sourceLine('BPS', 2024)}</p>
  </section>
  <section class="panel">
    ${sectionHead('Pertumbuhan PDB 2015–2024', 'Satu dekade pertumbuhan: stabil di kisaran 5% dan hanya terkontraksi pada tahun pandemi 2020. ' + sourceLine('BPS', 2024))}
    <div class="controls" role="group" aria-label="Jenis grafik">
      <button type="button" class="chip active" data-chart="bar">Batang</button>
      <button type="button" class="chip" data-chart="line">Garis</button>
    </div>
    <canvas id="econ-chart" class="chart" width="900" height="300" aria-label="Grafik pertumbuhan PDB"></canvas>
    <p class="caption">Pertumbuhan PDB (c-to-c), persen. Sumber: BPS, 2024.</p>
  </section>
  <section class="panel">
    ${sectionHead('Perdagangan luar negeri', 'Ekspor, impor, dan surplus dalam miliar dolar AS. ' + sourceLine('BPS', 2024))}
    <table class="data-table">
      <thead><tr><th>Tahun</th><th>Ekspor</th><th>Impor</th><th>Surplus</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="caption">Nilai dalam US$ miliar. Ekspor 2024: US$264,70 miliar; impor: US$233,66 miliar. Sumber: BPS, 2024.</p>
  </section>
  <section class="panel">
    ${sectionHead('Inflasi Desember 2015–2024', 'Inflasi tahunan (year-on-year) bulan Desember dari indeks harga konsumen. ' + sourceLine('BPS', 2024))}
    <canvas id="infl-chart" class="chart" width="900" height="300" aria-label="Grafik inflasi Desember"></canvas>
    <p>Inflasi Desember 2024 sebesar 1,57% — terendah dalam seri ini — setelah lonjakan 5,51% pada 2022 dan 2,61% pada 2023. Komponen harga bergejolak memberi andil terbesar pada inflasi sepanjang 2024. Hitung nilai setara uang Anda dengan <a href="#/kalkulator">kalkulator inflasi</a>.</p>
    <p class="caption">Inflasi Desember (yoy), persen. Sumber: BPS via Bank Indonesia, 2015–2024.</p>
  </section>`;
}

export function renderPenduduk() {
  const rows = topProvinces(10).map((p) => `<tr><td>${p.name}</td><td class="num">${fmtNum(p.population, 1)}</td><td class="num">${fmtInt(p.area)}</td><td class="num">${fmtInt(density(p))}</td></tr>`).join('');
  return `
  <section class="hero slim">
    <p class="eyebrow">Penduduk</p>
    <h1>281,6 juta jiwa</h1>
    <p class="lede">Jumlah penduduk Indonesia pertengahan 2024, naik 1,1% dari 2023. Sekitar 55,7% tinggal di Pulau Jawa. ${sourceLine('BPS', 2024)}</p>
  </section>
  <section class="panel">
    ${sectionHead('Jumlah penduduk 2019–2024', 'Juta jiwa, estimasi pertengahan tahun. ' + sourceLine('BPS', 2024))}
    <canvas id="pop-chart" class="chart" width="900" height="300" aria-label="Grafik jumlah penduduk"></canvas>
    <p class="caption">Jumlah penduduk (juta jiwa). Sumber: BPS, 2024; 2020 adalah hasil Sensus Penduduk.</p>
  </section>
  <section class="two-col">
    <div class="panel">
      ${sectionHead('Struktur umur 2024', 'Penduduk usia produktif (15–64 tahun) mencapai 69,3%. ' + sourceLine('BPS', 2024))}
      <ul class="legend">${AGE_STRUCTURE.map((a) => `<li><span class="dot" style="background:#0e7490"></span>${a.group} — <strong>${fmtNum(a.share, 1)}%</strong></li>`).join('')}</ul>
      <p>Dengan 23,9% penduduk berusia di bawah 15 tahun dan 6,8% berusia 65 tahun ke atas, Indonesia masih berada dalam masa bonus demografi.</p>
    </div>
    <div class="panel">
      ${sectionHead('Sepuluh provinsi terbesar', 'Berdasarkan jumlah penduduk pertengahan 2024 (ribu jiwa) dan luas wilayah (km²). ' + sourceLine('BPS', 2024))}
      <table class="data-table compact">
        <thead><tr><th>Provinsi</th><th>Penduduk</th><th>Luas (km²)</th><th>Kepadatan</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="caption">Kepadatan dihitung dari penduduk (ribu jiwa × 1.000) dibagi luas wilayah. DKI Jakarta terpadat: 16.165 jiwa/km². Tabel lengkap dan penjelajah 38 provinsi ada di halaman <a href="#/provinsi">Provinsi</a>.</p>
    </div>
  </section>`;
}

export function renderSosial() {
  return `
  <section class="hero slim">
    <p class="eyebrow">Sosial</p>
    <h1>Kesejahteraan penduduk</h1>
    <p class="lede">Kemiskinan di titik terendah sepanjang sejarah pencatatan BPS, pengangguran terus turun, dan IPM menembus 75,02. ${sourceLine('BPS', 2024)}</p>
  </section>
  <section class="panel">
    ${sectionHead('Kemiskinan (Maret) 2019–2024', 'Persentase penduduk miskin. September 2024: 8,57% (24,06 juta jiwa) — terendah sejak 1960. ' + sourceLine('BPS', 2024))}
    <canvas id="pov-chart" class="chart" width="900" height="300" aria-label="Grafik kemiskinan"></canvas>
    <p class="caption">Persentase penduduk miskin, Maret tiap tahun; garis kemiskinan September 2024 Rp595.242/kapita/bulan. Sumber: BPS, 2024.</p>
  </section>
  <section class="two-col">
    <div class="panel">
      ${sectionHead('Indeks Pembangunan Manusia', 'IPM 2024: 75,02 (kategori tinggi), naik 0,63 poin dari 2023. ' + sourceLine('BPS', 2024))}
      <canvas id="hdi-chart" class="chart" width="900" height="260" aria-label="Grafik IPM"></canvas>
      <p class="caption">IPM (poin). Sumber: BPS, 2024.</p>
    </div>
    <div class="panel">
      ${sectionHead('Ketenagakerjaan & ketimpangan', 'Agustus–September 2024. ' + sourceLine('BPS', 2024))}
      <dl class="facts">
        <div><dt>Tingkat pengangguran terbuka</dt><dd>4,91%</dd><dd class="src">Sumber: BPS, Agustus 2024</dd></div>
        <div><dt>Angkatan kerja</dt><dd>152,1 juta jiwa</dd><dd class="src">Sumber: BPS, Agustus 2024</dd></div>
        <div><dt>Penduduk usia kerja</dt><dd>215,37 juta jiwa</dd><dd class="src">Sumber: BPS, Agustus 2024</dd></div>
        <div><dt>Rasio gini</dt><dd>0,379 (Mar) · 0,381 (Sep)</dd><dd class="src">Sumber: BPS, 2024</dd></div>
        <div><dt>Angka harapan hidup</dt><dd>74,15 tahun</dd><dd class="src">Sumber: BPS, 2024</dd></div>
      </dl>
    </div>
  </section>
  <section class="panel">
    ${sectionHead('Pengangguran terbuka (Agustus) 2020–2024', 'Tingkat pengangguran terbuka (TPT) Agustus turun setiap tahun sejak puncak pandemi 7,07% pada 2020, hingga 4,91% pada 2024. ' + sourceLine('BPS', 2024))}
    <canvas id="tpt-chart" class="chart" width="900" height="300" aria-label="Grafik pengangguran terbuka"></canvas>
    <p class="caption">TPT bulan Agustus (persen), Survei Angkatan Kerja Nasional (Sakernas). Sumber: BPS, 2020–2024.</p>
  </section>`;
}

export function renderProvinsi() {
  const rows = PROVINCES.map((p) => `<tr><td>${p.name}</td><td class="num">${fmtNum(p.population, 1)}</td><td class="num">${fmtInt(p.area)}</td><td class="num">${fmtInt(density(p))}</td></tr>`).join('');
  return `
  <section class="hero slim">
    <p class="eyebrow">Provinsi</p>
    <h1>38 provinsi Indonesia</h1>
    <p class="lede">Seluruh provinsi — dari Jawa Barat yang terpadat penduduknya sampai Papua Selatan yang terluas. Klik kepala kolom untuk mengurutkan, atau ketik di kotak pencarian untuk menyaring. Semua angka: penduduk pertengahan 2024 (ribu jiwa). ${sourceLine('BPS', 2024)}</p>
  </section>
  <section class="panel">
    <div class="controls">
      <label class="search">Cari provinsi <input id="prov-search" type="search" placeholder="mis. Jawa Barat" autocomplete="off"></label>
    </div>
    <table class="data-table" id="prov-table">
      <thead><tr>
        <th><button type="button" class="sort" data-sort="name">Provinsi</button></th>
        <th><button type="button" class="sort" data-sort="population">Penduduk (ribu)</button></th>
        <th><button type="button" class="sort" data-sort="area">Luas (km²)</button></th>
        <th><button type="button" class="sort" data-sort="density">Kepadatan (jiwa/km²)</button></th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="caption" id="prov-count">Menampilkan 38 dari 38 provinsi. Sumber: BPS, Statistik Indonesia 2025, Tabel 3.1.1.</p>
  </section>`;
}

export function renderMetodologi() {
  return `
  <section class="hero slim">
    <p class="eyebrow">Metodologi</p>
    <h1>Dari mana angka-angka ini</h1>
    <p class="lede">Semua angka di StatNusa berasal dari publikasi Badan Pusat Statistik (BPS). Setiap angka di situs ini menampilkan sumber dan tahunnya di tempat angka itu muncul.</p>
  </section>
  <section class="panel">
    <h2>Sumber data</h2>
    <ul class="sources">
      <li><strong>BPS — Berita Resmi Statistik</strong> (2024–2025): pertumbuhan ekonomi, inflasi, kemiskinan, ketenagakerjaan, ekspor-impor.</li>
      <li><strong>BPS — Statistik Indonesia 2024</strong>: jumlah penduduk, luas wilayah, struktur umur, IPM.</li>
      <li><strong>BPS — Statistik Indonesia 2025, Tabel 3.1.1</strong>: penduduk pertengahan 2024 dan luas wilayah ke-38 provinsi, beserta pengelompokan tujuh gugus kepulauan.</li>
      <li><strong>Bank Indonesia — tabel inflasi (data IHK BPS)</strong>: inflasi Desember year-on-year 2015–2024, dipakai pada grafik inflasi dan kalkulator inflasi.</li>
      <li><strong>BPS — Sensus Penduduk 2020</strong>: jumlah penduduk 270,20 juta jiwa sebagai dasar proyeksi.</li>
      <li><strong>BPS — Survei Sosial Ekonomi Nasional (Susenas)</strong>: garis kemiskinan dan rasio gini.</li>
      <li><strong>BPS — Survei Angkatan Kerja Nasional (Sakernas)</strong>: angkatan kerja dan pengangguran, Agustus 2024.</li>
    </ul>
    <h2>Cara membaca</h2>
    <ul class="sources">
      <li>Pertumbuhan PDB ditulis tahunan (c-to-c) dalam persen; PDB ditulis atas dasar harga berlaku.</li>
      <li>Tingkat kemiskinan memakai rilis Maret untuk seri tahunan; angka September 2024 (8,57%) adalah angka terbaru saat situs ini dibuat.</li>
      <li>Kepadatan provinsi dihitung dari penduduk (ribu jiwa × 1.000) dibagi luas wilayah, lalu dibulatkan.</li>
      <li>Pangsa penduduk per kepulauan dihitung langsung dari tabel 38 provinsi di atas; total komponen provinsi yang dibulatkan adalah 281.603,9 ribu jiwa (total nasional terbitan BPS: 281.603,8 ribu).</li>
      <li>Kalkulator inflasi melipatgandakan nominal dengan inflasi Desember (yoy) setiap tahun sesudah tahun asal sampai akhir 2024; hasilnya adalah nilai setara daya beli, bukan nilai nominal tercatat.</li>
      <li>Semua angka dibulatkan ke satu atau dua desimal; pembulatan dapat membuat jumlah komponen berbeda 0,1 dari total.</li>
    </ul>
    <h2>Tentang StatNusa</h2>
    <p>StatNusa adalah situs statistik orisinal yang disusun untuk kompetisi "Make the best national statistics site" di make.fun. Desain, teks, dan kode ditulis sendiri; angka-angka berasal dari BPS seperti tertulis di setiap angka.</p>
  </section>`;
}
