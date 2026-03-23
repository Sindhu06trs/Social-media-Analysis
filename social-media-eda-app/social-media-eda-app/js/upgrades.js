/* ── js/upgrades.js — All 6 upgrades ── */

/* ════════════════════════════════════════════
   1. ANIMATED COUNTER on KPI cards
   ════════════════════════════════════════════ */
function animateCounter(el, target, duration = 900) {
  if (!el) return;
  const isFloat   = String(target).includes('.');
  const decimals  = isFloat ? String(target).split('.')[1].length : 0;
  const start     = 0;
  const startTime = performance.now();

  function update(now) {
    const elapsed  = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease     = 1 - Math.pow(1 - progress, 3);
    const current  = start + (target - start) * ease;
    const display  = isFloat
      ? current.toFixed(decimals)
      : Math.floor(current).toLocaleString();

    // preserve any suffix (% sign span)
    const suffix = el.querySelector('span') ? el.querySelector('span').outerHTML : '';
    el.childNodes[0].textContent = display;

    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function runKPICounters() {
  setTimeout(() => {
    document.querySelectorAll('.kpi-value').forEach(el => {
      const raw = el.childNodes[0]?.textContent?.replace(/,/g, '').trim();
      if (!raw) return;
      const num = parseFloat(raw);
      if (!isNaN(num)) animateCounter(el, num, 900);
    });
  }, 80);
}

/* ════════════════════════════════════════════
   2. EXPORT CHARTS AS PNG
   ════════════════════════════════════════════ */
function exportChartAsPNG(canvasId, filename) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) { alert('Chart not found on this page.'); return; }

  // Draw on white background
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width  = canvas.width;
  exportCanvas.height = canvas.height;
  const ctx = exportCanvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
  ctx.drawImage(canvas, 0, 0);

  const link    = document.createElement('a');
  link.download = filename + '.png';
  link.href     = exportCanvas.toDataURL('image/png');
  link.click();
}

