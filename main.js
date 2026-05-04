// ===== DATE =====
const dateEl = document.getElementById('current-date');
if (dateEl) {
  const now = new Date();
  dateEl.textContent = now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

// ===== ORDERS TABLE =====
const statusClass = {
  delivered: 'status-delivered',
  pending:   'status-pending',
  shipped:   'status-shipped',
  cancelled: 'status-cancelled'
};

const tbody = document.getElementById('ordersBody');
if (tbody) {
  ORDERS.forEach(order => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><span class="order-id">${order.id}</span></td>
      <td>${order.customer}</td>
      <td>${order.product}</td>
      <td class="order-amount">${order.amount}</td>
      <td><span class="status-pill ${statusClass[order.status]}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></td>
      <td style="color: var(--text-muted)">${order.date}</td>`;
    tbody.appendChild(tr);
  });
}

// ===== TOP PRODUCTS =====
const rankClasses = ['gold','silver','bronze','',''];
const productsList = document.getElementById('productsList');

if (productsList) {
  TOP_PRODUCTS.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'product-item';
    div.innerHTML = `
      <div class="product-rank ${rankClasses[i]}">${i + 1}</div>
      <div class="product-info">
        <div class="product-name">${p.name}</div>
        <div class="product-sales">${p.sales} units sold</div>
      </div>
      <div class="product-bar-wrap">
        <div class="product-bar-bg">
          <div class="product-bar-fill" style="width:${p.pct}%"></div>
        </div>
      </div>
      <div class="product-revenue">${p.revenue}</div>`;
    productsList.appendChild(div);
  });
}

// ===== CHART TAB SWITCHING =====
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ===== SIDEBAR NAV =====
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    navItems.forEach(n => n.classList.remove('active'));
    item.classList.add('active');
  });
});
