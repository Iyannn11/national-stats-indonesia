// Indonesia in Numbers — every figure is a real published statistic.
// Each entry carries its source and year. Figures were verified in-session
// from the World Bank (World Development Indicators) and Statistics
// Indonesia (BPS) publications. Nothing here is invented.

export const COUNTRY = {
  name: 'Indonesia',
  tagline: 'The world’s fourth most populous country, Southeast Asia’s largest economy.',
  capital: 'Jakarta',
  currency: 'Indonesian rupiah (IDR)',
  updated: 'November 2026',
};

// NOTE on the two 2024 population totals: BPS mid-year estimates put the
// population at 281.64 million, while the World Bank WDI figure is
// 283.49 million. They measure different things (BPS projection vs WDI
// estimate); each figure on the site is labelled with its own source.

// Headline indicators shown on the home page.
export const HEADLINE = [
  { label: 'Population', value: '283.5m', sub: '4th largest in the world', source: 'World Bank', year: 2024 },
  { label: 'GDP', value: '$1.40tn', sub: '16th largest economy', source: 'World Bank', year: 2024 },
  { label: 'GDP growth', value: '5.03%', sub: 'year on year', source: 'BPS', year: 2024 },
  { label: 'GDP per capita', value: '$4,925', sub: 'Rp 78.62 million', source: 'World Bank / BPS', year: 2024 },
  { label: 'Unemployment', value: '4.91%', sub: 'August survey', source: 'BPS', year: 2024 },
  { label: 'Poverty rate', value: '8.57%', sub: '24.06 million people', source: 'BPS', year: 2024 },
];

// Population, millions — BPS mid-year estimates (BPS, 2020–2024).
export const POP_SERIES = [
  { year: 2020, value: 269.87 },
  { year: 2021, value: 272.76 },
  { year: 2022, value: 275.69 },
  { year: 2023, value: 278.65 },
  { year: 2024, value: 281.64 },
];

// Age structure, % of population — World Bank, 2024.
export const AGE = [
  { group: '0–14 years', value: 24.6 },
  { group: '15–64 years', value: 68.1 },
  { group: '65+ years', value: 7.3 },
];

export const DEMOGRAPHICS = [
  { label: 'Population growth', value: '0.81%', sub: 'annual', source: 'World Bank', year: 2024 },
  { label: 'Urban population', value: '58.8%', sub: 'of the total', source: 'World Bank', year: 2024 },
  { label: 'Fertility rate', value: '2.1', sub: 'births per woman', source: 'World Bank', year: 2024 },
  { label: 'Population density', value: '149', sub: 'people per km²', source: 'World Bank', year: 2023 },
  { label: 'Internet users', value: '72.8%', sub: 'of the population', source: 'World Bank', year: 2024 },
  { label: 'Access to electricity', value: '99.9%', sub: 'of the population', source: 'World Bank', year: 2024 },
];

// GDP at current prices, trillion IDR — BPS, 2020–2024.
export const GDP_IDR = [
  { year: 2020, value: 15443.4 },
  { year: 2021, value: 16976.8 },
  { year: 2022, value: 19588.5 },
  { year: 2023, value: 20892.3 },
  { year: 2024, value: 22139.0 },
];

// Real GDP growth, % year on year — BPS, 2020–2024.
export const GROWTH = [
  { year: 2020, value: -2.07 },
  { year: 2021, value: 3.69 },
  { year: 2022, value: 5.31 },
  { year: 2023, value: 5.05 },
  { year: 2024, value: 5.03 },
];

// CPI inflation, annual average % — BPS, 2021–2024.
export const INFLATION = [
  { year: 2021, value: 1.87 },
  { year: 2022, value: 5.51 },
  { year: 2023, value: 2.61 },
  { year: 2024, value: 1.57 },
];

export const ECONOMY_FACTS = [
  { label: 'GDP (PPP)', value: '$4.66tn', sub: 'current international $', source: 'World Bank', year: 2024 },
  { label: 'GDP per capita (PPP)', value: '$16,515', sub: 'current international $', source: 'World Bank', year: 2024 },
  { label: 'Exports', value: '22.2%', sub: 'of GDP', source: 'World Bank', year: 2024 },
  { label: 'Imports', value: '20.4%', sub: 'of GDP', source: 'World Bank', year: 2024 },
  { label: 'GDP per capita', value: 'Rp 78.62m', sub: 'US$4,960', source: 'BPS', year: 2024 },
];

