/* ── js/upgrades2.js — Round 2 upgrades ── */

/* ════════════════════════════════════════════
   1. DARK/LIGHT AUTO-DETECT FROM SYSTEM
   ════════════════════════════════════════════ */
function initSystemTheme() {
  const saved = localStorage.getItem('eda_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const useDark = saved ? saved === 'dark' : prefersDark;
  if (useDark) {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.getElementById('themeToggle')?.classList.add('on');
    document.getElementById('themeToggleSidebar')?.classList.add('on');
    const lbl = document.getElementById('themeLabel');
    if (lbl) lbl.textContent = 'Dark';
  }
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (!localStorage.getItem('eda_theme')) {
      document.documentElement.setAttribute('data-theme', e.matches ? 'dark' : '');
      document.getElementById('themeToggle')?.classList.toggle('on', e.matches);
      document.getElementById('themeToggleSidebar')?.classList.toggle('on', e.matches);
      rebuildCurrentPage();
    }
  });
}

function saveThemePreference() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  localStorage.setItem('eda_theme', isDark ? 'dark' : 'light');
}

/* ════════════════════════════════════════════
   2. SMOOTH PAGE TRANSITION ANIMATIONS
   ════════════════════════════════════════════ */
function animatePageIn() {
  const page = document.querySelector('.page.active');
  if (!page) return;
  page.style.opacity = '0';
  page.style.transform = 'translateY(16px)';
  requestAnimationFrame(() => {
    page.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    page.style.opacity = '1';
    page.style.transform = 'translateY(0)';
  });

  // Stagger children
  const cards = page.querySelectorAll('.kpi-card, .chart-card, .insight-chip');
  cards.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(12px)';
    setTimeout(() => {
      el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 60 + i * 40);
  });
}

/* ════════════════════════════════════════════
   3. COLLAPSIBLE SIDEBAR
   ════════════════════════════════════════════ */
let sidebarCollapsed = false;

function toggleSidebar() {
  sidebarCollapsed = !sidebarCollapsed;
  const sidebar = document.querySelector('.sidebar');
  const main    = document.querySelector('.main');
  const btn     = document.getElementById('sidebarToggleBtn');

  if (sidebarCollapsed) {
    sidebar.style.width = '60px';
    sidebar.style.overflow = 'hidden';
    main.style.marginLeft = '60px';
    if (btn) btn.textContent = '→';
    sidebar.querySelectorAll('.nav-item span:not(.nav-icon), .nav-section-label, .sidebar-logo span, .sidebar-logo small, .theme-toggle span, #compareModeBtn span:not(.nav-icon), #exportAllBtn span:not(.nav-icon), .nav-item:not(:has(.nav-icon))').forEach(el => {
      el.style.opacity = '0';
      el.style.width   = '0';
      el.style.overflow = 'hidden';
    });
  } else {
    sidebar.style.width = '220px';
    sidebar.style.overflow = '';
    main.style.marginLeft = '220px';
    if (btn) btn.textContent = '←';
    sidebar.querySelectorAll('.nav-item span:not(.nav-icon), .nav-section-label, .sidebar-logo span, .sidebar-logo small, .theme-toggle span, #compareModeBtn span:not(.nav-icon), #exportAllBtn span:not(.nav-icon)').forEach(el => {
      el.style.opacity = '';
      el.style.width   = '';
      el.style.overflow = '';
    });
  }
}

/* ════════════════════════════════════════════
   4. KEYBOARD SHORTCUTS
   ════════════════════════════════════════════ */
const KB_PAGES = ['overview','engagement','timeseries','distribution','correlation'];

function initKeyboardShortcuts() {
  document.addEventListener('keydown', e => {
    // Skip if typing in search
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;

    const num = parseInt(e.key);
    if (num >= 1 && num <= 5) {
      const id  = KB_PAGES[num - 1];
      const nav = document.querySelectorAll('.nav-item')[num - 1];
      showPage(id, nav);
      showKbToast(`Page ${num}: ${id.charAt(0).toUpperCase() + id.slice(1)}`);
    }
    if (e.key === 'd' || e.key === 'D') { toggleTheme(); showKbToast('Theme toggled'); }
    if (e.key === 'c' || e.key === 'C') { toggleCompareMode(); showKbToast('Compare mode toggled'); }
    if (e.key === 's' || e.key === 'S') { toggleSidebar(); showKbToast('Sidebar toggled'); }
    if (e.key === 'e' || e.key === 'E') { showExportMenu(); }
    if (e.key === 'p' || e.key === 'P') { printReport(); }
    if (e.key === '/' ) {
      e.preventDefault();
      const s = document.getElementById('globalSearch');
      if (s) s.focus();
    }
    if (e.key === 'Escape') {
      document.getElementById('exportMenuOverlay')?.remove();
      document.getElementById('printOverlay')?.remove();
      const s = document.getElementById('globalSearch');
      if (s && document.activeElement === s) { s.blur(); handleSearch(''); }
    }
  });
}

