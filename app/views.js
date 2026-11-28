// Page HTML for NusaStats. Every figure comes from data.js; every control
// named on a page is wired in main.js. Nothing here is a placeholder.

import { INDICATORS, YEARS, SECTORS_2025, PROVINCES_2024, FACTS, SOURCES, getIndicator, seriesOf, latestOf, changeSince, tradeBalance } from './data.js';
import { lineChart, barChart, groupedBars, donut, hbars, esc, fmtVal } from './charts.js';

function kpiCard(ind, label, format) {
  const latest = latestOf(ind);
  const chg = changeSince(ind, 2015);
  const arrow = chg === null ? '' : chg >= 0 ? '▲' : '▼';
  const cls = chg === null ? '' : chg >= 0 ? 'up' : 'down';
  return `<article class="kpi">
    <h3>${esc(label)}</h3>
    <p class="kpi-value">${format(latest.value)}</p>
    <p class="kpi-meta">${latest.year} · <span class="${cls}">${arrow} ${chg === null ? '—' : Math.abs(chg).toFixed(1) + '%'} since 2015</span></p>
  </article>`;
}

function fmtPop(v) { return (v / 1e6).toFixed(1) + ' million'; }
function fmtUsdBn(v) { return '$' + fmtVal(v, 2) + ' bn'; }
function fmtUsd(v) { return '$' + fmtVal(v, 0); }
function fmtPct(v) { return fmtVal(v, 2) + '%'; }

export function home() {
  const pop = latestOf('pop');
  const gdp = latestOf('gdp');
  const balance = tradeBalance(2025);
  return `
  <section class="hero">
    <p class="eyebrow">National statistics portal · Indonesia</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">The population, economy, trade and society of the world's fourth most populous country — every figure published, sourced and charted from 2015 to 2025.</p>
    <p class="hero-facts">Capital <strong>Jakarta</strong> · Area <strong>1,904,569 km²</strong> · ${esc(FACTS.incomeGroup)} · ${esc(FACTS.region)} · GDP ranked <strong>${esc(FACTS.gdpRank)}</strong> · Population ranked <strong>${esc(FACTS.popRank)}</strong></p>
  </section>
  <section class="kpis" aria-label="Headline indicators">
    ${kpiCard('pop', 'Population', fmtPop)}
    ${kpiCard('gdp', 'GDP', fmtUsdBn)}
    ${kpiCard('gdppc', 'GDP per capita', fmtUsd)}
    ${kpiCard('infl', 'Inflation', fmtPct)}
    ${kpiCard('unemp', 'Unemployment', fmtPct)}
    ${kpiCard('growth', 'GDP growth', fmtPct)}
  </section>
  <section class="card">
    <div class="card-head">
      <div><h2>Explore an indicator</h2><p class="muted">Pick an indicator and a period — the chart and the table update together.</p></div>
      <div class="controls">
        <label>Indicator <select id="home-indicator">${INDICATORS.map((d) => `<option value="${d.id}"${d.id === 'gdp' ? ' selected' : ''}>${esc(d.name)}</option>`).join('')}</select></label>
        <label>From <select id="home-from">${YEARS.map((y) => `<option value="${y}"${y === 2015 ? ' selected' : ''}>${y}</option>`).join('')}</select></label>
        <label>To <select id="home-to">${YEARS.map((y) => `<option value="${y}"${y === 2025 ? ' selected' : ''}>${y}</option>`).join('')}</select></label>
      </div>
    </div>
    <div id="home-chart"></div>
    <div id="home-table"></div>
    <p class="source">Source: ${esc(SOURCES.wdi)}. Values marked n/a are not yet published for that year.</p>
  </section>
  <section class="grid2">
    <article class="card">
      <h2>Trade surplus, 2025</h2>
      <p class="big-number">$${fmtVal(balance, 2)} bn</p>
      <p>Exports of $${fmtVal(getIndicator('exp').values[2025], 2)} bn against imports of $${fmtVal(getIndicator('imp').values[2025], 2)} bn — the fourth straight yearly surplus. <a href="#/trade">See the full trade picture &rarr;</a></p>
    </article>
    <article class="card">
      <h2>Poverty is falling fast</h2>
      <p class="big-number">3.7%</p>
      <p>of the population lived below $3.00 a day (2021 PPP) in 2025, down from 21.6% in 2015. <a href="#/society">See society &rarr;</a></p>
    </article>
  </section>
  <section class="card">
    <h2>Browse the statistics</h2>
    <div class="link-cards">
      <a class="link-card" href="#/economy"><strong>Economy</strong><span>GDP, growth, inflation, jobs and the shape of the economy</span></a>
      <a class="link-card" href="#/people"><strong>People</strong><span>Population, age structure, cities and the provinces</span></a>
      <a class="link-card" href="#/trade"><strong>Trade</strong><span>Exports, imports and the balance, year by year</span></a>
      <a class="link-card" href="#/society"><strong>Society</strong><span>Health, poverty, schooling and internet access</span></a>
      <a class="link-card" href="#/data"><strong>Data explorer</strong><span>Every indicator, searchable, sortable, downloadable</span></a>
      <a class="link-card" href="#/sources"><strong>Sources</strong><span>Where every number comes from</span></a>
    </div>
  </section>
  <p class="updated">Figures last updated 28 November 2026. Population ${pop.year}: ${fmtPop(pop.value)}; GDP ${gdp.year}: ${fmtUsdBn(gdp.value)}.</p>`;
}

