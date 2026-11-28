// StatNusa data: every figure carries its source and year.
// All figures are from Badan Pusat Statistik (BPS) releases unless a
// different source is named on the figure itself. Values are the ones
// BPS published for the stated year; series use the March release for
// poverty and the annual release for GDP, HDI and population.

export const SOURCE = 'BPS';

export const INDICATORS = [
  {
    id: 'penduduk',
    label: 'Jumlah Penduduk',
    value: 281.6,
    unit: 'juta jiwa',
    display: '281,6 jt',
    source: 'BPS',
    year: 2024,
    note: 'Estimasi pertengahan tahun, naik 1,1% dari 2023.',
    route: '#/penduduk',
  },
  {
    id: 'pdb',
    label: 'PDB (harga berlaku)',
    value: 22139.0,
    unit: 'Rp triliun',
    display: 'Rp22.139 T',
    source: 'BPS',
    year: 2024,
    note: 'PDB per kapita Rp78,62 juta (US$4.960,33).',
    route: '#/ekonomi',
  },
  {
    id: 'tumbuh',
    label: 'Pertumbuhan Ekonomi',
    value: 5.03,
    unit: '%',
    display: '5,03%',
    source: 'BPS',
    year: 2024,
    note: 'Tumbuh 5,03% (c-to-c), setelah 5,05% pada 2023.',
    route: '#/ekonomi',
  },
  {
    id: 'miskin',
    label: 'Tingkat Kemiskinan',
    value: 8.57,
    unit: '%',
    display: '8,57%',
    source: 'BPS',
    year: 2024,
    note: 'September 2024; 24,06 juta jiwa. Terendah sejak 1960.',
    route: '#/sosial',
  },
  {
    id: 'tpt',
    label: 'Pengangguran Terbuka',
    value: 4.91,
    unit: '%',
    display: '4,91%',
    source: 'BPS',
    year: 2024,
    note: 'Agustus 2024; angkatan kerja 152,1 juta jiwa.',
    route: '#/sosial',
  },
  {
    id: 'ipm',
    label: 'Indeks Pembangunan Manusia',
    value: 75.02,
    unit: 'poin',
    display: '75,02',
    source: 'BPS',
    year: 2024,
    note: 'Kategori tinggi; naik 0,63 poin dari 2023.',
    route: '#/sosial',
  },
  {
    id: 'inflasi',
    label: 'Inflasi (yoy)',
    value: 1.57,
    unit: '%',
    display: '1,57%',
    source: 'BPS',
    year: 2024,
    note: 'Desember 2024 terhadap Desember 2023.',
    route: '#/ekonomi',
  },
  {
    id: 'ekspor',
    label: 'Ekspor',
    value: 264.7,
    unit: 'US$ miliar',
    display: 'US$264,70 M',
    source: 'BPS',
    year: 2024,
    note: 'Surplus perdagangan US$31,04 miliar.',
    route: '#/ekonomi',
  },
];

export const GDP_GROWTH = [
  { year: 2015, value: 4.88 },
  { year: 2016, value: 5.03 },
  { year: 2017, value: 5.07 },
  { year: 2018, value: 5.17 },
  { year: 2019, value: 5.02 },
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// December year-on-year inflation (BPS consumer price index, as
// tabulated by Bank Indonesia). Used by the Ekonomi inflation chart
// and by the inflation calculator in tools.js.
export const INFLATION_SERIES = [
  { year: 2015, value: 3.35 },
  { year: 2016, value: 3.02 },
  { year: 2017, value: 3.61 },
  { year: 2018, value: 3.13 },
  { year: 2019, value: 2.72 },
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate (TPT), August of each year, from the BPS
// Sakernas headline releases. The series starts in 2020: published
// figures for August 2019 differ between sources.
export const TPT_SERIES = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

export const POVERTY_SERIES = [
  { year: 2019, value: 9.41 },
  { year: 2020, value: 9.78 },
  { year: 2021, value: 10.14 },
  { year: 2022, value: 9.54 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 9.03 },
];

export const HDI_SERIES = [
  { year: 2019, value: 71.92 },
  { year: 2020, value: 71.94 },
  { year: 2021, value: 72.29 },
  { year: 2022, value: 73.37 },
  { year: 2023, value: 74.39 },
  { year: 2024, value: 75.02 },
];

export const POPULATION_SERIES = [
  { year: 2019, value: 266.9 },
  { year: 2020, value: 270.2 },
  { year: 2021, value: 273.9 },
  { year: 2022, value: 275.8 },
  { year: 2023, value: 278.7 },
  { year: 2024, value: 281.6 },
];

export const SECTORS = [
  { name: 'Industri Pengolahan', share: 18.7 },
  { name: 'Perdagangan', share: 13.0 },
  { name: 'Pertanian, Kehutanan & Perikanan', share: 11.9 },
  { name: 'Konstruksi', share: 10.0 },
  { name: 'Pertambangan & Penggalian', share: 8.0 },
  { name: 'Lainnya', share: 38.4 },
];

export const AGE_STRUCTURE = [
  { group: '0–14 tahun', share: 23.9 },
  { group: '15–64 tahun', share: 69.3 },
  { group: '65+ tahun', share: 6.8 },
];

// The 38-province table lives in provinces.js (one file per task);
// views import PROVINCES, density and the island helpers from there.

export const TRADE = [
  { year: 2019, exports: 167.68, imports: 170.72 },
  { year: 2020, exports: 163.19, imports: 141.57 },
  { year: 2021, exports: 231.61, imports: 196.19 },
  { year: 2022, exports: 291.98, imports: 237.44 },
  { year: 2023, exports: 258.82, imports: 221.89 },
  { year: 2024, exports: 264.7, imports: 233.66 },
];

export const FACTS = [
  { label: 'Luas wilayah', value: '1,89 juta km²', source: 'BPS', year: 2023 },
  { label: 'Jumlah pulau', value: '17.508', source: 'BPS', year: 2023 },
  { label: 'Kepadatan penduduk', value: '149 jiwa/km²', source: 'BPS', year: 2024 },
  { label: 'Angka harapan hidup', value: '74,15 tahun', source: 'BPS', year: 2024 },
  { label: 'Rasio gini', value: '0,379', source: 'BPS', year: 2024 },
  { label: 'Garis kemiskinan', value: 'Rp595.242/kapita/bln', source: 'BPS', year: 2024 },
];

export function sourceLine(source, year) {
  return `Sumber: ${source}, ${year}`;
}
