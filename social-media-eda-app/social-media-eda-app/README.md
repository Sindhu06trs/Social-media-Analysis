# Social Media Analytics — EDA Dashboard

A fully interactive web application for Exploratory Data Analysis of social media engagement data (2023–2024).

## Project Structure

```
social-media-eda-app/
├── index.html              # Entry point
├── css/
│   ├── style.css           # Layout, sidebar, KPI cards, tables
│   ├── dark.css            # Dark mode overrides
│   ├── charts.css          # Chart card styles, heatmap
│   └── responsive.css      # Mobile/tablet breakpoints
├── js/
│   ├── data.js             # All dataset constants
│   ├── utils.js            # Helpers: fmtNum, makeChart, isDark
│   ├── charts.js           # Chart.js builders (bar, line, radar, scatter)
│   ├── heatmap.js          # Pearson correlation matrix renderer
│   ├── filters.js          # Platform & year filter state
│   ├── export.js           # CSV download function
│   └── main.js             # App init, routing, page templates
├── data/
│   └── social_media_raw.csv
└── README.md
```

## Features

- 5 dashboard pages: Overview, Engagement, Time Series, Distribution, Correlation
- Light / Dark theme toggle
- Platform filter chips (All, Instagram, Twitter, Facebook, LinkedIn, TikTok)
- Year filter (All, 2023, 2024)
- Animated Chart.js charts
- CSV export / download report
- Fully responsive (mobile + tablet)

## EDA Techniques Covered

1. Univariate Analysis — platform & content type distributions
2. Bivariate Analysis — engagement by platform, content type, scatter plots
3. Correlation Heatmap — Pearson correlation matrix
4. Outlier Detection — IQR method, boxplot-style bar chart
5. Distribution Plots — likes frequency buckets
6. Time Series Trends — monthly likes, engagement rate, post volume

## How to Run

Simply open `index.html` in any modern browser — no build step required.

```bash
# Option 1: Open directly
open index.html

# Option 2: Serve locally
python -m http.server 8080
# Then visit http://localhost:8080
```

## Dataset

Synthetic dataset of 1,200 social media posts across 5 platforms (2023–2024).
Metrics: likes, comments, shares, reach, impressions, engagement rate.

## Dependencies (CDN)

- Chart.js 4.4.1
- Google Fonts: Syne, DM Sans
