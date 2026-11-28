// Indonesia in Numbers — real figures, every value traceable to its source.
// Primary source: World Bank, World Development Indicators (api.worldbank.org),
// retrieved 28 November 2026. Province figures: Badan Pusat Statistik (BPS),
// mid-year 2024 estimates, via Dukcapil Kemendagri release Semester I 2024.
// All series run 2015-2025 unless a year is marked "n/a" (not yet published).

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

export const SOURCES = {
  wdi: 'World Bank, World Development Indicators (WDI), retrieved 28 Nov 2026',
  bps: 'Badan Pusat Statistik (BPS), mid-year population estimates 2024',
  dukcapil: 'Ditjen Dukcapil Kemendagri, Data Kependudukan Bersih Semester I 2024',
};

// Each indicator: id, name, unit, category, source, series keyed by year (null = not published).
export const INDICATORS = [
  { id: 'pop', name: 'Population, total', unit: 'people', category: 'People', source: 'wdi',
    values: { 2015: 261799249, 2016: 264627418, 2017: 267346658, 2018: 269951846, 2019: 272489381, 2020: 274814866, 2021: 276758053, 2022: 278830529, 2023: 281190067, 2024: 283487931, 2025: 285721236 } },
  { id: 'gdp', name: 'GDP (current US$)', unit: 'US$ billion', category: 'Economy', source: 'wdi',
    values: { 2015: 860.85, 2016: 931.88, 2017: 1015.62, 2018: 1042.27, 2019: 1119.10, 2020: 1059.05, 2021: 1186.51, 2022: 1319.10, 2023: 1371.17, 2024: 1396.30, 2025: 1445.64 } },
  { id: 'gdppc', name: 'GDP per capita (current US$)', unit: 'US$', category: 'Economy', source: 'wdi',
    values: { 2015: 3288.22, 2016: 3521.47, 2017: 3798.88, 2018: 3860.95, 2019: 4106.95, 2020: 3853.70, 2021: 4287.17, 2022: 4730.83, 2023: 4876.30, 2024: 4925.44, 2025: 5059.63 } },
  { id: 'gdppppc', name: 'GDP per capita, PPP (current international $)', unit: 'int. $', category: 'Economy', source: 'wdi',
    values: { 2015: 10027.54, 2016: 10262.60, 2017: 10687.64, 2018: 11372.10, 2019: 11986.47, 2020: 11729.37, 2021: 12757.07, 2022: 14282.67, 2023: 15428.39, 2024: 16472.48, 2025: 17659.79 } },
  { id: 'growth', name: 'GDP growth (annual %)', unit: '%', category: 'Economy', source: 'wdi',
    values: { 2015: 4.88, 2016: 5.03, 2017: 5.07, 2018: 5.17, 2019: 5.02, 2020: -2.07, 2021: 3.70, 2022: 5.31, 2023: 5.05, 2024: 5.03, 2025: 5.11 } },
  { id: 'infl', name: 'Inflation, consumer prices (annual %)', unit: '%', category: 'Economy', source: 'wdi',
    values: { 2015: 6.36, 2016: 3.53, 2017: 3.81, 2018: 3.20, 2019: 3.03, 2020: 1.92, 2021: 1.56, 2022: 4.21, 2023: 3.67, 2024: 2.18, 2025: 1.91 } },
  { id: 'unemp', name: 'Unemployment, total (% of labour force, ILO modelled)', unit: '%', category: 'Economy', source: 'wdi',
    values: { 2015: 4.51, 2016: 4.30, 2017: 3.78, 2018: 4.39, 2019: 3.59, 2020: 4.26, 2021: 3.83, 2022: 3.46, 2023: 3.31, 2024: 3.30, 2025: 3.24 } },
  { id: 'exp', name: 'Exports of goods and services (current US$)', unit: 'US$ billion', category: 'Trade', source: 'wdi',
    values: { 2015: 182.16, 2016: 177.89, 2017: 204.92, 2018: 218.91, 2019: 208.06, 2020: 183.55, 2021: 254.11, 2022: 323.22, 2023: 299.03, 2024: 311.51, 2025: 330.28 } },
  { id: 'imp', name: 'Imports of goods and services (current US$)', unit: 'US$ billion', category: 'Trade', source: 'wdi',
    values: { 2015: 178.86, 2016: 170.84, 2017: 194.78, 2018: 230.05, 2019: 213.03, 2020: 165.65, 2021: 222.92, 2022: 276.51, 2023: 269.46, 2024: 286.25, 2025: 297.00 } },
  { id: 'life', name: 'Life expectancy at birth, total (years)', unit: 'years', category: 'Society', source: 'wdi',
    values: { 2015: 69.52, 2016: 69.73, 2017: 69.95, 2018: 70.08, 2019: 70.35, 2020: 68.82, 2021: 67.45, 2022: 70.92, 2023: 71.15, 2024: 71.29, 2025: null } },
  { id: 'u5mort', name: 'Mortality rate, under-5 (per 1,000 live births)', unit: 'per 1,000', category: 'Society', source: 'wdi',
    values: { 2015: 26.1, 2016: 25.0, 2017: 23.8, 2018: 22.8, 2019: 21.8, 2020: 20.8, 2021: 19.9, 2022: 19.1, 2023: 18.4, 2024: 17.7, 2025: null } },
  { id: 'pov', name: 'Poverty headcount at $3.00 a day, 2021 PPP (% of population)', unit: '%', category: 'Society', source: 'wdi',
    values: { 2015: 21.6, 2016: 18.0, 2017: 14.8, 2018: 12.5, 2019: 10.9, 2020: 9.8, 2021: 8.6, 2022: 7.9, 2023: 6.7, 2024: 5.4, 2025: 3.7 } },
  { id: 'internet', name: 'Individuals using the Internet (% of population)', unit: '%', category: 'Society', source: 'wdi',
    values: { 2015: 22.06, 2016: 25.45, 2017: 32.34, 2018: 39.90, 2019: 47.69, 2020: 53.73, 2021: 62.10, 2022: 66.48, 2023: 69.21, 2024: 72.78, 2025: null } },
  { id: 'urban', name: 'Urban population (% of total population)', unit: '%', category: 'People', source: 'wdi',
    values: { 2015: 53.17, 2016: 53.81, 2017: 54.45, 2018: 55.10, 2019: 55.74, 2020: 56.28, 2021: 56.88, 2022: 57.49, 2023: 58.12, 2024: 58.75, 2025: 59.39 } },
  { id: 'health', name: 'Current health expenditure (% of GDP)', unit: '% of GDP', category: 'Society', source: 'wdi',
    values: { 2015: 2.92, 2016: 3.02, 2017: 2.90, 2018: 2.87, 2019: 2.88, 2020: 3.42, 2021: 3.71, 2022: 2.69, 2023: 2.70, 2024: null, 2025: null } },
  { id: 'age014', name: 'Population ages 0-14 (% of total population)', unit: '%', category: 'People', source: 'wdi',
    values: { 2015: 26.97, 2016: 26.77, 2017: 26.56, 2018: 26.33, 2019: 26.09, 2020: 25.83, 2021: 25.58, 2022: 25.27, 2023: 24.93, 2024: 24.60, 2025: 24.25 } },
  { id: 'age1564', name: 'Population ages 15-64 (% of total population)', unit: '%', category: 'People', source: 'wdi',
    values: { 2015: 66.95, 2016: 67.08, 2017: 67.20, 2018: 67.31, 2019: 67.42, 2020: 67.56, 2021: 67.74, 2022: 67.90, 2023: 68.02, 2024: 68.11, 2025: 68.21 } },
  { id: 'age65', name: 'Population ages 65 and above (% of total population)', unit: '%', category: 'People', source: 'wdi',
    values: { 2015: 6.08, 2016: 6.15, 2017: 6.24, 2018: 6.35, 2019: 6.49, 2020: 6.61, 2021: 6.69, 2022: 6.82, 2023: 7.05, 2024: 7.29, 2025: 7.54 } },
];

