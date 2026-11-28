// Page renderers for Indonesia in Numbers.
// Each view returns HTML; mount() wires its charts and controls after
// the HTML is in the page. All figures come from data.js.

import {
  HEADLINE, POP_SERIES, AGE, DEMOGRAPHICS, GDP_IDR, GROWTH, INFLATION,
  ECONOMY_FACTS, POVERTY, UNEMP, WORK_FACTS, EDU_HEALTH, PROVINCES,
  JAVA_SHARE, YEAR_TABLE, SOURCES,
} from './data.js';
import { barChart, lineChart, hbarChart, donut } from './charts.js';

function cite(source, year) {
  return `<p class="cite">Source: ${source}, ${year}</p>`;
}

function statCard(item) {
  return `<article class="stat">
    <div class="stat-value">${item.value}</div>
    <div class="stat-label">${item.label}</div>
    <div class="stat-sub">${item.sub}</div>
    <p class="cite">${item.source}, ${item.year}</p>
  </article>`;
}

function sectionHead(title, intro, source, year) {
  return `<header class="page-head">
    <h1>${title}</h1>
    <p class="lede">${intro}</p>
    ${source ? cite(source, year) : ''}
  </header>`;
}

function chartCard(title, note, id) {
  return `<section class="card chart-card">
    <h2>${title}</h2>
    <p class="note">${note}</p>
    <div class="chart-wrap" id="${id}"></div>
  </section>`;
}

function sourcesFooter() {
  return `<footer class="sources">
    <h2>Sources</h2>
    <ul>${SOURCES.map((s) => `<li>${s}</li>`).join('')}</ul>
    <p class="fine">Figures are published statistics, shown with the source and year of each
    number. Provincial populations are BPS mid-2024 estimates; the national total
    is the World Bank 2024 figure. Figures can be revised by their publishers.</p>
  </footer>`;
}

// ---------------------------------------------------------------- overview
function overview() {
  const cards = HEADLINE.map(statCard).join('');
  return `
  <header class="hero">
    <p class="kicker">NATIONAL STATISTICS · ONE COUNTRY, DONE PROPERLY</p>
    <h1>Indonesia in Numbers</h1>
    <p class="lede">283 million people, 17,000 islands, Southeast Asia’s largest economy —
    the key statistics of Indonesia, each with its source and year, in one place.</p>
  </header>
  <section class="stats-grid">${cards}</section>
  ${chartCard('The economy keeps growing at about 5% a year',
    'Real GDP growth, % year on year. The 2020 dip is the pandemic; growth has held near 5% since 2022.', 'hero-growth')}
  <section class="card">
    <h2>At a glance</h2>
    <table class="facts">
      <tr><th>Capital</th><td>Jakarta</td><td class="src">BPS, 2024</td></tr>
      <tr><th>Population</th><td>283.5 million</td><td class="src">World Bank, 2024</td></tr>
      <tr><th>GDP</th><td>$1,396 billion</td><td class="src">World Bank, 2024</td></tr>
      <tr><th>GDP per capita</th><td>$4,925</td><td class="src">World Bank, 2024</td></tr>
      <tr><th>Life expectancy</th><td>71.3 years</td><td class="src">World Bank, 2024</td></tr>
      <tr><th>Provinces</th><td>38</td><td class="src">BPS, 2024</td></tr>
    </table>
    <p class="cite">World Bank World Development Indicators; BPS, 2024.</p>
  </section>
  <section class="card">
    <h2>Explore the numbers</h2>
    <div class="link-cards">
      <a href="#/population">Population &amp; age →</a>
      <a href="#/economy">Economy →</a>
      <a href="#/work">Work &amp; income →</a>
      <a href="#/education">Education &amp; health →</a>
      <a href="#/regions">Regions →</a>
      <a href="#/compare">Compare →</a>
    </div>
  </section>
  ${sourcesFooter()}`;
}