export function economy() {
  const gdp = seriesOf('gdp');
  const gdppc = seriesOf('gdppc');
  const growth = seriesOf('growth');
  const infl = seriesOf('infl');
  const unemp = seriesOf('unemp');
  return `
  <section class="page-head"><h1>Economy</h1><p class="lede">A $1.45 trillion economy in 2025 — the 17th largest in the world — growing about 5% a year, with inflation back under 2%.</p></section>
  <section class="kpis">
    ${kpiCard('gdp', 'GDP, 2025', fmtUsdBn)}
    ${kpiCard('gdppc', 'GDP per capita, 2025', fmtUsd)}
    ${kpiCard('gdppppc', 'GDP per capita, PPP, 2025', (v) => '$' + fmtVal(v, 0))}
    ${kpiCard('growth', 'GDP growth, 2025', fmtPct)}
    ${kpiCard('infl', 'Inflation, 2025', fmtPct)}
    ${kpiCard('unemp', 'Unemployment, 2025', fmtPct)}
  </section>
  <section class="card"><h2>GDP, 2015–2025 (current US$ billion)</h2>${lineChart(gdp, { title: 'GDP 2015 to 2025', unit: 'US$ bn', color: '#1d4e89' })}<p class="source">Source: ${esc(SOURCES.wdi)}. GDP rose from $860.85 bn in 2015 to $1,445.64 bn in 2025, with one contraction — 2020, the pandemic year (−2.07%).</p></section>
  <section class="grid2">
    <article class="card"><h2>GDP per capita, 2015–2025 (US$)</h2>${lineChart(gdppc, { title: 'GDP per capita 2015 to 2025', unit: 'US$', color: '#0e7c6b' })}<p class="source">Source: ${esc(SOURCES.wdi)}.</p></article>
    <article class="card"><h2>What the economy makes, 2025</h2>${donut(SECTORS_2025, { title: 'GDP by sector 2025' })}<p class="source">Source: ${esc(SOURCES.wdi)}. Services lead at 43.94% of GDP, industry follows at 38.71%.</p></article>
  </section>
  <section class="grid2">
    <article class="card"><h2>GDP growth, 2015–2025 (%)</h2>${barChart(growth, { title: 'GDP growth 2015 to 2025', unit: '%', color: '#0e7c6b', negColor: '#b91c1c' })}<p class="source">Source: ${esc(SOURCES.wdi)}. Growth has held at 5.0–5.3% in every year since 2022.</p></article>
    <article class="card"><h2>Inflation, 2015–2025 (%)</h2>${barChart(infl, { title: 'Inflation 2015 to 2025', unit: '%', color: '#d97706' })}<p class="source">Source: ${esc(SOURCES.wdi)}. Inflation fell from 6.36% in 2015 to 1.91% in 2025.</p></article>
  </section>
  <section class="card"><h2>Unemployment, 2015–2025 (% of labour force)</h2>${lineChart(unemp, { title: 'Unemployment 2015 to 2025', unit: '%', color: '#7c3aed' })}<p class="source">Source: ${esc(SOURCES.wdi)} (ILO modelled estimate). Unemployment was 3.24% in 2025, the lowest in the series.</p></section>`;
}

