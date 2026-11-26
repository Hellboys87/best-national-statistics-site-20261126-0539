// Indonesia in Figures — view renderers.
// One function per hash route. Each returns the HTML for its section as a
// string; main.js drops it into the root element and then wires any
// controls the section contains.

import {
  CENSUS_2020_TOTAL,
  HEADLINES,
  LATEST,
  NOTES,
  PROVINCES,
  PROVINCE_SOURCE,
  SERIES,
  SOURCE_BPS,
  provinceShare,
} from "./data.js";
import { barChart, chartFor, lineChart } from "./charts.js";

function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function sectionHead(kicker, title, intro) {
  return (
    `<p class="kicker">${esc(kicker)}</p><h2>${esc(title)}</h2>` +
    (intro ? `<p class="intro">${esc(intro)}</p>` : "")
  );
}

function figureBlock(series, chartHtml) {
  return (
    `<figure class="panel"><figcaption><strong>${esc(series.title)}</strong>` +
    `<span class="unit">${esc(series.unit)}</span></figcaption>${chartHtml}` +
    `<p class="reading">${esc(series.reading)}</p>` +
    `<p class="source">Source: ${esc(series.source)}</p></figure>`
  );
}

function statCards() {
  return (
    `<div class="cards">` +
    HEADLINES.map(
      (h) =>
        `<article class="card"><p class="card-label">${esc(h.label)}</p>` +
        `<p class="card-value">${esc(h.value)}</p>` +
        `<p class="card-note">${esc(h.note)}</p></article>`
    ).join("") +
    `</div>`
  );
}

function latestTable() {
  const rows = LATEST.map(
    (r) =>
      `<tr><th scope="row">${esc(r[0])}</th><td class="num strong">${esc(r[1])}</td>` +
      `<td class="num">${esc(r[2])}</td><td>${esc(r[3])}</td><td class="src">${esc(r[4])}</td></tr>`
  ).join("");
  return (
    `<div class="table-wrap"><table class="data"><thead><tr>` +
    `<th scope="col">Indicator</th><th scope="col">Latest</th>` +
    `<th scope="col">Previous</th><th scope="col">Period</th>` +
    `<th scope="col">Source</th></tr></thead><tbody>${rows}</tbody></table></div>`
  );
}

export function viewOverview() {
  return (
    sectionHead(
      "Overview",
      "Indonesia at a glance",
      "The headline numbers of the world's fourth most populous country, " +
        "as published by BPS — Statistics Indonesia. Every figure carries " +
        "its source and reference year."
    ) +
    statCards() +
    `<div class="grid-2">` +
    figureBlock(SERIES.gdpGrowth, barChart(SERIES.gdpGrowth)) +
    figureBlock(SERIES.inflation, barChart(SERIES.inflation)) +
    `</div>` +
    `<h3>Latest indicators</h3>` +
    latestTable() +
    `<p class="source">All rows: ${esc(SOURCE_BPS)} releases, as published.</p>`
  );
}

export function viewPopulation() {
  return (
    sectionHead(
      "Population",
      "281.6 million people, and counting slowly",
      "Indonesia counts its people in a full census every ten years and " +
        "updates the total with mid-year estimates in between."
    ) +
    figureBlock(SERIES.population, lineChart(SERIES.population, 0)) +
    `<div class="grid-2">` +
    `<article class="panel note"><h3>Density</h3><p>${esc(NOTES.density)}</p>` +
    `<p class="source">Land area and population: ${esc(SOURCE_BPS)}, 2024.</p></article>` +
    `<article class="panel note"><h3>Age structure</h3><p>${esc(NOTES.age)}</p>` +
    `<p class="source">Population Census 2020 · ${esc(SOURCE_BPS)}.</p></article>` +
    `</div>` +
    `<article class="panel note"><h3>Cities and urbanisation</h3><p>${esc(NOTES.urban)}</p>` +
    `<p class="source">Population Census 2020 · ${esc(SOURCE_BPS)}.</p></article>` +
    `<article class="panel note"><h3>The largest province</h3>` +
    `<p>West Java is the most populous province with 48.3 million people in ` +
    `the 2020 census, ahead of East Java (41.8 million) and Central Java ` +
    `(37.9 million). The smallest, North Kalimantan, counted about 0.7 ` +
    `million. The full ranking is on the Regions page.</p>` +
    `<p class="source">Population Census 2020 · ${esc(SOURCE_BPS)}.</p></article>`
  );
}

