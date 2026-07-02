export const branches = ['Bandra', 'Andheri', 'Powai', 'Lower Parel', 'Juhu']

export const initialOrders = [
  { id: 'SF-1284', customer: 'Priya Mehta', type: 'Dine In', branch: 'Bandra', items: 4, kitchen: 'Preparing', billing: 'Pending', payment: '—', time: '12:42 PM', amount: 1240 },
  { id: 'SF-1283', customer: 'Rohan Singh', type: 'Delivery', branch: 'Powai', items: 2, kitchen: 'Ready', billing: 'Paid', payment: 'UPI', time: '12:38 PM', amount: 820 },
  { id: 'SF-1282', customer: 'Sneha Iyer', type: 'Take Away', branch: 'Andheri', items: 6, kitchen: 'Completed', billing: 'Paid', payment: 'Card', time: '12:30 PM', amount: 2160 },
  { id: 'SF-1281', customer: 'Aditya R.', type: 'Dine In', branch: 'Lower Parel', items: 3, kitchen: 'Preparing', billing: 'Pending', payment: '—', time: '12:24 PM', amount: 980 },
  { id: 'SF-1280', customer: 'Megha K.', type: 'Delivery', branch: 'Juhu', items: 5, kitchen: 'New', billing: 'Pending', payment: '—', time: '12:18 PM', amount: 1450 },
  { id: 'SF-1279', customer: 'Walk-in', type: 'Take Away', branch: 'Bandra', items: 1, kitchen: 'Completed', billing: 'Paid', payment: 'Cash', time: '12:08 PM', amount: 320 },
  { id: 'SF-1278', customer: 'Karan V.', type: 'Dine In', branch: 'Powai', items: 7, kitchen: 'Completed', billing: 'Paid', payment: 'UPI', time: '11:58 AM', amount: 2840 },
  { id: 'SF-1277', customer: 'Anita J.', type: 'Delivery', branch: 'Andheri', items: 2, kitchen: 'Cancelled', billing: 'Refunded', payment: 'UPI', time: '11:42 AM', amount: 640 },
]

export const menuItems = [
  { name: 'Butter Chicken', category: 'Mains', orders: 412, revenue: 123600, profit: 62400, stock: 'High' },
  { name: 'Paneer Tikka', category: 'Starters', orders: 318, revenue: 76320, profit: 38160, stock: 'High' },
  { name: 'Hyderabadi Biryani', category: 'Rice', orders: 296, revenue: 103600, profit: 49840, stock: 'Mid' },
  { name: 'Garlic Naan', category: 'Breads', orders: 581, revenue: 40670, profit: 26144, stock: 'High' },
  { name: 'Masala Dosa', category: 'South Indian', orders: 224, revenue: 38080, profit: 19712, stock: 'Mid' },
  { name: 'Gulab Jamun', category: 'Dessert', orders: 198, revenue: 19800, profit: 11880, stock: 'Low' },
]

export const branchPerformance = [
  { branch: 'Bandra Flagship', revenue: 162400, orders: 342, rating: 4.8, status: 'Healthy', staff: 28 },
  { branch: 'Powai Lakeside', revenue: 146250, orders: 318, rating: 4.6, status: 'Healthy', staff: 24 },
  { branch: 'Andheri West', revenue: 98720, orders: 246, rating: 4.4, status: 'Low Stock', staff: 22 },
  { branch: 'Lower Parel', revenue: 112560, orders: 271, rating: 4.7, status: 'Healthy', staff: 21 },
  { branch: 'Juhu Beach', revenue: 74820, orders: 188, rating: 4.2, status: 'Critical', staff: 18 },
]

export const lowInventory = [
  { name: 'Paneer', qty: '3 kg', min: '10 kg', supplier: 'Amul Dairy' },
  { name: 'Tomato Puree', qty: '5 L', min: '15 L', supplier: 'Kissan' },
  { name: 'Cooking Oil', qty: '12 L', min: '40 L', supplier: 'Fortune' },
  { name: 'Ginger Garlic', qty: '1.2 kg', min: '5 kg', supplier: 'Local' },
]