// -------------------------------------------------------------- population
function population() {
  const cards = DEMOGRAPHICS.map(statCard).join('');
  return `
  ${sectionHead('Population & demographics',
    'Indonesia is the world’s fourth most populous country. Growth has slowed below 1% a year, and nearly six in ten Indonesians now live in towns and cities.',
    'World Bank', 2024)}
  ${chartCard('Population, 2020–2024 (millions)',
    'BPS mid-year estimates. The population grows by about 3 million people a year.', 'pop-chart')}
  <section class="card">
    <h2>Who lives here</h2>
    <div class="donut-row">
      <div class="chart-wrap" id="age-donut"></div>
      <ul class="legend">
        <li><span class="sw" style="background:#0e6b5c"></span>0–14 years — 24.6%</li>
        <li><span class="sw" style="background:#e8a33d"></span>15–64 years — 68.1%</li>
        <li><span class="sw" style="background:#7ba7a0"></span>65+ years — 7.3%</li>
      </ul>
    </div>
    <p class="note">Age structure, % of population. World Bank, 2024. Two in three Indonesians are of working age — the demographic dividend.</p>
  </section>
  <section class="stats-grid">${cards}</section>
  ${sourcesFooter()}`;
}

// ----------------------------------------------------------------- economy
function economy() {
  const cards = ECONOMY_FACTS.map(statCard).join('');
  return `
  ${sectionHead('Economy',
    'A $1.4 trillion economy that has grown at about 5% a year since 2022, with inflation back under 2%. Use the buttons to switch the chart.',
    'BPS / World Bank', 2024)}
  <section class="card chart-card">
    <h2 id="econ-chart-title">GDP at current prices (Rp trillion)</h2>
    <div class="toggle" role="group" aria-label="Choose chart">
      <button data-chart="gdp" class="active">GDP</button>
      <button data-chart="growth">Growth</button>
      <button data-chart="inflation">Inflation</button>
    </div>
    <p class="note" id="econ-chart-note">Nominal GDP, trillion rupiah. BPS, 2020–2024.</p>
    <div class="chart-wrap" id="econ-chart"></div>
  </section>
  <section class="stats-grid">${cards}</section>
  ${sourcesFooter()}`;
}

// -------------------------------------------------------------------- work
function work() {
  const cards = WORK_FACTS.map(statCard).join('');
  return `
  ${sectionHead('Work & income',
    'Unemployment has fallen every year since the pandemic peak, and the poverty rate is at its lowest in years — 8.57% in September 2024.',
    'BPS', 2024)}
  ${chartCard('Open unemployment rate, % of labour force',
    'August survey each year. BPS, 2020–2024.', 'unemp-chart')}
  ${chartCard('Poverty rate, % of population',
    'September each year. BPS, 2020–2024. 24.06 million people lived below the poverty line in September 2024.', 'poverty-chart')}
  <section class="stats-grid">${cards}</section>
  ${sourcesFooter()}`;
}

// --------------------------------------------------------- education/health
function education() {
  const edu = EDU_HEALTH.filter((x) => ['Adult literacy', 'Primary completion', 'Tertiary enrolment', 'Mean years of schooling', 'Expected schooling', 'Education spending'].includes(x.label));
  const health = EDU_HEALTH.filter((x) => !edu.includes(x));
  const cards = (list) => list.map(statCard).join('');
  return `
  ${sectionHead('Education & health',
    'Nearly every child finishes primary school, and life expectancy has reached 71.3 years. Switch between education and health below.',
    'World Bank', 2024)}
  <section class="card chart-card">
    <div class="toggle" role="group" aria-label="Choose topic">
      <button data-topic="edu" class="active">Education</button>
      <button data-topic="health">Health</button>
    </div>
    <div class="stats-grid" id="edu-health-grid">${cards(edu)}</div>
  </section>
  ${sourcesFooter()}`;
}

