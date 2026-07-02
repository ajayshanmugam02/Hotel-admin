import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, ShoppingBag, CreditCard, ChefHat, Package,
  UtensilsCrossed, UserCog, Wallet, BarChart3, Settings, LogOut
} from 'lucide-react'

const groups = [
  {
    title: 'Overview',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ]
  },
  {
    title: 'Operations',
    items: [
      { to: '/orders', label: 'Orders', icon: ShoppingBag },
      { to: '/billing', label: 'Billing', icon: CreditCard },
      { to: '/kitchen', label: 'Kitchen Monitor', icon: ChefHat },
    ]
  },
  {
    title: 'Catalog',
    items: [
      { to: '/inventory', label: 'Inventory', icon: Package },
      { to: '/menu', label: 'Menu Management', icon: UtensilsCrossed },
    ]
  },
  {
    title: 'People',
    items: [
      { to: '/employees', label: 'Employees', icon: UserCog },
    ]
  },
  {
    title: 'Insights',
    items: [
      { to: '/finance', label: 'Finance', icon: Wallet },
      { to: '/reports', label: 'Reports and Analytics', icon: BarChart3 },
    ]
  },
  {
    title: 'System',
    items: [
      { to: '/settings', label: 'Settings', icon: Settings },
    ]
  }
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

      <nav className="nav" style={{ gap: 2 }}>
        {groups.map((group) => (
          <div key={group.title} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <div style={{
              fontSize: 10,
              fontWeight: 700,
              color: 'var(--muted)',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              padding: '10px 12px 4px',
              opacity: 0.8
            }}>
              {group.title}
            </div>
            {group.items.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to}>
                <Icon size={18} /> <span>{label}</span>
              </NavLink>
            ))}
          </div>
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
