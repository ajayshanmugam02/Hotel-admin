import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Search, Clock, Bell } from 'lucide-react'

const titles = {
  '/dashboard': { title: 'Dashboard', sub: 'Live snapshot across all branches' },
  '/orders': { title: 'Orders', sub: 'All orders across branches' },
  '/billing': { title: 'Billing', sub: 'Invoices, payments and receipts' },
  '/kitchen': { title: 'Kitchen Monitor', sub: 'Real-time station status' },
  '/inventory': { title: 'Inventory', sub: 'Stock levels and movement' },
  '/menu': { title: 'Menu Management', sub: 'Items, categories and pricing' },
  '/employees': { title: 'Employees', sub: 'Staff, roles and schedules' },
  '/finance': { title: 'Finance', sub: 'Revenue, expenses and P&L' },
  '/reports': { title: 'Reports & Analytics', sub: 'Insights across the business' },
  '/settings': { title: 'Settings', sub: 'Branches, taxes and preferences' },
}

function formatDate(d) {
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
}
function formatTime(d) {
  return d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase()
}

export default function Topbar() {
  const { pathname } = useLocation()
  const meta = titles[pathname] || titles['/dashboard']
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  return (
    <header className="topbar">
      <div className="page-title">
        <h1>{meta.title}</h1>
        <p>{meta.sub}</p>
      </div>
      <div className="topbar-spacer" />

      <div className="search-box">
        <Search size={16} />
        <input placeholder="Search orders, items, employees..." />
      </div>

      <div className="pill">
        <Clock size={16} color="var(--accent)" />
        <span>{formatDate(now)}</span>
        <span style={{ color: 'var(--muted)' }}>·</span>
        <span>{formatTime(now)}</span>
      </div>

      <button className="icon-btn"><Bell size={18} /><span className="dot" /></button>
      <div className="avatar" title="Arjun Rao">AR</div>
    </header>
  )
}
