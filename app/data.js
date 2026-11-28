// Angka Indonesia — the datasets behind the site.
//
// Every figure below was checked against its official source before it
// was written here (see Sources page for the full list). Nothing in this
// file is estimated, modelled or invented: a figure we could not verify
// against BPS, Bank Indonesia or the World Bank is not in the site.

export const META = {
  country: 'Indonesia',
  updated: '28 November 2026',
  currency: 'Indonesian rupiah (IDR)',
};

// Headline indicators shown on the dashboard. Each carries its value,
// its unit, the reference period and the source, exactly as printed.
export const HEADLINES = [
  {
    id: 'population',
    label: 'Population',
    value: '284.44 million',
    detail: 'Mid-year estimate, 2025',
    source: 'BPS — Statistics Indonesia',
    href: '#/population',
  },
  {
    id: 'gdp',
    label: 'Gross domestic product',
    value: 'Rp 22,139 trillion',
    detail: 'Nominal GDP, 2024',
    source: 'BPS — Statistics Indonesia',
    href: '#/economy',
  },
  {
    id: 'growth',
    label: 'Economic growth',
    value: '5.03%',
    detail: 'Real GDP growth, 2024 (c-to-c)',
    source: 'BPS — Statistics Indonesia',
    href: '#/economy',
  },
  {
    id: 'gdpPerCapita',
    label: 'GDP per capita',
    value: 'US$ 4,960',
    detail: 'Rp 78.6 million, 2024',
    source: 'BPS — Statistics Indonesia',
    href: '#/economy',
  },
  {
    id: 'inflation',
    label: 'Inflation (year on year)',
    value: '1.57%',
    detail: 'December 2024, CPI y-on-y',
    source: 'BPS — Statistics Indonesia',
    href: '#/prices',
  },
  {
    id: 'unemployment',
    label: 'Open unemployment rate',
    value: '4.85%',
    detail: 'August 2025 (Sakernas)',
    source: 'BPS — Statistics Indonesia',
    href: '#/employment',
  },
  {
    id: 'poverty',
    label: 'Poverty rate',
    value: '8.47%',
    detail: 'March 2025 — 23.85 million people',
    source: 'BPS — Statistics Indonesia',
    href: '#/employment',
  },
  {
    id: 'exports',
    label: 'Exports',
    value: 'US$ 264.70 billion',
    detail: 'Full year 2024',
    source: 'BPS — Statistics Indonesia',
    href: '#/trade',
  },
];

// Real GDP growth, percent, calendar year. BPS releases, Feb 2025 and earlier.
export const GDP_GROWTH = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.7 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// Consumer-price inflation, year on year in December, percent. BPS.
export const INFLATION = [
  { year: 2020, value: 1.68 },
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

// Open unemployment rate (TPT), percent, August each year. BPS Sakernas.
export const UNEMPLOYMENT = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
  { year: 2025, value: 4.85 },
];

// Poverty is shown as headline cards on the Employment page (8.47% in
// March 2025, down from 8.57% in September 2024), not as a chart, so no
// mixed reference periods are plotted together.

// Exports of goods, US$ billion, calendar year. BPS.
export const EXPORTS = [
  { year: 2022, value: 291.9 },
  { year: 2023, value: 258.82 },
  { year: 2024, value: 264.7 },
];

export const TRADE_2024 = {
  exports: 264.7,
  imports: 233.66,
  surplus: 31.04,
  unit: 'US$ billion',
  note: 'Imports are exports minus the published trade surplus (US$ 31.04 billion, 2024).',
};

// Population by island group, mid-2025. BPS figures as published by
// province; the seven groups sum to 284,438,400 — the national total.
export const REGIONS = [
  { name: 'Java', population: 158079100, provinces: 6, share: 55.6 },
  { name: 'Sumatra', population: 62259500, provinces: 10, share: 21.9 },
  { name: 'Sulawesi', population: 21044800, provinces: 6, share: 7.4 },
  { name: 'Kalimantan', population: 17951300, provinces: 5, share: 6.3 },
  { name: 'Nusa Tenggara', population: 15935000, provinces: 3, share: 5.6 },
  { name: 'Papua', population: 5824500, provinces: 6, share: 2.0 },
  { name: 'Maluku Islands', population: 3344200, provinces: 2, share: 1.2 },
];

