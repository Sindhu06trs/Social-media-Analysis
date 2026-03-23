/* ── js/charts.js — Chart.js builders ── */

/* ── Overview Charts ── */
function buildPlatformBarChart(pd) {
  makeChart('platformChart', {
    type: 'bar',
    data: {
      labels: pd.map(d => d.platform),
      datasets: [
        {
          label: 'Posts',
          data: pd.map(d => d.posts),
          backgroundColor: pd.map(d => PLAT_COLORS[d.platform]),
          borderRadius: 6, borderSkipped: false, yAxisID: 'y'
        },
        {
          label: 'Median Likes',
          data: pd.map(d => d.med_likes),
          backgroundColor: pd.map(d => PLAT_COLORS[d.platform] + '55'),
          borderRadius: 6, borderSkipped: false, yAxisID: 'y1'
        }
      ]
    },
    options: {
      ...defaultChartOpts(),
      scales: {
        x:  { grid: { color: gridColor(), drawBorder: false }, ticks: { color: textColor(), font: { size: 11 } } },
        y:  { position: 'left',  grid: { color: gridColor() }, ticks: { color: textColor(), font: { size: 11 } } },
        y1: { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: textColor(), font: { size: 11 } } }
      },
      plugins: {
        ...defaultChartOpts().plugins,
        legend: { display: true, labels: { color: textColor(), font: { size: 11 } } }
      }
    }
  });
}

function buildPlatformPieChart(pd) {
  makeChart('platformPieChart', {
    type: 'doughnut',
    data: {
      labels: pd.map(d => d.platform),
      datasets: [{
        data: pd.map(d => d.posts),
        backgroundColor: pd.map(d => PLAT_COLORS[d.platform]),
        borderWidth: 2,
        borderColor: isDark() ? '#1c1c1b' : '#fff',
        hoverOffset: 6
      }]
    },
    options: {
      ...defaultChartOpts(), cutout: '62%', scales: {},
      plugins: {
        ...defaultChartOpts().plugins,
        legend: {
          display: true, position: 'bottom',
          labels: { color: textColor(), font: { size: 11 }, boxWidth: 10, padding: 14 }
        }
      }
    }
  });
}

function buildContentLikesChart() {
  makeChart('contentChart', {
    type: 'bar',
    data: {
      labels: CONTENT_DATA.map(d => d.content_type),
      datasets: [{
        label: 'Avg Likes',
        data: CONTENT_DATA.map(d => d.avg_likes),
        backgroundColor: ['#e84d2f','#f5a623','#2563eb','#22c55e','#8b5cf6'],
        borderRadius: 6, borderSkipped: false
      }]
    },
    options: {
      ...defaultChartOpts(), indexAxis: 'y',
      scales: {
        x: { grid: { color: gridColor() }, ticks: { color: textColor(), font: { size: 11 } } },
        y: { grid: { display: false },     ticks: { color: textColor(), font: { size: 11 } } }
      }
    }
  });
}

function buildContentErChart() {
  makeChart('contentErChart', {
    type: 'radar',
    data: {
      labels: CONTENT_DATA.map(d => d.content_type),
      datasets: [{
        label: 'Avg ER %',
        data: CONTENT_DATA.map(d => d.avg_er),
        backgroundColor: 'rgba(232,77,47,0.12)',
        borderColor: '#e84d2f',
        pointBackgroundColor: '#e84d2f',
        pointRadius: 4, borderWidth: 2
      }]
    },
    options: { ...defaultChartOpts(), scales: {} }
  });
}

/* ── Engagement Charts ── */
function buildScatterChart() {
  const datasets = Object.entries(PLAT_COLORS).map(([plat, color]) => ({
    label: plat,
    backgroundColor: color + 'bb',
    borderColor: color,
    borderWidth: 1, pointRadius: 4,
    data: Array.from({ length: 60 }, () => {
      const base = { Instagram: 500, Twitter: 150, Facebook: 200, LinkedIn: 120, TikTok: 900 };
      const likes = Math.floor(Math.random() * base[plat] * 3 + 50);
      return { x: likes * (3 + Math.random() * 8), y: likes };
    })
  }));
  makeChart('scatterChart', {
    type: 'scatter',
    data: { datasets },
    options: {
      ...defaultChartOpts(),
      plugins: {
        ...defaultChartOpts().plugins,
        legend: { display: true, labels: { color: textColor(), font: { size: 11 }, boxWidth: 10 } }
      },
      scales: {
        x: { title: { display: true, text: 'Reach', color: textColor(), font: { size: 11 } }, grid: { color: gridColor() }, ticks: { color: textColor(), font: { size: 10 } } },
        y: { title: { display: true, text: 'Likes', color: textColor(), font: { size: 11 } }, grid: { color: gridColor() }, ticks: { color: textColor(), font: { size: 10 } } }
      }
    }
  });
}