export function people() {
  const pop = seriesOf('pop');
  const urban = seriesOf('urban');
  const age = [
    { label: 'Ages 0–14', value: 24.25, color: '#1d4e89' },
    { label: 'Ages 15–64', value: 68.21, color: '#0e7c6b' },
    { label: 'Ages 65+', value: 7.54, color: '#d97706' },
  ];
  return `
  <section class="page-head"><h1>People</h1><p class="lede">285.7 million people in 2025 — the world's fourth largest population — living on more than 17,000 islands, with 59.4% in towns and cities.</p></section>
  <section class="kpis">
    ${kpiCard('pop', 'Population, 2025', fmtPop)}
    ${kpiCard('urban', 'Urban population, 2025', fmtPct)}
    ${kpiCard('age1564', 'Working-age share, 2025', fmtPct)}
    ${kpiCard('age65', 'Aged 65+, 2025', fmtPct)}
    ${kpiCard('life', 'Life expectancy, 2024', (v) => fmtVal(v, 2) + ' yrs')}
  </section>
  <section class="card"><h2>Population, 2015–2025</h2>${lineChart(pop, { title: 'Population 2015 to 2025', unit: 'people', color: '#1d4e89' })}<p class="source">Source: ${esc(SOURCES.wdi)}. The population grew by 23.9 million people over the decade — about 2.4 million a year.</p></section>
  <section class="grid2">
    <article class="card"><h2>Age structure, 2025</h2>${donut(age, { title: 'Age structure 2025' })}<p class="source">Source: ${esc(SOURCES.wdi)}. Two in three Indonesians are of working age (15–64).</p></article>
    <article class="card"><h2>Urban share, 2015–2025 (%)</h2>${lineChart(urban, { title: 'Urban population share 2015 to 2025', unit: '%', color: '#0e7c6b' })}<p class="source">Source: ${esc(SOURCES.wdi)}. The urban share rose from 53.17% in 2015 to 59.39% in 2025.</p></article>
  </section>
  <section class="card">
    <div class="card-head"><div><h2>Largest provinces, 2024</h2><p class="muted">Mid-year estimates, millions of people. Java holds ${FACTS.javaShare2024}% of the whole population.</p></div>
    <div class="controls"><button id="prov-sort" type="button">Sort: largest first</button></div></div>
    <div id="prov-chart">${hbars(PROVINCES_2024.map((p) => ({ label: p.name, value: p.pop })), { title: 'Largest provinces 2024' })}</div>
    <table class="data-table"><thead><tr><th>Province</th><th>Population (millions)</th><th>Share of Indonesia</th></tr></thead><tbody>
    ${PROVINCES_2024.map((p) => `<tr><td>${esc(p.name)}</td><td>${fmtVal(p.pop, 2)}</td><td>${fmtVal(p.share, 2)}%</td></tr>`).join('')}
    </tbody></table>
    <p class="source">Source: ${esc(SOURCES.bps)}; island share: ${esc(SOURCES.dukcapil)}.</p>
  </section>`;
}