export const activity = [
  { color: 'var(--accent)', text: 'Order #SF-1284 placed · Table 12 · ₹1,240', time: 'Just now' },
  { color: 'var(--accent)', text: 'Kitchen started preparing Order #SF-1283', time: '1 min ago' },
  { color: 'var(--green)', text: 'Payment received ₹2,450 · UPI · Order #SF-1281', time: '3 min ago' },
  { color: 'var(--blue)', text: 'Inventory updated: Paneer +5 kg added by Ravi', time: '12 min ago' },
  { color: 'var(--muted)', text: 'Sneha (Billing) logged in at Andheri West', time: '26 min ago' },
  { color: 'var(--green)', text: '★ 5.0 review by Priya M. — “Best biryani in town!”', time: '41 min ago' },
]

export const revenueSeries = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1
  const base = 38000 + Math.sin(i / 3) * 8000 + (i > 20 ? 9000 : 0) + Math.random() * 4000
  return { day, revenue: Math.round(base) }
})

export const orderMix = [
  { name: 'Dine In', value: 142, color: '#f97316' },
  { name: 'Take Away', value: 78, color: '#2563eb' },
]

export const employees = [
  { id: 'EMP-1001', name: 'Vikram Shetty', role: 'Head Chef', branch: 'Bandra', phone: '+91 98201 11122', salary: 92000, joined: '12 Mar 2022', status: 'Active', shift: 'Morning', attendance: 'Present', performance: 96 },
  { id: 'EMP-1002', name: 'Neha Kulkarni', role: 'Manager', branch: 'Andheri', phone: '+91 98202 33445', salary: 78000, joined: '04 Jul 2021', status: 'Active', shift: 'Morning', attendance: 'Present', performance: 88 },
  { id: 'EMP-1003', name: 'Rahul Desai', role: 'Sous Chef', branch: 'Powai', phone: '+91 98203 55667', salary: 56000, joined: '21 Jan 2023', status: 'Active', shift: 'Evening', attendance: 'Present', performance: 91 },
  { id: 'EMP-1004', name: 'Aarti Patil', role: 'Cashier', branch: 'Lower Parel', phone: '+91 98204 77889', salary: 32000, joined: '15 Aug 2023', status: 'On Leave', shift: 'Full', attendance: 'On Leave', performance: 84 },
  { id: 'EMP-1005', name: 'Suresh Pawar', role: 'Server', branch: 'Juhu', phone: '+91 98205 99001', salary: 24000, joined: '02 Feb 2024', status: 'Active', shift: 'Evening', attendance: 'Present', performance: 82 },
  { id: 'EMP-1006', name: 'Meera Joshi', role: 'Server', branch: 'Bandra', phone: '+91 98206 11223', salary: 24500, joined: '18 Sep 2023', status: 'Active', shift: 'Morning', attendance: 'Present', performance: 90 },
  { id: 'EMP-1007', name: 'Kiran Rao', role: 'Cleaner', branch: 'Andheri', phone: '+91 98207 33445', salary: 18000, joined: '06 Nov 2022', status: 'Active', shift: 'Morning', attendance: 'Present', performance: 75 },
  { id: 'EMP-1008', name: 'Anil Gupta', role: 'Chef', branch: 'Powai', phone: '+91 98208 55667', salary: 48000, joined: '28 May 2023', status: 'Inactive', shift: 'Full', attendance: 'Absent', performance: 60 },
]

