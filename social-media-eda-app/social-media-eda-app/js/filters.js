/* ── js/filters.js — Filter state & logic ── */

let activePlatform = 'all';
let activeYear     = 'all';

/* ── Build year chips 2000–2024 ── */
function buildYearChips() {
  const group = document.getElementById('yearToggleGroup');
  if (!group) return;

  let html = `<button class="year-chip active" onclick="filterYear('all', this)">All</button>`;
  for (let y = 2024; y >= 2000; y--) {
    html += `<button class="year-chip" onclick="filterYear('${y}', this)">${y}</button>`;
  }
  group.innerHTML = html;
}

/* ── Platform filter ── */
function filterPlatform(plat, el) {
  document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  activePlatform = plat;
  rebuildCurrentPage();
}

/* ── Year filter ── */
function filterYear(y, el) {
  document.querySelectorAll('.year-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  activeYear = String(y);
  rebuildCurrentPage();
}

/* ── Get filtered platform data for selected year ── */
function getFilteredPlatform() {
  let rows;
  if (activeYear === 'all') {
    // Use 2024 platform data as the "all years" default
    const entry = PLATFORM_BY_YEAR.find(d => d.year === '2024');
    rows = entry ? entry.platforms : PLATFORM_DATA;
  } else {
    const entry = PLATFORM_BY_YEAR.find(d => d.year === activeYear);
    rows = entry ? entry.platforms : [];
  }
  if (activePlatform !== 'all') {
    rows = rows.filter(d => d.platform === activePlatform);
  }
  return rows.length ? rows : PLATFORM_DATA;
}

/* ── Get filtered monthly data ── */
function getFilteredMonthly() {
  let data = MONTHLY_DATA;
  if (activeYear !== 'all') {
    data = data.filter(d => d.month.startsWith(activeYear));
  }
  return data.length ? data : MONTHLY_DATA;
}

/* ── Get KPI values for selected year ── */
function getKPI() {
  const kpi = KPI_BY_YEAR[activeYear] || KPI_BY_YEAR['all'];
  return kpi;
}

/* ── Rebuild current visible page ── */
function rebuildCurrentPage() {
  const active = document.querySelector('.page.active');
  if (!active) return;
  const id = active.id.replace('page-', '');
  renderPage(id);
}
