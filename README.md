# ShopPulse — E-Shop Admin Dashboard

A modern, dark-themed e-commerce admin dashboard built with HTML, CSS, and JavaScript (Chart.js).

## 📁 Project Structure

```
eshop-dashboard/
├── index.html          # Main dashboard page
├── css/
│   └── style.css       # All styles (dark theme, layout, cards)
├── js/
│   ├── data.js         # Mock data (orders, revenue, categories)
│   ├── charts.js       # Chart.js chart initializations
│   └── main.js         # DOM rendering & interactions
└── README.md
```

## 🚀 How to Run

1. Extract the ZIP file
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge)
3. No build tools or server needed — runs fully offline!

## 📊 Features

- **KPI Cards** — Revenue, Orders, New Customers, Avg Order Value with sparklines
- **Revenue Overview** — Line chart with dual Y-axis (revenue + orders), monthly data
- **Sales by Category** — Donut chart with custom legend (Electronics, Fashion, etc.)
- **Traffic Sources** — Horizontal bar chart
- **Recent Orders Table** — Status pills, customer info, order amounts
- **Top Products** — Ranked list with progress bars and revenue
- **Sidebar Navigation** — Fully styled with active states
- **Animated** — Fade-up entrance animations on all cards

## 🎨 Design

- Dark theme with accent colors (green, blue, orange, purple)
- Google Fonts: Syne (display) + DM Sans (body)
- Responsive grid layout
- Uses Chart.js CDN (requires internet connection for charts)
