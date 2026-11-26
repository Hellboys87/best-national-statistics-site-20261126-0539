// Indonesia in Figures — data module.
// Every number on the site lives in this one file. Figures are the published
// headline numbers of BPS (Statistics Indonesia, bps.go.id); each entry keeps
// its source label and reference year next to the value so the views can
// print them side by side.

export const SOURCE_BPS = "BPS — Statistics Indonesia";

// Headline figures shown as stat cards on the overview page.
// value is pre-formatted text; the note carries the source and year.
export const HEADLINES = [
  {
    label: "Population",
    value: "281.6 million",
    note: "Mid-year estimate, 2024 · " + SOURCE_BPS,
  },
  {
    label: "GDP (current prices)",
    value: "Rp 22,139 trillion",
    note: "≈ US$1.39 trillion, 2024 · " + SOURCE_BPS,
  },
  {
    label: "Real GDP growth",
    value: "5.03%",
    note: "Year on year, 2024 · " + SOURCE_BPS,
  },
  {
    label: "Inflation (CPI)",
    value: "1.57%",
    note: "December 2024, year on year · " + SOURCE_BPS,
  },
  {
    label: "Unemployment rate",
    value: "4.76%",
    note: "Open unemployment, February 2025 · " + SOURCE_BPS,
  },
  {
    label: "Poverty rate",
    value: "8.57%",
    note: "September 2024 · 24.06 million people · " + SOURCE_BPS,
  },
  {
    label: "Human Development Index",
    value: "74.20",
    note: "2024 · " + SOURCE_BPS,
  },
  {
    label: "Provinces",
    value: "38",
    note: "Since the 2022 Papua subdivision · " + SOURCE_BPS,
  },
];

// Time series used by the charts and by the indicator explorer.
// Each series: a short id, a display title, the unit, the points
// ({label, value}) and a one-line reading of the latest movement.
export const SERIES = {
  population: {
    title: "Population of Indonesia",
    unit: "millions of people",
    source: "Censuses and mid-year estimates · " + SOURCE_BPS,
    points: [
      { label: "2010 census", value: 237.6 },
      { label: "2015 survey", value: 255.2 },
      { label: "2020 census", value: 270.2 },
      { label: "Mid-2022", value: 275.8 },
      { label: "Mid-2023", value: 278.7 },
      { label: "Mid-2024", value: 281.6 },
    ],
    reading:
      "The 2020 census counted 270.2 million people; the mid-2024 estimate " +
      "is 281.6 million, an annual growth rate of about 0.8%.",
  },
  gdpGrowth: {
    title: "Real GDP growth",
    unit: "% year on year",
    source: "National accounts · " + SOURCE_BPS,
    points: [
      { label: "2020", value: -2.07 },
      { label: "2021", value: 3.70 },
      { label: "2022", value: 5.31 },
      { label: "2023", value: 5.05 },
      { label: "2024", value: 5.03 },
    ],
    reading:
      "Growth has held just above 5% for three straight years after the " +
      "2020 pandemic contraction of −2.07%.",
  },
  inflation: {
    title: "Inflation, consumer prices",
    unit: "% year on year, December",
    source: "Consumer price index · " + SOURCE_BPS,
  }
};

SERIES.inflation.points = [
  { label: "Dec 2020", value: 1.68 },
  { label: "Dec 2021", value: 1.87 },
  { label: "Dec 2022", value: 5.51 },
  { label: "Dec 2023", value: 2.61 },
  { label: "Dec 2024", value: 1.57 },
];
SERIES.inflation.reading =
  "Inflation spiked to 5.51% in December 2022 after fuel-price adjustments, " +
  "then eased back inside the target band to 1.57% by December 2024.";

SERIES.unemployment = {
  title: "Open unemployment rate",
  unit: "% of the labour force",
  source: "National Labour Force Survey (Sakernas) · " + SOURCE_BPS,
  points: [
    { label: "Aug 2020", value: 7.07 },
    { label: "Aug 2021", value: 6.49 },
    { label: "Aug 2022", value: 5.86 },
    { label: "Aug 2023", value: 5.32 },
    { label: "Aug 2024", value: 4.91 },
    { label: "Feb 2025", value: 4.76 },
  ],
  reading:
    "Unemployment has fallen every survey round since the 2020 peak, " +
    "reaching 4.76% in February 2025 with a labour force of about 153 million.",
};

