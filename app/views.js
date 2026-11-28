// Angka Indonesia — one render function per page. Every page is plain
// HTML built from data.js, so the site works with JavaScript on and the
// content is never fetched from anywhere.

import {
  HEADLINES,
  GDP_GROWTH,
  INFLATION,
  UNEMPLOYMENT,
  EXPORTS,
  TRADE_2024,
  REGIONS,
  PROVINCES,
  SOURCES,
  RELEASES,
} from './data.js';
import { drawBars, drawLine, drawHbars } from './charts.js';

export function fmtMillions(n) {
  return `${(n / 1000000).toFixed(2).replace('.', ',')} million`;
}

function fmtInt(n) {
  return n.toLocaleString('en-US').replace(/,/g, '.');
}

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function sourceLine(text) {
  return `<p class="source-note">Source: ${esc(text)}</p>`;
}

function headlineCard(h) {
  return `<a class="card" href="${h.href}">
    <div class="label">${esc(h.label)}</div>
    <div class="value">${esc(h.value)}</div>
    <div class="detail">${esc(h.detail)}</div>
    <div class="source">${esc(h.source)}</div>
    <div class="go">See the data &rarr;</div>
  </a>`;
}

export function dashboard() {
  const topProvinces = [...PROVINCES].sort((a, b) => b.population - a.population).slice(0, 5);
  const rows = topProvinces
    .map(
      (p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td>
        <td class="num">${fmtMillions(p.population)}</td>
        <td class="num">${fmtInt(p.density)} /km&sup2;</td></tr>`,
    )
    .join('');
  return `
  <section class="hero">
    <p class="kicker" style="color:#7fd1c8">Indonesia &middot; 38 provinces &middot; 7 island groups</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">Population, economy, prices, jobs and trade — <strong>real figures from
    BPS — Statistics Indonesia</strong>, each with its source and reference period.
    No estimates, no placeholders.</p>
  </section>

  <section aria-label="Headline indicators">
    <div class="cards">${HEADLINES.map(headlineCard).join('')}</div>
    <p class="source-note">Headline figures: BPS — Statistics Indonesia. Population mid-2025;
    GDP, growth and GDP per capita 2024; inflation December 2024; unemployment August 2025;
    poverty March 2025; exports full year 2024.</p>
  </section>

  <div class="grid-2" style="margin-top:22px">
    <section class="panel">
      <h2>Economic growth, 2020–2024</h2>
      <div class="chart-wrap"><canvas class="chart" id="chart-growth" aria-label="Bar chart of real GDP growth 2020 to 2024"></canvas></div>
      <p class="chart-caption">Real GDP growth, percent per year. The 2020 contraction (−2.07%)
      was the pandemic year; growth has held above 5% since 2022.</p>
      ${sourceLine('BPS — Statistics Indonesia, annual growth releases.')}
    </section>
    <section class="panel">
      <h2>Inflation, 2020–2024</h2>
      <div class="chart-wrap"><canvas class="chart" id="chart-inflation" aria-label="Line chart of year-on-year inflation in December 2020 to 2024"></canvas></div>
      <p class="chart-caption">Consumer-price inflation, year on year in December. The 2022 spike
      (5.51%) followed the fuel-price adjustment; by December 2024 it was back to 1.57%.</p>
      ${sourceLine('BPS — Statistics Indonesia, annual inflation releases.')}
    </section>
  </div>

  <section class="panel">
    <h2>Where Indonesians live</h2>
    <div class="chart-wrap"><canvas class="chart" id="chart-regions" aria-label="Horizontal bar chart of population by island group"></canvas></div>
    <p class="chart-caption">Population by island group, mid-2025. Java holds 158.08 million
    people — 55.6% of the country — on 6.6% of its land.</p>
    ${sourceLine('BPS — Statistics Indonesia, provincial mid-2025 estimates.')}
  </section>

  <div class="grid-2" style="margin-top:22px">
    <section class="panel">
      <h2>Largest provinces</h2>
      <table class="data">
        <thead><tr><th>Province</th><th>Capital</th><th class="num">Population</th><th class="num">Density</th></tr></thead>
        <tbody>${rows}</tbody>
      </table>
      <p class="chart-caption"><a href="#/provinces">Explore all 38 provinces &rarr;</a></p>
      ${sourceLine('BPS — Statistics Indonesia, mid-2025.')}
    </section>
    <section class="panel">
      <h2>Latest releases</h2>
      <ul class="releases">
        ${RELEASES.map(
          (r) => `<li><div class="date">${esc(r.date)}</div><p>${esc(r.text)}</p><div class="src">${esc(r.source)}</div></li>`,
        ).join('')}
      </ul>
    </section>
  </div>`;
}

export function populationPage() {
  const rows = REGIONS.map(
    (r) => `<tr><td>${esc(r.name)}</td><td class="num">${r.provinces}</td>
      <td class="num">${fmtMillions(r.population)}</td><td class="num">${r.share.toFixed(1).replace('.', ',')}%</td></tr>`,
  ).join('');
  return `
  <p class="kicker">Population</p>
  <h1>284.44 million people</h1>
  <p class="lede">Indonesia is the world's fourth most populous country. The mid-2025 estimate
  from BPS — Statistics Indonesia puts the population at <strong>284.44 million</strong>, spread
  across 38 provinces and seven island groups — from 50.76 million in West Java to 0.55 million
  in South Papua.</p>

  <div class="facts">
    <div class="fact"><div class="big">284.44 million</div><p>Total population, mid-2025 estimate (BPS).</p></div>
    <div class="fact"><div class="big">150 per km&sup2;</div><p>Average density on 1,890,179.8 km&sup2; of land (BPS).</p></div>
    <div class="fact amber"><div class="big">55.6%</div><p>Share of the population living on Java — 158.08 million people.</p></div>
  </div>

  <section class="panel">
    <h2>Population by island group</h2>
    <div class="chart-wrap"><canvas class="chart" id="chart-regions-pop" aria-label="Horizontal bar chart of population by island group"></canvas></div>
    ${sourceLine('BPS — Statistics Indonesia, provincial mid-2025 estimates.')}
  </section>

  <section class="panel">
    <h2>The seven island groups</h2>
    <table class="data">
      <thead><tr><th>Island group</th><th class="num">Provinces</th><th class="num">Population</th><th class="num">Share</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${sourceLine('BPS — Statistics Indonesia, mid-2025. Shares are of the national total of 284.44 million.')}
  </section>

  <section class="panel">
    <h2>How the count is made</h2>
    <p>BPS publishes a mid-year population estimate for every province, built from the
    2020 Population Census, the intercensal survey (SUPAS) and civil-registration records.
    The 38 provincial figures on this site add up to the national total — 284,438,400 —
    which is the check we run before publishing any update.</p>
    ${sourceLine('BPS — Statistics Indonesia, Population Census 2020 and mid-year estimates.')}
  </section>`;
}

export function economyPage() {
  return `
  <p class="kicker">Economy</p>
  <h1>An economy of Rp 22,139 trillion</h1>
  <p class="lede">Indonesia's nominal GDP reached <strong>Rp 22,139.0 trillion in 2024</strong>,
  growing 5.03% in real terms. GDP per capita was <strong>Rp 78.6 million — US$ 4,960.30</strong>.
  Use the switcher below to move the chart between growth and inflation.</p>

  <div class="facts">
    <div class="fact"><div class="big">Rp 22,139 trillion</div><p>Nominal GDP, 2024 (BPS).</p></div>
    <div class="fact"><div class="big">5.03%</div><p>Real GDP growth, 2024, calendar year (BPS).</p></div>
    <div class="fact amber"><div class="big">US$ 4,960</div><p>GDP per capita, 2024 — Rp 78.6 million (BPS).</p></div>
  </div>

  <section class="panel">
    <h2 id="econ-chart-title">Real GDP growth, 2020–2024</h2>
    <div class="controls">
      <div class="seg" role="group" aria-label="Choose indicator">
        <button type="button" id="seg-growth" aria-pressed="true">GDP growth</button>
        <button type="button" id="seg-inflation" aria-pressed="false">Inflation</button>
      </div>
      <span class="count" id="econ-chart-note">Percent per year, calendar year</span>
    </div>
    <div class="chart-wrap"><canvas class="chart" id="chart-economy" aria-label="Chart of the selected indicator, 2020 to 2024"></canvas></div>
    <p class="chart-caption" id="econ-chart-caption">Real GDP growth, percent. The economy
    contracted 2.07% in the pandemic year 2020, then grew 3.70% in 2021 and above 5% every year since.</p>
    ${sourceLine('BPS — Statistics Indonesia, annual growth and inflation releases.')}
  </section>

  <section class="panel">
    <h2>Five years at a glance</h2>
    <table class="data">
      <thead><tr><th>Year</th><th class="num">Real GDP growth</th><th class="num">Inflation (Dec, y-on-y)</th></tr></thead>
      <tbody>
        ${GDP_GROWTH.map((g) => {
          const inf = INFLATION.find((x) => x.year === g.year);
          return `<tr><td>${g.year}</td><td class="num">${g.value.toFixed(2).replace('.', ',')}%</td><td class="num">${inf.value.toFixed(2).replace('.', ',')}%</td></tr>`;
        }).join('')}
      </tbody>
    </table>
    ${sourceLine('BPS — Statistics Indonesia. Growth is calendar-year (c-to-c); inflation is December year on year.')}
  </section>`;
}

export function pricesPage() {
  return `
  <p class="kicker">Prices &amp; inflation</p>
  <h1>Inflation: 1.57% in December 2024</h1>
  <p class="lede">Consumer-price inflation, measured year on year in December, was
  <strong>1.57% at the end of 2024</strong> — inside Bank Indonesia's 2.5% ± 1% target band.
  The series below is the December reading each year, as BPS publishes it.</p>

  <div class="facts">
    <div class="fact"><div class="big">1.57%</div><p>Inflation, December 2024, year on year (BPS).</p></div>
    <div class="fact"><div class="big">2.5% &plusmn; 1%</div><p>Bank Indonesia inflation target for 2024.</p></div>
    <div class="fact amber"><div class="big">5.51%</div><p>The 2022 peak, after the September 2022 fuel-price adjustment (BPS).</p></div>
  </div>

  <section class="panel">
    <h2>Inflation, December year on year, 2020–2024</h2>
    <div class="chart-wrap"><canvas class="chart" id="chart-prices" aria-label="Line chart of inflation 2020 to 2024"></canvas></div>
    <p class="chart-caption">From 2024 the consumer price index uses 2022 as its base year;
    earlier years use the 2018 base. BPS flags the break in its releases.</p>
    ${sourceLine('BPS — Statistics Indonesia, annual inflation releases.')}
  </section>

  <section class="panel">
    <h2>How to read it</h2>
    <p>Year-on-year inflation compares prices in December with the same month a year earlier,
    so it strips out seasonal swings. A reading of 1.57% means the average consumer basket
    cost 1.57% more in December 2024 than in December 2023. The target band is set by the
    government and Bank Indonesia; staying inside it is the test of price stability.</p>
    ${sourceLine('BPS — Statistics Indonesia; Bank Indonesia inflation target.')}
  </section>`;
}

export function employmentPage() {
  return `
  <p class="kicker">Employment</p>
  <h1>Unemployment at 4.85%</h1>
  <p class="lede">The open unemployment rate (TPT) was <strong>4.85% in August 2025</strong>,
  down from 4.91% a year earlier — 7.46 million people out of work. The rate has fallen
  every August since the pandemic peak of 7.07% in 2020.</p>

  <div class="facts">
    <div class="fact"><div class="big">4.85%</div><p>Open unemployment rate, August 2025 (BPS Sakernas).</p></div>
    <div class="fact"><div class="big">7.46 million</div><p>People unemployed, August 2025 (BPS).</p></div>
    <div class="fact amber"><div class="big">8.47%</div><p>Poverty rate, March 2025 — 23.85 million people (BPS).</p></div>
  </div>

  <section class="panel">
    <h2>Unemployment, August each year, 2020–2025</h2>
    <div class="chart-wrap"><canvas class="chart" id="chart-unemployment" aria-label="Line chart of the open unemployment rate 2020 to 2025"></canvas></div>
    <p class="chart-caption">Open unemployment rate (TPT), percent of the labour force, August
    rounds of the National Labour Force Survey (Sakernas).</p>
    ${sourceLine('BPS — Statistics Indonesia, Sakernas August rounds.')}
  </section>

  <section class="panel">
    <h2>Poverty: 8.47% in March 2025</h2>
    <p>The poverty rate fell to <strong>8.47%</strong> in March 2025 — <strong>23.85 million
    people</strong> — down 0.10 points from 8.57% in September 2024 and 0.56 points from a year
    earlier. It is the lowest poverty rate in the series BPS publishes.</p>
    ${sourceLine('BPS — Statistics Indonesia, poverty release, March 2025.')}
  </section>`;
}

export function tradePage() {
  const rows = EXPORTS.map(
    (e) => `<tr><td>${e.year}</td><td class="num">US$ ${e.value.toFixed(2).replace('.', ',')} billion</td></tr>`,
  ).join('');
  return `
  <p class="kicker">Trade</p>
  <h1>A US$ 31.04 billion surplus in 2024</h1>
  <p class="lede">Indonesia exported <strong>US$ 264.70 billion</strong> of goods in 2024, up 2.29%
  on 2023, and imported <strong>US$ 233.66 billion</strong> — a trade surplus of
  <strong>US$ 31.04 billion</strong>, the fifth straight annual surplus.</p>

  <div class="facts">
    <div class="fact"><div class="big">US$ 264.70bn</div><p>Exports of goods, 2024, up 2.29% on 2023 (BPS).</p></div>
    <div class="fact"><div class="big">US$ 233.66bn</div><p>Imports of goods, 2024 — exports minus the published surplus (BPS).</p></div>
    <div class="fact amber"><div class="big">US$ 31.04bn</div><p>Trade surplus, 2024 (BPS).</p></div>
  </div>

  <section class="panel">
    <h2>Exports, 2022–2024</h2>
    <div class="chart-wrap"><canvas class="chart" id="chart-exports" aria-label="Bar chart of exports 2022 to 2024"></canvas></div>
    <p class="chart-caption">Exports peaked at US$ 291.90 billion in 2022 on high commodity
    prices, eased to US$ 258.82 billion in 2023, then recovered to US$ 264.70 billion in 2024.</p>
    ${sourceLine('BPS — Statistics Indonesia, annual trade releases.')}
  </section>

  <section class="panel">
    <h2>Exports by year</h2>
    <table class="data">
      <thead><tr><th>Year</th><th class="num">Exports (US$ billion)</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    ${sourceLine('BPS — Statistics Indonesia.')}
  </section>`;
}

export function provincesPage() {
  const options = ['All island groups', ...new Set(PROVINCES.map((p) => p.region))]
    .map((r) => `<option value="${esc(r)}">${esc(r)}</option>`)
    .join('');
  return `
  <p class="kicker">Provinces explorer</p>
  <h1>All 38 provinces</h1>
  <p class="lede">Every province, with its capital, its mid-2025 population, its land area and
  its density. Search by name, filter by island group, or sort any column — the table
  updates as you type.</p>

  <section class="panel">
    <h2>Find a province</h2>
    <div class="controls">
      <input type="search" id="prov-search" placeholder="Search provinces, capitals…" aria-label="Search provinces">
      <select id="prov-region" aria-label="Filter by island group">${options}</select>
      <select id="prov-sort" aria-label="Sort provinces">
        <option value="pop-desc">Population: largest first</option>
        <option value="pop-asc">Population: smallest first</option>
        <option value="density-desc">Density: highest first</option>
        <option value="density-asc">Density: lowest first</option>
        <option value="name-asc">Name: A to Z</option>
        <option value="area-desc">Area: largest first</option>
      </select>
      <span class="count" id="prov-count"></span>
    </div>
    <table class="data">
      <thead><tr><th>Province</th><th>Capital</th><th>Island group</th><th class="num">Population</th><th class="num hide-phone">Area (km&sup2;)</th><th class="num">Density</th></tr></thead>
      <tbody id="prov-body"></tbody>
    </table>
    ${sourceLine('BPS — Statistics Indonesia, mid-2025 estimates. Density is people per km².')}
  </section>

  <section class="panel">
    <h2>The extremes</h2>
    <p><strong>Largest:</strong> West Java, 50.76 million people. <strong>Smallest:</strong>
    South Papua, 0.55 million. <strong>Densest:</strong> Jakarta, 16,155 people per km&sup2; —
    on 661.53 km&sup2;, the smallest province by area. <strong>Least dense:</strong> South Papua,
    5 people per km&sup2;. <strong>Largest by area:</strong> Central Kalimantan, 153,430.36 km&sup2;.</p>
    ${sourceLine('BPS — Statistics Indonesia, mid-2025.')}
  </section>`;
}

export function sourcesPage() {
  return `
  <p class="kicker">Methodology &amp; sources</p>
  <h1>Where every figure comes from</h1>
  <p class="lede">This site prints only figures we could check against an official source.
  Each figure on every page names its publisher and reference period; the full list is here.
  Where a figure is derived — imports from the published surplus — the page says so.</p>

  <section class="panel">
    <h2>Datasets</h2>
    <ul class="source-list">
      ${SOURCES.map(
        (s) => `<li><div class="ds">${esc(s.dataset)}</div>
          <div class="meta">${esc(s.publisher)} &middot; ${esc(s.period)}</div>
          <div class="note">${esc(s.note)}</div></li>`,
      ).join('')}
    </ul>
  </section>

  <section class="panel">
    <h2>How we check a figure</h2>
    <p>1. Find the publisher's own release — a BPS Berita Resmi Statistik, a Bank Indonesia
    target table, or a World Bank indicator page. 2. Take the figure exactly as published,
    with its reference period. 3. Cross-check it against a second publication of the same
    release. 4. If it cannot be verified, it does not go on the site. Provincial figures
    must also add up: the 38 provincial populations sum to the national total.</p>
    <p>Figures are updated when BPS publishes a new release. This edition was checked on
    28 November 2026.</p>
  </section>`;
}

// Draw the charts a page needs, and wire up its controls. Called after
// the page's HTML is in the document.
export function afterRender(route) {
  const byId = (id) => document.getElementById(id);
  if (route === 'home') {
    drawBars(byId('chart-growth'), GDP_GROWTH.map((g) => ({ label: g.year, value: g.value })), '%');
    drawLine(byId('chart-inflation'), INFLATION.map((g) => ({ label: g.year, value: g.value })), '%');
    drawHbars(
      byId('chart-regions'),
      [...REGIONS].sort((a, b) => b.population - a.population).map((r) => ({ label: r.name, value: r.population })),
      (v) => fmtMillions(v),
    );
  } else if (route === 'population') {
    drawHbars(
      byId('chart-regions-pop'),
      [...REGIONS].sort((a, b) => b.population - a.population).map((r) => ({ label: r.name, value: r.population })),
      (v) => fmtMillions(v),
    );
  } else if (route === 'economy') {
    const canvas = byId('chart-economy');
    const title = byId('econ-chart-title');
    const caption = byId('econ-chart-caption');
    const note = byId('econ-chart-note');
    const segGrowth = byId('seg-growth');
    const segInflation = byId('seg-inflation');
    const showGrowth = () => {
      drawBars(canvas, GDP_GROWTH.map((g) => ({ label: g.year, value: g.value })), '%');
      title.textContent = 'Real GDP growth, 2020–2024';
      caption.textContent =
        'Real GDP growth, percent. The economy contracted 2.07% in the pandemic year 2020, then grew 3.70% in 2021 and above 5% every year since.';
      note.textContent = 'Percent per year, calendar year';
      segGrowth.setAttribute('aria-pressed', 'true');
      segInflation.setAttribute('aria-pressed', 'false');
    };
    const showInflation = () => {
      drawLine(canvas, INFLATION.map((g) => ({ label: g.year, value: g.value })), '%');
      title.textContent = 'Inflation, December year on year, 2020–2024';
      caption.textContent =
        'Consumer-price inflation, year on year in December. The 2022 spike (5.51%) followed the fuel-price adjustment; by December 2024 it was back to 1.57%.';
      note.textContent = 'Percent, December year on year';
      segGrowth.setAttribute('aria-pressed', 'false');
      segInflation.setAttribute('aria-pressed', 'true');
    };
    segGrowth.addEventListener('click', showGrowth);
    segInflation.addEventListener('click', showInflation);
    showGrowth();
  } else if (route === 'prices') {
    drawLine(byId('chart-prices'), INFLATION.map((g) => ({ label: g.year, value: g.value })), '%');
  } else if (route === 'employment') {
    drawLine(byId('chart-unemployment'), UNEMPLOYMENT.map((g) => ({ label: g.year, value: g.value })), '%');
  } else if (route === 'trade') {
    drawBars(byId('chart-exports'), EXPORTS.map((g) => ({ label: g.year, value: g.value })), '');
  } else if (route === 'provinces') {
    const search = byId('prov-search');
    const region = byId('prov-region');
    const sort = byId('prov-sort');
    const body = byId('prov-body');
    const count = byId('prov-count');
    const renderTable = () => {
      const q = search.value.trim().toLowerCase();
      const r = region.value;
      let list = PROVINCES.filter(
        (p) =>
          (r === 'All island groups' || p.region === r) &&
          (q === '' || p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)),
      );
      const [key, dir] = sort.value.split('-');
      list = [...list].sort((a, b) => {
        if (key === 'name') return dir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
        const av = key === 'pop' ? a.population : key === 'density' ? a.density : a.area;
        const bv = key === 'pop' ? b.population : key === 'density' ? b.density : b.area;
        return dir === 'asc' ? av - bv : bv - av;
      });
      body.innerHTML = list
        .map(
          (p) => `<tr><td>${esc(p.name)}</td><td>${esc(p.capital)}</td><td>${esc(p.region)}</td>
            <td class="num">${fmtInt(p.population)}</td><td class="num hide-phone">${fmtInt(Math.round(p.area))}</td>
            <td class="num">${fmtInt(p.density)} /km&sup2;</td></tr>`,
        )
        .join('');
      count.textContent = `${list.length} of 38 provinces`;
    };
    search.addEventListener('input', renderTable);
    region.addEventListener('change', renderTable);
    sort.addEventListener('change', renderTable);
    renderTable();
  }
}
