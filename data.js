// ===== MOCK DATA =====

const REVENUE_DATA = {
  labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  revenue: [820000, 940000, 1080000, 970000, 1120000, 1350000, 1280000, 1490000, 1620000, 1540000, 1730000, 1842390],
  orders:  [210, 248, 290, 260, 310, 380, 355, 410, 450, 430, 480, 520]
};

const CATEGORY_DATA = {
  labels: ['Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports', 'Books'],
  values: [38, 24, 16, 10, 7, 5],
  colors: ['#4da6ff', '#22d07a', '#b06aff', '#ff8c42', '#ff5b5b', '#ffd166']
};

const TRAFFIC_DATA = {
  labels: ['Organic', 'Social', 'Direct', 'Email', 'Paid'],
  values: [42, 25, 18, 10, 5],
  colors: ['#22d07a', '#4da6ff', '#b06aff', '#ff8c42', '#ff5b5b']
};

const ORDERS = [
  { id: '#ORD-7821', customer: 'Priya Mehta',    product: 'iPhone 15 Pro',       amount: '₹1,29,900', status: 'delivered', date: 'May 04, 2026' },
  { id: '#ORD-7820', customer: 'Rahul Sharma',   product: 'Nike Air Max 270',    amount: '₹8,995',    status: 'shipped',   date: 'May 04, 2026' },
  { id: '#ORD-7819', customer: 'Ananya Iyer',    product: 'Sony WH-1000XM5',     amount: '₹29,990',   status: 'pending',   date: 'May 03, 2026' },
  { id: '#ORD-7818', customer: 'Karan Patel',    product: 'MacBook Air M3',      amount: '₹1,14,900', status: 'delivered', date: 'May 03, 2026' },
  { id: '#ORD-7817', customer: 'Divya Nair',     product: 'Laneige Lip Mask',    amount: '₹2,200',    status: 'cancelled', date: 'May 02, 2026' },
  { id: '#ORD-7816', customer: 'Arjun Reddy',    product: 'Dyson V15 Detect',    amount: '₹52,900',   status: 'shipped',   date: 'May 02, 2026' },
  { id: '#ORD-7815', customer: 'Sneha Kulkarni', product: 'Kindle Paperwhite',   amount: '₹14,999',   status: 'delivered', date: 'May 01, 2026' },
];

const TOP_PRODUCTS = [
  { name: 'iPhone 15 Pro',     sales: 284, revenue: '₹3.68L', pct: 100 },
  { name: 'MacBook Air M3',    sales: 192, revenue: '₹2.20L', pct: 68 },
  { name: 'Sony WH-1000XM5',  sales: 510, revenue: '₹1.53L', pct: 54 },
  { name: 'Dyson V15 Detect',  sales: 163, revenue: '₹86K',   pct: 30 },
  { name: 'Nike Air Max 270',  sales: 620, revenue: '₹55K',   pct: 19 },
];

const SPARKLINES = {
  spark1: [60, 75, 65, 80, 85, 78, 92, 88, 95, 100],
  spark2: [55, 70, 60, 75, 80, 85, 78, 90, 88, 95],
  spark3: [90, 85, 80, 88, 75, 70, 78, 72, 68, 73],
  spark4: [65, 70, 68, 75, 78, 82, 85, 88, 90, 95],
};
