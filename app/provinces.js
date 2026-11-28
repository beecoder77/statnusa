// Province data for StatNusa: all 38 provinces with mid-2024
// population (thousand people) and land area (km²), grouped into the
// seven BPS island groups. Source: BPS, Statistik Indonesia 2025,
// Table 3.1.1 — the same table behind the site's national total, so
// the province figures and the national figure share one vintage.

export const PROVINCES = [
  { name: 'Aceh', population: 5554.8, area: 56835, group: 'Sumatera' },
  { name: 'Sumatera Utara', population: 15588.5, area: 72461, group: 'Sumatera' },
  { name: 'Sumatera Barat', population: 5836.2, area: 42120, group: 'Sumatera' },
  { name: 'Riau', population: 6728.1, area: 89936, group: 'Sumatera' },
  { name: 'Jambi', population: 3724.3, area: 49027, group: 'Sumatera' },
  { name: 'Sumatera Selatan', population: 8837.3, area: 86772, group: 'Sumatera' },
  { name: 'Bengkulu', population: 2112.2, area: 20128, group: 'Sumatera' },
  { name: 'Lampung', population: 9419.6, area: 33570, group: 'Sumatera' },
  { name: 'Kep. Bangka Belitung', population: 1531.5, area: 16690, group: 'Sumatera' },
  { name: 'Kep. Riau', population: 2183.3, area: 8270, group: 'Sumatera' },
  { name: 'DKI Jakarta', population: 10684.9, area: 661, group: 'Jawa' },
  { name: 'Jawa Barat', population: 50345.2, area: 37045, group: 'Jawa' },
  { name: 'Jawa Tengah', population: 37892.3, area: 34337, group: 'Jawa' },
  { name: 'DI Yogyakarta', population: 3759.5, area: 3171, group: 'Jawa' },
  { name: 'Jawa Timur', population: 41814.5, area: 48037, group: 'Jawa' },
  { name: 'Banten', population: 12431.4, area: 9353, group: 'Jawa' },
  { name: 'Bali', population: 4433.3, area: 5590, group: 'Bali dan Nusa Tenggara' },
  { name: 'Nusa Tenggara Barat', population: 5646.0, area: 19676, group: 'Bali dan Nusa Tenggara' },
  { name: 'Nusa Tenggara Timur', population: 5656.0, area: 46447, group: 'Bali dan Nusa Tenggara' },
  { name: 'Kalimantan Barat', population: 5695.5, area: 147037, group: 'Kalimantan' },
  { name: 'Kalimantan Tengah', population: 2809.7, area: 153444, group: 'Kalimantan' },
  { name: 'Kalimantan Selatan', population: 4273.4, area: 37135, group: 'Kalimantan' },
  { name: 'Kalimantan Timur', population: 4045.9, area: 126981, group: 'Kalimantan' },
  { name: 'Kalimantan Utara', population: 739.8, area: 70101, group: 'Kalimantan' },
  { name: 'Sulawesi Utara', population: 2701.8, area: 14500, group: 'Sulawesi' },
  { name: 'Sulawesi Tengah', population: 3121.8, area: 61606, group: 'Sulawesi' },
  { name: 'Sulawesi Selatan', population: 9463.4, area: 45331, group: 'Sulawesi' },
  { name: 'Sulawesi Tenggara', population: 2793.1, area: 36160, group: 'Sulawesi' },
  { name: 'Gorontalo', population: 1227.8, area: 12025, group: 'Sulawesi' },
  { name: 'Sulawesi Barat', population: 1503.2, area: 16595, group: 'Sulawesi' },
  { name: 'Maluku', population: 1945.6, area: 46158, group: 'Maluku' },
  { name: 'Maluku Utara', population: 1355.6, area: 32999, group: 'Maluku' },
  { name: 'Papua', population: 1060.6, area: 82681, group: 'Papua' },
  { name: 'Papua Barat', population: 578.7, area: 60275, group: 'Papua' },
  { name: 'Papua Selatan', population: 542.1, area: 117849, group: 'Papua' },
  { name: 'Papua Tengah', population: 1472.9, area: 61073, group: 'Papua' },
  { name: 'Papua Pegunungan', population: 1467.0, area: 51213, group: 'Papua' },
  { name: 'Papua Barat Daya', population: 627.1, area: 39123, group: 'Papua' },
];

export const ISLAND_GROUPS = [
  'Sumatera',
  'Jawa',
  'Bali dan Nusa Tenggara',
  'Kalimantan',
  'Sulawesi',
  'Maluku',
  'Papua',
];

// Sum of the 38 province populations (thousand people). BPS publishes
// the national total as 281.603,8 thousand; the 0,1 difference is the
// rounding of the province components to one decimal.
export const TOTAL_POPULATION = PROVINCES.reduce((sum, p) => sum + p.population, 0);

export function density(p) {
  return Math.round((p.population * 1000) / p.area);
}

export function nationalShare(p) {
  return (p.population / TOTAL_POPULATION) * 100;
}

export function topProvinces(n) {
  return [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, n);
}

export function islandTotals() {
  return ISLAND_GROUPS.map((name) => {
    const members = PROVINCES.filter((p) => p.group === name);
    const population = members.reduce((sum, p) => sum + p.population, 0);
    return {
      name,
      count: members.length,
      population,
      share: (population / TOTAL_POPULATION) * 100,
    };
  }).sort((a, b) => b.population - a.population);
}