function showKbToast(msg) {
  const existing = document.getElementById('kbToast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.id = 'kbToast';
  toast.textContent = msg;
  toast.style.cssText = `position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--text);color:var(--bg);padding:8px 18px;border-radius:20px;font-size:12.5px;font-family:var(--font-body);font-weight:500;z-index:9998;pointer-events:none;opacity:0;transition:opacity 0.2s`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.style.opacity = '1');
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 200); }, 1800);
}

function buildKbHint() {
  return `<div style="position:fixed;bottom:20px;right:20px;z-index:500">
    <div id="kbHintBtn" onclick="toggleKbHint()" style="width:32px;height:32px;border-radius:50%;background:var(--bg2);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:14px;color:var(--text2);box-shadow:var(--card-shadow)">?</div>
    <div id="kbHintPanel" style="display:none;position:absolute;bottom:40px;right:0;background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:14px 16px;min-width:200px;box-shadow:var(--card-shadow);font-size:12px;color:var(--text2)">
      <div style="font-family:var(--font-display);font-weight:700;font-size:13px;color:var(--text);margin-bottom:10px">Keyboard Shortcuts</div>
      ${[['1–5','Switch pages'],['D','Toggle dark mode'],['C','Compare mode'],['S','Toggle sidebar'],['E','Export charts'],['P','Print report'],['/','Focus search'],['Esc','Close panels']].map(([k,v])=>`<div style="display:flex;justify-content:space-between;gap:16px;padding:3px 0"><span style="background:var(--bg3);padding:1px 7px;border-radius:4px;font-weight:600;color:var(--text)">${k}</span><span>${v}</span></div>`).join('')}
    </div>
  </div>`;
}

function toggleKbHint() {
  const p = document.getElementById('kbHintPanel');
  if (p) p.style.display = p.style.display === 'none' ? 'block' : 'none';
}

/* ════════════════════════════════════════════
   5. TOP 5 BEST PERFORMING POSTS TABLE
   ════════════════════════════════════════════ */
function buildTop5Table() {
  const md  = getFilteredMonthly();
  const top = [...md].sort((a, b) => b.total_likes - a.total_likes).slice(0, 5);
  const max = top[0]?.total_likes || 1;

  const rows = top.map((d, i) => {
    const pct   = (d.total_likes / max * 100).toFixed(1);
    const medal = ['🥇','🥈','🥉','4','5'][i];
    return `<tr style="border-bottom:1px solid var(--border)">
      <td style="padding:11px 12px;font-size:15px;text-align:center">${medal}</td>
      <td style="padding:11px 12px;font-size:13px;color:var(--text);font-weight:500">${d.month}</td>
      <td style="padding:11px 12px">
        <div style="display:flex;align-items:center;gap:10px">
          <div style="flex:1;height:6px;background:var(--bg3);border-radius:3px;overflow:hidden">
            <div style="height:100%;width:${pct}%;background:var(--accent);border-radius:3px"></div>
          </div>
          <span style="font-family:var(--font-display);font-weight:700;font-size:14px;color:var(--accent);min-width:80px;text-align:right">${Number(d.total_likes).toLocaleString()}</span>
        </div>
      </td>
      <td style="padding:11px 12px;text-align:center;font-size:13px;color:var(--accent2);font-weight:600">${d.avg_er}%</td>
      <td style="padding:11px 12px;text-align:center;font-size:13px;color:var(--text2)">${d.posts.toLocaleString()}</td>
    </tr>`;
  }).join('');

  return `
    <div class="chart-card" style="margin-bottom:28px">
      <div class="chart-card-header">
        <div><div class="chart-card-title">Top 5 Best Performing Months</div>
        <div class="chart-card-sub">${activeYear === 'all' ? '2000–2024' : activeYear} · ranked by total likes</div></div>
        <span class="chart-badge">Top Performers</span>
      </div>
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse">
          <thead><tr style="border-bottom:1px solid var(--border)">
            <th style="padding:8px 12px;font-size:10.5px;color:var(--text3);font-weight:600;text-transform:uppercase;letter-spacing:1px;text-align:center">#</th>
            <th style="padding:8px 12px;font-size:10.5px;color:var(--text3);font-weight:600;text-transform:uppercase;letter-spacing:1px;text-align:left">Month</th>
            <th style="padding:8px 12px;font-size:10.5px;color:var(--text3);font-weight:600;text-transform:uppercase;letter-spacing:1px">Total Likes</th>
            <th style="padding:8px 12px;font-size:10.5px;color:var(--text3);font-weight:600;text-transform:uppercase;letter-spacing:1px;text-align:center">Eng. Rate</th>
            <th style="padding:8px 12px;font-size:10.5px;color:var(--text3);font-weight:600;text-transform:uppercase;letter-spacing:1px;text-align:center">Posts</th>
          </tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>`;
}