// All 38 provinces. Population: BPS mid-2025 estimate. Area: km2.
// Density: people per km2 as published. Capital: provincial capital.
export const PROVINCES = [
  { name: 'Aceh', capital: 'Banda Aceh', region: 'Sumatra', population: 5626000, area: 56835.02, density: 99 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', population: 15785800, area: 72437.76, density: 218 },
  { name: 'West Sumatra', capital: 'Padang', region: 'Sumatra', population: 5914300, area: 42107.67, density: 140 },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', population: 6811200, area: 89900.78, density: 76 },
  { name: 'Jambi', capital: 'Jambi', region: 'Sumatra', population: 3768500, area: 49023.04, density: 77 },
  { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatra', population: 8928500, area: 86771.92, density: 103 },
  { name: 'Bengkulu', capital: 'Bengkulu', region: 'Sumatra', population: 2138000, area: 20122.21, density: 106 },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', population: 9522900, area: 33570.76, density: 284 },
  { name: 'Bangka Belitung Islands', capital: 'Pangkal Pinang', region: 'Sumatra', population: 1550800, area: 16690.23, density: 93 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', region: 'Sumatra', population: 2213500, area: 8170.38, density: 268 },
  { name: 'Jakarta', capital: 'Jakarta', region: 'Java', population: 10678000, area: 661.53, density: 16155 },
  { name: 'West Java', capital: 'Bandung', region: 'Java', population: 50759000, area: 37053.33, density: 1370 },
  { name: 'Central Java', capital: 'Semarang', region: 'Java', population: 38233900, area: 34347.43, density: 1113 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', region: 'Java', population: 3781500, area: 3170.36, density: 1193 },
  { name: 'East Java', capital: 'Surabaya', region: 'Java', population: 42089300, area: 48055.88, density: 876 },
  { name: 'Banten', capital: 'Serang', region: 'Java', population: 12537400, area: 9355.88, density: 1341 },
  { name: 'Bali', capital: 'Denpasar', region: 'Nusa Tenggara', population: 4461300, area: 5582.83, density: 798 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', region: 'Nusa Tenggara', population: 5731100, area: 19631.99, density: 291 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', region: 'Nusa Tenggara', population: 5742600, area: 46378.11, density: 124 },
  { name: 'West Kalimantan', capital: 'Pontianak', region: 'Kalimantan', population: 5766000, area: 147018.06, density: 39 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', region: 'Kalimantan', population: 2845000, area: 153430.36, density: 19 },
  { name: 'South Kalimantan', capital: 'Banjarbaru', region: 'Kalimantan', population: 4323300, area: 37125.43, density: 116 },
  { name: 'East Kalimantan', capital: 'Samarinda', region: 'Kalimantan', population: 4267600, area: 126951.76, density: 34 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', region: 'Kalimantan', population: 749400, area: 69900.89, density: 11 },
  { name: 'North Sulawesi', capital: 'Manado', region: 'Sulawesi', population: 2721400, area: 14488.43, density: 188 },
  { name: 'Central Sulawesi', capital: 'Palu', region: 'Sulawesi', population: 3156100, area: 61496.98, density: 51 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', population: 9563100, area: 45323.98, density: 211 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', region: 'Sulawesi', population: 2836700, area: 36139.3, density: 78 },
  { name: 'Gorontalo', capital: 'Gorontalo', region: 'Sulawesi', population: 1242200, area: 12024.98, density: 103 },
  { name: 'West Sulawesi', capital: 'Mamuju', region: 'Sulawesi', population: 1525300, area: 16590.67, density: 92 },
  { name: 'Maluku', capital: 'Ambon', region: 'Maluku Islands', population: 1970600, area: 46133.83, density: 43 },
  { name: 'North Maluku', capital: 'Sofifi', region: 'Maluku Islands', population: 1373800, area: 31465.98, density: 42 },
  { name: 'Papua', capital: 'Jayapura', region: 'Papua', population: 1073600, area: 81383.32, density: 13 },
  { name: 'West Papua', capital: 'Manokwari', region: 'Papua', population: 587600, area: 60308.59, density: 10 },
  { name: 'South Papua', capital: 'Merauke', region: 'Papua', population: 549700, area: 117858.97, density: 5 },
  { name: 'Central Papua', capital: 'Nabire', region: 'Papua', population: 1492300, area: 61079.59, density: 24 },
  { name: 'Highland Papua', capital: 'Jayawijaya', region: 'Papua', population: 1484900, area: 52508.66, density: 29 },
  { name: 'Southwest Papua', capital: 'Sorong', region: 'Papua', population: 636400, area: 39103.06, density: 16 },
];

// Every dataset the site shows, with its publisher and reference period,
// for the Sources page and for the figure notes throughout the site.
export const SOURCES = [
  { dataset: 'Population, mid-year estimate 2025 — 284.44 million', publisher: 'BPS — Statistics Indonesia', period: 'Mid-2025', note: 'BPS population table; provincial figures sum to the national total.' },
  { dataset: 'Provincial population, area and density — all 38 provinces', publisher: 'BPS — Statistics Indonesia', period: 'Mid-2025', note: 'Provincial mid-year estimates and land areas.' },
  { dataset: 'Gross domestic product — Rp 22,139.0 trillion; GDP per capita Rp 78.6 million (US$ 4,960.3)', publisher: 'BPS — Statistics Indonesia', period: '2024', note: 'BPS release “Indonesia’s Economic Growth 2024”, 5 February 2025.' },
  { dataset: 'Real GDP growth 2020–2024 — −2.07, 3.70, 5.31, 5.05, 5.03 percent', publisher: 'BPS — Statistics Indonesia', period: '2020–2024', note: 'Annual BPS growth releases (c-to-c).' },
  { dataset: 'Consumer-price inflation, December y-on-y — 1.68, 1.87, 5.51, 2.61, 1.57 percent', publisher: 'BPS — Statistics Indonesia', period: '2020–2024', note: 'Annual BPS inflation releases; CPI base year 2022 from 2024.' },
  { dataset: 'Open unemployment rate (TPT), August — 7.07 to 4.85 percent', publisher: 'BPS — Statistics Indonesia', period: '2020–2025', note: 'National Labour Force Survey (Sakernas), August rounds.' },
  { dataset: 'Unemployed persons — 7.46 million', publisher: 'BPS — Statistics Indonesia', period: 'August 2025', note: 'Sakernas August 2025.' },
  { dataset: 'Poverty rate — 8.47 percent, 23.85 million people', publisher: 'BPS — Statistics Indonesia', period: 'March 2025', note: 'Down 0.10 points from September 2024 (8.57 percent).' },
  { dataset: 'Exports, imports and trade balance — US$ 264.70bn / US$ 233.66bn / US$ 31.04bn', publisher: 'BPS — Statistics Indonesia', period: '2024', note: 'Annual trade release; imports derived from the published surplus.' },
  { dataset: 'Exports 2022–2024 — US$ 291.90bn, US$ 258.82bn, US$ 264.70bn', publisher: 'BPS — Statistics Indonesia', period: '2022–2024', note: 'Annual BPS trade releases.' },
  { dataset: 'National land area — 1,890,179.8 km²', publisher: 'BPS — Statistics Indonesia', period: '2025', note: 'Sum of provincial land areas.' },
];

// Short news-style notes on the latest releases, for the dashboard.
export const RELEASES = [
  { date: 'Nov 2025', text: 'Open unemployment fell to 4.85% in August 2025, down from 4.91% a year earlier — the lowest August reading in the series.', source: 'BPS, Sakernas' },
  { date: 'Jul 2025', text: 'Poverty eased to 8.47% in March 2025, with 23.85 million people below the poverty line.', source: 'BPS, Poverty release' },
  { date: 'Feb 2025', text: 'The economy grew 5.03% in 2024; nominal GDP reached Rp 22,139 trillion and GDP per capita US$ 4,960.', source: 'BPS, Growth release' },
  { date: 'Jan 2025', text: 'Exports totalled US$ 264.70 billion in 2024, up 2.29% on 2023, with a US$ 31.04 billion trade surplus.', source: 'BPS, Trade release' },
];
