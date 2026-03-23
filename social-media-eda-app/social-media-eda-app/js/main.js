/* ── js/main.js ── */

/* ── Theme ── */
function toggleTheme() {
  const html      = document.documentElement;
  const isDarkNow = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDarkNow ? '' : 'dark');
  const isNowDark = !isDarkNow;
  document.getElementById('themeToggle')?.classList.toggle('on', isNowDark);
  document.getElementById('themeToggleSidebar')?.classList.toggle('on', isNowDark);
  const lbl = document.getElementById('themeLabel');
  if (lbl) lbl.textContent = isNowDark ? 'Dark' : 'Light';
  saveThemePreference();
  rebuildCurrentPage();
}

/* ── Dynamic KPI Cards with MoM badges ── */
function buildKPICards() {
  const kpi     = getKPI();
  const mom     = getMoMChange();
  const yearLbl = activeYear === 'all' ? '2000 – 2024' : activeYear;

  // Year-over-year change vs previous year
  function yoyBadge(key) {
    if (activeYear === 'all') return '';
    const prevY = String(parseInt(activeYear) - 1);
    const prev  = KPI_BY_YEAR[prevY];
    if (!prev) return '';
    const cur = kpi[key], p = prev[key];
    if (!p) return '';
    const pct = ((cur - p) / p * 100).toFixed(1);
    const up  = parseFloat(pct) >= 0;
    return `<span style="font-size:11px;font-weight:700;color:${up?'#22c55e':'#ef4444'};margin-left:4px">${up?'▲':'▼'}${Math.abs(pct)}%</span>`;
  }

  function fmtBig(n) {
    if (n >= 1000000) return (n/1000000).toFixed(1) + 'M';
    if (n >= 1000)    return (n/1000).toFixed(0) + 'K';
    return Number(n).toLocaleString();
  }

  const cards = [
    { color:'#e84d2f', icon:'◩', label:'Total Posts',         val: fmtBig(kpi.total_posts), raw: kpi.total_posts, suffix:'', yoy: yoyBadge('total_posts'), delay:'0s',    sub: `${yearLbl}` },
    { color:'#f5a623', icon:'◈', label:'Avg Likes / Post',    val: fmtBig(kpi.avg_likes),   raw: kpi.avg_likes,   suffix:'', yoy: yoyBadge('avg_likes'),   delay:'.07s',  sub: `${yearLbl}` },
    { color:'#2563eb', icon:'◎', label:'Avg Engagement Rate', val: kpi.avg_er,               raw: kpi.avg_er,      suffix:'%',yoy: yoyBadge('avg_er'),      delay:'.14s',  sub: `${yearLbl}` },
    { color:'#22c55e', icon:'⬡', label:'Avg Reach / Post',   val: fmtBig(kpi.avg_reach),    raw: kpi.avg_reach,   suffix:'', yoy: yoyBadge('avg_reach'),   delay:'.21s',  sub: `${yearLbl}` },
  ];

  return `<div class="kpi-grid">${cards.map(c => `
    <div class="kpi-card" style="--accent-color:${c.color};animation-delay:${c.delay}">
      <div class="kpi-label">
        <span style="font-size:13px;opacity:0.5">${c.icon}</span>
        ${c.label}
      </div>
      <div class="kpi-value" data-target="${c.raw}" style="display:flex;align-items:baseline;gap:4px;flex-wrap:wrap">
        <span class="kpi-num">${c.val}</span>
        ${c.suffix ? `<span style="font-size:18px;font-weight:700;letter-spacing:0">${c.suffix}</span>` : ''}
        ${c.yoy}
      </div>
      <div class="kpi-sub" style="margin-top:10px;display:flex;align-items:center;justify-content:space-between">
        <span>${c.sub}</span>
        ${momBadge(c.label === 'Total Posts' ? mom.posts : c.label === 'Avg Likes / Post' ? mom.likes : c.label === 'Avg Engagement Rate' ? mom.er : null)}
      </div>
    </div>`).join('')}</div>`;
}