/* ════════════════════════════════════════════
   6. PREDICTED TREND LINE on time series
   ════════════════════════════════════════════ */
function addTrendLine(chartId, data) {
  const chart = window._charts?.[chartId];
  if (!chart) return;

  const n   = data.length;
  if (n < 2) return;
  const xs  = data.map((_, i) => i);
  const ys  = data.map(d => d.total_likes);
  const xm  = xs.reduce((a,b)=>a+b,0)/n;
  const ym  = ys.reduce((a,b)=>a+b,0)/n;
  const num = xs.reduce((s,x,i)=>s+(x-xm)*(ys[i]-ym),0);
  const den = xs.reduce((s,x)=>s+(x-xm)**2,0);
  const m   = den ? num/den : 0;
  const b   = ym - m * xm;

  // Extend 6 months forward
  const futureCount = 6;
  const trendData   = [...xs.map(x => +(m*x+b).toFixed(0)),
    ...Array.from({length:futureCount},(_,i)=>+(m*(n+i)+b).toFixed(0))];

  const futureLabels = Array.from({length:futureCount},(_,i)=>`+${i+1}m`);

  chart.data.labels = [...chart.data.labels, ...futureLabels];
  chart.data.datasets[0].data = [...ys, ...Array(futureCount).fill(null)];
  chart.data.datasets.push({
    label: 'Trend (predicted)',
    data: trendData,
    borderColor: '#f5a623',
    borderWidth: 2,
    borderDash: [6, 4],
    pointRadius: 0,
    fill: false,
    tension: 0,
    spanGaps: true,
  });
  chart.update();
}

/* ════════════════════════════════════════════
   7. MONTH-OVER-MONTH % CHANGE BADGES on KPIs
   ════════════════════════════════════════════ */
function getMoMChange() {
  const md = getFilteredMonthly();
  if (md.length < 2) return { posts: null, likes: null, er: null };
  const last = md[md.length - 1];
  const prev = md[md.length - 2];
  const pct  = (a, b) => b > 0 ? ((a - b) / b * 100).toFixed(1) : null;
  return {
    posts: pct(last.posts, prev.posts),
    likes: pct(last.total_likes, prev.total_likes),
    er:    pct(last.avg_er, prev.avg_er),
  };
}

function momBadge(val) {
  if (val === null) return '';
  const up  = parseFloat(val) >= 0;
  const col = up ? '#22c55e' : '#ef4444';
  return `<span style="font-size:11px;font-weight:600;color:${col};margin-left:6px">${up?'▲':'▼'}${Math.abs(val)}%</span>`;
}

/* ════════════════════════════════════════════
   8. VIRAL POST DETECTOR
   ════════════════════════════════════════════ */
