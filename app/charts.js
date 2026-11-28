// Hand-drawn SVG charts for Indonesia in Numbers.
// No chart library: every bar and line is computed here from the data,
// so the charts are small, fast and fully self-contained.

const NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs, text) {
  const node = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs || {})) node.setAttribute(key, value);
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function fmt(n, decimals) {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals === undefined ? 0 : decimals,
    maximumFractionDigits: decimals === undefined ? 2 : decimals,
  });
}

// Vertical bar chart. series: [{label, value}], valueLabel formats a value.
// An empty series renders an empty chart rather than throwing.
export function barChart(series, opts) {
  if (!series || series.length === 0) {
    const empty = document.createElementNS(NS, 'svg');
    empty.setAttribute('viewBox', '0 0 640 300');
    return empty;
  }
  const o = Object.assign({ width: 640, height: 300, color: '#0e6b5c', format: (v) => fmt(v, 1), unit: '' }, opts || {});
  const axisFmt = o.axisFormat || o.format;
  const padL = 56, padR = 14, padT = 30, padB = 34;
  const w = o.width, h = o.height;
  const innerW = w - padL - padR, innerH = h - padT - padB;
  const min = Math.min(0, ...series.map((s) => s.value));
  const max = Math.max(...series.map((s) => s.value));
  const span = max - min || 1;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': o.label || 'Bar chart', class: 'chart' });
  const zeroY = padT + innerH * (1 - (0 - min) / span);
  // Gridlines at 0, 25, 50, 75, 100% of the span.
  for (let i = 0; i <= 4; i++) {
    const v = min + (span * i) / 4;
    const y = padT + innerH * (1 - (v - min) / span);
    svg.appendChild(el('line', { x1: padL, y1: y, x2: w - padR, y2: y, stroke: '#e3ddd2', 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: padL - 8, y: y + 4, 'text-anchor': 'end', class: 'axis' }, axisFmt(v)));
  }
  const slot = innerW / series.length;
  const barW = Math.min(64, slot * 0.58);
  series.forEach((s, i) => {
    const cx = padL + slot * i + slot / 2;
    const y = padT + innerH * (1 - (s.value - min) / span);
    const top = Math.min(y, zeroY), height = Math.abs(zeroY - y);
    svg.appendChild(el('rect', {
      x: cx - barW / 2, y: top, width: barW, height: Math.max(height, 2),
      rx: 4, fill: s.value < 0 ? '#c0392b' : o.color,
    }));
    svg.appendChild(el('text', { x: cx, y: top - 7, 'text-anchor': 'middle', class: 'value' }, o.format(s.value)));
    svg.appendChild(el('text', { x: cx, y: h - 10, 'text-anchor': 'middle', class: 'axis' }, s.label));
  });
  svg.appendChild(el('line', { x1: padL, y1: zeroY, x2: w - padR, y2: zeroY, stroke: '#8a8478', 'stroke-width': 1 }));
  return svg;
}

// Line chart with dots and value labels. series: [{label, value}].
export function lineChart(series, opts) {
  const o = Object.assign({ width: 640, height: 300, color: '#0e6b5c', format: (v) => fmt(v, 1) }, opts || {});
  const axisFmt = o.axisFormat || o.format;
  const padL = 56, padR = 20, padT = 30, padB = 34;
  const w = o.width, h = o.height;
  const innerW = w - padL - padR, innerH = h - padT - padB;
  const values = series.map((s) => s.value);
  const min = Math.min(...values), max = Math.max(...values);
  const lo = min - (max - min) * 0.15, hi = max + (max - min) * 0.15;
  const span = hi - lo || 1;
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': o.label || 'Line chart', class: 'chart' });
  for (let i = 0; i <= 4; i++) {
    const v = lo + (span * i) / 4;
    const y = padT + innerH * (1 - (v - lo) / span);
    svg.appendChild(el('line', { x1: padL, y1: y, x2: w - padR, y2: y, stroke: '#e3ddd2', 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: padL - 8, y: y + 4, 'text-anchor': 'end', class: 'axis' }, axisFmt(v)));
  }
  const step = series.length > 1 ? innerW / (series.length - 1) : 0;
  const pts = series.map((s, i) => {
    const x = padL + step * i;
    const y = padT + innerH * (1 - (s.value - lo) / span);
    return { x, y, s };
  });
  const path = pts.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
  svg.appendChild(el('path', { d: path, fill: 'none', stroke: o.color, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
  pts.forEach((p) => {
    svg.appendChild(el('circle', { cx: p.x, cy: p.y, r: 5, fill: '#fff', stroke: o.color, 'stroke-width': 3 }));
    svg.appendChild(el('text', { x: p.x, y: p.y - 12, 'text-anchor': 'middle', class: 'value' }, o.format(p.s.value)));
    svg.appendChild(el('text', { x: p.x, y: h - 10, 'text-anchor': 'middle', class: 'axis' }, p.s.label));
  });
  return svg;
}

// Horizontal bars for a ranked list. series: [{label, value}], sorted already.
export function hbarChart(series, opts) {
  const o = Object.assign({ width: 640, rowH: 44, color: '#0e6b5c', format: (v) => fmt(v, 2) }, opts || {});
  const padL = 130, padR = 70, padT = 8, padB = 8;
  const w = o.width, h = padT + padB + series.length * o.rowH;
  const max = Math.max(...series.map((s) => s.value));
  const svg = el('svg', { viewBox: `0 0 ${w} ${h}`, role: 'img', 'aria-label': o.label || 'Ranked bars', class: 'chart' });
  series.forEach((s, i) => {
    const y = padT + i * o.rowH + 8;
    const barW = ((w - padL - padR) * s.value) / max;
    svg.appendChild(el('text', { x: padL - 10, y: y + 13, 'text-anchor': 'end', class: 'hbar-label' }, s.label));
    svg.appendChild(el('rect', { x: padL, y, width: Math.max(barW, 3), height: 22, rx: 4, fill: i === 0 ? '#e8a33d' : o.color }));
    svg.appendChild(el('text', { x: padL + barW + 8, y: y + 16, class: 'value' }, o.format(s.value)));
  });
  return svg;
}

// Donut segments for shares that sum to ~100. parts: [{label, value, color}].
export function donut(parts, opts) {
  const o = Object.assign({ size: 260, thickness: 34 }, opts || {});
  const cx = o.size / 2, cy = o.size / 2, r = cx - o.thickness / 2 - 4;
  const total = parts.reduce((a, p) => a + p.value, 0);
  const svg = el('svg', { viewBox: `0 0 ${o.size} ${o.size}`, role: 'img', 'aria-label': o.label || 'Donut chart', class: 'chart donut' });
  let angle = -Math.PI / 2;
  parts.forEach((p) => {
    const frac = p.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    svg.appendChild(el('path', {
      d: `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`,
      fill: 'none', stroke: p.color, 'stroke-width': o.thickness,
    }));
    angle = a1;
  });
  const centre = el('text', { x: cx, y: cy - 2, 'text-anchor': 'middle', class: 'donut-centre' }, o.centre || '');
  svg.appendChild(centre);
  svg.appendChild(el('text', { x: cx, y: cy + 20, 'text-anchor': 'middle', class: 'donut-sub' }, o.sub || ''));
  return svg;
}