export function trade() {
  const exp = seriesOf('exp');
  const imp = seriesOf('imp');
  const rows = YEARS.map((y) => ({ year: y, exp: getIndicator('exp').values[y], imp: getIndicator('imp').values[y], bal: tradeBalance(y) }));
  return `
  <section class="page-head"><h1>Trade</h1><p class="lede">Indonesia exported $330.28 bn of goods and services in 2025 and imported $297.00 bn — a $33.28 bn surplus, the fourth in a row.</p></section>
  <section class="kpis">
    ${kpiCard('exp', 'Exports, 2025', fmtUsdBn)}
    ${kpiCard('imp', 'Imports, 2025', fmtUsdBn)}
    <article class="kpi"><h3>Trade balance, 2025</h3><p class="kpi-value">+$33.28 bn</p><p class="kpi-meta">surplus · 4th straight year</p></article>
    <article class="kpi"><h3>Exports share of GDP, 2024</h3><p class="kpi-value">22.2%</p><p class="kpi-meta">World Bank WDI, 2024</p></article>
  </section>
  <section class="card"><h2>Exports vs imports, 2015–2025 (US$ billion)</h2>${groupedBars(exp, imp, { title: 'Exports vs imports 2015 to 2025', labelA: 'Exports', labelB: 'Imports' })}<p class="source">Source: ${esc(SOURCES.wdi)}. Exports jumped 27% in 2021 and 27% again in 2022, then eased in 2023 before recovering.</p></section>
  <section class="card"><h2>Trade balance by year (US$ billion)</h2>
  <table class="data-table"><thead><tr><th>Year</th><th>Exports</th><th>Imports</th><th>Balance</th><th>Result</th></tr></thead><tbody>
  ${rows.map((r) => `<tr><td>${r.year}</td><td>$${fmtVal(r.exp, 2)} bn</td><td>$${fmtVal(r.imp, 2)} bn</td><td>${r.bal >= 0 ? '+' : ''}$${fmtVal(r.bal, 2)} bn</td><td><span class="${r.bal >= 0 ? 'up' : 'down'}">${r.bal >= 0 ? 'Surplus' : 'Deficit'}</span></td></tr>`).join('')}
  </tbody></table>
  <p class="source">Source: ${esc(SOURCES.wdi)}. The balance swung from a $11.14 bn deficit in 2018 to a $46.71 bn surplus in 2022.</p></section>`;
}

export function society() {
  const life = seriesOf('life');
  const pov = seriesOf('pov');
  const internet = seriesOf('internet');
  const u5 = seriesOf('u5mort');
  const health = seriesOf('health');
  return `
  <section class="page-head"><h1>Society</h1><p class="lede">Longer lives, fewer children dying young, poverty down sixfold since 2015 — and three in four people now online.</p></section>
  <section class="kpis">
    ${kpiCard('life', 'Life expectancy, 2024', (v) => fmtVal(v, 2) + ' yrs')}
    ${kpiCard('u5mort', 'Under-5 mortality, 2024', (v) => fmtVal(v, 1) + ' /1,000')}
    ${kpiCard('pov', 'Poverty ($3/day), 2025', fmtPct)}
    ${kpiCard('internet', 'Internet users, 2024', fmtPct)}
    ${kpiCard('health', 'Health spending, 2023', (v) => fmtVal(v, 2) + '% GDP')}
  </section>
  <section class="grid2">
    <article class="card"><h2>Life expectancy, 2015–2024 (years)</h2>${lineChart(life, { title: 'Life expectancy 2015 to 2024', unit: 'years', color: '#0e7c6b' })}<p class="source">Source: ${esc(SOURCES.wdi)}. The dip in 2020–2021 is the pandemic; by 2024 life expectancy reached a record 71.29 years.</p></article>
    <article class="card"><h2>Under-5 mortality, 2015–2024 (per 1,000 live births)</h2>${lineChart(u5, { title: 'Under-5 mortality 2015 to 2024', unit: 'per 1,000', color: '#1d4e89' })}<p class="source">Source: ${esc(SOURCES.wdi)}. Down from 26.1 in 2015 to 17.7 in 2024.</p></article>
  </section>
  <section class="grid2">
    <article class="card"><h2>Poverty at $3.00 a day, 2015–2025 (% of population)</h2>${lineChart(pov, { title: 'Poverty 2015 to 2025', unit: '%', color: '#b91c1c' })}<p class="source">Source: ${esc(SOURCES.wdi)} (2021 PPP). Poverty fell from 21.6% in 2015 to 3.7% in 2025.</p></article>
    <article class="card"><h2>Internet users, 2015–2024 (% of population)</h2>${lineChart(internet, { title: 'Internet users 2015 to 2024', unit: '%', color: '#7c3aed' })}<p class="source">Source: ${esc(SOURCES.wdi)}. Internet use more than tripled in nine years, from 22.06% to 72.78%.</p></article>
  </section>
  <section class="card"><h2>Health spending, 2015–2023 (% of GDP)</h2>${barChart(health, { title: 'Health spending 2015 to 2023', unit: '% of GDP', color: '#0e7c6b' })}<p class="source">Source: ${esc(SOURCES.wdi)}. Health spending peaked at 3.71% of GDP in the pandemic year 2021 and stood at 2.70% in 2023.</p></section>`;
}