// GDP by sector, % of GDP, 2025 (World Bank WDI). The three sectors sum to
// 95.75%; the remaining 4.25% is taxes less subsidies on products (residual).
export const SECTORS_2025 = [
  { label: 'Services', value: 43.94, color: '#0e7c6b' },
  { label: 'Industry (incl. construction)', value: 38.71, color: '#1d4e89' },
  { label: 'Agriculture, forestry & fishing', value: 13.10, color: '#d97706' },
  { label: 'Taxes less subsidies (residual)', value: 4.25, color: '#94a3b8' },
];

// Largest provinces by population, millions, mid-year 2024 (BPS).
export const PROVINCES_2024 = [
  { name: 'West Java', pop: 50.35, share: 17.88 },
  { name: 'East Java', pop: 41.81, share: 14.85 },
  { name: 'Central Java', pop: 37.89, share: 13.46 },
  { name: 'North Sumatra', pop: 15.59, share: 5.54 },
  { name: 'Banten', pop: 12.43, share: 4.41 },
  { name: 'Jakarta', pop: 10.70, share: 3.80 },
];

// Country facts (World Bank WDI, 2024-2025).
export const FACTS = {
  capital: 'Jakarta',
  areaKm2: 1904569,
  density2024: 149.8,
  popRank: '4th of 217 economies',
  gdpRank: '17th of 211 economies',
  javaShare2024: 55.93,
  incomeGroup: 'Upper middle income',
  region: 'East Asia & Pacific',
};

export function getIndicator(id) {
  return INDICATORS.find((d) => d.id === id);
}

export function seriesOf(id) {
  const ind = getIndicator(id);
  return YEARS.map((y) => ({ year: y, value: ind.values[y] ?? null }));
}

export function latestOf(id) {
  const ind = getIndicator(id);
  for (let i = YEARS.length - 1; i >= 0; i--) {
    const v = ind.values[YEARS[i]];
    if (v !== null && v !== undefined) return { year: YEARS[i], value: v };
  }
  return { year: null, value: null };
}

export function changeSince(id, fromYear) {
  const ind = getIndicator(id);
  const latest = latestOf(id);
  const base = ind.values[fromYear];
  if (latest.value === null || base === null || base === undefined) return null;
  return ((latest.value - base) / Math.abs(base)) * 100;
}

export function tradeBalance(year) {
  const e = getIndicator('exp').values[year];
  const m = getIndicator('imp').values[year];
  if (e === null || e === undefined || m === null || m === undefined) return null;
  return +(e - m).toFixed(2);
}