/* ── Page Templates ── */
const PAGE_TEMPLATES = {

  overview: () => `
    <div class="page active" id="page-overview">
      <div class="page-header">
        <h1>Social Media Analytics</h1>
        <p>Exploratory Data Analysis · 5 platforms · 2000–2024</p>
      </div>
      ${buildSearchBar()}
      ${buildGrowthBar()}
      ${buildKPICards()}
      ${compareMode ? buildComparePanel() : ''}
      ${buildViralDetector()}
      ${buildTop5Table()}
      <div class="section">
        <div class="section-title">Platform Analysis</div>
        <div class="chart-grid-3">
          <div class="chart-card">
            <div class="chart-card-header">
              <div><div class="chart-card-title">Posts by Platform</div><div class="chart-card-sub">Volume & median likes</div></div>
              <div style="display:flex;gap:8px;align-items:center"><span class="chart-badge">Univariate</span><button class="export-chart-btn" onclick="exportChartAsPNG('platformChart','Platform_Bar')" title="Export PNG">↓</button></div>
            </div>
            <div class="chart-wrap"><canvas id="platformChart" height="200"></canvas></div>
          </div>
          <div class="chart-card">
            <div class="chart-card-header">
              <div><div class="chart-card-title">Platform Share</div><div class="chart-card-sub">% of total posts</div></div>
              <button class="export-chart-btn" onclick="exportChartAsPNG('platformPieChart','Platform_Pie')" title="Export PNG">↓</button>
            </div>
            <div class="chart-wrap"><canvas id="platformPieChart" height="200"></canvas></div>
          </div>
        </div>
      </div>
      <div class="section">
        <div class="section-title">Platform Performance</div>
        <div class="chart-card">
          <table class="platform-table">
            <thead><tr><th>Platform</th><th>Posts</th><th style="width:200px">Median Likes</th><th>Avg Eng. Rate</th><th>Total Reach</th></tr></thead>
            <tbody id="platformTableBody"></tbody>
          </table>
        </div>
      </div>
      <div class="section">
        <div class="section-title">Content Analysis</div>
        <div class="chart-grid-2">
          <div class="chart-card">
            <div class="chart-card-header">
              <div><div class="chart-card-title">Avg Likes by Content Type</div><div class="chart-card-sub">Bivariate analysis</div></div>
              <div style="display:flex;gap:8px;align-items:center"><span class="chart-badge">Bivariate</span><button class="export-chart-btn" onclick="exportChartAsPNG('contentChart','Content_Likes')" title="Export PNG">↓</button></div>
            </div>
            <div class="chart-wrap"><canvas id="contentChart" height="200"></canvas></div>
          </div>
          <div class="chart-card">
            <div class="chart-card-header">
              <div><div class="chart-card-title">Engagement Rate by Content</div><div class="chart-card-sub">Average % per type</div></div>
              <button class="export-chart-btn" onclick="exportChartAsPNG('contentErChart','Content_ER')" title="Export PNG">↓</button>
            </div>
            <div class="chart-wrap"><canvas id="contentErChart" height="200"></canvas></div>
          </div>
        </div>
      </div>
    </div>`,

  engagement: () => `
    <div class="page active" id="page-engagement">
      <div class="page-header">
        <h1>Engagement Analysis</h1>
        <p>Bivariate relationships & day-of-week patterns · ${activeYear === 'all' ? '2000–2024' : activeYear}</p>
      </div>
      ${buildSearchBar()}
      <div class="section">
        <div class="section-title">Engagement by Day of Week</div>
        <div class="chart-card">
          <div class="chart-card-header">
            <div><div class="chart-card-title">Avg Engagement Rate by Day</div><div class="chart-card-sub">Wednesday peaks at 21.54%</div></div>
            <span class="chart-badge">Bivariate</span>
          </div>
          <div class="dow-grid" id="dowGrid"></div>
        </div>
      </div>
      <div class="section">
        <div class="section-title">Key Insights</div>
        <div class="chart-card">
          <div class="insights-grid">
            <div class="insight-chip"><div class="ic-label">Best day to post</div><div class="ic-val">Wednesday</div><div class="ic-sub">21.54% avg engagement rate</div></div>
            <div class="insight-chip"><div class="ic-label">Lowest engagement</div><div class="ic-val">Tuesday</div><div class="ic-sub">18.27% avg engagement rate</div></div>
            <div class="insight-chip"><div class="ic-label">Top platform</div><div class="ic-val">LinkedIn</div><div class="ic-sub">20.7% avg engagement rate</div></div>
            <div class="insight-chip"><div class="ic-label">Best content format</div><div class="ic-val">Story</div><div class="ic-sub">20.3% avg engagement rate</div></div>
            <div class="insight-chip"><div class="ic-label">Outlier posts</div><div class="ic-val">~8–10%</div><div class="ic-sub">Viral events detected via IQR</div></div>
            <div class="insight-chip"><div class="ic-label">Highest reach</div><div class="ic-val">Instagram</div><div class="ic-sub">Dominant since 2010</div></div>
          </div>
        </div>
      </div>
      <div class="section">
        <div class="section-title">Reach vs Likes</div>
        <div class="chart-card">
          <div class="chart-card-header">
            <div><div class="chart-card-title">Reach vs Likes by Platform</div><div class="chart-card-sub">Positive correlation</div></div>
            <div style="display:flex;gap:8px;align-items:center"><span class="chart-badge">r ≈ 0.85</span><button class="export-chart-btn" onclick="exportChartAsPNG('scatterChart','Scatter')" title="Export PNG">↓</button></div>
          </div>
          <div class="chart-wrap"><canvas id="scatterChart" height="280"></canvas></div>
        </div>
      </div>
    </div>`,

  timeseries: () => `
    <div class="page active" id="page-timeseries">
      <div class="page-header">
        <h1>Time Series Trends</h1>
        <p>Monthly engagement patterns · ${activeYear === 'all' ? '2000–2024' : activeYear}</p>
      </div>
      ${buildSearchBar()}
      ${buildGrowthBar()}
      ${buildTop5Table()}
      <div class="section">
        <div class="section-title">Monthly Likes</div>
        <div class="chart-card">
          <div class="chart-card-header">
            <div><div class="chart-card-title">Total Likes Over Time</div><div class="chart-card-sub">${activeYear === 'all' ? '2000–2024' : activeYear} · dashed line = predicted trend</div></div>
            <div style="display:flex;gap:8px;align-items:center"><span class="chart-badge">Time Series</span><button class="export-chart-btn" onclick="exportChartAsPNG('timeseriesChart','Timeseries')" title="Export PNG">↓</button></div>
          </div>
          <div class="chart-wrap"><canvas id="timeseriesChart" height="240"></canvas></div>
        </div>
      </div>
      <div class="section">
        <div class="section-title">Engagement Rate Trend</div>
        <div class="chart-card">
          <div class="chart-card-header">
            <div><div class="chart-card-title">Avg Engagement Rate by Month</div><div class="chart-card-sub">${activeYear === 'all' ? '2000–2024' : activeYear}</div></div>
            <button class="export-chart-btn" onclick="exportChartAsPNG('erTrendChart','ER_Trend')" title="Export PNG">↓</button>
          </div>
          <div class="chart-wrap"><canvas id="erTrendChart" height="200"></canvas></div>
        </div>
      </div>
      <div class="section">
        <div class="section-title">Post Volume</div>
        <div class="chart-card">
          <div class="chart-card-header">
            <div><div class="chart-card-title">Monthly Post Count</div><div class="chart-card-sub">Volume per month</div></div>
            <button class="export-chart-btn" onclick="exportChartAsPNG('postVolumeChart','Post_Volume')" title="Export PNG">↓</button>
          </div>
          <div class="chart-wrap"><canvas id="postVolumeChart" height="160"></canvas></div>
        </div>
      </div>
    </div>`,

  distribution: () => `
    <div class="page active" id="page-distribution">
      <div class="page-header">
        <h1>Distribution Analysis</h1>
        <p>Univariate distributions & outlier detection via IQR method</p>
      </div>
      ${buildSearchBar()}
      ${buildViralDetector()}
      <div class="section">
        <div class="section-title">Likes Distribution</div>
        <div class="chart-card">
          <div class="chart-card-header">
            <div><div class="chart-card-title">Likes Frequency Buckets</div><div class="chart-card-sub">Right-skewed distribution</div></div>
            <div style="display:flex;gap:8px;align-items:center"><span class="chart-badge">Distribution</span><button class="export-chart-btn" onclick="exportChartAsPNG('distChart','Distribution')" title="Export PNG">↓</button></div>
          </div>
          <div class="chart-wrap"><canvas id="distChart" height="220"></canvas></div>
        </div>
      </div>
      <div class="section">
        <div class="section-title">Outlier Detection</div>
        <div class="chart-card">
          <div class="chart-card-header">
            <div><div class="chart-card-title">Outlier Summary (IQR)</div><div class="chart-card-sub">1.5× IQR threshold</div></div>
            <button class="export-chart-btn" onclick="exportChartAsPNG('outlierChart','Outliers')" title="Export PNG">↓</button>
          </div>
          <div class="chart-wrap"><canvas id="outlierChart" height="200"></canvas></div>
        </div>
      </div>
      <div class="section">
        <div class="section-title">Statistical Summary</div>
        <div class="chart-card">
          <table class="platform-table">
            <thead><tr><th>Metric</th><th>Mean</th><th>Std Dev</th><th>Median</th><th>Min</th><th>Max</th><th>Outliers</th></tr></thead>
            <tbody>
              <tr><td><span class="plat-name"><span class="plat-dot" style="background:#e84d2f"></span>Likes</span></td><td class="num">652.2</td><td class="num">1,111.97</td><td class="num">308.5</td><td class="num">7</td><td class="num">15,225</td><td class="num"><span style="color:#e84d2f;font-weight:600">106 (8.8%)</span></td></tr>
              <tr><td><span class="plat-name"><span class="plat-dot" style="background:#f5a623"></span>Comments</span></td><td class="num">50.21</td><td class="num">104.47</td><td class="num">22</td><td class="num">0</td><td class="num">2,408</td><td class="num"><span style="color:#e84d2f;font-weight:600">121 (10.1%)</span></td></tr>
              <tr><td><span class="plat-name"><span class="plat-dot" style="background:#2563eb"></span>Shares</span></td><td class="num">24.80</td><td class="num">42.58</td><td class="num">11</td><td class="num">0</td><td class="num">575</td><td class="num"><span style="color:#e84d2f;font-weight:600">122 (10.2%)</span></td></tr>
              <tr><td><span class="plat-name"><span class="plat-dot" style="background:#22c55e"></span>Eng. Rate</span></td><td class="num">19.69%</td><td class="num">7.19%</td><td class="num">15.55%</td><td class="num">8.64%</td><td class="num">38.94%</td><td class="num"><span style="color:#22c55e;font-weight:600">6 (0.5%)</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>`,

  correlation: () => `
    <div class="page active" id="page-correlation">
      <div class="page-header">
        <h1>Correlation Analysis</h1>
        <p>Pearson correlation heatmap & key relationships</p>
      </div>
      ${buildSearchBar()}
      <div class="section">
        <div class="section-title">Correlation Matrix</div>
        <div class="chart-card">
          <div class="chart-card-header">
            <div><div class="chart-card-title">Pearson Correlation Heatmap</div><div class="chart-card-sub">Lower triangle — green = positive, red = negative</div></div>
            <span class="chart-badge">Correlation</span>
          </div>
          <div id="heatmapContainer" style="overflow-x:auto;margin-top:8px;"></div>
        </div>
      </div>
      <div class="section">
        <div class="section-title">Key Findings</div>
        <div class="chart-card">
          <div class="insights-grid">
            <div class="insight-chip"><div class="ic-label">Reach ↔ Impressions</div><div class="ic-val corr-high">r = 0.97</div><div class="ic-sub">Near-perfect positive correlation</div></div>
            <div class="insight-chip"><div class="ic-label">Likes ↔ Reach</div><div class="ic-val corr-high">r = 0.85</div><div class="ic-sub">Strong — wider reach drives likes</div></div>
            <div class="insight-chip"><div class="ic-label">Likes ↔ Comments</div><div class="ic-val corr-mid">r = 0.82</div><div class="ic-sub">Engaged posts attract discussion</div></div>
            <div class="insight-chip"><div class="ic-label">Likes ↔ Shares</div><div class="ic-val corr-mid">r = 0.79</div><div class="ic-sub">Viral posts get shared extensively</div></div>
            <div class="insight-chip"><div class="ic-label">Followers ↔ Eng. Rate</div><div class="ic-val corr-neg">r = –0.15</div><div class="ic-sub">Larger accounts → lower eng. rate</div></div>
            <div class="insight-chip"><div class="ic-label">Eng. Rate ↔ Reach</div><div class="ic-val corr-neutral">r = –0.10</div><div class="ic-sub">Broader reach ≠ higher engagement</div></div>
          </div>
        </div>
      </div>
    </div>`
};

