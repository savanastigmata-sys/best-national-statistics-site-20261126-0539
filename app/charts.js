// Hand-rolled SVG charts — no libraries, no network. Every chart draws from
// the real series in data.js and labels its values, so a screenshot alone
// proves the numbers.

const NS = 'http://www.w3.org/2000/svg';

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

function niceNum(x) {
  if (x === null || x === undefined) return 'n/a';
  const ax = Math.abs(x);
  if (ax >= 1e9) return (x / 1e9).toFixed(2).replace(/\.00$/, '') + ' bn';
  if (ax >= 1e6) return (x / 1e6).toFixed(1).replace(/\.0$/, '') + ' m';
  if (ax >= 1000) return x.toLocaleString('en-US', { maximumFractionDigits: 0 });
  return String(Math.round(x * 100) / 100);
}

function fmtVal(v, decimals = 2) {
  if (v === null || v === undefined) return 'n/a';
  return Number(v).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function axesTicks(min, max, n = 4) {
  const span = max - min || 1;
  const step = span / n;
  const ticks = [];
  for (let i = 0; i <= n; i++) ticks.push(min + step * i);
  return ticks;
}

// Line chart with dots, gridlines, y labels and a highlighted last point.
export function lineChart(points, opts = {}) {
  const W = opts.width || 760;
  const H = opts.height || 300;
  const padL = 64, padR = 18, padT = 18, padB = 34;
  const data = points.filter((p) => p.value !== null && p.value !== undefined);
  if (data.length < 2) return '<p class="empty">Not enough published data to draw this chart.</p>';
  let min = Math.min(...data.map((p) => p.value));
  let max = Math.max(...data.map((p) => p.value));
  if (min > 0 && (max - min) / max < 0.25) min = min * 0.92;
  if (min < 0) min = min * 1.08;
  const x = (i) => padL + ((W - padL - padR) * i) / (points.length - 1);
  const y = (v) => padT + ((H - padT - padB) * (max - v)) / (max - min);
  const color = opts.color || '#0e7c6b';
  const line = data
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${x(points.indexOf(p)).toFixed(1)},${y(p.value).toFixed(1)}`)
    .join(' ');
  const area = `${line} L${x(points.indexOf(data[data.length - 1])).toFixed(1)},${H - padB} L${x(points.indexOf(data[0])).toFixed(1)},${H - padB} Z`;
  const ticks = axesTicks(min, max);
  const grid = ticks
    .map((t) => `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${niceNum(t)}</text>`)
    .join('');
  const xlabels = points
    .filter((p, i) => i % 2 === 0 || i === points.length - 1)
    .map((p) => `<text x="${x(points.indexOf(p))}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#64748b">${p.year}</text>`)
    .join('');
  const dots = data
    .map((p) => {
      const i = points.indexOf(p);
      const last = p === data[data.length - 1];
      return `<circle cx="${x(i)}" cy="${y(p.value)}" r="${last ? 5 : 3.5}" fill="${color}" stroke="#fff" stroke-width="1.5"><title>${p.year}: ${fmtVal(p.value)}${opts.unit ? ' ' + opts.unit : ''}</title></circle>`;
    })
    .join('');
  const lastLabel = data[data.length - 1];
  const lx = x(points.indexOf(lastLabel));
  const labelText = `${fmtVal(lastLabel.value)}${opts.unit ? ' ' + opts.unit : ''} (${lastLabel.year})`;
  // Near the right edge the label would clip, so anchor it to the left of the point.
  const labelNearEdge = lx > W - 170;
  const label = labelNearEdge
    ? `<text x="${lx - 10}" y="${Math.max(y(lastLabel.value) - 10, 14)}" text-anchor="end" font-size="12" font-weight="700" fill="${color}">${labelText}</text>`
    : `<text x="${lx + 10}" y="${Math.max(y(lastLabel.value) - 10, 14)}" font-size="12" font-weight="700" fill="${color}">${labelText}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.title || 'Line chart')}" class="chart">${grid}<path d="${area}" fill="${color}" opacity="0.08"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${label}${xlabels}</svg>`;
}

// Vertical bar chart with a value label on every bar.
export function barChart(points, opts = {}) {
  const W = opts.width || 760;
  const H = opts.height || 300;
  const padL = 64, padR = 10, padT = 26, padB = 34;
  const data = points.filter((p) => p.value !== null && p.value !== undefined);
  if (data.length === 0) return '<p class="empty">Not enough published data to draw this chart.</p>';
  let min = Math.min(0, ...data.map((p) => p.value));
  const max = Math.max(...data.map((p) => p.value));
  const slot = (W - padL - padR) / points.length;
  const bw = Math.min(44, slot * 0.62);
  const y = (v) => padT + ((H - padT - padB) * (max - v)) / (max - min);
  const color = opts.color || '#1d4e89';
  const negColor = opts.negColor || '#b91c1c';
  const ticks = axesTicks(min, max);
  const grid = ticks
    .map((t) => `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${niceNum(t)}</text>`)
    .join('');
  const bars = data
    .map((p) => {
      const i = points.indexOf(p);
      const cx = padL + slot * i + slot / 2;
      const top = y(Math.max(p.value, 0));
      const bottom = y(Math.min(p.value, 0));
      return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${p.value < 0 ? negColor : color}"><title>${p.year}: ${fmtVal(p.value)}${opts.unit ? ' ' + opts.unit : ''}</title></rect><text x="${cx}" y="${(top - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">${fmtVal(p.value, 1)}</text>`;
    })
    .join('');
  const xlabels = points
    .map((p) => `<text x="${padL + slot * points.indexOf(p) + slot / 2}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#64748b">${p.year}</text>`)
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.title || 'Bar chart')}" class="chart">${grid}${bars}${xlabels}</svg>`;
}

