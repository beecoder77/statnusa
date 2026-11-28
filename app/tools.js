// Interactive tools for StatNusa: a two-province comparison page and
// an inflation calculator. Both work entirely from the verified data
// in data.js and provinces.js — the comparison reads the 38-province
// BPS table, and the calculator compounds the December year-on-year
// inflation series (BPS consumer price index, as tabulated by Bank
// Indonesia) from the chosen year to the end of 2024.

import { INFLATION_SERIES, sourceLine } from './data.js';
import { PROVINCES, density, nationalShare } from './provinces.js';
import { fmtNum, fmtInt } from './format.js';

function provinceOptions(selected) {
  return PROVINCES.map(
    (p) => `<option value="${p.name}"${p.name === selected ? ' selected' : ''}>${p.name}</option>`,
  ).join('');
}

function metricRow(label, a, b, format) {
  const max = Math.max(a, b) || 1;
  const bar = (v, cls) =>
    `<span class="cmp-bar ${cls}"><span style="width:${Math.max(2, (v / max) * 100)}%"></span></span>`;
  return `<tr>
    <th>${label}</th>
    <td class="num">${format(a)}</td>
    <td class="cmp-bars">${bar(a, 'a')}</td>
    <td class="num">${format(b)}</td>
    <td class="cmp-bars">${bar(b, 'b')}</td>
  </tr>`;
}

export function renderBandingkan() {
  return `
  <section class="hero slim">
    <p class="eyebrow">Alat Interaktif</p>
    <h1>Bandingkan dua provinsi</h1>
    <p class="lede">Pilih dua provinsi untuk membandingkan penduduk, luas, kepadatan, dan pangsa penduduk nasionalnya. ${sourceLine('BPS', 2024)}</p>
  </section>
  <section class="panel">
    <div class="controls cmp-controls">
      <label class="search">Provinsi A
        <select id="cmp-a">${provinceOptions('Jawa Barat')}</select>
      </label>
      <label class="search">Provinsi B
        <select id="cmp-b">${provinceOptions('DKI Jakarta')}</select>
      </label>
    </div>
    <div id="cmp-result" aria-live="polite"></div>
    <p class="caption">Penduduk pertengahan 2024 (ribu jiwa) dan luas wilayah (km²) menurut BPS, Statistik Indonesia 2025, Tabel 3.1.1. Kepadatan = penduduk × 1.000 ÷ luas; pangsa = penduduk provinsi ÷ total 38 provinsi. Sumber: BPS, 2024.</p>
  </section>`;
}

function renderComparison() {
  const selA = document.getElementById('cmp-a');
  const selB = document.getElementById('cmp-b');
  const box = document.getElementById('cmp-result');
  if (!selA || !selB || !box) return;
  const a = PROVINCES.find((p) => p.name === selA.value);
  const b = PROVINCES.find((p) => p.name === selB.value);
  if (!a || !b) return;
  const rows = [
    metricRow('Penduduk (ribu jiwa)', a.population, b.population, (v) => fmtNum(v, 1)),
    metricRow('Luas (km²)', a.area, b.area, (v) => fmtInt(v)),
    metricRow('Kepadatan (jiwa/km²)', density(a), density(b), (v) => fmtInt(v)),
    metricRow('Pangsa nasional (%)', nationalShare(a), nationalShare(b), (v) => fmtNum(v, 2)),
  ].join('');
  box.innerHTML = `<table class="data-table cmp-table">
    <thead><tr><th>Ukuran</th><th class="num">${a.name}</th><th></th><th class="num">${b.name}</th><th></th></tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

export function wireBandingkan() {
  renderComparison();
  const selA = document.getElementById('cmp-a');
  const selB = document.getElementById('cmp-b');
  if (selA) selA.addEventListener('change', renderComparison);
  if (selB) selB.addEventListener('change', renderComparison);
}

// Compound factor from the end of `fromYear` to the end of 2024: the
// December yoy inflation of year Y is the price change from December
// Y-1 to December Y, so the factor multiplies the rates of the years
// after the origin year.
export function inflationFactor(fromYear) {
  let factor = 1;
  for (const p of INFLATION_SERIES) {
    if (p.year > fromYear && p.year <= 2024) factor *= 1 + p.value / 100;
  }
  return factor;
}

export function renderKalkulator() {
  const years = INFLATION_SERIES.map(
    (p) => `<option value="${p.year}"${p.year === 2015 ? ' selected' : ''}>${p.year}</option>`,
  ).join('');
  return `
  <section class="hero slim">
    <p class="eyebrow">Alat Interaktif</p>
    <h1>Kalkulator inflasi</h1>
    <p class="lede">Berapa nilai setara uang Anda di akhir 2024? Masukkan nominal dan tahun asal — kalkulator melipatgandakannya dengan inflasi Desember (year-on-year) BPS untuk setiap tahun sesudahnya.</p>
  </section>
  <section class="panel">
    <div class="controls cmp-controls">
      <label class="search">Nominal (Rp)
        <input id="calc-amount" type="number" min="0" step="any" value="1000000" inputmode="numeric">
      </label>
      <label class="search">Tahun asal
        <select id="calc-year">${years}</select>
      </label>
    </div>
    <div id="calc-result" aria-live="polite"></div>
    <p class="caption">Seri inflasi Desember (yoy) dari indeks harga konsumen BPS, seperti ditabulasikan Bank Indonesia: 2015 3,35% · 2016 3,02% · 2017 3,61% · 2018 3,13% · 2019 2,72% · 2020 1,68% · 2021 1,87% · 2022 5,51% · 2023 2,61% · 2024 1,57%. Sumber: BPS via Bank Indonesia, 2015–2024.</p>
  </section>`;
}

function renderCalcResult() {
  const amountEl = document.getElementById('calc-amount');
  const yearEl = document.getElementById('calc-year');
  const box = document.getElementById('calc-result');
  if (!amountEl || !yearEl || !box) return;
  const amount = Number(amountEl.value);
  const year = Number(yearEl.value);
  if (!Number.isFinite(amount) || amount < 0 || !Number.isFinite(year)) {
    box.innerHTML = '<p class="calc-out">Masukkan nominal yang valid untuk melihat hasilnya.</p>';
    return;
  }
  const factor = inflationFactor(year);
  const result = amount * factor;
  const cumulative = (factor - 1) * 100;
  box.innerHTML = `<div class="calc-card">
    <p class="calc-line">Rp${fmtNum(amount, 0)} pada akhir ${year} setara dengan</p>
    <p class="calc-value">Rp${fmtNum(result, 0)}</p>
    <p class="calc-line">pada akhir 2024 — inflasi kumulatif ${fmtNum(cumulative, 2)}% (faktor ${fmtNum(factor, 4)}).</p>
  </div>`;
}

export function wireKalkulator() {
  renderCalcResult();
  const amountEl = document.getElementById('calc-amount');
  const yearEl = document.getElementById('calc-year');
  if (amountEl) amountEl.addEventListener('input', renderCalcResult);
  if (yearEl) yearEl.addEventListener('change', renderCalcResult);
}