export const inventoryFull = [
  { name: 'Basmati Rice', category: 'Grains', stock: 124, unit: 'kg', min: 50, supplier: 'India Gate', status: 'Healthy' },
  { name: 'Paneer', category: 'Dairy', stock: 3, unit: 'kg', min: 10, supplier: 'Amul', status: 'Critical' },
  { name: 'Chicken Breast', category: 'Meat', stock: 48, unit: 'kg', min: 30, supplier: 'Licious', status: 'Healthy' },
  { name: 'Tomato Puree', category: 'Pantry', stock: 5, unit: 'L', min: 15, supplier: 'Kissan', status: 'Low Stock' },
  { name: 'Cooking Oil', category: 'Pantry', stock: 12, unit: 'L', min: 40, supplier: 'Fortune', status: 'Low Stock' },
  { name: 'Atta Flour', category: 'Grains', stock: 86, unit: 'kg', min: 40, supplier: 'Aashirvaad', status: 'Healthy' },
  { name: 'Ginger Garlic', category: 'Pantry', stock: 1.2, unit: 'kg', min: 5, supplier: 'Local', status: 'Critical' },
  { name: 'Mozzarella', category: 'Dairy', stock: 18, unit: 'kg', min: 12, supplier: 'Go Cheese', status: 'Healthy' },
]

export const purchaseOrders = [
  { id: 'PO-2041', supplier: 'Amul Dairy', items: 4, total: 18400, status: 'Pending', date: '28 Jun 2026' },
  { id: 'PO-2040', supplier: 'Licious', items: 2, total: 24600, status: 'Delivered', date: '27 Jun 2026' },
  { id: 'PO-2039', supplier: 'India Gate', items: 1, total: 32000, status: 'In Transit', date: '27 Jun 2026' },
  { id: 'PO-2038', supplier: 'Fortune Oils', items: 3, total: 14800, status: 'Delivered', date: '26 Jun 2026' },
  { id: 'PO-2037', supplier: 'Kissan', items: 5, total: 9200, status: 'Pending', date: '26 Jun 2026' },
]

export const customers = [
  { name: 'Priya Mehta', phone: '+91 98201 12345', visits: 32, spent: 48600, lastVisit: '2 hrs ago', tier: 'Gold' },
  { name: 'Rohan Singh', phone: '+91 99302 88817', visits: 18, spent: 22400, lastVisit: 'Yesterday', tier: 'Silver' },
  { name: 'Sneha Iyer', phone: '+91 90040 50901', visits: 41, spent: 61240, lastVisit: '5 hrs ago', tier: 'Gold' },
  { name: 'Aditya R.', phone: '+91 98765 43210', visits: 9, spent: 11800, lastVisit: 'Today', tier: 'Bronze' },
  { name: 'Megha K.', phone: '+91 91234 56780', visits: 24, spent: 36900, lastVisit: 'Today', tier: 'Silver' },
  { name: 'Karan V.', phone: '+91 90909 80808', visits: 14, spent: 21200, lastVisit: '3 hrs ago', tier: 'Silver' },
]

export const billingInvoices = [
  { id: 'INV-9821', customer: 'Priya Mehta', orderId: 'SF-1284', amount: 1240, tax: 62, total: 1302, status: 'Pending', date: '28 Jun 2026' },
  { id: 'INV-9820', customer: 'Rohan Singh', orderId: 'SF-1283', amount: 820, tax: 41, total: 861, status: 'Paid', date: '28 Jun 2026' },
  { id: 'INV-9819', customer: 'Sneha Iyer', orderId: 'SF-1282', amount: 2160, tax: 108, total: 2268, status: 'Paid', date: '28 Jun 2026' },
  { id: 'INV-9818', customer: 'Aditya R.', orderId: 'SF-1281', amount: 980, tax: 49, total: 1029, status: 'Pending', date: '28 Jun 2026' },
  { id: 'INV-9817', customer: 'Karan V.', orderId: 'SF-1278', amount: 2840, tax: 142, total: 2982, status: 'Paid', date: '28 Jun 2026' },
]

export const financeMonthly = [
  { month: 'Jan', revenue: 980000, expense: 612000 },
  { month: 'Feb', revenue: 1024000, expense: 640000 },
  { month: 'Mar', revenue: 1182000, expense: 702000 },
  { month: 'Apr', revenue: 1098000, expense: 681000 },
  { month: 'May', revenue: 1240000, expense: 712000 },
  { month: 'Jun', revenue: 1482560, expense: 798000 },
]
