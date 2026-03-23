/* ── js/heatmap.js — Correlation matrix SVG renderer ── */

function corrColor(v) {
  if (v === 0) return 'transparent';
  if (v === 1.00) return isDark() ? '#1a3a1a' : '#e8f5e9';
  if (v > 0) {
    const t = v;
    const r = Math.round(34  + (134 - 34)  * t);
    const g = Math.round(139 + (197 - 139) * t);
    const b = 34;
    return `rgba(${r},${g},${b},${0.2 + t * 0.6})`;
  } else {
    const t = -v;
    return `rgba(220,53,69,${0.15 + t * 0.55})`;
  }
}

function buildCorrelationHeatmap() {
  const el = document.getElementById('heatmapContainer');
  if (!el) return;

  const labels    = CORR_DATA.labels;
  const n         = labels.length;
  const cellSize  = 64;
  const labelCol  = 90;

  let html = `<table style="border-collapse:collapse;font-size:11px;font-family:'DM Sans',sans-serif">`;

  // Header row
  html += `<tr><td style="width:${labelCol}px"></td>`;
  labels.forEach(l => {
    html += `<td style="text-align:center;padding:4px 2px;color:var(--text2);font-size:10px;width:${cellSize}px">${l}</td>`;
  });
  html += '</tr>';

  // Data rows (lower triangle)
  for (let i = 0; i < n; i++) {
    html += `<tr>
      <td style="text-align:right;padding-right:10px;color:var(--text2);font-size:10px;white-space:nowrap">${labels[i]}</td>`;
    for (let j = 0; j < n; j++) {
      const v   = CORR_DATA.values[i][j];
      const bg  = corrColor(v);
      const show = i >= j;
      const txt  = show ? v.toFixed(2) : '';
      const txtColor = Math.abs(v) > 0.5
        ? (isDark() ? '#e0ffe0' : '#1a3a1a')
        : 'var(--text2)';
      const fw = Math.abs(v) > 0.6 ? '600' : '400';
      html += `<td style="width:${cellSize}px;height:${cellSize}px;text-align:center;background:${bg};
        border:1px solid var(--border);font-weight:${fw};color:${txtColor}">${txt}</td>`;
    }
    html += '</tr>';
  }

  html += '</table>';
  el.innerHTML = html;
}