export function viewEconomy() {
  return (
    sectionHead(
      "Economy",
      "A US$1.39 trillion economy growing at 5%",
      "National accounts, prices and trade from the BPS releases of " +
        "early 2025, covering the full year 2024."
    ) +
    `<div class="cards small">` +
    [
      ["GDP, current prices", "Rp 22,139 trillion", "2024 · ≈ US$1.39 trillion"],
      ["GDP per capita", "Rp 78.6 million", "2024 · ≈ US$4,919"],
      ["Real growth", "5.03%", "2024 · after 5.05% in 2023"],
      ["Trade surplus, goods", "≈ US$31.0 billion", "2024 · exports minus imports"],
    ]
      .map(
        (c) =>
          `<article class="card"><p class="card-label">${esc(c[0])}</p>` +
          `<p class="card-value">${esc(c[1])}</p>` +
          `<p class="card-note">${esc(c[2])} · ${esc(SOURCE_BPS)}</p></article>`
      )
      .join("") +
    `</div>` +
    figureBlock(SERIES.gdpGrowth, barChart(SERIES.gdpGrowth)) +
    figureBlock(SERIES.inflation, barChart(SERIES.inflation)) +
    `<article class="panel note"><h3>Foreign trade</h3><p>${esc(NOTES.trade)}</p>` +
    `<p class="source">Foreign trade statistics, 2024 · ${esc(SOURCE_BPS)}.</p></article>`
  );
}

export function viewPeople() {
  return (
    sectionHead(
      "People & wellbeing",
      "Work, poverty and human development",
      "The social side of the statistics: whether people have jobs, how " +
        "many live below the poverty line, and how health and schooling " +
        "are progressing."
    ) +
    `<div class="grid-2">` +
    figureBlock(SERIES.unemployment, barChart(SERIES.unemployment)) +
    figureBlock(SERIES.poverty, barChart(SERIES.poverty)) +
    `</div>` +
    figureBlock(SERIES.hdi, lineChart(SERIES.hdi)) +
    `<div class="grid-2">` +
    `<article class="panel note"><h3>Reading the labour numbers</h3><p>${esc(NOTES.labour)}</p>` +
    `<p class="source">Sakernas, February 2025 · ${esc(SOURCE_BPS)}.</p></article>` +
    `<article class="panel note"><h3>Inequality, health, schooling</h3><p>${esc(NOTES.wellbeing)}</p>` +
    `<p class="source">Susenas September 2024 · HDI 2024 · ${esc(SOURCE_BPS)}.</p></article>` +
    `</div>`
  );
}

// Province table rows, shared by the regions view and by main.js when it
// re-renders after a search or sort change.
export function provinceRows(list) {
  return list
    .map((p, i) => {
      const share = provinceShare(p.pop).toFixed(1);
      return (
        `<tr><td class="num">${i + 1}</td><th scope="row">${esc(p.name)}</th>` +
        `<td class="num strong">${p.pop.toFixed(2)}</td>` +
        `<td class="num">${share}%</td><td>${esc(p.island)}</td></tr>`
      );
    })
    .join("");
}

export function viewRegions() {
  return (
    sectionHead(
      "Regions",
      "Provinces by population, Census 2020",
      "All 34 provinces as they stood at the 2020 census. Papua and West " +
        "Papua keep their 2020 boundaries below; both were split in 2022, " +
        "taking the country to the 38 provinces it has today."
    ) +
    `<div class="controls panel">` +
    `<label>Search provinces <input id="prov-search" type="search" ` +
    `placeholder="e.g. Java, Sumatra, Bali…" autocomplete="off"></label>` +
    `<label>Sort by <select id="prov-sort">` +
    `<option value="pop-desc">Population, largest first</option>` +
    `<option value="pop-asc">Population, smallest first</option>` +
    `<option value="name-asc">Name, A to Z</option>` +
    `<option value="name-desc">Name, Z to A</option>` +
    `</select></label>` +
    `<p class="count" id="prov-count" role="status"></p>` +
    `</div>` +
    `<div class="table-wrap"><table class="data"><thead><tr>` +
    `<th scope="col">#</th><th scope="col">Province</th>` +
    `<th scope="col">Population (millions)</th><th scope="col">Share of total</th>` +
    `<th scope="col">Island group</th></tr></thead>` +
    `<tbody id="prov-body"></tbody></table></div>` +
    `<p class="source">Source: ${esc(PROVINCE_SOURCE)}. The Share column ` +
    `gives each province's percentage of the Census 2020 national total ` +
    `of ${CENSUS_2020_TOTAL.toFixed(1)} million, to one decimal place.</p>`
  );
}