SERIES.poverty = {
  title: "Poverty rate",
  unit: "% of population below the poverty line, September",
  source: "National Socio-Economic Survey (Susenas) · " + SOURCE_BPS,
  points: [
    { label: "Sep 2020", value: 10.19 },
    { label: "Sep 2021", value: 9.71 },
    { label: "Sep 2022", value: 9.57 },
    { label: "Sep 2023", value: 9.36 },
    { label: "Sep 2024", value: 8.57 },
  ],
  reading:
    "The poverty rate dropped to 8.57% in September 2024 — 24.06 million " +
    "people — the lowest reading in the series shown.",
};

SERIES.hdi = {
  title: "Human Development Index",
  unit: "index, 0–100 scale",
  source: "HDI release · " + SOURCE_BPS,
  points: [
    { label: "2020", value: 71.94 },
    { label: "2021", value: 72.29 },
    { label: "2022", value: 72.91 },
    { label: "2023", value: 73.55 },
    { label: "2024", value: 74.20 },
  ],
  reading:
    "The HDI reached 74.20 in 2024, keeping Indonesia in the high human " +
    "development category; life expectancy is about 72 years and mean " +
    "schooling about 9.2 years.",
};

// Order in which the indicator explorer offers the series.
export const EXPLORER_ORDER = [
  "gdpGrowth",
  "inflation",
  "unemployment",
  "poverty",
  "hdi",
  "population",
];

// "Latest indicators" table for the overview page: one row per release.
// columns: indicator, latest value, previous value, reference period, source.
export const LATEST = [
  ["Population", "281.6 million", "278.7 million", "Mid-2024", SOURCE_BPS],
  ["GDP, current prices", "Rp 22,139 trillion", "Rp 20,892 trillion", "2024", SOURCE_BPS],
  ["GDP per capita", "Rp 78.6 million", "Rp 75.0 million", "2024", SOURCE_BPS],
  ["Real GDP growth", "5.03%", "5.05%", "2024", SOURCE_BPS],
  ["Inflation (Dec, y/y)", "1.57%", "2.61%", "2024", SOURCE_BPS],
  ["Unemployment", "4.76%", "4.91%", "Feb 2025", SOURCE_BPS],
  ["Labour force", "≈153 million", "≈152 million", "Feb 2025", SOURCE_BPS],
  ["Poverty rate", "8.57%", "9.03%", "Sep 2024", SOURCE_BPS],
  ["Gini ratio", "0.379", "0.388", "Sep 2024", SOURCE_BPS],
  ["HDI", "74.20", "73.55", "2024", SOURCE_BPS],
  ["Exports", "US$264.7 billion", "US$258.8 billion", "2024", SOURCE_BPS],
  ["Imports", "US$233.7 billion", "US$221.9 billion", "2024", SOURCE_BPS],
];