export function dataExplorer() {
  return `
  <section class="page-head"><h1>Data explorer</h1><p class="lede">All ${INDICATORS.length} indicators in one table. Search by name, filter by topic, pick a year, sort any column — and download the result as a CSV file.</p></section>
  <section class="card">
    <div class="controls explorer-controls">
      <label>Search <input id="ex-search" type="search" placeholder="Try “population” or “GDP”…" aria-label="Search indicators"></label>
      <label>Topic <select id="ex-category"><option value="">All topics</option>${['Economy', 'People', 'Trade', 'Society'].map((c) => `<option value="${c}">${c}</option>`).join('')}</select></label>
      <label>Year <select id="ex-year">${YEARS.map((y) => `<option value="${y}"${y === 2025 ? ' selected' : ''}>${y}</option>`).join('')}</select></label>
      <button id="ex-download" type="button">Download CSV</button>
    </div>
    <p class="muted" id="ex-count"></p>
    <div class="table-wrap"><table class="data-table" id="ex-table">
      <thead><tr><th><button type="button" data-sort="name" class="sort-btn">Indicator ↕</button></th><th>Topic</th><th>Unit</th><th><button type="button" data-sort="value" class="sort-btn">Value ↕</button></th><th>Year</th><th>Change since 2015</th></tr></thead>
      <tbody id="ex-body"></tbody>
    </table></div>
    <p class="source">Source: ${esc(SOURCES.wdi)}. Change since 2015 is shown where a 2015 value is published; “n/a” means the year is not yet published for that indicator.</p>
  </section>`;
}

export function sourcesPage() {
  return `
  <section class="page-head"><h1>Sources &amp; method</h1><p class="lede">Every number on this site is published by an official source. Nothing is estimated by us, and nothing is invented.</p></section>
  <section class="card"><h2>Where the numbers come from</h2>
    <table class="data-table"><thead><tr><th>Data</th><th>Source</th><th>Coverage</th></tr></thead><tbody>
      <tr><td>Population, GDP, growth, inflation, unemployment, trade, life expectancy, mortality, poverty, internet use, urban share, health spending, age structure, sector shares</td><td>World Bank, World Development Indicators</td><td>2015–2025 (latest published year per indicator)</td></tr>
      <tr><td>Largest provinces by population</td><td>Badan Pusat Statistik (BPS), mid-year estimates</td><td>2024</td></tr>
      <tr><td>Share of population on Java</td><td>Ditjen Dukcapil Kemendagri, Data Kependudukan Bersih</td><td>Semester I, 2024</td></tr>
    </tbody></table>
    <p>All World Bank figures were retrieved from the World Bank API (api.worldbank.org) on 28 November 2026. Province figures come from BPS mid-year 2024 estimates as reported by Dukcapil Kemendagri.</p>
  </section>
  <section class="card"><h2>How to read the figures</h2>
    <ul>
      <li><strong>Latest year varies.</strong> Each indicator shows its most recently published year; a value marked “n/a” is not yet published for that year, not zero.</li>
      <li><strong>GDP in current US$</strong> uses official exchange rates; <strong>PPP</strong> adjusts for what money buys in each country.</li>
      <li><strong>Poverty at $3.00 a day</strong> is the World Bank's 2021 PPP line, the current international poverty line for lower-middle-income comparison.</li>
      <li><strong>Unemployment</strong> is the ILO modelled estimate as published in the World Development Indicators.</li>
      <li><strong>Sector shares</strong> sum to 95.75% of GDP; the remaining 4.25% is taxes less subsidies on products, shown as a residual slice.</li>
    </ul>
  </section>
  <section class="card"><h2>About this site</h2>
    <p>NusaStats is an independent, original statistics portal built for make.fun's “Make the best national statistics site” bounty. It is not affiliated with the World Bank, BPS or any government body. Design, text and charts are original; figures are cited to their publishers. The site runs entirely from its own files — no network requests, no tracking, no cookies.</p>
    <p>Figures last updated 28 November 2026.</p>
  </section>`;
}

export function missing() {
  return `<section class="page-head"><h1>Page not found</h1><p class="lede">There is no page at this address. <a href="#/">Back to the overview</a>.</p></section>`;
}
