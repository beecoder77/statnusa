// StatNusa boot: starts the hash router and wires every control on
// each page after it renders. Charts are drawn after layout (inside
// requestAnimationFrame) so the canvas has its real size.

import { initRouter } from './router.js';
import { drawBarChart, drawLineChart, drawDonut } from './charts.js';
import { GDP_GROWTH, POVERTY_SERIES, HDI_SERIES, POPULATION_SERIES, SECTORS, INFLATION_SERIES, TPT_SERIES } from './data.js';
import { PROVINCES, density } from './provinces.js';
import { wireBandingkan, wireKalkulator } from './tools.js';
import { fmtNum, fmtInt } from './format.js';

const SERIES = {
  gdp: { data: GDP_GROWTH, caption: 'Pertumbuhan PDB tahunan (c-to-c), persen. Sumber: BPS, 2024.', kind: 'bar' },
  poverty: { data: POVERTY_SERIES, caption: 'Persentase penduduk miskin, Maret tiap tahun. Sumber: BPS, 2024.', kind: 'line' },
  hdi: { data: HDI_SERIES, caption: 'Indeks Pembangunan Manusia (poin). Sumber: BPS, 2024.', kind: 'line' },
  pop: { data: POPULATION_SERIES, caption: 'Jumlah penduduk (juta jiwa). Sumber: BPS, 2024.', kind: 'line' },
  inflation: { data: INFLATION_SERIES, caption: 'Inflasi Desember (year-on-year), persen. Sumber: BPS via Bank Indonesia, 2015–2024.', kind: 'bar' },
  tpt: { data: TPT_SERIES, caption: 'Tingkat pengangguran terbuka bulan Agustus, persen. Sumber: BPS (Sakernas), 2020–2024.', kind: 'line' },
};

function drawDashboardChart(key) {
  const canvas = document.getElementById('dash-chart');
  if (!canvas) return;
  const s = SERIES[key];
  if (s.kind === 'bar') drawBarChart(canvas, s.data.map((p) => ({ ...p, highlight: p.year === 2024 })));
  else drawLineChart(canvas, s.data);
  const cap = document.getElementById('dash-caption');
  if (cap) cap.textContent = s.caption;
}

function wireDashboard() {
  drawDashboardChart('gdp');
  const donut = document.getElementById('dash-donut');
  if (donut) drawDonut(donut, SECTORS);
  document.querySelectorAll('[data-series]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-series]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      drawDashboardChart(btn.getAttribute('data-series'));
    });
  });
}

let econKind = 'bar';
function drawEconChart() {
  const canvas = document.getElementById('econ-chart');
  if (!canvas) return;
  const data = GDP_GROWTH.map((p) => ({ ...p, highlight: p.year === 2024 }));
  if (econKind === 'bar') drawBarChart(canvas, data);
  else drawLineChart(canvas, GDP_GROWTH);
}

function wireEkonomi() {
  econKind = 'bar';
  drawEconChart();
  const infl = document.getElementById('infl-chart');
  if (infl) drawBarChart(infl, INFLATION_SERIES.map((p) => ({ ...p, highlight: p.year === 2022 })));
  document.querySelectorAll('[data-chart]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-chart]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      econKind = btn.getAttribute('data-chart');
      drawEconChart();
    });
  });
}

function wirePenduduk() {
  const canvas = document.getElementById('pop-chart');
  if (canvas) drawLineChart(canvas, POPULATION_SERIES);
}

function wireSosial() {
  const pov = document.getElementById('pov-chart');
  if (pov) drawLineChart(pov, POVERTY_SERIES);
  const hdi = document.getElementById('hdi-chart');
  if (hdi) drawLineChart(hdi, HDI_SERIES);
  const tpt = document.getElementById('tpt-chart');
  if (tpt) drawLineChart(tpt, TPT_SERIES);
}

let sortKey = 'population';
let sortDir = -1;
function provinceRows(filter) {
  const q = (filter || '').trim().toLowerCase();
  const list = PROVINCES.filter((p) => p.name.toLowerCase().includes(q));
  const keyed = list.map((p) => ({ ...p, density: density(p) }));
  keyed.sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    if (typeof av === 'string') return sortDir * av.localeCompare(bv, 'id');
    return sortDir * (av - bv);
  });
  return keyed;
}

function renderProvRows() {
  const input = document.getElementById('prov-search');
  const tbody = document.querySelector('#prov-table tbody');
  const count = document.getElementById('prov-count');
  if (!tbody) return;
  const rows = provinceRows(input ? input.value : '');
  tbody.innerHTML = rows.map((p) => `<tr><td>${p.name}</td><td class="num">${fmtNum(p.population, 1)}</td><td class="num">${fmtInt(p.area)}</td><td class="num">${fmtInt(p.density)}</td></tr>`).join('');
  if (count) count.textContent = `Menampilkan ${rows.length} dari 38 provinsi. Sumber: BPS, Statistik Indonesia 2025, Tabel 3.1.1.`;
}

function wireProvinsi() {
  renderProvRows();
  const input = document.getElementById('prov-search');
  if (input) input.addEventListener('input', renderProvRows);
  document.querySelectorAll('[data-sort]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-sort');
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = key === 'name' ? 1 : -1; }
      renderProvRows();
    });
  });
}

window.__statnusaAfterRender = (route) => {
  requestAnimationFrame(() => {
    if (route === '/') wireDashboard();
    else if (route === '/ekonomi') wireEkonomi();
    else if (route === '/penduduk') wirePenduduk();
    else if (route === '/sosial') wireSosial();
    else if (route === '/provinsi') wireProvinsi();
    else if (route === '/bandingkan') wireBandingkan();
    else if (route === '/kalkulator') wireKalkulator();
  });
};

initRouter();