function buildViralDetector() {
  const md  = getFilteredMonthly();
  if (md.length < 4) return '';

  const likes   = md.map(d => d.total_likes);
  const sorted  = [...likes].sort((a,b)=>a-b);
  const q1      = sorted[Math.floor(sorted.length*0.25)];
  const q3      = sorted[Math.floor(sorted.length*0.75)];
  const iqr     = q3 - q1;
  const upper   = q3 + 1.5 * iqr;
  const virals  = md.filter(d => d.total_likes > upper)
                    .sort((a,b)=>b.total_likes-a.total_likes)
                    .slice(0, 6);

  if (!virals.length) return '';

  return `
    <div class="chart-card" style="margin-bottom:28px;border-left:3px solid var(--accent)">
      <div class="chart-card-header">
        <div>
          <div class="chart-card-title" style="display:flex;align-items:center;gap:8px">
            <span style="font-size:16px">🔥</span> Viral Spike Detector
          </div>
          <div class="chart-card-sub">${virals.length} month${virals.length>1?'s':''} detected above IQR threshold (>${Number(Math.round(upper)).toLocaleString()} likes)</div>
        </div>
        <span class="chart-badge" style="background:#fef3c7;color:#92400e;border:1px solid #fcd34d">Outliers</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:10px">
        ${virals.map(d=>`
          <div style="background:var(--bg3);border:1px solid var(--border);border-radius:10px;padding:12px 16px;min-width:140px">
            <div style="font-size:10.5px;color:var(--text3);font-weight:600;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:5px">${d.month}</div>
            <div style="font-family:var(--font-display);font-weight:800;font-size:18px;color:var(--accent)">${Number(d.total_likes).toLocaleString()}</div>
            <div style="font-size:11.5px;color:var(--text2);margin-top:3px">ER: ${d.avg_er}% · ${d.posts.toLocaleString()} posts</div>
          </div>`).join('')}
      </div>
    </div>`;
}

/* ════════════════════════════════════════════
   9. PRINT-FRIENDLY REPORT VIEW
   ════════════════════════════════════════════ */
