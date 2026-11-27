// Hearth Budget — hand-drawn SVG charts (no library): a spending donut and a
// grouped income-vs-spending bar chart.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

export function donutChart(parts, opts) {
  // parts: [{label, value, color}] — drawn as stroke arcs on a circle.
  const size = 240, r = 88, cx = size / 2, cy = size / 2, stroke = 34;
  const total = parts.reduce((s, p) => s + p.value, 0) || 1;
  const C = 2 * Math.PI * r;
  let offset = 0;
  let arcs = '';
  for (const p of parts) {
    const frac = p.value / total;
    const len = Math.max(0, frac * C - 2);
    arcs += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="${stroke}" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"></circle>`;
    offset += frac * C;
  }
  const legend = parts.map((p) =>
    `<div class="legend-row"><span class="legend-swatch" style="background:${p.color}"></span>
     <span class="legend-name">${esc(p.label)}</span>
     <span class="legend-val">${opts.format(p.value)} · ${Math.round((p.value / total) * 100)}%</span></div>`).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" class="chart donut" role="img" aria-label="${esc(opts.title || 'Spending by category')}">
      ${arcs}
      <text x="${cx}" y="${cy - 4}" class="donut-total" text-anchor="middle">${esc(opts.centerTop)}</text>
      <text x="${cx}" y="${cy + 18}" class="donut-sub" text-anchor="middle">${esc(opts.centerSub)}</text>
    </svg>
    <div class="donut-legend">${legend}</div>
  </div>`;
}

export function groupedBars(rows, opts) {
  // rows: [{label, a, b}] — two bars per row (income, spent).
  const w = 720, rowH = 44, labelW = 44, top = 8;
  const h = rows.length * rowH + top + 4;
  const max = Math.max(...rows.flatMap((r) => [r.a, r.b]), 0) || 1;
  const barMax = w - labelW - 90;
  let out = `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(opts.title || 'Income versus spending')}">`;
  rows.forEach((r, i) => {
    const y = top + i * rowH;
    const aw = (r.a / max) * barMax, bw = (r.b / max) * barMax;
    out += `<text x="${labelW - 8}" y="${y + 22}" class="chart-label" text-anchor="end">${esc(r.label)}</text>`;
    out += `<rect x="${labelW}" y="${y + 2}" width="${aw.toFixed(1)}" height="13" rx="3" fill="#2e9e6b"></rect>`;
    out += `<rect x="${labelW}" y="${y + 19}" width="${bw.toFixed(1)}" height="13" rx="3" fill="#d95f76"></rect>`;
    out += `<text x="${labelW + Math.max(aw, bw) + 8}" y="${y + 22}" class="chart-value">${esc(opts.format(r.a - r.b))} left</text>`;
  });
  out += '</svg>';
  out += `<div class="chart-legend"><span class="legend-item"><span class="legend-swatch" style="background:#2e9e6b"></span>Income</span><span class="legend-item"><span class="legend-swatch" style="background:#d95f76"></span>Spent</span></div>`;
  return out;
}
