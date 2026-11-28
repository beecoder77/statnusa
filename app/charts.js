// Canvas chart renderers, written for this site only. No chart
// library is used: every chart is drawn with the 2D canvas API, so
// the first load stays small and every pixel is our own code.

const INK = '#17324a';
const GRID = '#d9e2ea';
const TEAL = '#0e7490';
const AMBER = '#d97706';
const ROSE = '#be123c';
const GREEN = '#15803d';

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function axes(ctx, w, h, pad) {
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad.left, pad.top);
  ctx.lineTo(pad.left, h - pad.bottom);
  ctx.lineTo(w - pad.right, h - pad.bottom);
  ctx.stroke();
}

function yLabel(ctx, text, x, y) {
  ctx.fillStyle = '#5b7286';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
}

export function drawBarChart(canvas, series, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pad = { left: 44, right: 12, top: 12, bottom: 26 };
  const values = series.map((p) => p.value);
  const max = Math.max(...values, 0);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const zeroY = pad.top + ((max - 0) / span) * (h - pad.top - pad.bottom);
  axes(ctx, w, h, pad);
  const slot = (w - pad.left - pad.right) / series.length;
  const barW = Math.min(42, slot * 0.55);
  series.forEach((p, i) => {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const y = pad.top + ((max - p.value) / span) * (h - pad.top - pad.bottom);
    const bh = zeroY - y;
    ctx.fillStyle = p.value < 0 ? ROSE : p.highlight ? AMBER : TEAL;
    ctx.fillRect(x, Math.min(y, zeroY), barW, Math.abs(bh));
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(
      p.value.toLocaleString('id-ID', { maximumFractionDigits: 2 }),
      x + barW / 2,
      Math.min(y, zeroY) - 4,
    );
    ctx.fillStyle = '#5b7286';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(String(p.year), x + barW / 2, h - pad.bottom + 6);
  });
  ctx.strokeStyle = '#94a3b8';
  ctx.beginPath();
  ctx.moveTo(pad.left, zeroY);
  ctx.lineTo(w - pad.right, zeroY);
  ctx.stroke();
  yLabel(ctx, String(max), pad.left - 6, pad.top + 6);
  yLabel(ctx, '0', pad.left - 6, zeroY);
  if (opts.caption) {
    ctx.fillStyle = '#5b7286';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(opts.caption, pad.left, 2);
  }
}

export function drawLineChart(canvas, series, opts = {}) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pad = { left: 44, right: 14, top: 12, bottom: 26 };
  const values = series.map((p) => p.value);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const lo = min - span * 0.15;
  const hi = max + span * 0.15;
  const xAt = (i) =>
    pad.left + (i / (series.length - 1)) * (w - pad.left - pad.right);
  const yAt = (v) =>
    pad.top + ((hi - v) / (hi - lo)) * (h - pad.top - pad.bottom);
  axes(ctx, w, h, pad);
  ctx.strokeStyle = GRID;
  [0.25, 0.5, 0.75].forEach((f) => {
    const y = pad.top + f * (h - pad.top - pad.bottom);
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();
  });
  ctx.strokeStyle = opts.color || TEAL;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  series.forEach((p, i) => {
    if (i === 0) ctx.moveTo(xAt(i), yAt(p.value));
    else ctx.lineTo(xAt(i), yAt(p.value));
  });
  ctx.stroke();
  series.forEach((p, i) => {
    ctx.fillStyle = opts.color || TEAL;
    ctx.beginPath();
    ctx.arc(xAt(i), yAt(p.value), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(
      p.value.toLocaleString('id-ID', { maximumFractionDigits: 2 }),
      xAt(i),
      yAt(p.value) - 8,
    );
    ctx.fillStyle = '#5b7286';
    ctx.font = '11px system-ui, sans-serif';
    ctx.textBaseline = 'top';
    ctx.fillText(String(p.year), xAt(i), h - pad.bottom + 6);
  });
  yLabel(ctx, String(max), pad.left - 6, pad.top + 6);
  yLabel(ctx, String(min), pad.left - 6, h - pad.bottom - 6);
}

export function drawDonut(canvas, parts) {
  const { ctx, w, h } = setupCanvas(canvas);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const colors = [TEAL, AMBER, GREEN, '#7c3aed', ROSE, '#64748b'];
  let start = -Math.PI / 2;
  parts.forEach((p, i) => {
    const sweep = (p.share / 100) * Math.PI * 2;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, start, start + sweep);
    ctx.closePath();
    ctx.fill();
    start += sweep;
  });
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('100%', cx, cy - 8);
  ctx.fillStyle = '#5b7286';
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillText('PDB 2024', cx, cy + 10);
}