// Grouped bars: two series side by side per year (exports vs imports).
export function groupedBars(a, b, opts = {}) {
  const W = opts.width || 760;
  const H = opts.height || 320;
  const padL = 64, padR = 10, padT = 26, padB = 34;
  const years = a.map((p) => p.year);
  const all = [...a, ...b].map((p) => p.value).filter((v) => v !== null && v !== undefined);
  const max = Math.max(...all);
  const slot = (W - padL - padR) / years.length;
  const bw = Math.min(26, slot * 0.32);
  const y = (v) => padT + ((H - padT - padB) * (max - v)) / max;
  const ticks = axesTicks(0, max);
  const grid = ticks
    .map((t) => `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#64748b">${niceNum(t)}</text>`)
    .join('');
  const bars = years
    .map((yr, i) => {
      const cx = padL + slot * i + slot / 2;
      const av = a[i].value, bv = b[i].value;
      return `<rect x="${(cx - bw - 2).toFixed(1)}" y="${y(av).toFixed(1)}" width="${bw}" height="${(H - padB - y(av)).toFixed(1)}" rx="3" fill="${opts.colorA || '#0e7c6b'}"><title>${yr} exports: ${fmtVal(av)} US$ bn</title></rect><rect x="${(cx + 2).toFixed(1)}" y="${y(bv).toFixed(1)}" width="${bw}" height="${(H - padB - y(bv)).toFixed(1)}" rx="3" fill="${opts.colorB || '#d97706'}"><title>${yr} imports: ${fmtVal(bv)} US$ bn</title></rect>`;
    })
    .join('');
  const xlabels = years
    .map((yr, i) => `<text x="${padL + slot * i + slot / 2}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#64748b">${yr}</text>`)
    .join('');
  const legend = `<g font-size="12" fill="#334155"><rect x="${padL}" y="2" width="12" height="12" rx="2" fill="${opts.colorA || '#0e7c6b'}"/><text x="${padL + 17}" y="12">${esc(opts.labelA || 'Series A')}</text><rect x="${padL + 130}" y="2" width="12" height="12" rx="2" fill="${opts.colorB || '#d97706'}"/><text x="${padL + 147}" y="12">${esc(opts.labelB || 'Series B')}</text></g>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.title || 'Grouped bar chart')}" class="chart">${legend}${grid}${bars}${xlabels}</svg>`;
}

// Donut with a centre total and a legend listing every slice.
export function donut(slices, opts = {}) {
  const W = opts.width || 340;
  const H = opts.height || 300;
  const cx = 120, cy = 140, r = 95, ir = 58;
  const total = slices.reduce((s, x) => s + x.value, 0);
  let acc = -Math.PI / 2;
  const paths = slices
    .map((s) => {
      const a0 = acc;
      const a1 = acc + (s.value / total) * Math.PI * 2;
      acc = a1;
      const large = a1 - a0 > Math.PI ? 1 : 0;
      const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      const xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
      const xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
      return `<path d="M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} 1 ${x1.toFixed(1)},${y1.toFixed(1)} L${xi1.toFixed(1)},${yi1.toFixed(1)} A${ir},${ir} 0 ${large} 0 ${xi0.toFixed(1)},${yi0.toFixed(1)} Z" fill="${s.color}"><title>${esc(s.label)}: ${fmtVal(s.value, 2)}% of GDP</title></path>`;
    })
    .join('');
  const legend = slices
    .map((s, i) => `<g font-size="12.5" fill="#334155"><rect x="228" y="${46 + i * 30}" width="12" height="12" rx="2" fill="${s.color}"/><text x="246" y="${56 + i * 30}">${esc(s.label)}</text><text x="246" y="${70 + i * 30}" font-weight="700" fill="#0f172a">${fmtVal(s.value, 2)}%</text></g>`)
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.title || 'Donut chart')}" class="chart">${paths}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="24" font-weight="800" fill="#0f172a">${fmtVal(total, 0)}%</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="#64748b">of GDP</text>${legend}</svg>`;
}

// Horizontal bars for the province ranking.
export function hbars(rows, opts = {}) {
  const W = opts.width || 760;
  const rowH = 44;
  const H = 20 + rows.length * rowH + 16;
  const max = Math.max(...rows.map((r) => r.value));
  const labelW = 130;
  const bar = rows
    .map((r, i) => {
      const y = 20 + i * rowH;
      const w = ((W - labelW - 90) * r.value) / max;
      return `<text x="${labelW - 8}" y="${y + 17}" text-anchor="end" font-size="13" fill="#0f172a">${esc(r.label)}</text><rect x="${labelW}" y="${y}" width="${w.toFixed(1)}" height="24" rx="4" fill="${r.color || opts.color || '#1d4e89'}"><title>${esc(r.label)}: ${fmtVal(r.value, 2)} million people</title></rect><text x="${labelW + w + 8}" y="${y + 17}" font-size="12.5" font-weight="700" fill="#0f172a">${fmtVal(r.value, 2)} m</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.title || 'Horizontal bar chart')}" class="chart">${bar}</svg>`;
}

export { esc, fmtVal, niceNum };