// ------------------------------------------------------------------ regions
function regions() {
  const rows = PROVINCES.map((p) => `<tr data-name="${p.name.toLowerCase()}">
    <td>${p.name}</td><td>${p.capital}</td><td>${p.island}</td>
    <td class="num">${p.pop.toFixed(2)}</td>
    <td class="num">${((p.pop / 283.49) * 100).toFixed(1)}%</td>
  </tr>`).join('');
  return `
  ${sectionHead('Regions & provinces',
    'More than half of Indonesia lives on Java. West Java alone has more people than most countries in Europe. Search the table or sort it to explore.',
    'BPS', 2024)}
  ${chartCard('Largest provinces by population (millions)',
    'BPS mid-2024 estimates.', 'prov-chart')}
  <section class="card">
    <h2>All provinces in this table</h2>
    <div class="controls">
      <input type="search" id="prov-search" placeholder="Search a province…" aria-label="Search provinces">
      <label>Show detail:
        <select id="prov-select">
          <option value="">Pick a province…</option>
          ${PROVINCES.map((p) => `<option value="${p.name}">${p.name}</option>`).join('')}
        </select>
      </label>
    </div>
    <div id="prov-detail" class="prov-detail"></div>
    <table class="facts sortable" id="prov-table">
      <thead><tr>
        <th><button data-sort="name">Province ↕</button></th>
        <th>Capital</th><th>Island</th>
        <th><button data-sort="pop">Population (m) ↕</button></th>
        <th>Share</th>
      </tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p class="note">Java’s six provinces hold ${JAVA_SHARE.people} million people — ${JAVA_SHARE.share}% of the country. ${JAVA_SHARE.source}, ${JAVA_SHARE.year}.</p>
  </section>
  ${sourcesFooter()}`;
}

// ------------------------------------------------------------------ compare
function compare() {
  const provOpts = PROVINCES.map((p) => `<option value="${p.name}">${p.name}</option>`).join('');
  const yearOpts = [2021, 2022, 2023, 2024].map((y) => `<option value="${y}">${y}</option>`).join('');
  return `
  ${sectionHead('Compare',
    'Pick two provinces, or two years, and see the difference side by side. Everything here comes from the same verified figures as the rest of the site.',
    'BPS / World Bank', 2024)}
  <section class="card">
    <h2>Two provinces</h2>
    <div class="controls">
      <label>Province A:
        <select id="cmp-a">${provOpts}</select>
      </label>
      <label>Province B:
        <select id="cmp-b">${provOpts}</select>
      </label>
    </div>
    <div id="cmp-prov" class="compare-out"></div>
  </section>
  <section class="card">
    <h2>Two years</h2>
    <div class="controls">
      <label>Year A:
        <select id="yr-a">${yearOpts}</select>
      </label>
      <label>Year B:
        <select id="yr-b">${yearOpts}</select>
      </label>
    </div>
    <div id="cmp-year" class="compare-out"></div>
    <p class="cite">Population, GDP, growth, inflation, poverty and unemployment. BPS, 2021–2024.</p>
  </section>
  ${sourcesFooter()}`;
}

export const VIEWS = { overview, population, economy, work, education, regions, compare };

// ------------------------------------------------------------ mount (wiring)
function mountChart(id, node) {
  const host = document.getElementById(id);
  if (host) host.replaceChildren(node);
}

function fmt1(v) { return v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); }

