/* ── js/export.js — CSV download & report generation ── */

function downloadCSV() {
  const rows = [
    ['=== Platform Summary ==='],
    ['Platform', 'Posts', 'Median Likes', 'Avg ER%', 'Total Reach'],
    ...PLATFORM_DATA.map(d => [d.platform, d.posts, d.med_likes, d.avg_er + '%', d.total_reach]),
    [],
    ['=== Monthly Trends ==='],
    ['Month', 'Total Likes', 'Avg ER%', 'Post Count'],
    ...MONTHLY_DATA.map(d => [d.month, d.total_likes, d.avg_er + '%', d.posts]),
    [],
    ['=== Content Type Summary ==='],
    ['Content Type', 'Posts', 'Avg Likes', 'Avg ER%'],
    ...CONTENT_DATA.map(d => [d.content_type, d.posts, d.avg_likes, d.avg_er + '%']),
    [],
    ['=== Day of Week Engagement ==='],
    ['Day', 'Avg Engagement Rate'],
    ...Object.entries(DOW_DATA).map(([day, er]) => [day, er + '%']),
    [],
    ['=== Outlier Summary (IQR Method) ==='],
    ['Metric', 'Outlier Count', '% of Dataset'],
    ['Likes',           106, '8.8%'],
    ['Comments',        121, '10.1%'],
    ['Shares',          122, '10.2%'],
    ['Engagement Rate',   6, '0.5%']
  ];

  const csv  = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'Social_Media_EDA_Report.csv';
  a.click();
  URL.revokeObjectURL(url);
}
