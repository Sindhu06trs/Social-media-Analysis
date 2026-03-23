/* ── js/utils.js — Helper utilities ── */

function isDark() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function gridColor() {
  return isDark() ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
}

function textColor() {
  return isDark() ? '#a8a49c' : '#9b9890';
}

function fmtNum(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000)    return (n / 1000).toFixed(0) + 'K';
  return n.toLocaleString();
}

function defaultChartOpts() {
  return {
    responsive: true,
    maintainAspectRatio: true,
    animation: { duration: 800, easing: 'easeOutQuart' },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: isDark() ? '#2a2a28' : '#fff',
        titleColor:      isDark() ? '#f0ede8' : '#1a1916',
        bodyColor:       isDark() ? '#a8a49c' : '#6b6860',
        borderColor:     isDark() ? '#3e3d3a' : '#d8d5ce',
        borderWidth: 1, cornerRadius: 8, padding: 10
      }
    },
    scales: {
      x: {
        grid: { color: gridColor(), drawBorder: false },
        ticks: { color: textColor(), font: { size: 11 } }
      },
      y: {
        grid: { color: gridColor(), drawBorder: false },
        ticks: { color: textColor(), font: { size: 11 } }
      }
    }
  };
}

function destroyChart(id) {
  if (window._charts && window._charts[id]) {
    window._charts[id].destroy();
    delete window._charts[id];
  }
}

function registerChart(id, instance) {
  if (!window._charts) window._charts = {};
  window._charts[id] = instance;
}

function makeChart(id, config) {
  destroyChart(id);
  const ctx = document.getElementById(id);
  if (!ctx) return null;
  const instance = new Chart(ctx.getContext('2d'), config);
  registerChart(id, instance);
  return instance;
}