function printReport() {
  const kpi     = getKPI();
  const md      = getFilteredMonthly();
  const pd      = getFilteredPlatform();
  const yearLbl = activeYear === 'all' ? '2000–2024' : activeYear;
  const top5    = [...md].sort((a,b)=>b.total_likes-a.total_likes).slice(0,5);
  const mom     = getMoMChange();

  // Capture chart images
  const chartImages = {};
  ['platformChart','timeseriesChart','erTrendChart','contentChart','distChart','outlierChart'].forEach(id => {
    const c = document.getElementById(id);
    if (c) {
      const ex = document.createElement('canvas');
      ex.width = c.width; ex.height = c.height;
      const ctx = ex.getContext('2d');
      ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,ex.width,ex.height);
      ctx.drawImage(c,0,0);
      chartImages[id] = ex.toDataURL('image/png');
    }
  });

  const printWin = window.open('', '_blank', 'width=900,height=700');
  printWin.document.write(`<!DOCTYPE html><html><head>
    <title>Social Media EDA Report — ${yearLbl}</title>
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet"/>
    <style>
      *{box-sizing:border-box;margin:0;padding:0}
      body{font-family:'DM Sans',sans-serif;color:#1a1916;background:#fff;padding:40px;max-width:900px;margin:0 auto}
      h1{font-family:'Syne',sans-serif;font-weight:800;font-size:28px;letter-spacing:-1px;color:#1a1916}
      h2{font-family:'Syne',sans-serif;font-weight:700;font-size:15px;text-transform:uppercase;letter-spacing:1.2px;color:#9b9890;margin:32px 0 12px;padding-bottom:8px;border-bottom:1px solid #eceae4}
      .subtitle{color:#6b6860;font-size:14px;margin-top:6px}
      .kpi-row{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:24px 0}
      .kpi{background:#f5f3ef;border-radius:12px;padding:16px 18px;position:relative;overflow:hidden}
      .kpi::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:var(--c,#e84d2f)}
      .kpi-label{font-size:10px;font-weight:600;color:#9b9890;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px}
      .kpi-val{font-family:'Syne',sans-serif;font-weight:800;font-size:28px;color:#1a1916;letter-spacing:-1px}
      .kpi-sub{font-size:11.5px;color:#6b6860;margin-top:6px}
      .badge{display:inline-block;padding:2px 8px;border-radius:6px;font-size:10.5px;font-weight:600;background:#fef3c7;color:#92400e;margin-left:6px}
      .chart-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:16px 0}
      .chart-box{border:1px solid #eceae4;border-radius:12px;padding:16px;background:#fff}
      .chart-box-title{font-family:'Syne',sans-serif;font-weight:700;font-size:13px;color:#1a1916;margin-bottom:10px}
      .chart-box img{width:100%;border-radius:6px}
      table{width:100%;border-collapse:collapse;font-size:13px}
      th{font-size:10px;text-transform:uppercase;letter-spacing:0.8px;color:#9b9890;font-weight:600;padding:0 0 10px;text-align:left;border-bottom:1px solid #eceae4}
      td{padding:10px 0;border-bottom:1px solid #eceae4;color:#1a1916}
      tr:last-child td{border-bottom:none}
      .medal{font-size:16px}
      .likes-val{font-family:'Syne',sans-serif;font-weight:700;font-size:15px;color:#e84d2f}
      .footer{margin-top:40px;padding-top:20px;border-top:1px solid #eceae4;display:flex;justify-content:space-between;font-size:11px;color:#9b9890}
      .section-divider{margin:28px 0 0}
      @media print{
        body{padding:20px}
        .no-print{display:none}
        @page{margin:15mm;size:A4}
      }
    </style>
  </head><body>

    <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
      <div>
        <h1>Social Media Analytics</h1>
        <p class="subtitle">Exploratory Data Analysis Report · ${yearLbl} · Generated ${new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</p>
      </div>
      <button class="no-print" onclick="window.print()" style="padding:10px 20px;background:#e84d2f;color:white;border:none;border-radius:8px;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:600;cursor:pointer">🖨 Print / Save PDF</button>
    </div>

    <h2>Key Performance Indicators</h2>
    <div class="kpi-row">
      <div class="kpi" style="--c:#e84d2f"><div class="kpi-label">Total Posts</div><div class="kpi-val">${Number(kpi.total_posts).toLocaleString()}</div><div class="kpi-sub">${yearLbl}</div></div>
      <div class="kpi" style="--c:#f5a623"><div class="kpi-label">Avg Likes / Post</div><div class="kpi-val">${Number(kpi.avg_likes).toLocaleString()}</div><div class="kpi-sub">${mom.likes!==null?`MoM: ${parseFloat(mom.likes)>=0?'▲':'▼'}${Math.abs(mom.likes)}%`:yearLbl}</div></div>
      <div class="kpi" style="--c:#2563eb"><div class="kpi-label">Avg Engagement Rate</div><div class="kpi-val">${kpi.avg_er}%</div><div class="kpi-sub">${mom.er!==null?`MoM: ${parseFloat(mom.er)>=0?'▲':'▼'}${Math.abs(mom.er)}%`:yearLbl}</div></div>
      <div class="kpi" style="--c:#22c55e"><div class="kpi-label">Avg Reach / Post</div><div class="kpi-val">${Number(kpi.avg_reach).toLocaleString()}</div><div class="kpi-sub">${yearLbl}</div></div>
    </div>

    <h2>Platform Performance</h2>
    <table>
      <thead><tr><th>Platform</th><th>Posts</th><th>Median Likes</th><th>Avg ER%</th><th>Total Reach</th></tr></thead>
      <tbody>${pd.map(d=>`<tr>
        <td><b>${d.platform}</b></td>
        <td>${Number(d.posts).toLocaleString()}</td>
        <td>${Number(d.med_likes).toLocaleString()}</td>
        <td>${d.avg_er}%</td>
        <td>${Number(d.total_reach).toLocaleString()}</td>
      </tr>`).join('')}</tbody>
    </table>

    <h2 class="section-divider">Top 5 Best Performing Months</h2>
    <table>
      <thead><tr><th>#</th><th>Month</th><th>Total Likes</th><th>Eng. Rate</th><th>Posts</th></tr></thead>
      <tbody>${top5.map((d,i)=>`<tr>
        <td class="medal">${['🥇','🥈','🥉','4','5'][i]}</td>
        <td><b>${d.month}</b></td>
        <td class="likes-val">${Number(d.total_likes).toLocaleString()}</td>
        <td>${d.avg_er}%</td>
        <td>${Number(d.posts).toLocaleString()}</td>
      </tr>`).join('')}</tbody>
    </table>

    <h2 class="section-divider">Charts</h2>
    <div class="chart-row">
      ${chartImages['platformChart']?`<div class="chart-box"><div class="chart-box-title">Posts by Platform</div><img src="${chartImages['platformChart']}"/></div>`:''}
      ${chartImages['timeseriesChart']?`<div class="chart-box"><div class="chart-box-title">Likes Over Time</div><img src="${chartImages['timeseriesChart']}"/></div>`:''}
      ${chartImages['erTrendChart']?`<div class="chart-box"><div class="chart-box-title">Engagement Rate Trend</div><img src="${chartImages['erTrendChart']}"/></div>`:''}
      ${chartImages['contentChart']?`<div class="chart-box"><div class="chart-box-title">Content Type Analysis</div><img src="${chartImages['contentChart']}"/></div>`:''}
      ${chartImages['distChart']?`<div class="chart-box"><div class="chart-box-title">Likes Distribution</div><img src="${chartImages['distChart']}"/></div>`:''}
      ${chartImages['outlierChart']?`<div class="chart-box"><div class="chart-box-title">Outlier Detection</div><img src="${chartImages['outlierChart']}"/></div>`:''}
    </div>

    <div class="footer">
      <span>Social Media Analytics EDA Dashboard</span>
      <span>Report period: ${yearLbl}</span>
      <span>Generated: ${new Date().toLocaleString()}</span>
    </div>

  </body></html>`);
  printWin.document.close();
}

