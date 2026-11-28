// Angka Indonesia — charts drawn in code on <canvas>.
// No chart library, no network: every pixel comes from data.js.

const TEAL = '#0e6b6b';
const AMBER = '#c77f1a';
const INK = '#14202b';
const MUTED = '#66788a';
const GRID = '#d9e1e8';

function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = Math.max(1, Math.round(width * dpr));
  canvas.height = Math.max(1, Math.round(height * dpr));
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  ctx.font = '12px -apple-system, "Segoe UI", Roboto, sans-serif';
  return { ctx, width, height };
}

function niceMax(max) {
  if (max <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

// Vertical bar chart with value labels. `series` is [{label, value}].
// `unit` is appended to the value labels (e.g. "%"). Negative values
// draw below the zero line.
export function drawBars(canvas, series, unit) {
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { top: 26, right: 12, bottom: 28, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const values = series.map((s) => s.value);
  const min = Math.min(0, ...values);
  const max = Math.max(...values);
  const span = (max - min) || 1;
  const zeroY = pad.top + ((max - 0) / span) * plotH;
  const y = (v) => pad.top + ((max - v) / span) * plotH;

  // Gridlines and y-axis labels.
  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = min + ((max - min) * i) / ticks;
    const yy = y(v);
    ctx.beginPath();
    ctx.moveTo(pad.left, yy);
    ctx.lineTo(width - pad.right, yy);
    ctx.stroke();
    ctx.fillText(formatTick(v, unit), pad.left - 8, yy);
  }
  // Zero line.
  ctx.strokeStyle = INK;
  ctx.beginPath();
  ctx.moveTo(pad.left, zeroY);
  ctx.lineTo(width - pad.right, zeroY);
  ctx.stroke();

  // Bars.
  const slot = plotW / series.length;
  const barW = Math.min(56, slot * 0.62);
  series.forEach((s, i) => {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const top = y(Math.max(s.value, 0));
    const bottom = y(Math.min(s.value, 0));
    ctx.fillStyle = s.value < 0 ? '#b3372e' : TEAL;
    ctx.fillRect(x, top, barW, Math.max(2, bottom - top));
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    if (s.value < 0) {
      // A negative bar hangs below the zero line, so its label sits just
      // above that line instead of colliding with the year labels.
      ctx.textBaseline = 'bottom';
      ctx.fillText(formatValue(s.value, unit), x + barW / 2, zeroY - 5);
    } else {
      ctx.textBaseline = 'bottom';
      ctx.fillText(formatValue(s.value, unit), x + barW / 2, top - 5);
    }
    ctx.fillStyle = MUTED;
    ctx.textBaseline = 'top';
    ctx.fillText(String(s.label), x + barW / 2, height - pad.bottom + 8);
  });
}

// Line chart with dots and value labels. `series` is [{label, value}].
export function drawLine(canvas, series, unit, color) {
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { top: 26, right: 16, bottom: 28, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const values = series.map((s) => s.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = Math.min(0, min - (max - min) * 0.15);
  const hi = max + (max - min) * 0.2;
  const span = (hi - lo) || 1;
  const y = (v) => pad.top + ((hi - v) / span) * plotH;
  const x = (i) => pad.left + (plotW * i) / (series.length - 1);

  ctx.strokeStyle = GRID;
  ctx.fillStyle = MUTED;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  const ticks = 4;
  for (let i = 0; i <= ticks; i++) {
    const v = lo + ((hi - lo) * i) / ticks;
    const yy = y(v);
    ctx.beginPath();
    ctx.moveTo(pad.left, yy);
    ctx.lineTo(width - pad.right, yy);
    ctx.stroke();
    ctx.fillText(formatTick(v, unit), pad.left - 8, yy);
  }

  const lineColor = color || AMBER;
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  series.forEach((s, i) => {
    if (i === 0) ctx.moveTo(x(i), y(s.value));
    else ctx.lineTo(x(i), y(s.value));
  });
  ctx.stroke();
  ctx.lineWidth = 1;

  series.forEach((s, i) => {
    ctx.fillStyle = lineColor;
    ctx.beginPath();
    ctx.arc(x(i), y(s.value), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(x(i), y(s.value), 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(formatValue(s.value, unit), x(i), y(s.value) - 9);
    ctx.fillStyle = MUTED;
    ctx.textBaseline = 'top';
    ctx.fillText(String(s.label), x(i), height - pad.bottom + 8);
  });
}

// Horizontal bar chart for ranked lists (regions, provinces).
// `series` is [{label, value}] already sorted, largest first.
export function drawHbars(canvas, series, formatFn) {
  const { ctx, width, height } = setupCanvas(canvas);
  const pad = { top: 8, right: 90, bottom: 8, left: 118 };
  const plotW = width - pad.left - pad.right;
  const max = Math.max(...series.map((s) => s.value));
  const rowH = (height - pad.top - pad.bottom) / series.length;
  const barH = Math.min(20, rowH * 0.55);
  series.forEach((s, i) => {
    const cy = pad.top + rowH * i + rowH / 2;
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    ctx.fillText(s.label, pad.left - 10, cy);
    ctx.fillStyle = TEAL;
    const w = Math.max(2, (s.value / max) * plotW);
    ctx.fillRect(pad.left, cy - barH / 2, w, barH);
    ctx.fillStyle = MUTED;
    ctx.textAlign = 'left';
    ctx.fillText(formatFn(s.value), pad.left + w + 8, cy);
  });
}

function formatValue(v, unit) {
  const rounded = Math.abs(v) >= 100 ? Math.round(v * 10) / 10 : Math.round(v * 100) / 100;
  const text = String(rounded).replace('.', ',');
  return unit ? `${text}${unit}` : text;
}

function formatTick(v, unit) {
  const rounded = Math.round(v * 10) / 10;
  return unit ? `${rounded}${unit}` : String(rounded);
}