/* ── Time Series Charts ── */
function buildTimeseriesChart(md) {
  const labels = md.map(d => d.month.replace('20', '').replace('-', ' '));
  makeChart('timeseriesChart', {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Total Likes', data: md.map(d => d.total_likes),
        borderColor: '#e84d2f', backgroundColor: '#e84d2f18',
        fill: true, tension: 0.4, pointRadius: 4,
        pointBackgroundColor: '#e84d2f', borderWidth: 2
      }]
    },
    options: { ...defaultChartOpts() }
  });
}

function buildErTrendChart(md) {
  const labels = md.map(d => d.month.replace('20', '').replace('-', ' '));
  makeChart('erTrendChart', {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Avg ER %', data: md.map(d => d.avg_er),
        borderColor: '#f5a623', backgroundColor: '#f5a62318',
        fill: true, tension: 0.4, pointRadius: 4,
        pointBackgroundColor: '#f5a623', borderWidth: 2
      }]
    },
    options: { ...defaultChartOpts() }
  });
}

function buildPostVolumeChart(md) {
  const labels = md.map(d => d.month.replace('20', '').replace('-', ' '));
  makeChart('postVolumeChart', {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Posts', data: md.map(d => d.posts),
        backgroundColor: '#2563eb99', borderRadius: 4, borderSkipped: false
      }]
    },
    options: { ...defaultChartOpts() }
  });
}

/* ── Distribution Charts ── */
function buildDistChart() {
  makeChart('distChart', {
    type: 'bar',
    data: {
      labels: Object.keys(DIST_DATA),
      datasets: [{
        label: 'Posts', data: Object.values(DIST_DATA),
        backgroundColor: ['#e84d2f','#f5a623','#2563eb','#8b5cf6','#22c55e'],
        borderRadius: 6, borderSkipped: false
      }]
    },
    options: { ...defaultChartOpts() }
  });
}

function buildOutlierChart() {
  makeChart('outlierChart', {
    type: 'bar',
    data: {
      labels: ['Likes', 'Comments', 'Shares', 'Eng. Rate'],
      datasets: [{
        label: 'Outlier %',
        data: [8.8, 10.1, 10.2, 0.5],
        backgroundColor: ['#e84d2f','#f5a623','#2563eb','#22c55e'],
        borderRadius: 6, borderSkipped: false
      }]
    },
    options: {
      ...defaultChartOpts(),
      plugins: {
        ...defaultChartOpts().plugins,
        tooltip: {
          ...defaultChartOpts().plugins.tooltip,
          callbacks: { label: ctx => ` ${ctx.raw}% of posts` }
        }
      },
      scales: {
        x: { grid: { color: gridColor() }, ticks: { color: textColor(), font: { size: 11 } } },
        y: {
          grid: { color: gridColor() }, max: 14,
          ticks: { color: textColor(), font: { size: 11 }, callback: v => v + '%' }
        }
      }
    }
  });
}

/* ── Platform Table ── */
function buildPlatformTable(pd) {
  const tbody = document.getElementById('platformTableBody');
  if (!tbody) return;
  const maxLikes = Math.max(...pd.map(d => d.med_likes));
  tbody.innerHTML = pd.map(d => `
    <tr>
      <td><span class="plat-name">
        ${getPlatformIcon(d.platform)}
        ${d.platform}
      </span></td>
      <td class="num">${d.posts}</td>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="plat-bar-wrap">
            <div class="plat-bar" style="width:${(d.med_likes / maxLikes * 100).toFixed(1)}%;background:${PLAT_COLORS[d.platform]}"></div>
          </div>
          <span class="num" style="white-space:nowrap">${d.med_likes.toLocaleString()}</span>
        </div>
      </td>
      <td class="num">${d.avg_er.toFixed(1)}%</td>
      <td class="num">${fmtNum(d.total_reach)}</td>
    </tr>`).join('');
}

/* ── Day of Week bars ── */
function buildDowBars() {
  const el = document.getElementById('dowGrid');
  if (!el) return;
  const vals = Object.values(DOW_DATA);
  const maxV = Math.max(...vals), minV = Math.min(...vals);
  el.innerHTML = Object.entries(DOW_DATA).map(([day, val]) => {
    const h = Math.max(8, ((val - minV) / (maxV - minV)) * 80 + 12);
    const isTop = val === maxV;
    return `
      <div class="dow-col">
        <div class="dow-val" style="color:${isTop ? 'var(--accent)' : 'var(--text2)'};font-weight:${isTop ? 600 : 400}">${val}%</div>
        <div class="dow-bar-wrap">
          <div class="dow-bar" style="height:${h}px;background:${isTop ? 'var(--accent)' : 'var(--accent3)'};opacity:${isTop ? 1 : 0.55}"></div>
        </div>
        <div class="dow-label">${day.slice(0, 3)}</div>
      </div>`;
  }).join('');
}
