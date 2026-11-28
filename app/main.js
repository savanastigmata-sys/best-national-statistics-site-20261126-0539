// NusaStats router and controls. Hash routes, every page reachable by link:
//   #/            overview + indicator explorer
//   #/economy     economy
//   #/people      people and provinces
//   #/trade       trade
//   #/society     society
//   #/data        data explorer (search / filter / sort / CSV)
//   #/sources     sources and method
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { INDICATORS, YEARS, PROVINCES_2024, getIndicator, seriesOf, latestOf, changeSince } from './data.js';
import { lineChart, hbars, fmtVal } from './charts.js';
import { home, economy, people, trade, society, dataExplorer, sourcesPage, missing } from './views.js';

const app = document.getElementById('app');

function fmtCell(v, id) {
  if (v === null || v === undefined) return 'n/a';
  if (id === 'pop') return (v / 1e6).toFixed(2) + ' m';
  if (id === 'gdp' || id === 'exp' || id === 'imp') return '$' + fmtVal(v, 2) + ' bn';
  if (id === 'gdppc' || id === 'gdppppc') return '$' + fmtVal(v, 0);
  return fmtVal(v, 2);
}

// --- Home indicator explorer ---------------------------------------------
function renderHomeChart() {
  const indSel = document.getElementById('home-indicator');
  const fromSel = document.getElementById('home-from');
  const toSel = document.getElementById('home-to');
  if (!indSel) return;
  const ind = getIndicator(indSel.value);
  let from = Number(fromSel.value);
  let to = Number(toSel.value);
  if (from > to) { const t = from; from = to; to = t; }
  const points = seriesOf(ind.id).filter((p) => p.year >= from && p.year <= to);
  const unit = ind.unit === 'people' ? 'people' : ind.unit;
  document.getElementById('home-chart').innerHTML = lineChart(points, {
    title: `${ind.name} ${from} to ${to}`,
    unit,
    color: '#0e7c6b',
  });
  const rows = points.map((p) => `<tr><td>${p.year}</td><td>${p.value === null ? 'n/a' : fmtCell(p.value, ind.id)}</td></tr>`).join('');
  document.getElementById('home-table').innerHTML = `
    <table class="data-table compact"><thead><tr><th>Year</th><th>${ind.name} (${ind.unit})</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function wireHome() {
  for (const id of ['home-indicator', 'home-from', 'home-to']) {
    document.getElementById(id).addEventListener('change', renderHomeChart);
  }
  renderHomeChart();
}

// --- Province sort toggle --------------------------------------------------
function wirePeople() {
  const btn = document.getElementById('prov-sort');
  if (!btn) return;
  let asc = false;
  btn.addEventListener('click', () => {
    asc = !asc;
    const rows = [...PROVINCES_2024].sort((a, b) => (asc ? a.pop - b.pop : b.pop - a.pop));
    document.getElementById('prov-chart').innerHTML = hbars(
      rows.map((p) => ({ label: p.name, value: p.pop })),
      { title: 'Largest provinces 2024' },
    );
    btn.textContent = asc ? 'Sort: smallest first' : 'Sort: largest first';
  });
}

// --- Data explorer ----------------------------------------------------------
let exSort = { key: 'name', dir: 1 };

function explorerRows() {
  const q = (document.getElementById('ex-search').value || '').trim().toLowerCase();
  const cat = document.getElementById('ex-category').value;
  const year = Number(document.getElementById('ex-year').value);
  let rows = INDICATORS.filter((d) => (!cat || d.category === cat) && (!q || d.name.toLowerCase().includes(q)));
  rows = rows.map((d) => {
    const v = d.values[year] ?? null;
    const chg = changeSince(d.id, 2015);
    return { id: d.id, name: d.name, category: d.category, unit: d.unit, year, value: v, change: chg };
  });
  rows.sort((a, b) => {
    if (exSort.key === 'value') {
      const av = a.value === null ? -Infinity : a.value;
      const bv = b.value === null ? -Infinity : b.value;
      return (av - bv) * exSort.dir;
    }
    return a.name.localeCompare(b.name) * exSort.dir;
  });
  return rows;
}

function renderExplorer() {
  const body = document.getElementById('ex-body');
  if (!body) return;
  const rows = explorerRows();
  document.getElementById('ex-count').textContent = `${rows.length} of ${INDICATORS.length} indicators shown.`;
  body.innerHTML = rows
    .map((r) => {
      const chg = r.change === null ? '—' : `${r.change >= 0 ? '+' : ''}${r.change.toFixed(1)}%`;
      const cls = r.change === null ? '' : r.change >= 0 ? 'up' : 'down';
      return `<tr><td>${r.name}</td><td>${r.category}</td><td>${r.unit}</td><td><strong>${r.value === null ? 'n/a' : fmtCell(r.value, r.id)}</strong></td><td>${r.year}</td><td><span class="${cls}">${chg}</span></td></tr>`;
    })
    .join('') || '<tr><td colspan="6">No indicators match that search. Try a different word or topic.</td></tr>';
}

function downloadCsv() {
  const rows = explorerRows();
  const year = Number(document.getElementById('ex-year').value);
  const head = 'indicator,topic,unit,year,value,change_since_2015_pct\n';
  const lines = rows.map((r) => `"${r.name.replace(/"/g, '""')}",${r.category},"${r.unit}",${year},${r.value === null ? '' : r.value},${r.change === null ? '' : r.change.toFixed(2)}`);
  const blob = new Blob([head + lines.join('\n') + '\n'], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `nusastats-indonesia-${year}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function wireExplorer() {
  document.getElementById('ex-search').addEventListener('input', renderExplorer);
  document.getElementById('ex-category').addEventListener('change', renderExplorer);
  document.getElementById('ex-year').addEventListener('change', renderExplorer);
  document.getElementById('ex-download').addEventListener('click', downloadCsv);
  document.querySelectorAll('#ex-table .sort-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.sort;
      if (exSort.key === key) exSort.dir *= -1;
      else exSort = { key, dir: 1 };
      renderExplorer();
    });
  });
  renderExplorer();
}

// --- Router -----------------------------------------------------------------
const ROUTES = {
  '': home,
  '/': home,
  '/economy': economy,
  '/people': people,
  '/trade': trade,
  '/society': society,
  '/data': dataExplorer,
  '/sources': sourcesPage,
};

function render() {
  window.__shotReady = false;
  const path = (location.hash.match(/^#(\/[^?]*)/) || [null, '/'])[1];
  const view = ROUTES[path] || missing;
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${path === '/' ? '/' : path}`);
  });
  app.innerHTML = view();
  if (path === '/' || path === '') wireHome();
  if (path === '/people') wirePeople();
  if (path === '/data') wireExplorer();
  document.title = `NusaStats — Indonesia in Numbers${path && path !== '/' ? ' · ' + path.slice(1) : ''}`;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
