import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, ShoppingBag, CreditCard, ChefHat,
  Package, UtensilsCrossed, Users,
  Wallet, BarChart3, Settings, LogOut
} from 'lucide-react'

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/orders', label: 'Orders', icon: ShoppingBag },
  { to: '/billing', label: 'Billing', icon: CreditCard },
  { to: '/kitchen', label: 'Kitchen Monitor', icon: ChefHat },
  { to: '/inventory', label: 'Inventory', icon: Package },
  { to: '/menu', label: 'Menu Management', icon: UtensilsCrossed },
  { to: '/employees', label: 'Employees', icon: Users },
  { to: '/finance', label: 'Finance', icon: Wallet },
  { to: '/reports', label: 'Reports & Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">S</div>
        <div>
          <div className="brand-name">Saffron ERP</div>
          <div className="brand-sub">Restaurant Suite</div>
        </div>
      </div>

      <nav className="nav">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to}>
            <Icon /> <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-user">
        <div className="avatar">AR</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="user-name">Arjun Rao</div>
          <div className="user-role">Super Admin</div>
        </div>
        <button className="icon-btn" title="Sign out" style={{ width: 32, height: 32 }}>
          <LogOut size={16} />
        </button>
      </div>
    </aside>
  )
}
