// Indonesia in Figures — chart helpers.
// Two small renderers that turn a data series into an inline SVG string:
// a bar chart for level series and a line chart for rates. No libraries,
// no network: the SVG is built as text and dropped into the page.

const NS_W = 640; // viewBox width every chart shares
const NS_H = 300; // viewBox height
const PAD = { top: 26, right: 16, bottom: 44, left: 52 };

// Format a value the way the axis should show it: integers stay whole,
// small rates keep two decimals, and a leading minus becomes a real −.
function fmt(v, decimals) {
  const d = decimals === undefined ? (Math.abs(v) < 20 ? 2 : 0) : decimals;
  return v.toFixed(d).replace("-", "−");
}

// Work out a y-domain that always includes zero for bar charts, with a
// little headroom so the tallest bar never touches the top edge.
function domain(values, includeZero) {
  let lo = Math.min(...values);
  let hi = Math.max(...values);
  if (includeZero) {
    lo = Math.min(lo, 0);
    hi = Math.max(hi, 0);
  }
  if (lo === hi) {
    hi = lo + 1;
  }
  const span = hi - lo;
  return [lo - span * 0.08, hi + span * 0.14];
}

function yTicks(lo, hi, count) {
  const ticks = [];
  for (let i = 0; i <= count; i++) {
    ticks.push(lo + ((hi - lo) * i) / count);
  }
  return ticks;
}

// Shared scaffolding: horizontal gridlines with y labels, and the zero
// line drawn stronger whenever the domain crosses it.
function scaffold(lo, hi, decimals) {
  const plotW = NS_W - PAD.left - PAD.right;
  const plotH = NS_H - PAD.top - PAD.bottom;
  const y = (v) => PAD.top + plotH - ((v - lo) / (hi - lo)) * plotH;
  let out = "";
  for (const t of yTicks(lo, hi, 4)) {
    const yy = y(t).toFixed(1);
    out +=
      `<line class="grid" x1="${PAD.left}" y1="${yy}" x2="${PAD.left + plotW}" y2="${yy}"/>` +
      `<text class="axis" x="${PAD.left - 8}" y="${Number(yy) + 4}" text-anchor="end">${fmt(t, decimals)}</text>`;
  }
  if (lo < 0 && hi > 0) {
    const zy = y(0).toFixed(1);
    out += `<line class="zero" x1="${PAD.left}" y1="${zy}" x2="${PAD.left + plotW}" y2="${zy}"/>`;
  }
  return { out, y, plotW, plotH };
}

function xLabel(x, text) {
  return `<text class="axis" x="${x.toFixed(1)}" y="${NS_H - 22}" text-anchor="middle">${text}</text>`;
}

function wrap(inner, title) {
  return (
    `<svg class="chart" viewBox="0 0 ${NS_W} ${NS_H}" role="img" ` +
    `aria-label="${title}">${inner}</svg>`
  );
}

// Bar chart: one bar per point, value printed above (or below, for
// negative values) each bar, period label under the axis.
export function barChart(series, decimals) {
  const values = series.points.map((p) => p.value);
  const [lo, hi] = domain(values, true);
  const s = scaffold(lo, hi, decimals);
  const step = s.plotW / series.points.length;
  const barW = Math.min(64, step * 0.58);
  let body = s.out;
  series.points.forEach((p, i) => {
    const cx = PAD.left + step * i + step / 2;
    const top = s.y(Math.max(p.value, 0));
    const bottom = s.y(Math.min(p.value, 0));
    const cls = p.value < 0 ? "bar neg" : "bar";
    body +=
      `<rect class="${cls}" x="${(cx - barW / 2).toFixed(1)}" y="${top.toFixed(1)}" ` +
      `width="${barW.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3"/>`;
    const labelY = p.value < 0 ? bottom + 16 : top - 7;
    body += `<text class="val" x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle">${fmt(p.value, decimals)}</text>`;
    body += xLabel(cx, p.label);
  });
  return wrap(body, series.title);
}

// Line chart: a polyline with a dot and value at every point, suited to
// index-style series (HDI, population) where bars would start far from 0.
export function lineChart(series, decimals) {
  const values = series.points.map((p) => p.value);
  const [lo, hi] = domain(values, false);
  const s = scaffold(lo, hi, decimals);
  const stepX =
    series.points.length > 1 ? s.plotW / (series.points.length - 1) : 0;
  const pts = series.points.map((p, i) => {
    const x = PAD.left + stepX * i;
    return { x, y: s.y(p.value), p };
  });
  let body = s.out;
  body +=
    `<polyline class="line" points="` +
    pts.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" ") +
    `"/>`;
  for (const q of pts) {
    body += `<circle class="dot" cx="${q.x.toFixed(1)}" cy="${q.y.toFixed(1)}" r="4"/>`;
    body += `<text class="val" x="${q.x.toFixed(1)}" y="${(q.y - 10).toFixed(1)}" text-anchor="middle">${fmt(q.p.value, decimals)}</text>`;
    body += xLabel(q.x, q.p.label);
  }
  return wrap(body, series.title);
}

// Pick the chart style that reads best for a series id: population and
// HDI are levels far from zero (line), the rest are rates (bars).
export function chartFor(id, series) {
  if (id === "population") return lineChart(series, 0);
  if (id === "hdi") return lineChart(series, 2);
  return barChart(series, 2);
}