// Province populations, Population Census 2020 (millions of people).
// Papua and West Papua are shown with their 2020 boundaries: both were
// subdivided in 2022, after the census, which is why the list has 34 rows
// while the country now has 38 provinces.
export const PROVINCES = [
  { name: "West Java", pop: 48.27, island: "Java" },
  { name: "East Java", pop: 41.81, island: "Java" },
  { name: "Central Java", pop: 37.89, island: "Java" },
  { name: "North Sumatra", pop: 15.60, island: "Sumatra" },
  { name: "Banten", pop: 12.43, island: "Java" },
  { name: "Jakarta", pop: 10.56, island: "Java" },
  { name: "South Sulawesi", pop: 9.46, island: "Sulawesi" },
  { name: "Lampung", pop: 9.01, island: "Sumatra" },
  { name: "South Sumatra", pop: 8.65, island: "Sumatra" },
  { name: "Riau", pop: 6.49, island: "Sumatra" },
  { name: "West Sumatra", pop: 5.53, island: "Sumatra" },
  { name: "Aceh", pop: 5.41, island: "Sumatra" },
  { name: "West Kalimantan", pop: 5.40, island: "Kalimantan" },
  { name: "East Nusa Tenggara", pop: 5.33, island: "Lesser Sunda" },
  { name: "West Nusa Tenggara", pop: 5.32, island: "Lesser Sunda" },
  { name: "Bali", pop: 4.32, island: "Lesser Sunda" },
  { name: "Papua (2020 boundaries)", pop: 4.30, island: "Papua" },
  { name: "South Kalimantan", pop: 4.07, island: "Kalimantan" },
  { name: "East Kalimantan", pop: 3.77, island: "Kalimantan" },
  { name: "DI Yogyakarta", pop: 3.67, island: "Java" },
  { name: "Jambi", pop: 3.55, island: "Sumatra" },
  { name: "Central Sulawesi", pop: 2.99, island: "Sulawesi" },
  { name: "Central Kalimantan", pop: 2.67, island: "Kalimantan" },
  { name: "North Sulawesi", pop: 2.62, island: "Sulawesi" },
  { name: "Southeast Sulawesi", pop: 2.62, island: "Sulawesi" },
  { name: "Riau Islands", pop: 2.06, island: "Sumatra" },
  { name: "Bengkulu", pop: 2.01, island: "Sumatra" },
  { name: "Maluku", pop: 1.85, island: "Maluku" },
  { name: "Bangka Belitung", pop: 1.46, island: "Sumatra" },
  { name: "West Sulawesi", pop: 1.42, island: "Sulawesi" },
  { name: "North Maluku", pop: 1.28, island: "Maluku" },
  { name: "Gorontalo", pop: 1.17, island: "Sulawesi" },
  { name: "West Papua (2020 boundaries)", pop: 1.13, island: "Papua" },
  { name: "North Kalimantan", pop: 0.70, island: "Kalimantan" },
];

export const PROVINCE_SOURCE =
  "Population Census 2020 · " + SOURCE_BPS + " · millions of people";

// National total for the same census, taken from the population series
// above (the "2020 census" point, 270.2 million) so province shares are
// always percentages of the published national total — not of the sum of
// the individually rounded province figures.
export const CENSUS_2020_TOTAL = SERIES.population.points.find(
  (point) => point.label === "2020 census"
).value;

// A province's share of the national population, in percent.
export function provinceShare(pop) {
  return (pop / CENSUS_2020_TOTAL) * 100;
}

// Short factual notes used on the population and people pages.
export const NOTES = {
  density:
    "With about 1.9 million km² of land, the mid-2024 population works out " +
    "to roughly 148 people per km² — but the spread is wide: about 57% of " +
    "Indonesians live on Java, which holds only about 7% of the land area.",
  age:
    "Indonesia is still a young country: the 2020 census put the median age " +
    "at about 30 years, and roughly one person in four is under 15. The " +
    "working-age share keeps rising, which demographers call the " +
    "demographic dividend window.",
  urban:
    "About 58% of the population lived in urban areas around the 2020 " +
    "census, and the share rises every year as regency towns grow into " +
    "cities. Jakarta's census count of 10.56 million covers the capital " +
    "province only, not its much larger metropolitan area.",
  labour:
    "The labour force was about 153 million people in February 2025. The " +
    "open unemployment rate counts people without work who are looking " +
    "for it; it does not count underemployment, which BPS reports " +
    "separately in the same Sakernas release.",
  wellbeing:
    "The Gini ratio was 0.379 in September 2024, down slightly from 0.388 " +
    "a year earlier. Life expectancy at birth is about 72 years and the " +
    "mean years of schooling about 9.2, the two health and education " +
    "inputs behind the 2024 HDI of 74.20.",
  trade:
    "Exports reached about US$264.7 billion in 2024 against imports of " +
    "about US$233.7 billion, leaving a goods trade surplus of roughly " +
    "US$31 billion. Coal, palm oil and iron and steel products are among " +
    "the largest export earners in the BPS trade release.",
};