export function mount(route) {
  if (route === 'overview') {
    mountChart('hero-growth', lineChart(
      GROWTH.map((g) => ({ label: String(g.year), value: g.value })),
      { label: 'Real GDP growth 2020–2024', format: (v) => `${fmt1(v)}%`, color: '#0e6b5c', height: 220 },
    ));
  }
  if (route === 'population') {
    mountChart('pop-chart', barChart(
      POP_SERIES.map((p) => ({ label: String(p.year), value: p.value })),
      { label: 'Population 2020–2024', format: (v) => fmt1(v), color: '#0e6b5c' },
    ));
    mountChart('age-donut', donut(
      [
        { label: '0–14', value: 24.6, color: '#0e6b5c' },
        { label: '15–64', value: 68.1, color: '#e8a33d' },
        { label: '65+', value: 7.3, color: '#7ba7a0' },
      ],
      { label: 'Age structure 2024', centre: '68.1%', sub: 'aged 15–64' },
    ));
  }
  if (route === 'economy') {
    const host = document.getElementById('econ-chart');
    const title = document.getElementById('econ-chart-title');
    const note = document.getElementById('econ-chart-note');
    const draw = (kind) => {
      if (kind === 'gdp') {
        title.textContent = 'GDP at current prices (Rp trillion)';
        note.textContent = 'Nominal GDP, trillion rupiah. BPS, 2020–2024.';
        host.replaceChildren(barChart(
          GDP_IDR.map((g) => ({ label: String(g.year), value: g.value })),
          { label: 'GDP 2020–2024', format: (v) => v.toLocaleString('en-US'), axisFormat: (v) => (v === 0 ? '0' : `${Math.round(v / 1000)}k`), color: '#0e6b5c' },
        ));
      } else if (kind === 'growth') {
        title.textContent = 'Real GDP growth (% year on year)';
        note.textContent = 'Growth slowed in 2024 but stayed above 5%. BPS, 2020–2024.';
        host.replaceChildren(lineChart(
          GROWTH.map((g) => ({ label: String(g.year), value: g.value })),
          { label: 'GDP growth 2020–2024', format: (v) => `${fmt1(v)}%`, color: '#0e6b5c' },
        ));
      } else {
        title.textContent = 'CPI inflation (annual average, %)';
        note.textContent = 'Inflation spiked in 2022, then fell to 1.57% in 2024. BPS, 2021–2024.';
        host.replaceChildren(lineChart(
          INFLATION.map((g) => ({ label: String(g.year), value: g.value })),
          { label: 'Inflation 2021–2024', format: (v) => `${fmt1(v)}%`, color: '#c07a1a' },
        ));
      }
    };
    draw('gdp');
    document.querySelectorAll('.toggle button[data-chart]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.toggle button[data-chart]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        draw(btn.dataset.chart);
      });
    });
  }
  if (route === 'work') {
    mountChart('unemp-chart', lineChart(
      UNEMP.map((u) => ({ label: String(u.year), value: u.value })),
      { label: 'Unemployment 2020–2024', format: (v) => `${fmt1(v)}%`, color: '#0e6b5c' },
    ));
    mountChart('poverty-chart', lineChart(
      POVERTY.map((p) => ({ label: String(p.year), value: p.value })),
      { label: 'Poverty 2020–2024', format: (v) => `${fmt1(v)}%`, color: '#c07a1a' },
    ));
  }
  if (route === 'education') {
    const grid = document.getElementById('edu-health-grid');
    const edu = EDU_HEALTH.filter((x) => ['Adult literacy', 'Primary completion', 'Tertiary enrolment', 'Mean years of schooling', 'Expected schooling', 'Education spending'].includes(x.label));
    const health = EDU_HEALTH.filter((x) => !edu.includes(x));
    const render = (list) => { grid.innerHTML = list.map(statCard).join(''); };
    document.querySelectorAll('.toggle button[data-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.toggle button[data-topic]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        render(btn.dataset.topic === 'edu' ? edu : health);
      });
    });
  }
  if (route === 'regions') {
    mountChart('prov-chart', hbarChart(
      [...PROVINCES].sort((a, b) => b.pop - a.pop).map((p) => ({ label: p.name, value: p.pop })),
      { label: 'Provinces by population', format: (v) => `${fmt1(v)}m` },
    ));
    const table = document.getElementById('prov-table');
    const tbody = table.querySelector('tbody');
    const search = document.getElementById('prov-search');
    search.addEventListener('input', () => {
      const q = search.value.trim().toLowerCase();
      tbody.querySelectorAll('tr').forEach((tr) => {
        tr.style.display = tr.dataset.name.includes(q) ? '' : 'none';
      });
    });
    let sortDir = { name: 1, pop: -1 };
    table.querySelectorAll('button[data-sort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sort;
        const rows = [...tbody.querySelectorAll('tr')];
        rows.sort((a, b) => {
          if (key === 'name') return sortDir.name * a.cells[0].textContent.localeCompare(b.cells[0].textContent);
          const av = parseFloat(a.cells[3].textContent), bv = parseFloat(b.cells[3].textContent);
          return sortDir.pop * (av - bv);
        });
        sortDir[key] *= -1;
        tbody.replaceChildren(...rows);
      });
    });
    const select = document.getElementById('prov-select');
    const detail = document.getElementById('prov-detail');
    select.addEventListener('change', () => {
      const p = PROVINCES.find((x) => x.name === select.value);
      if (!p) { detail.innerHTML = ''; return; }
      const share = ((p.pop / 283.49) * 100).toFixed(1);
      detail.innerHTML = `<div class="detail-card">
        <strong>${p.name}</strong> — capital ${p.capital}, ${p.island}<br>
        Population <b>${p.pop.toFixed(2)} million</b> · <b>${share}%</b> of Indonesia<br>
        <span class="cite">BPS mid-2024 estimate; share computed from the World Bank 2024 national total.</span>
      </div>`;
    });
  }
  if (route === 'compare') {
    const selA = document.getElementById('cmp-a');
    const selB = document.getElementById('cmp-b');
    const out = document.getElementById('cmp-prov');
    selB.value = PROVINCES[1].name;
    const drawProv = () => {
      const a = PROVINCES.find((p) => p.name === selA.value);
      const b = PROVINCES.find((p) => p.name === selB.value);
      if (!a || !b) return;
      const share = (p) => ((p.pop / 283.49) * 100).toFixed(1);
      const bigger = a.pop >= b.pop ? a.name : b.name;
      out.innerHTML = `<table class="facts">
        <thead><tr><th></th><th>${a.name}</th><th>${b.name}</th></tr></thead>
        <tbody>
          <tr><th>Capital</th><td>${a.capital}</td><td>${b.capital}</td></tr>
          <tr><th>Island</th><td>${a.island}</td><td>${b.island}</td></tr>
          <tr><th>Population</th><td>${a.pop.toFixed(2)}m</td><td>${b.pop.toFixed(2)}m</td></tr>
          <tr><th>Share of Indonesia</th><td>${share(a)}%</td><td>${share(b)}%</td></tr>
        </tbody></table>
        <p class="note">${bigger} is larger by ${Math.abs(a.pop - b.pop).toFixed(2)} million people. BPS mid-2024 estimates.</p>`;
    };
    selA.addEventListener('change', drawProv);
    selB.addEventListener('change', drawProv);
    drawProv();
    const yrA = document.getElementById('yr-a');
    const yrB = document.getElementById('yr-b');
    const yOut = document.getElementById('cmp-year');
    yrA.value = '2021'; yrB.value = '2024';
    const metrics = [
      ['Population (million)', 'population', (v) => v.toFixed(2)],
      ['GDP (Rp trillion)', 'gdpIdr', (v) => v.toLocaleString('en-US')],
      ['GDP growth (%)', 'growth', (v) => v.toFixed(2)],
      ['Inflation (%)', 'inflation', (v) => v.toFixed(2)],
      ['Poverty rate (%)', 'poverty', (v) => v.toFixed(2)],
      ['Unemployment (%)', 'unemployment', (v) => v.toFixed(2)],
    ];
    const drawYear = () => {
      const a = YEAR_TABLE[yrA.value], b = YEAR_TABLE[yrB.value];
      if (!a || !b) return;
      const rows = metrics.map(([label, key, f]) => {
        const d = b[key] - a[key];
        const sign = d > 0 ? '+' : '';
        return `<tr><th>${label}</th><td>${f(a[key])}</td><td>${f(b[key])}</td><td>${sign}${f(d)}</td></tr>`;
      }).join('');
      yOut.innerHTML = `<table class="facts">
        <thead><tr><th></th><th>${yrA.value}</th><th>${yrB.value}</th><th>Change</th></tr></thead>
        <tbody>${rows}</tbody></table>`;
    };
    yrA.addEventListener('change', drawYear);
    yrB.addEventListener('change', drawYear);
    drawYear();
  }
}