// Poverty rate, % of population, September — BPS, 2020–2024.
export const POVERTY = [
  { year: 2020, value: 10.19 },
  { year: 2021, value: 9.71 },
  { year: 2022, value: 9.57 },
  { year: 2023, value: 9.36 },
  { year: 2024, value: 8.57 },
];

// Open unemployment rate, % of labour force, August — BPS, 2020–2024.
export const UNEMP = [
  { year: 2020, value: 7.07 },
  { year: 2021, value: 6.49 },
  { year: 2022, value: 5.86 },
  { year: 2023, value: 5.32 },
  { year: 2024, value: 4.91 },
];

export const WORK_FACTS = [
  { label: 'Labour-force participation', value: '68%', sub: 'of people aged 15+', source: 'World Bank', year: 2025 },
  { label: 'People in poverty', value: '24.06m', sub: 'September 2024', source: 'BPS', year: 2024 },
  { label: 'Youth unemployment', value: '13.1%', sub: 'ages 15–24', source: 'World Bank', year: 2024 },
  { label: 'Gini index', value: '34.9', sub: 'income inequality, 0–100', source: 'World Bank', year: 2024 },
];

// Education & health — World Bank, years as listed.
export const EDU_HEALTH = [
  { label: 'Life expectancy', value: '71.3 yrs', sub: 'at birth', source: 'World Bank', year: 2024 },
  { label: 'Infant mortality', value: '15.2', sub: 'per 1,000 live births', source: 'World Bank', year: 2024 },
  { label: 'Under-5 mortality', value: '17.7', sub: 'per 1,000 live births', source: 'World Bank', year: 2024 },
  { label: 'Maternal mortality', value: '140', sub: 'per 100,000 live births', source: 'World Bank', year: 2023 },
  { label: 'Adult literacy', value: '96%', sub: 'ages 15+', source: 'World Bank', year: 2020 },
  { label: 'Primary completion', value: '98.1%', sub: 'of children', source: 'World Bank', year: 2023 },
  { label: 'Tertiary enrolment', value: '44.9%', sub: 'gross', source: 'World Bank', year: 2023 },
  { label: 'Mean years of schooling', value: '8.7 yrs', sub: 'adults 25+', source: 'World Bank', year: 2023 },
  { label: 'Expected schooling', value: '13.3 yrs', sub: 'children', source: 'World Bank', year: 2023 },
  { label: 'Health spending', value: '2.7%', sub: 'of GDP', source: 'World Bank', year: 2023 },
  { label: 'Education spending', value: '1.28%', sub: 'of GDP', source: 'World Bank', year: 2023 },
  { label: 'Basic drinking water', value: '89.0%', sub: 'of the population', source: 'World Bank', year: 2024 },
];

// Provinces by population, millions — BPS mid-2024 estimates.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', island: 'Java', pop: 50.35 },
  { name: 'East Java', capital: 'Surabaya', island: 'Java', pop: 41.81 },
  { name: 'Central Java', capital: 'Semarang', island: 'Java', pop: 37.89 },
  { name: 'North Sumatra', capital: 'Medan', island: 'Sumatra', pop: 15.59 },
  { name: 'Banten', capital: 'Serang', island: 'Java', pop: 12.43 },
  { name: 'Jakarta', capital: 'Jakarta', island: 'Java', pop: 10.68 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', island: 'Java', pop: 3.78 },
];

// Java's six provinces hold 156.93m people — 55.4% of the World Bank
// 2024 national total of 283.49m (computed from the BPS figures above).
export const JAVA_SHARE = { people: 156.93, share: 55.4, source: 'BPS / World Bank', year: 2024 };

// Year-by-year table for the compare tool (BPS, 2021–2024).
export const YEAR_TABLE = {
  2021: { population: 272.76, gdpIdr: 16976.8, growth: 3.69, inflation: 1.87, poverty: 9.71, unemployment: 6.49 },
  2022: { population: 275.69, gdpIdr: 19588.5, growth: 5.31, inflation: 5.51, poverty: 9.57, unemployment: 5.86 },
  2023: { population: 278.65, gdpIdr: 20892.3, growth: 5.05, inflation: 2.61, poverty: 9.36, unemployment: 5.32 },
  2024: { population: 281.64, gdpIdr: 22139.0, growth: 5.03, inflation: 1.57, poverty: 8.57, unemployment: 4.91 },
};

export const SOURCES = [
  'Statistics Indonesia (BPS) — Statistical Yearbook & releases, 2020–2024',
  'World Bank — World Development Indicators, accessed November 2026',
  'Population by province: BPS mid-2024 estimates',
];