function showExportMenu() {
  const existing = document.getElementById('exportMenuOverlay');
  if (existing) { existing.remove(); return; }

  const charts = [
    { id: 'platformChart',    label: 'Platform Bar Chart'        },
    { id: 'platformPieChart', label: 'Platform Pie Chart'        },
    { id: 'contentChart',     label: 'Content Likes Chart'       },
    { id: 'contentErChart',   label: 'Content ER Radar'          },
    { id: 'timeseriesChart',  label: 'Time Series — Likes'       },
    { id: 'erTrendChart',     label: 'Time Series — ER Trend'    },
    { id: 'postVolumeChart',  label: 'Post Volume Chart'         },
    { id: 'distChart',        label: 'Distribution Chart'        },
    { id: 'outlierChart',     label: 'Outlier Chart'             },
    { id: 'scatterChart',     label: 'Scatter Plot'              },
  ];

  const overlay = document.createElement('div');
  overlay.id = 'exportMenuOverlay';
  overlay.style.cssText = `position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.45);z-index:9999;display:flex;align-items:center;justify-content:center`;

  const modal = document.createElement('div');
  modal.style.cssText = `background:var(--bg2);border-radius:16px;padding:28px 32px;min-width:340px;max-width:420px;width:90%;border:1px solid var(--border);box-shadow:0 20px 60px rgba(0,0,0,0.25)`;

  modal.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px">
      <span style="font-family:var(--font-display);font-weight:700;font-size:16px;color:var(--text)">Export Charts as PNG</span>
      <button onclick="document.getElementById('exportMenuOverlay').remove()" style="background:none;border:none;font-size:20px;cursor:pointer;color:var(--text2);line-height:1">×</button>
    </div>
    <div style="display:flex;flex-direction:column;gap:8px">
      ${charts.map(c => `
        <button onclick="exportChartAsPNG('${c.id}','${c.label.replace(/ /g,'_')}')"
          style="display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-radius:8px;border:1px solid var(--border);background:var(--bg3);cursor:pointer;font-family:var(--font-body);font-size:13px;color:var(--text);transition:background 0.15s"
          onmouseover="this.style.background='var(--accent)';this.style.color='white'"
          onmouseout="this.style.background='var(--bg3)';this.style.color='var(--text)'">
          <span>${c.label}</span><span style="font-size:11px;opacity:0.6">↓ PNG</span>
        </button>`).join('')}
    </div>
    <button onclick="exportAllCharts()" style="margin-top:16px;width:100%;padding:11px;background:var(--accent);color:white;border:none;border-radius:8px;font-family:var(--font-body);font-size:13.5px;font-weight:600;cursor:pointer">
      ↓ Export All Charts
    </button>`;

  overlay.appendChild(modal);
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}

function exportAllCharts() {
  const ids = ['platformChart','platformPieChart','contentChart','contentErChart',
                'timeseriesChart','erTrendChart','postVolumeChart','distChart','outlierChart','scatterChart'];
  ids.forEach((id, i) => setTimeout(() => exportChartAsPNG(id, id), i * 200));
}

/* ════════════════════════════════════════════
   3. COMPARISON MODE — 2 years side by side
   ════════════════════════════════════════════ */
let compareMode  = false;
let compareYearA = '2020';
let compareYearB = '2024';

function toggleCompareMode() {
  compareMode = !compareMode;
  const btn = document.getElementById('compareModeBtn');
  if (btn) {
    btn.classList.toggle('active', compareMode);
    btn.textContent = compareMode ? '✕ Exit Compare' : '⇄ Compare Years';
  }
  rebuildCurrentPage();
}

function buildComparePanel() {
  const kpiA = KPI_BY_YEAR[compareYearA] || {};
  const kpiB = KPI_BY_YEAR[compareYearB] || {};

  const years = [];
  for (let y = 2024; y >= 2000; y--) years.push(y);
  const opts = years.map(y => `<option value="${y}" ${y==compareYearA?'selected':''}>${y}</option>`).join('');
  const opts2 = years.map(y => `<option value="${y}" ${y==compareYearB?'selected':''}>${y}</option>`).join('');

  const metrics = [
    { key: 'total_posts', label: 'Total Posts',   fmt: v => Number(v).toLocaleString() },
    { key: 'avg_likes',   label: 'Avg Likes',     fmt: v => Number(v).toLocaleString() },
    { key: 'avg_er',      label: 'Eng. Rate',     fmt: v => v + '%' },
    { key: 'avg_reach',   label: 'Avg Reach',     fmt: v => Number(v).toLocaleString() },
  ];

  const rows = metrics.map(m => {
    const vA = kpiA[m.key] || 0;
    const vB = kpiB[m.key] || 0;
    const diff = vA > 0 ? (((vB - vA) / vA) * 100).toFixed(1) : '—';
    const up   = parseFloat(diff) >= 0;
    const pctA = vA + vB > 0 ? (vA / (vA + vB) * 100) : 50;
    const pctB = 100 - pctA;
    return `
      <tr>
        <td style="padding:10px 12px;font-size:12px;color:var(--text3);font-weight:600;text-transform:uppercase;letter-spacing:0.8px;white-space:nowrap">${m.label}</td>
        <td style="padding:10px 12px;text-align:right;font-family:var(--font-display);font-weight:700;font-size:16px;color:#e84d2f">${m.fmt(vA)}</td>
        <td style="padding:10px 24px;min-width:160px">
          <div style="display:flex;height:8px;border-radius:4px;overflow:hidden;gap:2px">
            <div style="width:${pctA.toFixed(1)}%;background:#e84d2f;border-radius:4px 0 0 4px;transition:width 0.8s ease"></div>
            <div style="width:${pctB.toFixed(1)}%;background:#2563eb;border-radius:0 4px 4px 0;transition:width 0.8s ease"></div>
          </div>
        </td>
        <td style="padding:10px 12px;text-align:left;font-family:var(--font-display);font-weight:700;font-size:16px;color:#2563eb">${m.fmt(vB)}</td>
        <td style="padding:10px 12px;text-align:center;font-size:12px;font-weight:600;color:${up?'#22c55e':'#ef4444'}">${diff !== '—' ? (up?'▲':'▼') + ' ' + Math.abs(diff) + '%' : '—'}</td>
      </tr>`;
  }).join('');

  return `
    <div style="background:var(--bg2);border:1px solid var(--border);border-radius:16px;padding:24px 28px;margin-bottom:28px;box-shadow:var(--card-shadow)">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:12px">
        <span style="font-family:var(--font-display);font-weight:700;font-size:15px;color:var(--text)">Year Comparison</span>
        <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px">
            <span style="width:12px;height:12px;border-radius:50%;background:#e84d2f;display:inline-block"></span>
            <select onchange="compareYearA=this.value;document.getElementById('comparePanel').outerHTML=buildComparePanel();rebuildCurrentPage()" style="padding:5px 10px;border-radius:8px;border:1px solid var(--border);background:var(--bg3);font-family:var(--font-body);font-size:13px;color:var(--text);cursor:pointer">${opts}</select>
          </div>
          <span style="color:var(--text3);font-size:13px">vs</span>
          <div style="display:flex;align-items:center;gap:8px">
            <span style="width:12px;height:12px;border-radius:50%;background:#2563eb;display:inline-block"></span>
            <select onchange="compareYearB=this.value;document.getElementById('comparePanel').outerHTML=buildComparePanel();rebuildCurrentPage()" style="padding:5px 10px;border-radius:8px;border:1px solid var(--border);background:var(--bg3);font-family:var(--font-body);font-size:13px;color:var(--text);cursor:pointer">${opts2}</select>
          </div>
        </div>
      </div>
      <div id="comparePanel" style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse">
          <thead>
            <tr style="border-bottom:1px solid var(--border)">
              <th style="padding:8px 12px;text-align:left;font-size:10.5px;color:var(--text3);font-weight:600;text-transform:uppercase;letter-spacing:1px">Metric</th>
              <th style="padding:8px 12px;text-align:right;font-size:10.5px;color:#e84d2f;font-weight:600">${compareYearA}</th>
              <th style="padding:8px 24px;font-size:10.5px;color:var(--text3);font-weight:600;text-align:center">Distribution</th>
              <th style="padding:8px 12px;text-align:left;font-size:10.5px;color:#2563eb;font-weight:600">${compareYearB}</th>
              <th style="padding:8px 12px;text-align:center;font-size:10.5px;color:var(--text3);font-weight:600">Growth</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

/* ════════════════════════════════════════════
   4. LIVE SEARCH / KEYWORD FILTER
   ════════════════════════════════════════════ */
let searchKeyword = '';

function handleSearch(val) {
  searchKeyword = val.toLowerCase().trim();
  highlightSearchMatches();
}

function highlightSearchMatches() {
  document.querySelectorAll('.chart-card-title, .chart-card-sub, .kpi-label, .ic-label, .ic-val, .ic-sub, .plat-name').forEach(el => {
    el.style.removeProperty('background');
    el.style.removeProperty('outline');
    el.style.removeProperty('border-radius');
    el.style.removeProperty('opacity');
  });

  if (!searchKeyword) return;

  let found = 0;
  document.querySelectorAll('.chart-card-title, .chart-card-sub, .kpi-label, .ic-label, .ic-val, .ic-sub, .plat-name').forEach(el => {
    if (el.textContent.toLowerCase().includes(searchKeyword)) {
      el.closest('.chart-card, .kpi-card, .insight-chip') ?.style.setProperty('outline', '2px solid var(--accent)');
      el.closest('.chart-card, .kpi-card, .insight-chip') ?.style.setProperty('border-radius', '14px');
      found++;
    }
  });

  const counter = document.getElementById('searchResultCount');
  if (counter) counter.textContent = found > 0 ? `${found} match${found > 1 ? 'es' : ''}` : 'No matches';
}

function buildSearchBar() {
  return `
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;background:var(--bg2);border:1px solid var(--border);border-radius:40px;padding:8px 18px;box-shadow:var(--card-shadow)">
      <span style="font-size:15px;color:var(--text3)">⌕</span>
      <input type="text" id="globalSearch" placeholder="Search charts, metrics, platforms…"
        oninput="handleSearch(this.value)"
        style="flex:1;border:none;background:transparent;outline:none;font-family:var(--font-body);font-size:13.5px;color:var(--text);min-width:0"
        value="${searchKeyword}"/>
      <span id="searchResultCount" style="font-size:11px;color:var(--text3);white-space:nowrap"></span>
      ${searchKeyword ? `<button onclick="document.getElementById('globalSearch').value='';handleSearch('')" style="background:none;border:none;cursor:pointer;color:var(--text3);font-size:16px;line-height:1;padding:0">×</button>` : ''}
    </div>`;
}

/* ════════════════════════════════════════════
   5. PROGRESS BAR — data growth over years
   ════════════════════════════════════════════ */
function buildGrowthBar() {
  const yr   = activeYear === 'all' ? null : parseInt(activeYear);
  const minY = 2000, maxY = 2024;
  const pct  = yr ? ((yr - minY) / (maxY - minY) * 100).toFixed(1) : 100;

  const milestones = [
    { year: 2003, label: 'LinkedIn', pct: ((2003-2000)/(maxY-minY)*100) },
    { year: 2004, label: 'Facebook', pct: ((2004-2000)/(maxY-minY)*100) },
    { year: 2006, label: 'Twitter',  pct: ((2006-2000)/(maxY-minY)*100) },
    { year: 2010, label: 'Instagram',pct: ((2010-2000)/(maxY-minY)*100) },
    { year: 2016, label: 'TikTok',   pct: ((2016-2000)/(maxY-minY)*100) },
    { year: 2020, label: 'COVID',    pct: ((2020-2000)/(maxY-minY)*100) },
  ];

  const maxPosts = KPI_BY_YEAR['2024']?.total_posts || 1;
  const curPosts = yr ? (KPI_BY_YEAR[String(yr)]?.total_posts || 0) : KPI_BY_YEAR['all']?.total_posts || 0;
  const growthPct = ((curPosts / maxPosts) * 100).toFixed(1);

  return `
    <div style="background:var(--bg2);border:1px solid var(--border);border-radius:14px;padding:18px 22px;margin-bottom:20px;box-shadow:var(--card-shadow)">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <span style="font-family:var(--font-display);font-weight:700;font-size:13px;color:var(--text)">Platform Growth Timeline</span>
        <span style="font-size:12px;color:var(--text2)">${yr ? yr : '2000–2024'} · <b style="color:var(--accent)">${growthPct}%</b> of peak volume</span>
      </div>
      <div style="position:relative;height:8px;background:var(--bg3);border-radius:4px;margin-bottom:28px">
        <div style="position:absolute;left:0;top:0;height:100%;width:${pct}%;background:linear-gradient(90deg,var(--accent),var(--accent2));border-radius:4px;transition:width 0.6s ease"></div>
        ${milestones.map(m => `
          <div style="position:absolute;left:${m.pct}%;top:-3px;transform:translateX(-50%)">
            <div style="width:2px;height:14px;background:var(--border);margin:0 auto"></div>
            <div style="position:absolute;top:18px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:9.5px;color:var(--text3);font-weight:600">${m.label}</div>
          </div>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--text3)">
        <span>2000</span><span>2006</span><span>2012</span><span>2018</span><span>2024</span>
      </div>
    </div>`;
}

/* ════════════════════════════════════════════
   6. PLATFORM ICONS (SVG) instead of dots
   ════════════════════════════════════════════ */
const PLATFORM_ICONS = {
  Instagram: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="flex-shrink:0"><rect x="2" y="2" width="20" height="20" rx="5" fill="#e1306c"/><circle cx="12" cy="12" r="4.5" stroke="white" stroke-width="1.8" fill="none"/><circle cx="17.2" cy="6.8" r="1.2" fill="white"/></svg>`,
  Twitter:   `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="flex-shrink:0"><rect width="24" height="24" rx="5" fill="#1da1f2"/><path d="M18 7.5c-.6.3-1.2.4-1.9.5.7-.4 1.2-1 1.4-1.8-.6.4-1.3.6-2 .8-.6-.6-1.5-1-2.4-1-1.8 0-3.3 1.5-3.3 3.3 0 .3 0 .5.1.7-2.7-.1-5.2-1.4-6.8-3.4-.3.5-.4 1-.4 1.6 0 1.1.6 2.1 1.4 2.7-.5 0-1-.2-1.5-.4v.1c0 1.6 1.1 2.9 2.6 3.2-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.2 3 2.2-1.1.9-2.5 1.4-4 1.4H6c1.4.9 3.1 1.4 4.9 1.4 5.9 0 9.1-4.9 9.1-9.1v-.4c.6-.5 1.1-1 1.5-1.6l-.5-.2z" fill="white"/></svg>`,
  Facebook:  `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="flex-shrink:0"><rect width="24" height="24" rx="5" fill="#1877f2"/><path d="M13.5 21v-7.5h2.5l.4-3H13.5V8.5c0-.8.4-1.5 1.7-1.5H17V4.3s-1.2-.2-2.3-.2c-2.3 0-3.8 1.4-3.8 3.9V10.5H8.5v3H11V21h2.5z" fill="white"/></svg>`,
  LinkedIn:  `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="flex-shrink:0"><rect width="24" height="24" rx="5" fill="#0a66c2"/><path d="M7.5 9.5h-2V17h2V9.5zm-1-3.5a1.2 1.2 0 100 2.4A1.2 1.2 0 006.5 6zm9 3.3c-1.1 0-1.8.6-2.1 1.1V9.5h-2V17h2v-3.9c0-.9.5-1.6 1.4-1.6.9 0 1.2.7 1.2 1.6V17h2v-4.1c0-2.2-1.2-3.6-2.5-3.6z" fill="white"/></svg>`,
  TikTok:    `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" style="flex-shrink:0"><rect width="24" height="24" rx="5" fill="#111"/><path d="M17 8.5c-1-.6-1.7-1.6-1.9-2.8h-2V15c0 1-.8 1.8-1.8 1.8s-1.8-.8-1.8-1.8.8-1.8 1.8-1.8c.2 0 .4 0 .5.1V11c-.2 0-.4-.1-.5-.1-2.1 0-3.8 1.7-3.8 3.8S9.2 18.5 11.3 18.5s3.8-1.7 3.8-3.8V10c.8.6 1.8.9 2.9.9V8.7c-.4-.1-.7-.1-1-.2z" fill="white"/></svg>`,
};

function getPlatformIcon(name) {
  return PLATFORM_ICONS[name] || `<span style="width:10px;height:10px;border-radius:50%;background:${(PLAT_COLORS||{})[name]||'#888'};display:inline-block;flex-shrink:0"></span>`;
}