export function viewExplorer() {
  return (
    sectionHead(
      "Indicator explorer",
      "Pick an indicator, see its story",
      "Choose any headline series to redraw the chart and the table " +
        "underneath it. All series come from BPS releases."
    ) +
    `<div class="controls panel">` +
    `<label>Indicator <select id="explorer-select"></select></label>` +
    `</div>` +
    `<div id="explorer-body"></div>`
  );
}

// Body of the explorer for one series: chart panel plus a value table.
export function explorerBody(id) {
  const series = SERIES[id];
  const rows = series.points
    .map(
      (p) =>
        `<tr><th scope="row">${esc(p.label)}</th>` +
        `<td class="num strong">${p.value}</td><td>${esc(series.unit)}</td></tr>`
    )
    .join("");
  return (
    figureBlock(series, chartFor(id, series)) +
    `<div class="table-wrap"><table class="data"><thead><tr>` +
    `<th scope="col">Period</th><th scope="col">Value</th>` +
    `<th scope="col">Unit</th></tr></thead><tbody>${rows}</tbody></table></div>` +
    `<p class="source">Source: ${esc(series.source)}.</p>`
  );
}

export function viewAbout() {
  return (
    sectionHead(
      "About & sources",
      "Where these numbers come from",
      "This site is a reading edition of Indonesia's official statistics. " +
        "It republishes headline figures only, exactly as released."
    ) +
    `<article class="panel note"><h3>The source: BPS</h3>` +
    `<p>BPS — Statistics Indonesia (Badan Pusat Statistik) is the national ` +
    `statistical office. It runs the decennial population census, the ` +
    `labour force survey (Sakernas), the socio-economic survey (Susenas), ` +
    `the consumer price survey behind the inflation rate, and the national ` +
    `accounts behind GDP. Releases are published on bps.go.id, usually in ` +
    `Indonesian with English summaries.</p></article>` +
    `<article class="panel note"><h3>Census versus mid-year estimates</h3>` +
    `<p>The 2020 census is a full count: enumerators recorded every ` +
    `resident, giving 270.2 million people. Between censuses BPS projects ` +
    `the total forward with births, deaths and migration, which is why ` +
    `the mid-2024 figure of 281.6 million is labelled an estimate. Growth ` +
    `of about 0.8% a year is the average pace between the two.</p></article>` +
    `<article class="panel note"><h3>Figures as published</h3>` +
    `<p>Values are reproduced as published, including BPS's own rounding: ` +
    `province populations are given to two decimals of a million, rates to ` +
    `two decimals of a percent. Dollar conversions of GDP use the average ` +
    `2024 exchange rate implied by the BPS release (GDP per capita of ` +
    `Rp 78.6 million ≈ US$4,919). Nothing on this page is a forecast.</p></article>` +
    `<article class="panel note"><h3>A note on province boundaries</h3>` +
    `<p>In 2022 the old Papua province was divided into Papua, Highland ` +
    `Papua, Central Papua and South Papua, and West Papua gained a new ` +
    `neighbour, Southwest Papua — 38 provinces in total. Because the last ` +
    `census predates the split, the Regions table keeps the 34-province ` +
    `map of 2020 and says so on the affected rows.</p></article>`
  );
}

export function viewNotFound() {
  return (
    sectionHead(
      "Not found",
      "That page is not in the tables",
      "Use the navigation above — Overview, Population, Economy, People, " +
        "Regions, Explorer and About are the sections that exist."
    )
  );
}