/* ── Page Renderer ── */
function renderPage(id) {
  const container = document.getElementById('pageContainer');
  container.innerHTML = PAGE_TEMPLATES[id]();

  const pd = getFilteredPlatform();
  const md = getFilteredMonthly();

  if (id === 'overview') {
    buildPlatformBarChart(pd);
    buildPlatformPieChart(pd);
    buildContentLikesChart();
    buildContentErChart();
    buildPlatformTable(pd);
  } else if (id === 'engagement') {
    buildDowBars();
    buildScatterChart();
  } else if (id === 'timeseries') {
    buildTimeseriesChart(md);
    buildErTrendChart(md);
    buildPostVolumeChart(md);
    setTimeout(() => addTrendLine('timeseriesChart', md), 900);
  } else if (id === 'distribution') {
    buildDistChart();
    buildOutlierChart();
  } else if (id === 'correlation') {
    buildCorrelationHeatmap();
  }

  runKPICounters();
  animatePageIn();
  if (searchKeyword) setTimeout(highlightSearchMatches, 100);
}

/* ── Navigation ── */
function showPage(id, el) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  if (el) el.classList.add('active');
  renderPage(id);
}

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initSystemTheme();
  initKeyboardShortcuts();
  buildYearChips();
  renderPage('overview');

  // Notification bell
  const nb = document.getElementById('notifBellContainer');
  if (nb) nb.innerHTML = buildNotificationBell();

  // KB hint
  const kh = document.getElementById('kbHintContainer');
  if (kh) kh.innerHTML = buildKbHint();
});