/* ════════════════════════════════════════════
   10. NOTIFICATION BELL — biggest YoY change
   ════════════════════════════════════════════ */
function buildNotificationBell() {
  const notifications = [];
  for (let y = 2001; y <= 2024; y++) {
    const cur  = KPI_BY_YEAR[String(y)];
    const prev = KPI_BY_YEAR[String(y-1)];
    if (!cur || !prev || !prev.total_posts) continue;
    const chg = ((cur.total_posts - prev.total_posts) / prev.total_posts * 100).toFixed(1);
    if (Math.abs(parseFloat(chg)) > 25) {
      notifications.push({ year: y, chg, metric: 'posts', prev: prev.total_posts, cur: cur.total_posts });
    }
  }
  notifications.sort((a,b) => Math.abs(parseFloat(b.chg)) - Math.abs(parseFloat(a.chg)));
  const top = notifications.slice(0, 5);

  return `
    <div id="notifBell" style="position:relative;display:inline-block">
      <button onclick="toggleNotifPanel()" style="background:var(--bg2);border:1px solid var(--border);border-radius:8px;padding:6px 12px;cursor:pointer;font-size:14px;color:var(--text2);display:flex;align-items:center;gap:6px;font-family:var(--font-body);transition:all 0.15s" onmouseover="this.style.borderColor='var(--accent)'" onmouseout="this.style.borderColor='var(--border)'">
        🔔 <span style="font-size:12px">Alerts</span>
        <span style="background:var(--accent);color:white;border-radius:10px;padding:1px 6px;font-size:10px;font-weight:700">${top.length}</span>
      </button>
      <div id="notifPanel" style="display:none;position:absolute;top:38px;right:0;background:var(--bg2);border:1px solid var(--border);border-radius:14px;padding:16px;min-width:280px;z-index:500;box-shadow:0 8px 32px rgba(0,0,0,0.15)">
        <div style="font-family:var(--font-display);font-weight:700;font-size:13px;color:var(--text);margin-bottom:12px">Biggest Year-on-Year Changes</div>
        ${top.map(n=>`
          <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--border)" onclick="filterYear('${n.year}',document.querySelector('.year-chip[onclick*=\\'${n.year}\\']')||document.querySelector('.year-chip'));toggleNotifPanel()">
            <div>
              <div style="font-size:13px;font-weight:600;color:var(--text)">${n.year} ${parseFloat(n.chg)>0?'📈':'📉'}</div>
              <div style="font-size:11px;color:var(--text2)">${Number(n.prev).toLocaleString()} → ${Number(n.cur).toLocaleString()} posts</div>
            </div>
            <span style="font-size:13px;font-weight:700;color:${parseFloat(n.chg)>=0?'#22c55e':'#ef4444'}">${parseFloat(n.chg)>0?'+':''}${n.chg}%</span>
          </div>`).join('')}
      </div>
    </div>`;
}

function toggleNotifPanel() {
  const p = document.getElementById('notifPanel');
  if (p) p.style.display = p.style.display === 'none' ? 'block' : 'none';
  document.addEventListener('click', e => {
    if (!document.getElementById('notifBell')?.contains(e.target)) {
      const panel = document.getElementById('notifPanel');
      if (panel) panel.style.display = 'none';
    }
  }, { once: true });
}
