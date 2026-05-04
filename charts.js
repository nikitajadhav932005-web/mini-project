// ===== CHART.JS DEFAULTS =====
Chart.defaults.color = '#7b8099';
Chart.defaults.font.family = "'DM Sans', sans-serif";

// ===== REVENUE CHART =====
const revenueCtx = document.getElementById('revenueChart').getContext('2d');

const revenueGrad = revenueCtx.createLinearGradient(0, 0, 0, 250);
revenueGrad.addColorStop(0, 'rgba(34,208,122,0.25)');
revenueGrad.addColorStop(1, 'rgba(34,208,122,0)');

const ordersGrad = revenueCtx.createLinearGradient(0, 0, 0, 250);
ordersGrad.addColorStop(0, 'rgba(77,166,255,0.2)');
ordersGrad.addColorStop(1, 'rgba(77,166,255,0)');

new Chart(revenueCtx, {
  type: 'line',
  data: {
    labels: REVENUE_DATA.labels,
    datasets: [
      {
        label: 'Revenue (₹)',
        data: REVENUE_DATA.revenue,
        borderColor: '#22d07a',
        backgroundColor: revenueGrad,
        borderWidth: 2.5,
        tension: 0.4,
        pointBackgroundColor: '#22d07a',
        pointRadius: 4,
        pointHoverRadius: 7,
        fill: true,
        yAxisID: 'y',
      },
      {
        label: 'Orders',
        data: REVENUE_DATA.orders,
        borderColor: '#4da6ff',
        backgroundColor: ordersGrad,
        borderWidth: 2,
        tension: 0.4,
        pointBackgroundColor: '#4da6ff',
        pointRadius: 3,
        pointHoverRadius: 6,
        fill: true,
        yAxisID: 'y1',
      }
    ]
  },
  options: {
    responsive: true,
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: { boxWidth: 10, boxHeight: 10, usePointStyle: true, pointStyle: 'circle', padding: 16 }
      },
      tooltip: {
        backgroundColor: '#1c2030',
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        titleColor: '#eef0f7',
        bodyColor: '#7b8099',
        padding: 12,
        callbacks: {
          label: ctx => ctx.datasetIndex === 0
            ? ` Revenue: ₹${(ctx.raw/100000).toFixed(2)}L`
            : ` Orders: ${ctx.raw}`
        }
      }
    },
    scales: {
      x: { grid: { color: 'rgba(255,255,255,0.04)' }, border: { display: false } },
      y: {
        position: 'left',
        grid: { color: 'rgba(255,255,255,0.04)' },
        border: { display: false },
        ticks: { callback: v => `₹${(v/100000).toFixed(0)}L` }
      },
      y1: {
        position: 'right',
        grid: { drawOnChartArea: false },
        border: { display: false },
        ticks: { callback: v => `${v}` }
      }
    }
  }
});

// ===== CATEGORY DONUT =====
const catCtx = document.getElementById('categoryChart').getContext('2d');
new Chart(catCtx, {
  type: 'doughnut',
  data: {
    labels: CATEGORY_DATA.labels,
    datasets: [{
      data: CATEGORY_DATA.values,
      backgroundColor: CATEGORY_DATA.colors,
      borderWidth: 0,
      hoverOffset: 6,
    }]
  },
  options: {
    cutout: '68%',
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1c2030',
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        callbacks: { label: ctx => ` ${ctx.label}: ${ctx.raw}%` }
      }
    }
  }
});

// Build legend
const legendEl = document.getElementById('donutLegend');
CATEGORY_DATA.labels.forEach((label, i) => {
  legendEl.innerHTML += `
    <div class="legend-item">
      <div class="legend-dot" style="background:${CATEGORY_DATA.colors[i]}"></div>
      <span class="legend-label">${label}</span>
      <span class="legend-val">${CATEGORY_DATA.values[i]}%</span>
    </div>`;
});

// ===== TRAFFIC HORIZONTAL BAR =====
const trafficCtx = document.getElementById('trafficChart').getContext('2d');
new Chart(trafficCtx, {
  type: 'bar',
  data: {
    labels: TRAFFIC_DATA.labels,
    datasets: [{
      data: TRAFFIC_DATA.values,
      backgroundColor: TRAFFIC_DATA.colors,
      borderRadius: 6,
      borderWidth: 0,
    }]
  },
  options: {
    indexAxis: 'y',
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#1c2030',
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        callbacks: { label: ctx => ` ${ctx.raw}% of traffic` }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.04)' },
        border: { display: false },
        ticks: { callback: v => `${v}%` },
        max: 50,
      },
      y: { grid: { display: false }, border: { display: false } }
    }
  }
});

// ===== SPARKLINES =====
function drawSparkline(id, data, color) {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  new Chart(canvas.getContext('2d'), {
    type: 'line',
    data: {
      labels: data.map(() => ''),
      datasets: [{
        data,
        borderColor: color,
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 0,
        fill: false,
      }]
    },
    options: {
      animation: false,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: { x: { display: false }, y: { display: false } },
      layout: { padding: 2 }
    }
  });
}

drawSparkline('spark1', SPARKLINES.spark1, '#22d07a');
drawSparkline('spark2', SPARKLINES.spark2, '#4da6ff');
drawSparkline('spark3', SPARKLINES.spark3, '#ff5b5b');
drawSparkline('spark4', SPARKLINES.spark4, '#b06aff');
